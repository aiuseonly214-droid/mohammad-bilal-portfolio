import { NextResponse } from 'next/server';
import { getProfile, getCollection } from '@/lib/db';
import { getSiteUrl } from '@/lib/site';
import {
  EducationRecord,
  TechnicalSkill,
  SoftSkill,
  Project,
  Certification,
  Achievement,
  Experience,
  CareerGoal,
  SocialLink,
  ResumeDocument
} from '@/types/database';

export const revalidate = 0;

export async function GET() {
  const siteUrl = getSiteUrl();
  const [
    profile,
    education,
    skills,
    softSkills,
    projects,
    certifications,
    achievements,
    experiences,
    careerGoals,
    socialLinks,
    resumes,
  ] = await Promise.all([
    getProfile(),
    getCollection<EducationRecord>('education', true),
    getCollection<TechnicalSkill>('technical_skills', true),
    getCollection<SoftSkill>('soft_skills', true),
    getCollection<Project>('projects', true),
    getCollection<Certification>('certifications', true),
    getCollection<Achievement>('achievements', true),
    getCollection<Experience>('experiences', true),
    getCollection<CareerGoal>('career_goals', true),
    getCollection<SocialLink>('social_links', true),
    getCollection<ResumeDocument>('resumes', true),
  ]);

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
    `## Soft Skills & Strengths`,
    ...softSkills.map(
      (s) => `- **${s.title}:** ${s.description}${s.real_life_evidence ? ` (Evidence: ${s.real_life_evidence})` : ''}`
    ),
    ``,
    `## Career Goals & Target Roles`,
    ...careerGoals.map(
      (g) => `- **${g.title}** (${g.category}${g.target_timeline ? `, ${g.target_timeline}` : ''}): ${g.description || ''}`
    ),
    ``,
    `## Resumes (PDF)`,
    ...resumes.map((r) => {
      const url = r.file_url.startsWith('http') ? r.file_url : `${siteUrl}${r.file_url}`;
      return `- **${r.title}** (${r.target_role}): ${url}`;
    }),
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

