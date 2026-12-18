CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
CREATE TABLE public.user_roles (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 role public.app_role NOT NULL,
 UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.installation_projects (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_number text NOT NULL UNIQUE DEFAULT ('LP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
 customer_name text NOT NULL,
 phone text NOT NULL,
 email text,
 site_name text NOT NULL,
 location text NOT NULL,
 assessment text NOT NULL DEFAULT '',
 system_summary text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'assessment' CHECK (status IN ('assessment','payment_plan','scheduled','installing','commissioned','cancelled')),
 agreed_total_kes integer NOT NULL DEFAULT 0 CHECK (agreed_total_kes >= 0),
 payment_plan text NOT NULL DEFAULT '',
 installation_date date,
 technician text NOT NULL DEFAULT '',
 commissioning_date date,
 commissioning_notes text NOT NULL DEFAULT '',
 quote_request_id uuid UNIQUE REFERENCES public.quote_requests(id),
 order_id uuid UNIQUE REFERENCES public.orders(id),
 created_by uuid,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.installation_projects TO authenticated;
GRANT ALL ON public.installation_projects TO service_role;
ALTER TABLE public.installation_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read installation projects" ON public.installation_projects FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create installation projects" ON public.installation_projects FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update installation projects" ON public.installation_projects FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX installation_projects_created_at_idx ON public.installation_projects(created_at DESC);
CREATE INDEX installation_projects_quote_idx ON public.installation_projects(quote_request_id);
CREATE INDEX installation_projects_order_idx ON public.installation_projects(order_id);

CREATE TABLE public.project_equipment (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 equipment_type text NOT NULL,
 brand text NOT NULL DEFAULT '',
 model text NOT NULL DEFAULT '',
 serial_number text NOT NULL DEFAULT '',
 quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
 installed_on date,
 warranty_until date,
 warranty_notes text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_equipment TO authenticated;
GRANT ALL ON public.project_equipment TO service_role;
ALTER TABLE public.project_equipment ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read equipment" ON public.project_equipment FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add equipment" ON public.project_equipment FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update equipment" ON public.project_equipment FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_equipment_project_idx ON public.project_equipment(project_id, created_at DESC);
CREATE INDEX project_equipment_serial_idx ON public.project_equipment(serial_number);

CREATE TABLE public.project_payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 amount_kes integer NOT NULL CHECK (amount_kes > 0),
 status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','received')),
 due_on date,
 received_on date,
 reference text NOT NULL DEFAULT '',
 notes text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_payments TO authenticated;
GRANT ALL ON public.project_payments TO service_role;
ALTER TABLE public.project_payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read project payments" ON public.project_payments FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add project payments" ON public.project_payments FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update project payments" ON public.project_payments FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_payments_project_idx ON public.project_payments(project_id, created_at DESC);

CREATE TABLE public.project_service_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 equipment_id uuid REFERENCES public.project_equipment(id),
 kind text NOT NULL DEFAULT 'service' CHECK (kind IN ('service','breakdown','follow_up')),
 description text NOT NULL,
 status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','scheduled','resolved')),
 scheduled_on date,
 technician text NOT NULL DEFAULT '',
 resolution text NOT NULL DEFAULT '',
 resolved_on date,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_service_events TO authenticated;
GRANT ALL ON public.project_service_events TO service_role;
ALTER TABLE public.project_service_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read service events" ON public.project_service_events FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add service events" ON public.project_service_events FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update service events" ON public.project_service_events FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_service_events_project_idx ON public.project_service_events(project_id, created_at DESC);
CREATE INDEX project_service_events_equipment_idx ON public.project_service_events(equipment_id);

CREATE FUNCTION public.validate_project_service_equipment() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.equipment_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.project_equipment WHERE id = NEW.equipment_id AND project_id = NEW.project_id) THEN
  RAISE EXCEPTION 'Equipment must belong to the same installation project';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER validate_project_service_equipment BEFORE INSERT OR UPDATE ON public.project_service_events FOR EACH ROW EXECUTE FUNCTION public.validate_project_service_equipment();

CREATE TABLE public.project_history (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 entity text NOT NULL,
 action text NOT NULL,
 actor_id uuid,
 record_id uuid NOT NULL,
 before_data jsonb,
 after_data jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.project_history TO authenticated;
GRANT ALL ON public.project_history TO service_role;
ALTER TABLE public.project_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read project history" ON public.project_history FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_history_project_idx ON public.project_history(project_id, created_at DESC);
CREATE FUNCTION public.record_project_history() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid;
BEGIN
 IF TG_TABLE_NAME = 'installation_projects' THEN pid := NEW.id; ELSE pid := NEW.project_id; END IF;
 INSERT INTO public.project_history(project_id, entity, action, actor_id, record_id, before_data, after_data)
 VALUES(pid, TG_TABLE_NAME, TG_OP, auth.uid(), NEW.id, CASE WHEN TG_OP = 'UPDATE' THEN to_jsonb(OLD) ELSE NULL END, to_jsonb(NEW));
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.record_project_history() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER installation_project_history AFTER INSERT OR UPDATE ON public.installation_projects FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_equipment_history AFTER INSERT OR UPDATE ON public.project_equipment FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_payment_history AFTER INSERT OR UPDATE ON public.project_payments FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_service_history AFTER INSERT OR UPDATE ON public.project_service_events FOR EACH ROW EXECUTE FUNCTION public.record_project_history();