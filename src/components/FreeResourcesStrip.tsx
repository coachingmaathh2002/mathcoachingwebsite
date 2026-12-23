import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Timer, ClipboardCheck, BookOpen, ArrowRight, LucideIcon } from 'lucide-react';

interface ResourceCard {
  id: string;
  eyebrow: string;
  title: string;
  bengaliLabel: string;
  description: string;
  meta: string;
  cta: string;
  path: string;
  accentClass: string;
  iconBgClass: string;
  icon: LucideIcon;
}

const RESOURCES: ResourceCard[] = [
  {
    id: 'mock-tests',
    eyebrow: 'Live Assessment',
    title: 'Free Timed Mock Tests',
    bengaliLabel: 'বিনামূল্যে মক টেস্ট',
    description:
      'Attempt WBJEE and Board pattern timed exams with instant scorecards, step-by-step solutions, and accuracy tracking.',
    meta: 'Instant Results · Free Access',
    cta: 'Start Mock Test',
    path: '/tests',
    accentClass: 'hover:border-blue-400/50',
    iconBgClass: 'bg-blue-500/12 text-blue-300 border-blue-400/25',
    icon: Timer,
  },
  {
    id: 'wbjee-assignments',
    eyebrow: 'Problem Vault',
    title: 'WBJEE Practice Assignments',
    bengaliLabel: 'সমান্তর ও গুণোত্তর প্রগতিসহ ১৫০+ MCQ',
    description:
      'Chapter-wise practice drills featuring AP & GP Mock 1 to 10 (150 verified WBJEE MCQs) with detailed KaTeX solutions.',
    meta: '150+ AP & GP MCQs · Mock 1–10',
    cta: 'Open Assignments',
    path: '/assignments',
    accentClass: 'hover:border-brand-gold/55',
    iconBgClass: 'bg-brand-gold/12 text-brand-gold border-brand-gold/30',
    icon: ClipboardCheck,
  },
  {
    id: 'study-materials',
    eyebrow: 'Formula & Notes',
    title: 'Study Materials & Notes',
    bengaliLabel: 'অধ্যায়ভিত্তিক নোটস ও সূত্রাবলী',
    description:
      'Curated chapter summaries, theorem breakdowns, and printable quick-revision sheets for Class 10, 11, 12, and Honours.',
    meta: 'PDF & Web Notes · Bilingual',
    cta: 'Browse Materials',
    path: '/study-materials',
    accentClass: 'hover:border-emerald-400/50',
    iconBgClass: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
    icon: BookOpen,
  },
];

export const FreeResourcesStrip: React.FC = () => {
  const navigate = useNavigate();

  const handleOpen = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <section
      id="free-resources"
      aria-label="Free Learning Resources"
      className="py-16 sm:py-20 bg-dark-950 relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold mb-2">
              Open Student Portal
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif-royal font-bold text-white leading-tight text-balance">
              Start Practicing with{' '}
              <span className="text-transparent bg-clip-text bg-accent-gradient">
                Free Resources
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm">
            No login required. Jump straight into timed mock exams, chapter-wise WBJEE MCQ banks, and revision notes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {RESOURCES.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleOpen(item.path)}
                className={`group text-left rounded-2xl bg-dark-900 border border-white/10 ${item.accentClass} p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/60`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.iconBgClass}`}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap pt-1">
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif-royal font-bold text-white group-hover:text-brand-goldLight transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bengali text-brand-gold/90 mb-3">
                    {item.bengaliLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-medium tabular-nums truncate">
                    {item.meta}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                    <span>{item.cta}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
