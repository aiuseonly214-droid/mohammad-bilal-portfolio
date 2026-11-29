-- =========================================================================
-- MOHAMMAD BILAL PORTFOLIO — COMPLETE SUPABASE SETUP
-- ✅ Run this ENTIRE file in: Supabase Dashboard → SQL Editor → New Query
-- ✅ This creates all tables, enables RLS, and inserts your real data
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================================
-- STEP 1: DROP EXISTING TABLES (Clean slate — safe to re-run)
-- =========================================================================
DROP TABLE IF EXISTS public.media_assets CASCADE;
DROP TABLE IF EXISTS public.contact_messages CASCADE;
DROP TABLE IF EXISTS public.social_links CASCADE;
DROP TABLE IF EXISTS public.resumes CASCADE;
DROP TABLE IF EXISTS public.career_goals CASCADE;
DROP TABLE IF EXISTS public.gallery_media CASCADE;
DROP TABLE IF EXISTS public.events CASCADE;
DROP TABLE IF EXISTS public.communication_journey CASCADE;
DROP TABLE IF EXISTS public.research_publications CASCADE;
DROP TABLE IF EXISTS public.experiences CASCADE;
DROP TABLE IF EXISTS public.achievements CASCADE;
DROP TABLE IF EXISTS public.certifications CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.soft_skills CASCADE;
DROP TABLE IF EXISTS public.technical_skills CASCADE;
DROP TABLE IF EXISTS public.education CASCADE;
DROP TABLE IF EXISTS public.website_settings CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- =========================================================================
-- STEP 2: CREATE TABLES
-- =========================================================================

-- 1. PROFILES
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL DEFAULT 'Mohammad Bilal',
  headline TEXT NOT NULL DEFAULT 'Aspiring Data Analyst',
  short_intro TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  personal_introduction TEXT,
  career_interests TEXT,
  professional_philosophy TEXT,
  personal_strengths TEXT,
  learning_mindset TEXT,
  future_ambitions TEXT,
  profile_photo_url TEXT,
  email TEXT NOT NULL DEFAULT 'khanbilal786092@gmail.com',
  phone TEXT DEFAULT '+91 7721926290',
  location TEXT DEFAULT 'Nashik, Maharashtra, India',
  desired_roles TEXT[] DEFAULT ARRAY['Data Analyst', 'Business Analyst', 'MIS Executive'],
  rotating_headlines TEXT[] DEFAULT ARRAY['Aspiring Data Analyst', 'BCA Final Year Student', 'Data Enthusiast'],
  primary_technical_skills TEXT[] DEFAULT ARRAY['SQL', 'Python', 'Power BI', 'Advanced Excel'],
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. WEBSITE SETTINGS
CREATE TABLE public.website_settings (
  id TEXT PRIMARY KEY DEFAULT 'current',
  website_title TEXT NOT NULL DEFAULT 'Mohammad Bilal — Portfolio',
  website_description TEXT NOT NULL DEFAULT 'Official portfolio of Mohammad Bilal — Aspiring Data Analyst.',
  seo_keywords TEXT[] DEFAULT ARRAY['Mohammad Bilal', 'Data Analyst', 'BCA Student', 'Power BI', 'SQL'],
  favicon_url TEXT,
  footer_text TEXT DEFAULT 'Mohammad Bilal — Aspiring Data Analyst',
  copyright_text TEXT DEFAULT '© Mohammad Bilal. All rights reserved.',
  contact_email TEXT DEFAULT 'khanbilal786092@gmail.com',
  contact_phone TEXT DEFAULT '+91 7721926290',
  whatsapp_number TEXT DEFAULT '917721926290',
  is_contact_form_active BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. EDUCATION
CREATE TABLE public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qualification TEXT NOT NULL,
  institution_name TEXT NOT NULL,
  course_stream TEXT,
  board_university TEXT,
  start_year INT NOT NULL DEFAULT 2020,
  completion_year INT NOT NULL DEFAULT 2024,
  grade_percentage_cgpa TEXT,
  location TEXT,
  description TEXT,
  supporting_document_url TEXT,
  institution_logo_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TECHNICAL SKILLS
CREATE TABLE public.technical_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Data Analytics',
  proficiency_level TEXT NOT NULL DEFAULT 'Intermediate',
  proficiency_percentage INT DEFAULT 70,
  duration_experience TEXT,
  description TEXT,
  related_project_title TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SOFT SKILLS
CREATE TABLE public.soft_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  real_life_evidence TEXT,
  associated_achievement TEXT,
  image_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PROJECTS
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  detailed_description TEXT,
  category TEXT NOT NULL DEFAULT 'Data Analytics',
  problem_statement TEXT,
  objectives TEXT,
  technologies_used TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  tools_frameworks TEXT[] DEFAULT ARRAY[]::TEXT[],
  key_features TEXT[] DEFAULT ARRAY[]::TEXT[],
  thumbnail_url TEXT,
  screenshots TEXT[] DEFAULT ARRAY[]::TEXT[],
  github_url TEXT,
  live_demo_url TEXT,
  start_date TEXT,
  completion_date TEXT,
  status TEXT DEFAULT 'Completed',
  key_learnings TEXT,
  future_improvements TEXT,
  documentation_url TEXT,
  display_order INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. CERTIFICATIONS
CREATE TABLE public.certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuing_organization TEXT NOT NULL DEFAULT '',
  issue_date TEXT,
  expiry_date TEXT,
  credential_id TEXT,
  credential_url TEXT,
  description TEXT,
  skills_covered TEXT[] DEFAULT ARRAY[]::TEXT[],
  certificate_image_url TEXT,
  certificate_pdf_url TEXT,
  category TEXT DEFAULT 'General',
  display_order INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ACHIEVEMENTS
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Academic',
  event_name TEXT,
  organizer TEXT,
  achievement_date TEXT,
  rank_position TEXT,
  description TEXT NOT NULL DEFAULT '',
  evidence_url TEXT,
  image_url TEXT,
  display_order INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. EXPERIENCES
CREATE TABLE public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Internship',
  start_date TEXT NOT NULL DEFAULT '',
  end_date TEXT,
  is_current BOOLEAN DEFAULT FALSE,
  location TEXT,
  location_type TEXT DEFAULT 'On-site',
  description TEXT NOT NULL DEFAULT '',
  responsibilities TEXT[] DEFAULT ARRAY[]::TEXT[],
  skills_used TEXT[] DEFAULT ARRAY[]::TEXT[],
  achievements TEXT[] DEFAULT ARRAY[]::TEXT[],
  company_logo_url TEXT,
  offer_letter_url TEXT,
  certificate_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. RESEARCH PUBLICATIONS
CREATE TABLE public.research_publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  authors TEXT[] DEFAULT ARRAY[]::TEXT[],
  publication_venue TEXT,
  publication_date TEXT,
  abstract TEXT,
  keywords TEXT[] DEFAULT ARRAY[]::TEXT[],
  doi TEXT,
  publication_url TEXT,
  pdf_url TEXT,
  status TEXT DEFAULT 'Published',
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. COMMUNICATION JOURNEY
CREATE TABLE public.communication_journey (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  milestone_title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  date_achieved TEXT,
  evidence TEXT,
  image_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. EVENTS
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL,
  event_type TEXT NOT NULL DEFAULT 'Workshop',
  organizer TEXT,
  event_date TEXT NOT NULL DEFAULT '',
  event_end_date TEXT,
  location TEXT,
  description TEXT,
  role TEXT,
  outcome TEXT,
  certificate_url TEXT,
  image_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. GALLERY MEDIA
CREATE TABLE public.gallery_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image',
  media_url TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT,
  caption TEXT,
  category TEXT DEFAULT 'General',
  event_name TEXT,
  date_captured TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. CAREER GOALS
CREATE TABLE public.career_goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_title TEXT NOT NULL,
  timeline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  required_skills TEXT[] DEFAULT ARRAY[]::TEXT[],
  action_plan TEXT[] DEFAULT ARRAY[]::TEXT[],
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. RESUMES
CREATE TABLE public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  version TEXT,
  file_url TEXT NOT NULL DEFAULT '',
  file_type TEXT DEFAULT 'pdf',
  target_role TEXT,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  is_primary BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. SOCIAL LINKS
CREATE TABLE public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  url TEXT NOT NULL DEFAULT '',
  display_label TEXT,
  icon_name TEXT,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. CONTACT MESSAGES
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. MEDIA ASSETS
CREATE TABLE public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL DEFAULT 'image/jpeg',
  file_size BIGINT DEFAULT 0,
  caption TEXT,
  category TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================================
-- STEP 3: ENABLE ROW LEVEL SECURITY (RLS)
-- =========================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technical_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.soft_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_journey ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- =========================================================================
-- STEP 4: RLS POLICIES — Allow anon key to read & write everything
-- (Portfolio site — no sensitive financial data, anon access is intentional)
-- =========================================================================
CREATE POLICY "anon_all_profiles"            ON public.profiles            FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_settings"            ON public.website_settings    FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_education"           ON public.education           FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_technical_skills"    ON public.technical_skills    FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_soft_skills"         ON public.soft_skills         FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_projects"            ON public.projects            FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_certifications"      ON public.certifications      FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_achievements"        ON public.achievements        FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_experiences"         ON public.experiences         FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_research"            ON public.research_publications FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_communication"       ON public.communication_journey FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_events"              ON public.events              FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_gallery"             ON public.gallery_media       FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_career_goals"        ON public.career_goals        FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_resumes"             ON public.resumes             FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_social_links"        ON public.social_links        FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_contact_messages"    ON public.contact_messages    FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all_media_assets"        ON public.media_assets        FOR ALL TO anon USING (true) WITH CHECK (true);

-- =========================================================================
-- STEP 5: SEED DATA — Mohammad Bilal's Real Information
-- =========================================================================

-- ✅ Profile
INSERT INTO public.profiles (
  id, full_name, headline, short_intro, bio,
  email, phone, location,
  desired_roles, rotating_headlines, primary_technical_skills
) VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Mohammad Bilal',
  'Aspiring Data Analyst | Final-Year BCA Student (MET BKC, SPPU)',
  'Final-year BCA student passionate about data analytics and business intelligence, currently based in Nashik, Maharashtra.',
  'I am Mohammad Bilal, a final-year Bachelor of Computer Applications (BCA) student at MET Bhujbal Knowledge City, affiliated with Savitribai Phule Pune University. I am passionate about Data Analytics, Business Intelligence and technology-driven problem-solving. I have developed practical knowledge of Microsoft Excel, SQL, Power BI, Tableau and Python. Through my internship experiences, I gained exposure to customer data management, raw data analysis, report preparation, operational support and professional communication. Beyond technical learning, I actively focus on improving my communication, English-speaking abilities, public speaking and interpersonal skills. I believe in continuous learning, practical experience and transforming knowledge into meaningful outcomes. I am currently seeking opportunities as a Data Analyst, Business Analyst or MIS Executive where I can contribute, learn and grow professionally.',
  'khanbilal786092@gmail.com',
  '+91 7721926290',
  'Nashik, Maharashtra, India',
  ARRAY['Data Analyst', 'Business Analyst', 'MIS Executive'],
  ARRAY['Aspiring Data Analyst', 'BCA Final Year Student', 'Business Intelligence Enthusiast', 'Data Enthusiast', 'Problem Solver'],
  ARRAY['Microsoft Excel', 'SQL', 'Power BI', 'Tableau', 'Python']
) ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  headline = EXCLUDED.headline,
  bio = EXCLUDED.bio,
  email = EXCLUDED.email,
  updated_at = NOW();

-- ✅ Website Settings
INSERT INTO public.website_settings (
  id, website_title, website_description, seo_keywords,
  contact_email, contact_phone, whatsapp_number
) VALUES (
  'current',
  'Mohammad Bilal — Data Analyst Portfolio',
  'Official professional portfolio of Mohammad Bilal — Aspiring Data Analyst, BCA final-year student at MET Bhujbal Knowledge City, Nashik. Skilled in SQL, Power BI, Tableau, Python and Advanced Excel.',
  ARRAY['Mohammad Bilal', 'Data Analyst', 'Business Analyst', 'MIS Executive', 'BCA Student', 'Power BI', 'SQL', 'Nashik', 'Maharashtra', 'MET Bhujbal'],
  'khanbilal786092@gmail.com',
  '+91 7721926290',
  '917721926290'
) ON CONFLICT (id) DO UPDATE SET
  website_title = EXCLUDED.website_title,
  updated_at = NOW();

-- ✅ Education
INSERT INTO public.education (qualification, institution_name, course_stream, board_university, start_year, completion_year, grade_percentage_cgpa, location, display_order) VALUES
('BCA (Bachelor of Computer Applications)', 'MET Bhujbal Knowledge City', 'Computer Applications', 'Savitribai Phule Pune University (SPPU)', 2023, 2026, '8.50 CGPA (Current)', 'Nashik, Maharashtra', 1),
('12th (HSC)', 'National Junior College', 'Science', 'Maharashtra State Board', 2022, 2023, '77.33%', 'Nashik, Maharashtra', 2),
('10th (SSC)', 'Badi Dargah High School', 'General', 'Maharashtra State Board', 2020, 2022, '77%', 'Nashik, Maharashtra', 3);

-- ✅ Technical Skills
INSERT INTO public.technical_skills (skill_name, category, proficiency_level, proficiency_percentage, display_order) VALUES
('Microsoft Excel',  'Data Analytics',      'Proficient',    85, 1),
('SQL',              'Data Analytics',      'Intermediate',  65, 2),
('Power BI',         'Data Visualization',  'Intermediate',  65, 3),
('Tableau',          'Data Visualization',  'Intermediate',  60, 4),
('Python',           'Programming',         'Intermediate',  60, 5);

-- ✅ Soft Skills
INSERT INTO public.soft_skills (title, description, real_life_evidence, display_order) VALUES
('Communication',
 'Actively developing communication and English-speaking skills through consistent practice and real-world application.',
 'Participated in Book Talk Competition and secured First Rank. Regular customer interaction during Chanakya Career Point internship.',
 1),
('Data-Driven Thinking',
 'Habit of analyzing information before making decisions, developed through data analysis work during internships.',
 'Prepared raw data analysis and reports at Chanakya Career Point internship.',
 2),
('Adaptability',
 'Quickly adapted to new work environments and tools during internship experiences across different organizations.',
 'Completed internships at two different organizations with different work cultures and responsibilities.',
 3),
('Continuous Learning',
 'Consistently pursuing new skills and certifications alongside academic studies.',
 'Earned 20+ certificates while maintaining 8.50 CGPA in BCA.',
 4);

-- ✅ Experiences
INSERT INTO public.experiences (job_title, company_name, employment_type, start_date, end_date, is_current, location, location_type, description, responsibilities, display_order) VALUES
('Data Analyst Intern',
 'Chanakya Career Point',
 'Internship',
 'March 2026', 'September 2026', false,
 'Nashik, Maharashtra', 'On-site',
 'On-site internship focused on customer data management, raw data analysis and report preparation.',
 ARRAY['Customer data management and maintenance', 'Raw data analysis and report preparation', 'Managerial assistance and operational support', 'Customer interaction and professional communication'],
 1),
('AI Data Analyst Intern',
 'InAmigos Foundation',
 'Internship',
 '2025', '2025', false,
 'Remote', 'Remote',
 '15-day intensive internship as AI Data Analyst at InAmigos Foundation.',
 ARRAY['AI Data Analyst designation', 'Data analysis tasks during the program'],
 2);

-- ✅ Achievements
INSERT INTO public.achievements (title, category, event_name, achievement_date, rank_position, description, is_featured, display_order) VALUES
('First Rank — Book Talk Competition',
 'Academic',
 'Book Talk Competition',
 '2024',
 '1st Rank',
 'Secured First Rank in the Book Talk Competition, demonstrating strong communication, reading comprehension and public speaking skills.',
 true, 1);

-- ✅ Social Links
INSERT INTO public.social_links (platform, url, display_label, icon_name, display_order, is_active) VALUES
('LinkedIn',  'https://www.linkedin.com/in/mohammad-bilal-naimoddin-khan-52540130b', 'LinkedIn Profile', 'Linkedin',       1, true),
('Email',     'mailto:khanbilal786092@gmail.com',                                   'Send Email',       'Mail',           2, true),
('WhatsApp',  'https://wa.me/917721926290',                                          'WhatsApp Chat',    'MessageCircle',  3, true);

-- ✅ Career Goals
INSERT INTO public.career_goals (role_title, timeline, description, required_skills, display_order) VALUES
('Data Analyst',
 '0–2 years',
 'Start career as a Data Analyst — working with real datasets, building dashboards and generating business insights.',
 ARRAY['SQL', 'Power BI', 'Python', 'Excel', 'Data Storytelling'],
 1),
('Business Analyst / MIS Executive',
 '2–4 years',
 'Grow into a Business Analyst or MIS Executive role — bridging data insights with business decision-making.',
 ARRAY['Business Intelligence', 'Stakeholder Communication', 'Reporting', 'Data Strategy'],
 2);

-- ✅ Certifications (Add your real ones here — replace placeholders)
INSERT INTO public.certifications (title, issuing_organization, issue_date, description, category, display_order, is_featured, is_published) VALUES
('Microsoft Excel Advanced', 'Microsoft / Coursera', '2024', 'Advanced Excel skills including Pivot Tables, VLOOKUP, Power Query and data visualization.', 'Data Analytics', 1, true, true),
('SQL for Data Analysis',    'Google / Coursera',    '2024', 'Structured Query Language for data querying, joining tables and aggregating results.',       'Data Analytics', 2, true, true),
('Power BI Fundamentals',    'Microsoft Learn',      '2024', 'Building interactive dashboards and reports with Power BI Desktop and Power Query.',          'Data Visualization', 3, false, true);

-- ✅ Communication Journey
INSERT INTO public.communication_journey (milestone_title, description, date_achieved, display_order) VALUES
('Started English-Speaking Practice',
 'Began daily discipline to improve spoken English communication for professional settings.',
 '2022',
 1),
('Won Book Talk Competition — 1st Rank',
 'Demonstrated public speaking, reading comprehension, and presentation skills by winning first place.',
 '2024',
 2),
('Customer Communication — Chanakya Career Point Internship',
 'Developed professional communication by regularly interacting with customers and senior staff.',
 '2026',
 3);

-- ✅ Events
INSERT INTO public.events (event_name, event_type, organizer, event_date, location, description, role, display_order) VALUES
('Book Talk Competition',
 'Academic Competition',
 'MET Bhujbal Knowledge City',
 '2024',
 'Nashik, Maharashtra',
 'Inter-college competition testing communication, comprehension, and public speaking skills.',
 'Participant (1st Rank)',
 1),
('Data Analytics Workshop',
 'Workshop',
 'College Department',
 '2024',
 'Nashik, Maharashtra',
 'Hands-on workshop covering data analysis tools and techniques.',
 'Participant',
 2);

-- =========================================================================
-- STEP 6: STORAGE BUCKET SETUP
-- Run these lines SEPARATELY in SQL Editor after enabling Storage in your project:
-- =========================================================================
-- INSERT INTO storage.buckets (id, name, public)
--   VALUES ('portfolio-assets', 'portfolio-assets', true)
--   ON CONFLICT DO NOTHING;
--
-- CREATE POLICY "Public read portfolio assets"
--   ON storage.objects FOR SELECT
--   USING (bucket_id = 'portfolio-assets');
--
-- CREATE POLICY "Anon upload portfolio assets"
--   ON storage.objects FOR INSERT TO anon
--   WITH CHECK (bucket_id = 'portfolio-assets');
--
-- CREATE POLICY "Anon update portfolio assets"
--   ON storage.objects FOR UPDATE TO anon
--   USING (bucket_id = 'portfolio-assets');
--
-- CREATE POLICY "Anon delete portfolio assets"
--   ON storage.objects FOR DELETE TO anon
--   USING (bucket_id = 'portfolio-assets');

-- =========================================================================
-- ✅ DONE! All 18 tables created with RLS + your real data inserted.
-- Now add your Supabase keys to .env.local:
--   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
--   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
--   SUPABASE_SERVICE_ROLE_KEY=eyJ...
-- =========================================================================
