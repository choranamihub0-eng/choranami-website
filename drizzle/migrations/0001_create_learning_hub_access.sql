CREATE TYPE public.app_role AS ENUM ('admin', 'tutor', 'reviewer', 'learner');

CREATE TABLE public.schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  county text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text,
  school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX profiles_school_id_idx ON public.profiles (school_id);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

CREATE TABLE public.guardians (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  learner_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  email text,
  relationship text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX guardians_learner_id_idx ON public.guardians (learner_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
GRANT USAGE ON TYPE public.app_role TO authenticated, service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles, public.user_roles, public.schools, public.guardians TO authenticated;
GRANT ALL ON public.profiles, public.user_roles, public.schools, public.guardians TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guardians ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users and admins can read profiles"
ON public.profiles FOR SELECT TO authenticated
USING (id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Users and admins can update profiles"
ON public.profiles FOR UPDATE TO authenticated
USING (id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK (id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can insert profiles"
ON public.profiles FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete profiles"
ON public.profiles FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Users and admins can read roles"
ON public.user_roles FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can assign roles"
ON public.user_roles FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update roles"
ON public.user_roles FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can remove roles"
ON public.user_roles FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Signed-in users can read schools"
ON public.schools FOR SELECT TO authenticated
USING (true);

CREATE POLICY "Admins can create schools"
ON public.schools FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update schools"
ON public.schools FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete schools"
ON public.schools FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Learners and admins can read guardians"
ON public.guardians FOR SELECT TO authenticated
USING (learner_id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can add guardians"
ON public.guardians FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update guardians"
ON public.guardians FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete guardians"
ON public.guardians FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE OR REPLACE FUNCTION public.create_profile_for_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(btrim(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')), ''), ''),
    NULLIF(btrim(COALESCE(NEW.raw_user_meta_data ->> 'phone', '')), '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_create_profile
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.create_profile_for_auth_user();

CREATE OR REPLACE FUNCTION public.grant_first_admin_to_verified_owner()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.email_confirmed_at IS NOT NULL
     AND lower(COALESCE(NEW.email, '')) = 'choranamihub0@gmail.com'
     AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_grant_first_admin
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.grant_first_admin_to_verified_owner();

CREATE TRIGGER on_auth_user_confirmed_grant_first_admin
AFTER UPDATE OF email_confirmed_at ON auth.users
FOR EACH ROW
WHEN (OLD.email_confirmed_at IS NULL AND NEW.email_confirmed_at IS NOT NULL)
EXECUTE FUNCTION public.grant_first_admin_to_verified_owner();

INSERT INTO public.profiles (id, full_name, phone)
SELECT
  id,
  COALESCE(NULLIF(btrim(COALESCE(raw_user_meta_data ->> 'full_name', '')), ''), ''),
  NULLIF(btrim(COALESCE(raw_user_meta_data ->> 'phone', '')), '')
FROM auth.users
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role
FROM auth.users
WHERE lower(COALESCE(email, '')) = 'choranamihub0@gmail.com'
  AND email_confirmed_at IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
ON CONFLICT (user_id, role) DO NOTHING;

REVOKE ALL ON FUNCTION public.create_profile_for_auth_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.grant_first_admin_to_verified_owner() FROM PUBLIC, anon, authenticated;