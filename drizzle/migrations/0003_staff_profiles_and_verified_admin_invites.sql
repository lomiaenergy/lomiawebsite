CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 display_name text NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 120),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read own profile" ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Staff update own profile" ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));

CREATE TABLE public.staff_invitations (
 email text PRIMARY KEY CHECK (email = lower(trim(email))),
 role public.app_role NOT NULL DEFAULT 'admin',
 invited_by uuid,
 claimed_by uuid,
 claimed_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.staff_invitations TO authenticated;
GRANT ALL ON public.staff_invitations TO service_role;
ALTER TABLE public.staff_invitations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read invitations" ON public.staff_invitations FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create invitations" ON public.staff_invitations FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')) AND invited_by = (select auth.uid()) AND claimed_by IS NULL AND claimed_at IS NULL);
INSERT INTO public.staff_invitations(email, role) VALUES ('lomiaenergylimited@gmail.com', 'admin');

CREATE FUNCTION public.create_staff_profile_and_claim_invitation() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE invited_role public.app_role;
BEGIN
 INSERT INTO public.profiles(id, display_name) VALUES (NEW.id, left(coalesce(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''), 120)) ON CONFLICT (id) DO NOTHING;
 IF NEW.email_confirmed_at IS NOT NULL AND NEW.email IS NOT NULL THEN
  UPDATE public.staff_invitations SET claimed_by = NEW.id, claimed_at = now()
  WHERE email = lower(trim(NEW.email)) AND claimed_by IS NULL RETURNING role INTO invited_role;
  IF invited_role IS NOT NULL THEN
   INSERT INTO public.user_roles(user_id, role) VALUES (NEW.id, invited_role) ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
 END IF;
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.create_staff_profile_and_claim_invitation() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER create_staff_profile_on_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_staff_profile_and_claim_invitation();
CREATE TRIGGER claim_staff_invitation_on_verified_email AFTER UPDATE OF email_confirmed_at, email ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_staff_profile_and_claim_invitation();
INSERT INTO public.profiles(id, display_name) SELECT id, left(coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', ''),120) FROM auth.users ON CONFLICT (id) DO NOTHING;
WITH claimed AS (
 UPDATE public.staff_invitations i SET claimed_by = u.id, claimed_at = now() FROM auth.users u
 WHERE i.email = lower(trim(u.email)) AND u.email_confirmed_at IS NOT NULL AND i.claimed_by IS NULL
 RETURNING i.claimed_by, i.role
) INSERT INTO public.user_roles(user_id, role) SELECT claimed_by, role FROM claimed ON CONFLICT (user_id, role) DO NOTHING;

CREATE FUNCTION public.touch_installation_project() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN NEW.updated_at := now(); RETURN NEW; END; $$;
CREATE TRIGGER touch_installation_project BEFORE UPDATE ON public.installation_projects FOR EACH ROW EXECUTE FUNCTION public.touch_installation_project();