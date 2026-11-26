import {
  Profile,
  WebsiteSettings,
  EducationRecord,
  TechnicalSkill,
  SoftSkill,
  Project,
  Certification,
  Achievement,
  Experience,
  ResearchPublication,
  CommunicationMilestone,
  EventItem,
  GalleryMedia,
  CareerGoal,
  ResumeDocument,
  SocialLink,
  ContactMessage,
  MediaAsset
} from '@/types/database';

export const initialProfile: Profile = {
  id: '00000000-0000-0000-0000-000000000001',
  full_name: 'Mohammad Bilal',
  headline: 'Aspiring Data Analyst | Final-Year BCA Student (MET BKC, SPPU)',
  short_intro: 'Final-year BCA student at MET Bhujbal Knowledge City (SPPU) passionate about Data Analytics, Business Intelligence, and technology-driven problem-solving. Skilled in Microsoft Excel, SQL, Power BI, Tableau, and Python.',
  bio: 'I am Mohammad Bilal, a final-year Bachelor of Computer Applications (BCA) student at MET Bhujbal Knowledge City, affiliated with Savitribai Phule Pune University. I am passionate about Data Analytics, Business Intelligence and technology-driven problem-solving. I have developed practical knowledge of Microsoft Excel, SQL, Power BI, Tableau and Python. Through my internship experiences, I gained exposure to customer data management, raw data analysis, report preparation, operational support and professional communication. Beyond technical learning, I actively focus on improving my communication, English-speaking abilities, public speaking and interpersonal skills. I believe in continuous learning, practical experience and transforming knowledge into meaningful outcomes. I am currently seeking opportunities as a Data Analyst, Business Analyst or MIS Executive where I can contribute, learn and grow professionally.',
  personal_introduction: 'Final-year BCA student from Nashik, Maharashtra, combining analytical tools with practical internship experience and active communication growth.',
  career_interests: 'Data Analytics, Business Intelligence, MIS Reporting, Business Analysis, SQL Querying, and Dashboard Design.',
  professional_philosophy: 'I believe in continuous learning, practical experience, and transforming knowledge into meaningful outcomes.',
  personal_strengths: 'Raw data analysis, report preparation, customer interaction, English-speaking & public speaking, and structured problem-solving.',
  learning_mindset: 'Actively improving technical analytics skills alongside communication, public speaking, and interpersonal abilities every day.',
  future_ambitions: 'To contribute, learn, and grow professionally as a Data Analyst, Business Analyst, or MIS Executive.',
  profile_photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
  email: 'khanbilal786092@gmail.com',
  phone: '+91 7721926290',
  location: 'Nashik, Maharashtra, India',
  desired_roles: ['Data Analyst', 'Business Analyst', 'MIS Executive'],
  rotating_headlines: [
    'Aspiring Data Analyst',
    'Data Analyst',
    'Business Analyst',
    'MIS Executive',
    'Final-Year BCA Student'
  ],
  primary_technical_skills: ['Microsoft Excel', 'SQL', 'Power BI', 'Tableau', 'Python'],
  updated_at: new Date().toISOString()
};

export const initialSettings: WebsiteSettings = {
  id: 'current',
  website_title: 'Mohammad Bilal — Aspiring Data Analyst | Portfolio',
  website_description: 'Official portfolio of Mohammad Bilal, final-year BCA student at MET Bhujbal Knowledge City (SPPU), Nashik. Seeking Data Analyst, Business Analyst, and MIS Executive roles.',
  seo_keywords: ['Mohammad Bilal', 'Mohammad Bilal Nashik', 'Data Analyst', 'Business Analyst', 'MIS Executive', 'BCA MET BKC SPPU', 'SQL', 'Power BI', 'Excel', 'Tableau', 'Python'],
  footer_text: 'Aspiring Data Analyst | Final-Year BCA Student at MET Bhujbal Knowledge City (SPPU), Nashik.',
  copyright_text: '© Mohammad Bilal. All rights reserved.',
  contact_email: 'khanbilal786092@gmail.com',
  contact_phone: '+91 7721926290',
  whatsapp_number: '+917721926290',
  is_contact_form_active: true,
  updated_at: new Date().toISOString()
};

export const initialEducation: EducationRecord[] = [
  {
    id: 'edu-1',
    qualification: 'Bachelor of Computer Applications (BCA)',
    institution_name: 'MET Bhujbal Knowledge City',
    course_stream: 'Computer Applications & Data Fundamentals',
    board_university: 'Savitribai Phule Pune University (SPPU)',
    start_year: 2023,
    completion_year: 2026,
    grade_percentage_cgpa: '8.50 / 10 CGPA',
    location: 'Nashik, Maharashtra, India',
    description: 'Final-year BCA student developing practical knowledge in Data Analytics, Business Intelligence, SQL, Excel, Power BI, Tableau, and Python.',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'edu-2',
    qualification: '12th (Higher Secondary Certificate)',
    institution_name: 'National Junior College',
    course_stream: 'Higher Secondary',
    board_university: 'Maharashtra State Board',
    start_year: 2021,
    completion_year: 2023,
    grade_percentage_cgpa: '77.33%',
    location: 'Nashik, Maharashtra, India',
    description: 'Completed Higher Secondary education with strong academic discipline.',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'edu-3',
    qualification: '10th (Secondary School Certificate)',
    institution_name: 'Badi Dargah High School',
    course_stream: 'Secondary School',
    board_university: 'Maharashtra State Board',
    start_year: 2020,
    completion_year: 2021,
    grade_percentage_cgpa: '77%',
    location: 'Nashik, Maharashtra, India',
    description: 'Completed Secondary School education with consistent academic performance.',
    display_order: 3,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialSkills: TechnicalSkill[] = [
  {
    id: 'skill-1',
    skill_name: 'Microsoft Excel',
    category: 'Microsoft Excel',
    proficiency_level: 'Proficient',
    proficiency_percentage: 85,
    description: 'Data cleaning, Pivot Tables, formulas, raw data organization, and structured report preparation.',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-2',
    skill_name: 'SQL',
    category: 'SQL and Databases',
    proficiency_level: 'Intermediate',
    proficiency_percentage: 80,
    description: 'Relational database querying, filtering, joins, aggregations, and data extraction.',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-3',
    skill_name: 'Power BI',
    category: 'Power BI',
    proficiency_level: 'Intermediate',
    proficiency_percentage: 80,
    description: 'Interactive dashboards, data modeling, visual reporting, and business KPI tracking.',
    display_order: 3,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-4',
    skill_name: 'Tableau',
    category: 'Tableau',
    proficiency_level: 'Intermediate',
    proficiency_percentage: 75,
    description: 'Visual analytics, charts, interactive filters, and data storytelling.',
    display_order: 4,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-5',
    skill_name: 'Python',
    category: 'Python',
    proficiency_level: 'Intermediate',
    proficiency_percentage: 75,
    description: 'Practical Python for data handling, basic analysis, and automation.',
    display_order: 5,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialSoftSkills: SoftSkill[] = [
  {
    id: 'soft-1',
    title: 'Public Speaking & Presentation',
    description: 'Clear and confident stage presentation, structured articulation, and audience engagement.',
    real_life_evidence: 'Secured First Rank in the Book Talk Competition at MET Bhujbal Knowledge City.',
    associated_achievement: 'First Rank — Book Talk Competition',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'soft-2',
    title: 'Customer Interaction & Communication',
    description: 'Professional communication, active listening, and clear reporting in business environments.',
    real_life_evidence: 'Handled customer interaction, customer data management, and managerial assistance during on-site internship at Chanakya Career Point.',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'soft-3',
    title: 'Raw Data Analysis & Reporting',
    description: 'Attention to detail when organizing raw records into clear, accurate summaries.',
    real_life_evidence: 'Prepared structured analytical reports and assisted management with operational data.',
    display_order: 3,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'soft-4',
    title: 'Continuous Learning & English Fluency',
    description: 'Dedicated to continuous self-improvement in both technical analytics and spoken English.',
    real_life_evidence: 'Actively building English-speaking fluency, interpersonal skills, and practical analytics knowledge.',
    display_order: 4,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialProjects: Project[] = [];

export const initialCertifications: Certification[] = [];

export const initialAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'First Rank — Book Talk Competition',
    category: 'Public Speaking & Academic Competition',
    awarding_organisation: 'MET Bhujbal Knowledge City',
    event_name: 'Book Talk Competition',
    date: 'Academic Achievement',
    description: 'Secured First Rank in the Book Talk Competition, demonstrating strong public speaking, comprehension, and presentation skills.',
    recognition_details: 'First Rank Recognition',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialExperiences: Experience[] = [
  {
    id: 'exp-1',
    organisation: 'Chanakya Career Point',
    designation: 'On-site Intern',
    employment_type: 'Internship',
    start_date: 'March 2026',
    end_date: 'September 2026',
    is_current: false,
    responsibilities: '• Customer data management.\n• Raw data analysis and report preparation.\n• Managerial assistance.\n• Customer interaction and professional communication.',
    skills_developed: ['Customer Data Management', 'Raw Data Analysis', 'Report Preparation', 'Managerial Assistance', 'Professional Communication'],
    major_contributions: 'Managed customer records, analyzed raw operational data, prepared structured reports, and supported daily managerial operations.',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp-2',
    organisation: 'InAmigos Foundation',
    designation: 'AI Data Analyst Intern',
    employment_type: 'Internship',
    start_date: '15 Days',
    end_date: 'Completed',
    is_current: false,
    responsibilities: '• Internship designation: AI Data Analyst.\n• Detailed responsibilities to be added when confirmed.',
    skills_developed: ['Data Analysis', 'AI Tools', 'Reporting'],
    major_contributions: 'Completed 15-day AI Data Analyst internship with InAmigos Foundation.',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialResearch: ResearchPublication[] = [];

export const initialCommunication: CommunicationMilestone[] = [
  {
    id: 'comm-1',
    milestone_title: 'First Rank — Book Talk Competition',
    milestone_type: 'Public Speaking',
    event_name: 'Book Talk Competition',
    date: 'Academic Milestone',
    description: 'Achieved First Rank in the Book Talk Competition by presenting ideas clearly, engagingly, and confidently.',
    key_learning: 'Structured preparation and clear articulation make any presentation impactful.',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'comm-2',
    milestone_title: 'English Speaking & Interpersonal Skills Growth',
    milestone_type: 'English Journey',
    event_name: 'Continuous Self-Development & Internship Interaction',
    date: 'Ongoing',
    description: 'Actively focusing on improving English-speaking fluency, public speaking confidence, and professional customer interaction through daily practice and on-site internship experience.',
    key_learning: 'Consistent speaking practice and real-world customer interaction build strong professional confidence.',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialEvents: EventItem[] = [];

export const initialGallery: GalleryMedia[] = [];

export const initialCareerGoals: CareerGoal[] = [
  {
    id: 'goal-1',
    category: 'Desired Job Roles',
    title: 'Data Analyst',
    description: 'Seeking an entry-level Data Analyst role to apply SQL, Excel, Power BI, Tableau, and Python skills to real-world business problems.',
    target_timeline: 'Immediate',
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'goal-2',
    category: 'Desired Job Roles',
    title: 'Business Analyst / MIS Executive',
    description: 'Contributing to raw data analysis, structured report preparation, and operational support for business teams.',
    target_timeline: 'Immediate',
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialResumes: ResumeDocument[] = [];

export const initialSocialLinks: SocialLink[] = [
  {
    id: 'soc-1',
    platform: 'LinkedIn',
    custom_label: 'LinkedIn Profile',
    url: 'https://www.linkedin.com/in/mohammad-bilal-naimoddin-khan-52540130b',
    icon: 'linkedin',
    display_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'soc-2',
    platform: 'Email',
    custom_label: 'Direct Email',
    url: 'mailto:khanbilal786092@gmail.com',
    icon: 'mail',
    display_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'soc-3',
    platform: 'WhatsApp',
    custom_label: 'WhatsApp Contact',
    url: 'https://wa.me/917721926290',
    icon: 'message-square',
    display_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const initialMessages: ContactMessage[] = [];
export const initialMediaAssets: MediaAsset[] = [];

