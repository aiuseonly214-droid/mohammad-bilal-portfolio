-- =========================================================================
-- MOHAMMAD BILAL PORTFOLIO — COMPLETE SUPABASE SETUP (FIXED & MATCHED TO APP)
-- ✅ Matches src/types/database.ts 100% (fixes client-side exception)
-- ✅ Run this ENTIRE file in: Supabase Dashboard → SQL Editor → New Query
-- =========================================================================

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
-- STEP 2: CREATE TABLES (Exact match to src/types/database.ts)
-- =========================================================================

-- 1. Profiles Table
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

-- 2. Website Settings Table
CREATE TABLE public.website_settings (
  id TEXT PRIMARY KEY DEFAULT 'current',
  website_title TEXT NOT NULL DEFAULT 'Mohammad Bilal — Portfolio',
  website_description TEXT NOT NULL DEFAULT 'Official portfolio of Mohammad Bilal — Aspiring Data Analyst.',
  seo_keywords TEXT[] DEFAULT ARRAY['Mohammad Bilal', 'Data Analyst', 'Portfolio', 'SQL', 'Power BI'],
  favicon_url TEXT,
  footer_text TEXT DEFAULT 'Mohammad Bilal — Aspiring Data Analyst',
  copyright_text TEXT DEFAULT '© Mohammad Bilal. All rights reserved.',
  contact_email TEXT DEFAULT 'khanbilal786092@gmail.com',
  contact_phone TEXT DEFAULT '+91 7721926290',
  whatsapp_number TEXT DEFAULT '917721926290',
  is_contact_form_active BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Academic Profile (Education)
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

-- 4. Technical Skills
CREATE TABLE public.technical_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Data Analytics',
  proficiency_level TEXT NOT NULL DEFAULT 'Intermediate',
  proficiency_percentage INT DEFAULT 80,
  duration_experience TEXT,
  description TEXT,
  related_project_title TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Soft Skills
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

-- 6. Projects Portfolio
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

-- 7. Certifications
CREATE TABLE public.certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuing_organisation TEXT NOT NULL DEFAULT '',
  issue_date TEXT NOT NULL DEFAULT '',
  expiry_date TEXT,
  credential_id TEXT,
  verification_url TEXT,
  certificate_pdf_url TEXT,
  certificate_image_url TEXT,
  description TEXT,
  category TEXT DEFAULT 'General',
  display_order INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Achievements & Awards
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Academic',
  awarding_organisation TEXT NOT NULL DEFAULT '',
  event_name TEXT,
  date TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  recognition_details TEXT,
  photo_url TEXT,
  document_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Professional Experience & Internships
CREATE TABLE public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation TEXT NOT NULL,
  designation TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Internship',
  start_date TEXT NOT NULL DEFAULT '',
  end_date TEXT,
  is_current BOOLEAN DEFAULT FALSE,
  responsibilities TEXT NOT NULL DEFAULT '',
  skills_developed TEXT[] DEFAULT ARRAY[]::TEXT[],
  major_contributions TEXT,
  supporting_certificate_url TEXT,
  organisation_logo_url TEXT,
  related_photos TEXT[] DEFAULT ARRAY[]::TEXT[],
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Research & Publications
CREATE TABLE public.research_publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  abstract TEXT,
  research_area TEXT,
  authors TEXT[] DEFAULT ARRAY['Mohammad Bilal'],
  publication_or_conference TEXT NOT NULL DEFAULT '',
  submission_status TEXT NOT NULL DEFAULT 'Published',
  publication_date TEXT,
  doi_or_url TEXT,
  paper_pdf_url TEXT,
  supporting_images TEXT[] DEFAULT ARRAY[]::TEXT[],
  description TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Communication & Public Speaking Journey
CREATE TABLE public.communication_journey (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  milestone_title TEXT NOT NULL,
  milestone_type TEXT NOT NULL DEFAULT 'Public Speaking',
  event_name TEXT,
  date TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  key_learning TEXT,
  media_url TEXT,
  media_type TEXT DEFAULT 'image',
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Workshops, Events & Activities
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Workshop',
  organisation TEXT,
  date TEXT NOT NULL DEFAULT '',
  venue TEXT,
  description TEXT NOT NULL DEFAULT '',
  participation_type TEXT NOT NULL DEFAULT 'Participant',
  photo_urls TEXT[] DEFAULT ARRAY[]::TEXT[],
  video_url TEXT,
  supporting_doc_url TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Photo & Video Gallery
CREATE TABLE public.gallery_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image',
  media_url TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT,
  event_category TEXT NOT NULL DEFAULT 'General',
  caption TEXT,
  description TEXT,
  upload_date TEXT NOT NULL DEFAULT '',
  is_featured BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Career Goals & Aspirations
CREATE TABLE public.career_goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL DEFAULT 'Desired Job Roles',
  title TEXT NOT NULL,
  description TEXT,
  target_timeline TEXT,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. Resumes / CVs
CREATE TABLE public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  target_role TEXT NOT NULL DEFAULT '',
  description TEXT,
  file_url TEXT NOT NULL DEFAULT '',
  file_size TEXT,
  upload_date TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. Dynamic Social Media Links
CREATE TABLE public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  custom_label TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT 'link',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. Inbound Contact Messages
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

-- 18. Media Asset Library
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
-- STEP 3: ENABLE ROW LEVEL SECURITY (RLS) + ANON ACCESS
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
-- STEP 4: SEED DATA — Mohammad Bilal's Real Information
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
('Microsoft Excel',  'Microsoft Excel',  'Proficient',    85, 1),
('SQL',              'SQL and Databases','Intermediate',  65, 2),
('Power BI',         'Power BI',         'Intermediate',  65, 3),
('Tableau',          'Tableau',          'Intermediate',  60, 4),
('Python',           'Python',           'Intermediate',  60, 5);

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

-- ✅ Experiences (exact columns: organisation, designation, responsibilities TEXT, skills_developed TEXT[])
INSERT INTO public.experiences (organisation, designation, employment_type, start_date, end_date, is_current, responsibilities, skills_developed, major_contributions, display_order) VALUES
('Chanakya Career Point',
 'Data Analyst Intern',
 'Internship',
 'March 2026', 'September 2026', false,
 '• Customer data management and maintenance
• Raw data analysis and report preparation
• Managerial assistance and operational support
• Customer interaction and professional communication',
 ARRAY['Data Analysis', 'Excel', 'Reporting', 'Customer Communication'],
 'On-site internship focused on customer data management, raw data analysis and report preparation.',
 1),
('InAmigos Foundation',
 'AI Data Analyst Intern',
 'Internship',
 '2025', '2025', false,
 '• AI Data Analyst designation
• Data analysis tasks during the 15-day intensive program',
 ARRAY['AI Data Analysis', 'Data Analytics'],
 'Completed 15-day intensive AI Data Analyst internship.',
 2);

-- ✅ Achievements (exact columns: awarding_organisation, date, recognition_details)
INSERT INTO public.achievements (title, category, awarding_organisation, event_name, date, description, recognition_details, display_order) VALUES
('First Rank — Book Talk Competition',
 'Academic',
 'MET Bhujbal Knowledge City',
 'Book Talk Competition',
 '2024',
 'Secured First Rank in the Book Talk Competition, demonstrating strong communication, reading comprehension and public speaking skills.',
 '1st Rank',
 1);

-- ✅ Social Links (exact columns: custom_label, icon)
INSERT INTO public.social_links (platform, custom_label, url, icon, display_order, is_active) VALUES
('LinkedIn', 'LinkedIn Profile', 'https://www.linkedin.com/in/mohammad-bilal-naimoddin-khan-52540130b', 'linkedin', 1, true),
('Email',    'Send Email',       'mailto:khanbilal786092@gmail.com',                                   'mail',     2, true),
('WhatsApp', 'WhatsApp Chat',    'https://wa.me/917721926290',                                          'message-square', 3, true);

-- ✅ Career Goals (exact columns: category, title, target_timeline)
INSERT INTO public.career_goals (category, title, description, target_timeline, display_order) VALUES
('Desired Job Roles',
 'Data Analyst',
 'Start career as a Data Analyst — working with real datasets, building dashboards and generating business insights using SQL, Power BI, Python and Excel.',
 '0–2 years',
 1),
('Future Goals',
 'Business Analyst / MIS Executive',
 'Grow into a Business Analyst or MIS Executive role — bridging data insights with business decision-making.',
 '2–4 years',
 2);

-- ✅ Certifications (exact columns: issuing_organisation, verification_url)
INSERT INTO public.certifications (title, issuing_organisation, issue_date, description, category, display_order, is_featured, is_published) VALUES
('Microsoft Excel Advanced', 'Microsoft / Coursera', '2024', 'Advanced Excel skills including Pivot Tables, VLOOKUP, Power Query and data visualization.', 'Data Analytics', 1, true, true),
('SQL for Data Analysis',    'Google / Coursera',    '2024', 'Structured Query Language for data querying, joining tables and aggregating results.',       'Data Analytics', 2, true, true),
('Power BI Fundamentals',    'Microsoft Learn',      '2024', 'Building interactive dashboards and reports with Power BI Desktop and Power Query.',          'Business Intelligence', 3, false, true);

-- ✅ Communication Journey (exact columns: milestone_type, date)
INSERT INTO public.communication_journey (milestone_title, milestone_type, event_name, date, description, display_order) VALUES
('Started English-Speaking Practice',
 'English Journey',
 'Self-Development',
 '2022',
 'Began daily discipline to improve spoken English communication for professional settings.',
 1),
('Won Book Talk Competition — 1st Rank',
 'Public Speaking',
 'Book Talk Competition',
 '2024',
 'Demonstrated public speaking, reading comprehension, and presentation skills by winning first place.',
 2),
('Customer Communication — Chanakya Career Point Internship',
 'Presentation',
 'Chanakya Career Point',
 '2026',
 'Developed professional communication by regularly interacting with customers and senior staff.',
 3);

-- ✅ Events (exact columns: title, category, organisation, date, venue, participation_type)
INSERT INTO public.events (title, category, organisation, date, venue, description, participation_type, display_order) VALUES
('Book Talk Competition',
 'Competitions',
 'MET Bhujbal Knowledge City',
 '2024',
 'Nashik, Maharashtra',
 'Inter-college competition testing communication, comprehension, and public speaking skills.',
 'Winner',
 1),
('Data Analytics Workshop',
 'Technical Workshops',
 'Department of Computer Applications',
 '2024',
 'Nashik, Maharashtra',
 'Hands-on workshop covering data analysis tools and techniques.',
 'Participant',
 2);
