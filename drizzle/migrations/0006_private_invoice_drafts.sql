CREATE SEQUENCE public.invoice_draft_numbers;
CREATE TABLE public.invoice_drafts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 draft_number text NOT NULL UNIQUE DEFAULT ('DRAFT-' || lpad(nextval('public.invoice_draft_numbers')::text,6,'0')),
 project_id uuid REFERENCES public.installation_projects(id),
 customer_name text NOT NULL, customer_pin text NOT NULL DEFAULT '', customer_address text NOT NULL DEFAULT '',
 invoice_date date NOT NULL, due_date date, notes text NOT NULL DEFAULT '',
 seller jsonb NOT NULL, payment_details text NOT NULL,
 status text NOT NULL DEFAULT 'draft' CHECK(status = 'draft'),
 subtotal_kes numeric(18,2) NOT NULL DEFAULT 0, vat_kes numeric(18,2) NOT NULL DEFAULT 0, total_kes numeric(18,2) NOT NULL DEFAULT 0,
 revision integer NOT NULL DEFAULT 1, created_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.invoice_drafts TO authenticated;
GRANT ALL ON public.invoice_drafts TO service_role;
ALTER TABLE public.invoice_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice drafts" ON public.invoice_drafts FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE INDEX invoice_drafts_project_idx ON public.invoice_drafts(project_id);
CREATE INDEX invoice_drafts_created_idx ON public.invoice_drafts(created_at DESC);
CREATE INDEX invoice_drafts_creator_idx ON public.invoice_drafts(created_by);
CREATE TABLE public.invoice_draft_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id uuid NOT NULL REFERENCES public.invoice_drafts(id) ON DELETE CASCADE,
 position integer NOT NULL, item_code text NOT NULL DEFAULT '', description text NOT NULL,
 quantity numeric(12,3) NOT NULL CHECK(quantity>0 AND quantity<=1000000), unit_price_kes numeric(15,2) NOT NULL CHECK(unit_price_kes>=0 AND unit_price_kes<=100000000),
 tax_category text NOT NULL CHECK(tax_category IN ('standard','zero_rated','exempt')), vat_rate numeric(5,2) NOT NULL CHECK(vat_rate IN (0,16)),
 net_kes numeric(18,2) NOT NULL, vat_kes numeric(18,2) NOT NULL, total_kes numeric(18,2) NOT NULL, UNIQUE(invoice_id,position)
);
GRANT SELECT ON public.invoice_draft_items TO authenticated;
GRANT ALL ON public.invoice_draft_items TO service_role;
ALTER TABLE public.invoice_draft_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice items" ON public.invoice_draft_items FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE FUNCTION public.save_invoice_draft(_draft jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE invoice uuid; item jsonb; qty numeric; price numeric; gross numeric; net numeric; rate numeric; pos integer:=0;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 IF jsonb_typeof(_draft->'items') IS DISTINCT FROM 'array' OR jsonb_array_length(_draft->'items') NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'Invoice needs 1 to 100 items'; END IF;
 IF length(trim(_draft->>'customer_name')) NOT BETWEEN 1 AND 200 OR length(_draft->>'customer_pin')>11 THEN RAISE EXCEPTION 'Invalid customer'; END IF;
 IF (_draft->>'due_date')::date < (_draft->>'invoice_date')::date THEN RAISE EXCEPTION 'Due date is before invoice date'; END IF;
 IF NULLIF(_draft->>'id','') IS NULL THEN
 INSERT INTO public.invoice_drafts(project_id,customer_name,customer_pin,customer_address,invoice_date,due_date,notes,seller,payment_details,created_by)
 VALUES(NULLIF(_draft->>'project_id','')::uuid,_draft->>'customer_name',_draft->>'customer_pin',_draft->>'customer_address',(_draft->>'invoice_date')::date,NULLIF(_draft->>'due_date','')::date,_draft->>'notes',_draft->'seller',_draft->>'payment_details',auth.uid()) RETURNING id INTO invoice;
 ELSE
 UPDATE public.invoice_drafts SET project_id=NULLIF(_draft->>'project_id','')::uuid,customer_name=_draft->>'customer_name',customer_pin=_draft->>'customer_pin',customer_address=_draft->>'customer_address',invoice_date=(_draft->>'invoice_date')::date,due_date=NULLIF(_draft->>'due_date','')::date,notes=_draft->>'notes',seller=_draft->'seller',payment_details=_draft->>'payment_details',updated_at=now(),revision=revision+1
 WHERE id=(_draft->>'id')::uuid AND revision=(_draft->>'revision')::integer RETURNING id INTO invoice;
 IF invoice IS NULL THEN RAISE EXCEPTION 'Draft changed; reload before saving'; END IF;
 DELETE FROM public.invoice_draft_items WHERE invoice_id=invoice;
 END IF;
 FOR item IN SELECT value FROM jsonb_array_elements(_draft->'items') LOOP
 pos:=pos+1; qty:=(item->>'quantity')::numeric; price:=(item->>'unit_price_kes')::numeric;
 IF length(trim(item->>'description')) NOT BETWEEN 1 AND 2000 THEN RAISE EXCEPTION 'Item description required'; END IF;
 rate:=CASE WHEN item->>'tax_category'='standard' THEN 16 ELSE 0 END;
 gross:=round(qty*price,2); net:=round(gross/(1+rate/100),2);
 INSERT INTO public.invoice_draft_items(invoice_id,position,item_code,description,quantity,unit_price_kes,tax_category,vat_rate,net_kes,vat_kes,total_kes)
 VALUES(invoice,pos,item->>'item_code',item->>'description',qty,price,item->>'tax_category',rate,net,gross-net,gross);
 END LOOP;
 UPDATE public.invoice_drafts SET subtotal_kes=(SELECT sum(net_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice),vat_kes=(SELECT sum(vat_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice),total_kes=(SELECT sum(total_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice) WHERE id=invoice;
 RETURN invoice;
END; $$;
REVOKE ALL ON FUNCTION public.save_invoice_draft(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.save_invoice_draft(jsonb) TO authenticated;
COMMENT ON TABLE public.invoice_drafts IS 'Draft preparation only. Not KRA-validated. Official eTIMS issuance requires an approved integration; never reuse sample validation data.';