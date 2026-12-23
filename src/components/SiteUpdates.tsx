import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

interface Announcement {
  label: string;
  text: string;
  ctaText?: string;
  action?: () => void;
}

export const SiteUpdates: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 80,
          behavior: 'smooth',
        });
      }
    }
  };

  const announcements: Announcement[] = [
    {
      label: 'New',
      text: 'AP & GP Mock-01 to Mock-10 are now live with full Bengali solutions.',
      ctaText: 'Start Practice',
      action: () => navigate('/assignments'),
    },
    {
      label: 'Admissions',
      text: 'New 2026–27 batches open for WB Board, WBJEE & B.Sc Honours.',
      ctaText: 'View Courses',
      action: () => handleScrollTo('courses'),
    },
    {
      label: 'Free',
      text: 'Timed WBJEE mock tests with instant rank & accuracy analysis.',
      ctaText: 'Take Test',
      action: () => navigate('/tests'),
    },
    {
      label: 'Enquiry',
      text: `Speak directly with the academic desk at ${CONTACT_INFO.phone}.`,
      ctaText: 'Contact Us',
      action: () => handleScrollTo('contact'),
    },
  ];

  useEffect(() => {
    if (dismissed) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % announcements.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [dismissed, announcements.length]);

  if (dismissed) return null;

  const current = announcements[activeIndex];
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % announcements.length);

  return (
    <div className="bg-dark-950/98 border-b border-brand-gold/15 text-slate-300 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous announcement"
          className="hidden sm:inline-flex items-center justify-center w-6 h-6 text-slate-500 hover:text-brand-gold transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft size={14} />
        </button>

        <div className="flex-1 min-w-0 flex items-center justify-center gap-2 text-xs">
          <span className="text-[11px] font-semibold tracking-wider uppercase text-brand-gold shrink-0">
            {current.label}
          </span>
          <span aria-hidden="true" className="text-brand-gold/35 shrink-0">
            ·
          </span>
          <span className="text-slate-300 truncate">{current.text}</span>
          {current.ctaText && current.action && (
            <button
              type="button"
              onClick={current.action}
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-brand-goldLight hover:text-brand-gold underline underline-offset-4 decoration-brand-gold/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 ml-1"
            >
              <span>{current.ctaText}</span>
              <ArrowRight size={12} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={goNext}
            aria-label="Next announcement"
            className="hidden sm:inline-flex items-center justify-center w-6 h-6 text-slate-500 hover:text-brand-gold transition-colors cursor-pointer"
          >
            <ChevronRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement bar"
            className="inline-flex items-center justify-center w-6 h-6 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};
