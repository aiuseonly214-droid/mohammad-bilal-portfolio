import React from 'react';
import {
  getProfile,
  getWebsiteSettings,
  getCollection
} from '@/lib/db';
import { getSiteUrl } from '@/lib/site';
import {
  EducationRecord,
  TechnicalSkill,
  Project,
  Certification,
  Achievement,
  Experience,
  ResearchPublication,
  CommunicationMilestone,
  EventItem,
  GalleryMedia,
  ResumeDocument,
  SocialLink
} from '@/types/database';

import Navbar from '@/components/public/Navbar';
import HeroSection from '@/components/public/HeroSection';
import AboutSection from '@/components/public/AboutSection';
import AcademicSection from '@/components/public/AcademicSection';
import SkillsSection from '@/components/public/SkillsSection';
import ProjectsSection from '@/components/public/ProjectsSection';
import CertificationsSection from '@/components/public/CertificationsSection';
import AchievementsSection from '@/components/public/AchievementsSection';
import ExperienceSection from '@/components/public/ExperienceSection';
import ActivitiesHubSection from '@/components/public/ActivitiesHubSection';
import ResumeSection from '@/components/public/ResumeSection';
import ContactSection from '@/components/public/ContactSection';
import Footer from '@/components/public/Footer';
import AiRecruiterChatbot from '@/components/ai/AiRecruiterChatbot';

export const revalidate = 0; // Dynamic server-rendered with database content

export default async function HomePage() {
  const [
    profile,
    settings,
    education,
    technicalSkills,
    projects,
    certifications,
    achievements,
    experiences,
    research,
    communication,
    events,
    gallery,
    resumes,
    socialLinks,
  ] = await Promise.all([
    getProfile(),
    getWebsiteSettings(),
    getCollection<EducationRecord>('education', true),
    getCollection<TechnicalSkill>('technical_skills', true),
    getCollection<Project>('projects', true),
    getCollection<Certification>('certifications', true),
    getCollection<Achievement>('achievements', true),
    getCollection<Experience>('experiences', true),
    getCollection<ResearchPublication>('research_publications', true),
    getCollection<CommunicationMilestone>('communication_journey', true),
    getCollection<EventItem>('events', true),
    getCollection<GalleryMedia>('gallery_media', true),
    getCollection<ResumeDocument>('resumes', true),
    getCollection<SocialLink>('social_links', true),
  ]);

  const stats = {
    publishedProjects: projects.length,
    publishedCertifications: certifications.length,
    totalEducation: education.length,
    totalExperiences: experiences.length,
  };

  const visibleSections = {
    projects: projects.length > 0,
    experience: experiences.length > 0,
    skills: technicalSkills.length > 0,
    certifications: certifications.length > 0,
    achievements: achievements.length > 0,
    academics: education.length > 0,
    activities: communication.length > 0 || events.length > 0 || research.length > 0 || gallery.length > 0,
    resumes: resumes.length > 0,
  };

  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${profile.full_name} — ${profile.headline}`,
        description: profile.short_intro,
        mainEntity: {
          '@id': `${siteUrl}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.full_name,
        jobTitle: profile.headline,
        description: profile.bio || profile.short_intro,
        url: siteUrl,
        image: profile.profile_photo_url,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        address: {
          '@type': 'PostalAddress',
          addressCountry: profile.location || 'India',
        },
        knowsAbout: technicalSkills.map((s) => s.skill_name),
        alumniOf: education.map((e) => ({
          '@type': 'EducationalOrganization',
          name: e.institution_name,
        })),
        hasCredential: certifications.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.title,
          recognizedBy: {
            '@type': 'Organization',
            name: c.issuing_organisation,
          },
        })),
        sameAs: socialLinks
          .map((s) => s.url)
          .filter((u) => u && u.startsWith('http')),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: settings?.website_title || `${profile.full_name} Portfolio`,
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Schema.org JSON-LD for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* 1. Header with 1-Click Instant Resume Download Modal */}
      <Navbar
        socialLinks={socialLinks}
        resumes={resumes}
        visibleSections={visibleSections}
      />

      <main className="flex-grow">
        {/* A. Hero Landing (Punchy headline, live DB stats, 1-click resume trigger) */}
        <HeroSection
          profile={profile}
          socialLinks={socialLinks}
          stats={{
            publishedProjects: stats.publishedProjects,
            publishedCertifications: stats.publishedCertifications,
            totalEducation: stats.totalEducation,
            totalExperiences: stats.totalExperiences
          }}
          resumes={resumes}
        />

        {/* B. About Me & Career Interests */}
        <AboutSection profile={profile} />

        {/* C. Projects Portfolio (Prioritized front-and-center for recruiters with impact metrics) */}
        <ProjectsSection projects={projects} />

        {/* D. Professional Experience & Internships */}
        <ExperienceSection experiences={experiences} />

        {/* E. Technical Skills (Industry-standard competency tiers without arbitrary % bars) */}
        <SkillsSection skills={technicalSkills} />

        {/* F. Certifications & Credentials */}
        <CertificationsSection certifications={certifications} />

        {/* G. Achievements & Awards */}
        <AchievementsSection achievements={achievements} />

        {/* H. Academic Background (Dual Timeline & Cards view) */}
        <AcademicSection education={education} />

        {/* I. Streamlined Activities Hub (Tabbed Speaking, Events, Research & Gallery) */}
        <ActivitiesHubSection
          publications={research}
          communication={communication}
          events={events}
          gallery={gallery}
        />

        {/* J. Tailored ATS Resumes */}
        <ResumeSection resumes={resumes} />

        {/* K. Contact & Direct Communication Channels */}
        <ContactSection profile={profile} socialLinks={socialLinks} />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        socialLinks={socialLinks}
        settings={settings}
        visibleSections={visibleSections}
      />

      {/* N. Dedicated AI Recruiter FAQ Assistant */}
      <AiRecruiterChatbot />
    </div>
  );
}
