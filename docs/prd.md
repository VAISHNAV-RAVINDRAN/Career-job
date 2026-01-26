# Careers Page Requirements Document
\n## 1. Application Overview\n
### 1.1 Application Name
Careers Portal

### 1.2 Application Description
A comprehensive careers page system for companies to manage job postings and applications, featuring separate interfaces for job seekers and administrators.\n
## 2. Core Features

### 2.1 User Section
- Job Listing Page: Display all available job positions
- Job Details Page: Show detailed information for each job posting
- Application Form: Allow candidates to submit applications with resume link and personal details

### 2.2 Admin Section
- Admin Login: Secure authentication for administrators
- Admin Dashboard: View and manage all job applications
- Application Management: Review submitted applications with candidate details
- Job Management: Add new job postings\n
### 2.3 Authentication
- User Login: Separate login system for job seekers
- Admin Login: Separate login system for administrators

## 3. Technical Integration

### 3.1 Database Configuration
- Platform: Supabase\n- Project URL: https://yxxnzfgiiutyvyanaewm.supabase.co
- Database URL: postgresql://postgres:[YOUR-PASSWORD]@db.yxxnzfgiiutyvyanaewm.supabase.co:5432/postgres
- Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4eG56ZmdpaXV0eXZ5YW5hZXdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0Mjg0MDUsImV4cCI6MjA4NTAwNDQwNX0.eMjg_hJ9u6F4p3EM2TWa0RiDkwl6ZI3MeNUSmIfTn4Q

### 3.2 Data Storage
- Application data (resume links and candidate details) will be saved to Supabase database
- Job posting data will be saved to Supabase database

## 4. UI Requirements
- Design Focus: Beautiful and modern user interface\n- Separate visual sections for user and admin interfaces