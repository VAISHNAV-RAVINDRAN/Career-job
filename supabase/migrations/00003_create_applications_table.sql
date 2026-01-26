-- Create applications table
CREATE TABLE public.applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  resume_url text NOT NULL,
  cover_letter text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on applications
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Applications policies
-- Users can view their own applications
CREATE POLICY "Users can view their own applications" ON applications
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Users can create applications
CREATE POLICY "Users can create applications" ON applications
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Admins can view all applications
CREATE POLICY "Admins can view all applications" ON applications
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Admins can update application status
CREATE POLICY "Admins can update applications" ON applications
  FOR UPDATE TO authenticated USING (is_admin(auth.uid()));