import { NextResponse } from 'next/server';
import { getProfile, getCollection } from '@/lib/db';
import {
  EducationRecord,
  TechnicalSkill,
  Project,
  Certification,
  Achievement,
  Experience,
  SocialLink,
  ResumeDocument
} from '@/types/database';

export const revalidate = 0;

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammad-bilal-portfolio.vercel.app';
  const profile = await getProfile();
  const education = await getCollection<EducationRecord>('education', true);
  const skills = await getCollection<TechnicalSkill>('technical_skills', true);
  const projects = await getCollection<Project>('projects', true);
  const certifications = await getCollection<Certification>('certifications', true);
  const achievements = await getCollection<Achievement>('achievements', true);
  const experiences = await getCollection<Experience>('experiences', true);
  const socialLinks = await getCollection<SocialLink>('social_links', true);
  const resumes = await getCollection<ResumeDocument>('resumes', true);

  const lines: string[] = [
    `# ${profile.full_name}`,
    ``,
    `> ${profile.headline}`,
    ``,
    `## Identity & Summary`,
    `- **Full Name:** ${profile.full_name}`,
    `- **Location:** ${profile.location}`,
    `- **Official Portfolio:** ${siteUrl}`,
    `- **Desired Roles:** ${(profile.desired_roles || []).join(', ')}`,
    `- **Email:** ${profile.email}`,
    ``,
    `### About ${profile.full_name}`,
    profile.short_intro,
    ``,
    profile.bio,
    ``,
    `## Education`,
    ...education.map(
      (e) =>
        `- **${e.qualification}** — ${e.institution_name} (${e.start_year}–${e.completion_year})${e.grade_percentage_cgpa ? ` | Grade: ${e.grade_percentage_cgpa}` : ''}`
    ),
    ``,
    `## Technical Skills`,
    ...skills.map(
      (s) => `- **${s.skill_name}** (${s.category}) — ${s.proficiency_level}${s.duration_experience ? ` (${s.duration_experience})` : ''}`
    ),
    ``,
    `## Experience & Internships`,
    ...experiences.map(
      (exp) =>
        `- **${exp.designation}** at ${exp.organisation} (${exp.employment_type}, ${exp.start_date} – ${exp.is_current ? 'Present' : exp.end_date}): ${exp.major_contributions || exp.responsibilities}`
    ),
    ``,
    `## Portfolio Projects`,
    ...projects.map(
      (p) =>
        `- **${p.title}** (${p.category}): ${p.short_description} | Tech: ${(p.technologies_used || []).join(', ')} | URL: ${siteUrl}/projects/${p.slug}`
    ),
    ``,
    `## Certifications`,
    ...certifications.map(
      (c) => `- **${c.title}** — ${c.issuing_organisation} (${c.issue_date})${c.credential_id ? ` | ID: ${c.credential_id}` : ''}`
    ),
    ``,
    `## Achievements & Awards`,
    ...achievements.map(
      (a) => `- **${a.title}** — ${a.awarding_organisation} (${a.date}): ${a.description}`
    ),
    ``,
    `## Resumes (PDF)`,
    ...resumes.map(
      (r) => `- **${r.title}** (${r.target_role}): ${siteUrl}${r.file_url}`
    ),
    ``,
    `## Official Links & Social Profiles`,
    ...socialLinks.map((s) => `- **${s.platform} (${s.custom_label}):** ${s.url}`),
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}

