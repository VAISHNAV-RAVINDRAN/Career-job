-- Create jobs table
CREATE TABLE public.jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  department text NOT NULL,
  location text NOT NULL,
  type text NOT NULL,
  requirements text,
  responsibilities text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on jobs
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Jobs policies - anyone can view active jobs
CREATE POLICY "Anyone can view active jobs" ON jobs
  FOR SELECT USING (status = 'active');

-- Admins can manage all jobs
CREATE POLICY "Admins can manage jobs" ON jobs
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Insert sample jobs
INSERT INTO jobs (title, description, department, location, type, requirements, responsibilities, status) VALUES
('Senior Software Engineer', 'We are looking for an experienced software engineer to join our engineering team. You will work on cutting-edge technologies and help build scalable solutions.', 'Engineering', 'San Francisco, CA', 'Full-time', '• 5+ years of experience in software development
• Strong knowledge of React, TypeScript, and Node.js
• Experience with cloud platforms (AWS, GCP, or Azure)
• Excellent problem-solving skills
• Bachelor''s degree in Computer Science or related field', '• Design and develop high-quality software solutions
• Collaborate with cross-functional teams
• Mentor junior developers
• Participate in code reviews
• Contribute to technical documentation', 'active'),

('Product Manager', 'Join our product team to help shape the future of our products. You will work closely with engineering, design, and business teams to deliver exceptional user experiences.', 'Product', 'New York, NY', 'Full-time', '• 3+ years of product management experience
• Strong analytical and problem-solving skills
• Experience with agile methodologies
• Excellent communication skills
• MBA or equivalent experience preferred', '• Define product vision and strategy
• Gather and prioritize product requirements
• Work with engineering teams on product development
• Analyze market trends and competition
• Present product updates to stakeholders', 'active'),

('UX/UI Designer', 'We are seeking a talented designer to create beautiful and intuitive user experiences. You will work on various projects from web applications to mobile apps.', 'Design', 'Remote', 'Full-time', '• 3+ years of UX/UI design experience
• Proficiency in Figma, Sketch, or Adobe XD
• Strong portfolio demonstrating design skills
• Understanding of user-centered design principles
• Experience with design systems', '• Create wireframes, prototypes, and high-fidelity designs
• Conduct user research and usability testing
• Collaborate with product and engineering teams
• Maintain and evolve design systems
• Present design concepts to stakeholders', 'active'),

('Marketing Manager', 'Lead our marketing efforts to drive brand awareness and customer acquisition. You will develop and execute marketing strategies across multiple channels.', 'Marketing', 'Los Angeles, CA', 'Full-time', '• 5+ years of marketing experience
• Strong understanding of digital marketing
• Experience with marketing automation tools
• Excellent written and verbal communication
• Data-driven mindset', '• Develop and execute marketing strategies
• Manage marketing campaigns across channels
• Analyze campaign performance and ROI
• Collaborate with sales and product teams
• Manage marketing budget', 'active'),

('Data Scientist', 'Join our data team to help us make data-driven decisions. You will work with large datasets and build machine learning models to solve business problems.', 'Data', 'Seattle, WA', 'Full-time', '• Master''s or PhD in Computer Science, Statistics, or related field
• 3+ years of experience in data science
• Strong programming skills in Python or R
• Experience with machine learning frameworks
• Knowledge of SQL and data warehousing', '• Build and deploy machine learning models
• Analyze complex datasets
• Collaborate with engineering teams
• Present insights to stakeholders
• Contribute to data infrastructure', 'active');