'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  FileDown,
  Mail,
  Award,
  BarChart3,
  GraduationCap,
  Briefcase,
  ExternalLink
} from 'lucide-react';
import { Profile, SocialLink, ResumeDocument } from '@/types/database';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import ResumeModal from '@/components/ui/ResumeModal';
import { getSafeHref, isExternalHttpUrl } from '@/lib/url';

interface HeroSectionProps {
  profile: Profile;
  socialLinks: SocialLink[];
  stats: {
    publishedProjects: number;
    publishedCertifications: number;
    totalEducation: number;
    totalExperiences: number;
  };
  resumes?: ResumeDocument[];
}

export default function HeroSection({
  profile,
  socialLinks,
  stats,
  resumes = [],
}: HeroSectionProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const rotatingHeadlines = profile.rotating_headlines?.length > 0
    ? profile.rotating_headlines
    : [
        'Aspiring Data Analyst',
        'Business Intelligence Enthusiast',
        'Problem Solver',
        'Continuous Learner'
      ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % rotatingHeadlines.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [rotatingHeadlines.length]);

  const getSocialIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('linkedin')) return <LinkedinIcon className="w-4 h-4" />;
    if (p.includes('github')) return <GithubIcon className="w-4 h-4" />;
    if (p.includes('whatsapp')) return <WhatsAppIcon className="w-4 h-4" />;
    if (p.includes('email') || p.includes('mail')) return <Mail className="w-4 h-4" />;
    return <ExternalLink className="w-4 h-4" />;
  };

  const primaryCtaHref = stats.publishedProjects > 0 ? '#projects' : stats.totalExperiences > 0 ? '#experience' : '#about';
  const primaryCtaLabel = stats.publishedProjects > 0 ? 'View Projects' : 'View Experience';

  const statCards = [
    {
      count: stats.publishedProjects,
      label: 'Projects',
      href: '#projects',
      icon: <BarChart3 className="w-5 h-5 text-[#3478C9] mx-auto mb-1" />,
    },
    {
      count: stats.publishedCertifications,
      label: 'Certs',
      href: '#certifications',
      icon: <Award className="w-5 h-5 text-amber-500 mx-auto mb-1" />,
    },
    {
      count: stats.totalEducation,
      label: 'Degrees',
      href: '#academics',
      icon: <GraduationCap className="w-5 h-5 text-emerald-600 mx-auto mb-1" />,
    },
    {
      count: stats.totalExperiences,
      label: 'Roles',
      href: '#experience',
      icon: <Briefcase className="w-5 h-5 text-indigo-600 mx-auto mb-1" />,
    },
  ].filter((item) => item.count > 0);

  const statsGridClass =
    statCards.length === 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : statCards.length === 3
      ? 'grid-cols-3'
      : statCards.length === 2
      ? 'grid-cols-2'
      : 'grid-cols-1 max-w-[160px]';

  return (
    <>
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 overflow-x-clip bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Bio & Intro */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#203F66] text-xs font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Available for Data Analyst & BI Roles</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#142B4A] tracking-tight leading-tight">
                  Hi, I&apos;m <span className="text-[#3478C9]">{profile.full_name}</span>
                </h1>
                
                <div className="min-h-[2.75rem] sm:min-h-[3.5rem] mt-2 flex items-center justify-center lg:justify-start">
                  <span className="text-xl sm:text-3xl font-bold text-[#203F66] transition-opacity duration-500 ease-in-out">
                    {rotatingHeadlines[headlineIndex]}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-lg text-slate-600 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {profile.short_intro}
              </p>

              {/* Target Roles */}
              {profile.desired_roles && profile.desired_roles.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2">
                    Target Roles
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {profile.desired_roles.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Skills */}
              {profile.primary_technical_skills && profile.primary_technical_skills.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2">
                    Primary Competencies
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {profile.primary_technical_skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 justify-center lg:justify-start w-full sm:w-auto">
                <a
                  href={primaryCtaHref}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#142B4A] text-white font-semibold text-sm hover:bg-[#203F66] shadow-md hover:shadow-lg transition-all"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-[#3478C9]" />
                  <span>Download Resume (PDF)</span>
                </button>

                <a
                  href="#contact"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-50 text-[#142B4A] font-semibold text-sm hover:bg-blue-100 transition-colors"
                >
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links — clear icon + label pills, mobile-friendly touch targets */}
              {socialLinks && socialLinks.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-2 justify-center lg:justify-start">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">
                    Connect:
                  </span>
                  {socialLinks.map((link) => {
                    const safeHref = getSafeHref(link.url, link.platform);
                    const external = isExternalHttpUrl(safeHref);
                    return (
                      <a
                        key={link.id}
                        href={safeHref}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#142B4A] hover:border-[#3478C9] hover:bg-blue-50/40 transition-colors shadow-xs text-xs font-semibold"
                        aria-label={link.custom_label || link.platform}
                        title={link.custom_label || link.platform}
                      >
                        <span className="text-[#3478C9]">{getSocialIcon(link.platform)}</span>
                        <span>{link.platform}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Photo & Live Stats Cards */}
            <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-gradient-to-br from-[#142B4A] to-[#203F66] flex items-center justify-center">
                {profile.profile_photo_url ? (
                  <Image
                    src={profile.profile_photo_url}
                    alt={profile.full_name}
                    fill
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 320px"
                    className="object-cover"
                    unoptimized={profile.profile_photo_url.startsWith('data:')}
                    priority
                  />
                ) : (
                  <span className="text-5xl sm:text-6xl font-extrabold text-white/90 tracking-tight select-none">
                    {profile.full_name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white text-left">
                  <p className="text-sm sm:text-base font-bold tracking-tight">{profile.full_name}</p>
                  <p className="text-[11px] sm:text-xs text-slate-200">{profile.location}</p>
                </div>
              </div>

              {/* Dynamic Non-Zero Real Stats */}
              {statCards.length > 0 && (
                <div className={`w-full max-w-md mt-5 sm:mt-6 grid ${statsGridClass} gap-2.5 sm:gap-3`}>
                  {statCards.map((stat) => (
                    <a
                      key={stat.label}
                      href={stat.href}
                      className="bg-white p-3 rounded-xl border border-slate-200 hover:border-[#3478C9] shadow-xs text-center transition-colors"
                    >
                      {stat.icon}
                      <span className="block text-xl font-extrabold text-[#142B4A]">
                        {stat.count}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                        {stat.label}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Instant Resume Download Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        resumes={resumes}
      />
    </>
  );
}
