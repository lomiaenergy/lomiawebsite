ALTER POLICY "Users read own roles" ON public.user_roles USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
DO $$ DECLARE p record; BEGIN FOR p IN SELECT tablename, policyname, cmd FROM pg_policies WHERE schemaname = 'public' AND tablename IN ('installation_projects','project_equipment','project_payments','project_service_events','project_history') LOOP
 IF p.cmd = 'INSERT' THEN EXECUTE format('ALTER POLICY %I ON public.%I WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename);
 ELSIF p.cmd = 'UPDATE' THEN EXECUTE format('ALTER POLICY %I ON public.%I USING ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator''))) WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename);
 ELSE EXECUTE format('ALTER POLICY %I ON public.%I USING ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename); END IF;
 END LOOP; END $$;
CREATE POLICY "Team reads staff names" ON public.profiles FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'moderator')));
CREATE FUNCTION public.invite_tracker_staff(_email text, _role public.app_role) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE existing_id uuid; cleaned_email text;
BEGIN
 IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF _role NOT IN ('admin', 'moderator') THEN RAISE EXCEPTION 'Invalid staff role'; END IF;
 cleaned_email := lower(trim(_email));
 INSERT INTO public.staff_invitations(email, role, invited_by) VALUES(cleaned_email, _role, auth.uid());
 SELECT id INTO existing_id FROM auth.users WHERE lower(email) = cleaned_email AND email_confirmed_at IS NOT NULL;
 IF existing_id IS NOT NULL THEN
  UPDATE public.staff_invitations SET claimed_by = existing_id, claimed_at = now() WHERE email = cleaned_email;
  INSERT INTO public.user_roles(user_id, role) VALUES(existing_id, _role) ON CONFLICT(user_id,role) DO NOTHING;
 END IF;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.invite_tracker_staff(text, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.invite_tracker_staff(text, public.app_role) TO authenticated;
