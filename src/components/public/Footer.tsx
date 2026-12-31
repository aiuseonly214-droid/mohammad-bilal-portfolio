'use client';

import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { Profile, SocialLink, WebsiteSettings } from '@/types/database';
import { getSafeHref, isExternalHttpUrl } from '@/lib/url';

interface VisibleSections {
  projects?: boolean;
  experience?: boolean;
  skills?: boolean;
  certifications?: boolean;
  academics?: boolean;
  activities?: boolean;
}

interface FooterProps {
  profile: Profile;
  socialLinks: SocialLink[];
  settings?: WebsiteSettings;
  visibleSections?: VisibleSections;
}

export default function Footer({ profile, socialLinks, settings, visibleSections }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { label: `About ${profile.full_name}`, href: '#about', show: true },
    { label: 'Projects & Case Studies', href: '#projects', show: visibleSections ? Boolean(visibleSections.projects) : true },
    { label: 'Professional Experience', href: '#experience', show: visibleSections ? Boolean(visibleSections.experience) : true },
    { label: 'Technical Skills', href: '#skills', show: visibleSections ? Boolean(visibleSections.skills) : true },
    { label: 'Certifications', href: '#certifications', show: visibleSections ? Boolean(visibleSections.certifications) : false },
    { label: 'Academic Profile', href: '#academics', show: visibleSections ? Boolean(visibleSections.academics) : true },
    { label: 'Activities & Gallery', href: '#activities', show: visibleSections ? Boolean(visibleSections.activities) : true },
    { label: 'Get in Touch', href: '#contact', show: true },
  ].filter((item) => item.show);

  return (
    <footer className="bg-[#142B4A] text-white pt-12 pb-10 sm:pt-16 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pb-10 sm:pb-12 border-b border-slate-700/60">
          
          {/* Brand Info */}
          <div className="sm:col-span-2 md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-[#142B4A] flex items-center justify-center font-bold text-lg shrink-0">
                MB
              </div>
              <div className="min-w-0">
                <span className="text-xl font-bold tracking-tight block">
                  {profile.full_name}
                </span>
                <span className="text-xs text-slate-300 font-medium block">
                  {profile.headline}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              {settings?.footer_text || 'Transforming raw data into actionable business intelligence through precision analytics and continuous learning.'}
            </p>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              Portfolio Navigation
            </span>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-300">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white transition-colors inline-flex items-center py-1">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dynamic Social Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              Connect & Verify
            </span>
            <div className="flex flex-col space-y-1 text-xs sm:text-sm text-slate-300">
              {socialLinks.map((link) => {
                const safeHref = getSafeHref(link.url, link.platform);
                const external = isExternalHttpUrl(safeHref);
                return (
                  <a
                    key={link.id}
                    href={safeHref}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5 py-1"
                  >
                    <span>{link.custom_label || link.platform}</span>
                    {external && <ExternalLink className="w-3.5 h-3.5 opacity-70" />}
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            {settings?.copyright_text || `© ${new Date().getFullYear()} ${profile.full_name}. All rights reserved.`}
          </p>
          
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors px-4 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
