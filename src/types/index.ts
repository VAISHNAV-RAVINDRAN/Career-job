export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  phone: string | null;
  full_name: string | null;
  role: UserRole;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  type: string;
  requirements: string | null;
  responsibilities: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  job_id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  resume_url: string;
  cover_letter: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ApplicationWithJob extends Application {
  job: Job;
}

export interface ApplicationWithUser extends Application {
  user: Profile;
}
