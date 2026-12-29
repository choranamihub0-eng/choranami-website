CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_type text NOT NULL CHECK (submission_type IN ('enquiry', 'creator_application', 'learning_hub')),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL DEFAULT '',
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.contact_submissions FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.contact_submissions TO service_role;