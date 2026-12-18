ALTER TABLE public.invoice_drafts ADD COLUMN payment_token uuid UNIQUE, ADD COLUMN payment_link_expires_at timestamptz;
ALTER TABLE public.project_payments ADD COLUMN invoice_id uuid REFERENCES public.invoice_drafts(id);
CREATE INDEX project_payments_invoice_idx ON public.project_payments(invoice_id);
CREATE TABLE public.invoice_mpesa_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id uuid NOT NULL REFERENCES public.invoice_drafts(id),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id), amount_kes integer NOT NULL CHECK(amount_kes>0 AND amount_kes<=1000000000),
 mpesa_code text NOT NULL UNIQUE CHECK(mpesa_code ~ '^[A-Z0-9]{10}$'), phone text NOT NULL CHECK(length(phone) BETWEEN 9 AND 20),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','rejected')),
 payment_id uuid UNIQUE REFERENCES public.project_payments(id), reviewed_by uuid, reviewed_at timestamptz, received_on date,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.invoice_mpesa_submissions TO authenticated;
GRANT ALL ON public.invoice_mpesa_submissions TO service_role;
ALTER TABLE public.invoice_mpesa_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice M-Pesa submissions" ON public.invoice_mpesa_submissions FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE INDEX invoice_mpesa_invoice_idx ON public.invoice_mpesa_submissions(invoice_id,created_at DESC);
CREATE INDEX invoice_mpesa_project_idx ON public.invoice_mpesa_submissions(project_id);
CREATE POLICY "Direct project receipts must be unlinked" ON public.project_payments AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (invoice_id IS NULL);
CREATE FUNCTION public.lock_invoice_payment_details() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF (OLD.payment_token IS NOT NULL OR EXISTS(SELECT 1 FROM public.invoice_mpesa_submissions WHERE invoice_id=OLD.id)) AND (NEW.project_id IS DISTINCT FROM OLD.project_id OR NEW.total_kes IS DISTINCT FROM OLD.total_kes) THEN
 RAISE EXCEPTION 'Payment request active: project and total cannot change'; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER protect_invoice_payment_details BEFORE UPDATE ON public.invoice_drafts FOR EACH ROW EXECUTE FUNCTION public.lock_invoice_payment_details();
CREATE FUNCTION public.lock_invoice_receipt() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF OLD.invoice_id IS NOT NULL OR NEW.invoice_id IS DISTINCT FROM OLD.invoice_id THEN RAISE EXCEPTION 'Invoice receipt is immutable'; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER protect_invoice_receipt BEFORE UPDATE ON public.project_payments FOR EACH ROW EXECUTE FUNCTION public.lock_invoice_receipt();
CREATE FUNCTION public.create_invoice_payment_link(_invoice_id uuid) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE token uuid;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 UPDATE public.invoice_drafts SET payment_token=gen_random_uuid(),payment_link_expires_at=now()+interval '30 days' WHERE id=_invoice_id AND project_id IS NOT NULL AND total_kes>0 RETURNING payment_token INTO token;
 IF token IS NULL THEN RAISE EXCEPTION 'Save a positive invoice linked to a project first'; END IF;
 RETURN token;
END; $$;
REVOKE ALL ON FUNCTION public.create_invoice_payment_link(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_invoice_payment_link(uuid) TO authenticated;
CREATE FUNCTION public.revoke_invoice_payment_link(_invoice_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 UPDATE public.invoice_drafts SET payment_token=NULL,payment_link_expires_at=NULL WHERE id=_invoice_id;
END; $$;
REVOKE ALL ON FUNCTION public.revoke_invoice_payment_link(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.revoke_invoice_payment_link(uuid) TO authenticated;
CREATE FUNCTION public.submit_invoice_mpesa(_token uuid,_amount integer,_code text,_phone text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE inv public.invoice_drafts%ROWTYPE; submission uuid;
BEGIN
 SELECT * INTO inv FROM public.invoice_drafts WHERE payment_token=_token AND payment_link_expires_at>now() FOR UPDATE;
 IF inv.id IS NULL OR inv.project_id IS NULL THEN RAISE EXCEPTION 'Payment link unavailable'; END IF;
 IF (SELECT count(*) FROM public.invoice_mpesa_submissions WHERE invoice_id=inv.id AND created_at>now()-interval '1 hour')>=10 THEN RAISE EXCEPTION 'Too many submissions; contact Lomia'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(_code));
 IF EXISTS(SELECT 1 FROM public.project_payments WHERE upper(trim(reference))=_code) OR EXISTS(SELECT 1 FROM public.orders WHERE mpesa_code=_code) THEN RAISE EXCEPTION 'Confirmation code already recorded'; END IF;
 INSERT INTO public.invoice_mpesa_submissions(invoice_id,project_id,amount_kes,mpesa_code,phone) VALUES(inv.id,inv.project_id,_amount,_code,_phone) RETURNING id INTO submission;
 RETURN submission;
END; $$;
REVOKE ALL ON FUNCTION public.submit_invoice_mpesa(uuid,integer,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.submit_invoice_mpesa(uuid,integer,text,text) TO service_role;
CREATE FUNCTION public.review_invoice_mpesa(_id uuid,_confirm boolean,_received_on date) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE sub public.invoice_mpesa_submissions%ROWTYPE; receipt uuid; inv public.invoice_drafts%ROWTYPE;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 SELECT * INTO sub FROM public.invoice_mpesa_submissions WHERE id=_id FOR UPDATE;
 IF sub.id IS NULL THEN RAISE EXCEPTION 'Confirmation not found'; END IF;
 IF sub.status='confirmed' THEN RETURN sub.payment_id; END IF;
 IF sub.status<>'pending' THEN RAISE EXCEPTION 'Confirmation already reviewed'; END IF;
 IF NOT _confirm THEN UPDATE public.invoice_mpesa_submissions SET status='rejected',reviewed_by=auth.uid(),reviewed_at=now() WHERE id=_id; RETURN NULL; END IF;
 IF _received_on IS NULL OR _received_on>current_date THEN RAISE EXCEPTION 'Choose actual receipt date'; END IF;
 SELECT * INTO inv FROM public.invoice_drafts WHERE id=sub.invoice_id FOR UPDATE;
 IF inv.project_id IS DISTINCT FROM sub.project_id THEN RAISE EXCEPTION 'Project mismatch'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(sub.mpesa_code));
 IF EXISTS(SELECT 1 FROM public.project_payments WHERE upper(trim(reference))=sub.mpesa_code) OR EXISTS(SELECT 1 FROM public.orders WHERE mpesa_code=sub.mpesa_code) THEN RAISE EXCEPTION 'Confirmation code already recorded'; END IF;
 INSERT INTO public.project_payments(project_id,invoice_id,amount_kes,status,received_on,reference,notes) VALUES(sub.project_id,sub.invoice_id,sub.amount_kes,'received',_received_on,sub.mpesa_code,'M-Pesa receipt for '||inv.draft_number||'; verified by staff') RETURNING id INTO receipt;
 UPDATE public.invoice_mpesa_submissions SET status='confirmed',payment_id=receipt,reviewed_by=auth.uid(),reviewed_at=now(),received_on=_received_on WHERE id=_id;
 RETURN receipt;
END; $$;
REVOKE ALL ON FUNCTION public.review_invoice_mpesa(uuid,boolean,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.review_invoice_mpesa(uuid,boolean,date) TO authenticated;
COMMENT ON COLUMN public.project_payments.invoice_id IS 'Immutable invoice receipt created only by staff review; customer submissions do not count as payments.';