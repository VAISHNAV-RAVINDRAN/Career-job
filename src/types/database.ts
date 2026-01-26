export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          phone: string | null
          full_name: string | null
          role: 'user' | 'admin'
          created_at: string
        }
        Insert: {
          id: string
          email?: string | null
          phone?: string | null
          full_name?: string | null
          role?: 'user' | 'admin'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          phone?: string | null
          full_name?: string | null
          role?: 'user' | 'admin'
          created_at?: string
        }
      }
      jobs: {
        Row: {
          id: string
          title: string
          description: string
          department: string
          location: string
          type: string
          requirements: string | null
          responsibilities: string | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          department: string
          location: string
          type: string
          requirements?: string | null
          responsibilities?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          department?: string
          location?: string
          type?: string
          requirements?: string | null
          responsibilities?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      applications: {
        Row: {
          id: string
          job_id: string
          user_id: string
          full_name: string
          email: string
          phone: string
          resume_url: string
          cover_letter: string | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          user_id: string
          full_name: string
          email: string
          phone: string
          resume_url: string
          cover_letter?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          user_id?: string
          full_name?: string
          email?: string
          phone?: string
          resume_url?: string
          cover_letter?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      public_profiles: {
        Row: {
          id: string
          role: 'user' | 'admin'
          full_name: string | null
        }
      }
    }
    Functions: {
      is_admin: {
        Args: { uid: string }
        Returns: boolean
      }
    }
  }
}
