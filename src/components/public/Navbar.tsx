'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, FileDown, Sparkles } from 'lucide-react';
import { SocialLink, ResumeDocument } from '@/types/database';
import ResumeModal from '@/components/ui/ResumeModal';

interface VisibleSections {
  projects?: boolean;
  experience?: boolean;
  skills?: boolean;
  certifications?: boolean;
  academics?: boolean;
  activities?: boolean;
}

interface NavbarProps {
  socialLinks?: SocialLink[];
  resumes?: ResumeDocument[];
  visibleSections?: VisibleSections;
}

export default function Navbar({ resumes = [], visibleSections }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleOpenAi = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-ai-faq'));
    }
  };

  // Only show navigation anchors for sections that exist on the page
  const allLinks = [
    { name: 'About', href: '#about', show: true },
    { name: 'Projects', href: '#projects', show: visibleSections ? Boolean(visibleSections.projects) : true },
    { name: 'Experience', href: '#experience', show: visibleSections ? Boolean(visibleSections.experience) : true },
    { name: 'Skills', href: '#skills', show: visibleSections ? Boolean(visibleSections.skills) : true },
    { name: 'Certs', href: '#certifications', show: visibleSections ? Boolean(visibleSections.certifications) : false },
    { name: 'Academics', href: '#academics', show: visibleSections ? Boolean(visibleSections.academics) : true },
    { name: 'Activities', href: '#activities', show: visibleSections ? Boolean(visibleSections.activities) : true },
    { name: 'Contact', href: '#contact', show: true },
  ];
  const navLinks = allLinks.filter((l) => l.show);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5 sm:py-3'
            : 'bg-white/90 backdrop-blur-sm py-3 sm:py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center gap-2.5 group min-w-0 shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#142B4A] text-white flex items-center justify-center font-bold text-base sm:text-lg shadow-sm group-hover:bg-[#203F66] transition-colors shrink-0">
                MB
              </div>
              <div className="min-w-0">
                <span className="text-base sm:text-lg font-bold text-[#142B4A] tracking-tight block leading-tight truncate group-hover:text-[#3478C9] transition-colors">
                  Mohammad Bilal
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium block leading-tight truncate">
                  Data Analytics & BI
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium text-slate-700 hover:text-[#142B4A] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action CTAs (Desktop) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenAi}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-blue-50 text-[#3478C9] hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer whitespace-nowrap"
                title="Ask AI Recruiter FAQ Assistant"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI</span>
              </button>

              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs xl:text-sm font-semibold rounded-lg bg-[#142B4A] text-white hover:bg-[#203F66] transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile & Tablet Actions */}
            <div className="flex lg:hidden items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleOpenAi}
                className="w-10 h-10 inline-flex items-center justify-center text-[#3478C9] hover:bg-blue-50 rounded-lg cursor-pointer"
                aria-label="Ask AI FAQ"
                title="Ask AI FAQ"
              >
                <Sparkles className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="w-10 h-10 inline-flex items-center justify-center text-[#142B4A] hover:bg-slate-100 rounded-lg cursor-pointer"
                aria-label="Download Resume"
                title="Download Resume"
              >
                <FileDown className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478C9] cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-5 space-y-3 shadow-lg"
          >
            <div className="grid grid-cols-2 gap-1.5 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg active:bg-slate-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeModalOpen(true);
                }}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#142B4A] text-white hover:bg-[#203F66] cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                Download Resume (PDF)
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Instant Resume Download Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        resumes={resumes}
      />
    </>
  );
}
