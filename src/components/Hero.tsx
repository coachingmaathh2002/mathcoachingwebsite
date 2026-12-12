import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-hero-gradient relative overflow-hidden flex flex-col justify-center py-12 sm:py-16 lg:py-20 border-b border-white/5">
      {/* Subtle Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-brand-gold/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.025)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_45%,black,transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl mx-auto text-center">
          {/* Unboxed Institutional Kicker */}
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-goldLight mb-4">
            Kolkata, West Bengal <span aria-hidden="true" className="mx-1.5 text-brand-gold/50">·</span> Est. 2009 <span aria-hidden="true" className="mx-1.5 text-brand-gold/50">·</span> Admissions Open 2026–27
          </p>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-royal font-bold text-white leading-[1.12] mb-5 tracking-tight">
            Master Higher Math with{' '}
            <span className="text-transparent bg-clip-text bg-accent-gradient">
              Absolute Clarity
            </span>
          </h1>

          {/* Bengali Subheadline */}
          <p className="text-lg sm:text-2xl text-slate-200 font-bengali mb-4 font-normal tracking-wide">
            গণিতে শ্রেষ্ঠত্ব অর্জন করুন — <span className="text-brand-gold font-semibold">আত্মবিশ্বাসের সাথে</span>
          </p>

          {/* Descriptive Body */}
          <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            West Bengal's premier institute for WB Board (Class 10 &amp; 12), WBJEE Entrance, CBSE, and B.Sc Mathematics Honours — uniting rigorous proof foundations with exam-speed problem solving.
          </p>

          {/* CTA Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="#courses"
              onClick={(e) => scrollToSection(e, 'courses')}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold text-dark-950 font-extrabold text-sm tracking-wider uppercase rounded-xl transition-transform duration-200 hover:scale-[1.02] shadow-[0_0_24px_rgba(212,175,55,0.35)] cursor-pointer whitespace-nowrap"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <button
              onClick={() => { navigate('/tests'); window.scrollTo(0, 0); }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-dark-900/90 border border-brand-gold/35 text-slate-100 font-semibold text-sm tracking-wide hover:border-brand-gold hover:bg-dark-850 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Take Free WBJEE Mock Test</span>
            </button>
          </div>

          {/* Unboxed Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
              <span>Small Batches (15–20 Max)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
              <span>Complete Chapter Notes</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
              <span>Live &amp; Offline Sessions</span>
            </span>
          </div>
        </div>

        {/* Prestige Stats Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mt-12 pt-8 border-t border-brand-gold/20">
          <div className="rounded-xl bg-dark-900/75 border border-white/10 hover:border-brand-gold/40 p-5 text-center transition-colors duration-200">
            <div className="text-2xl sm:text-3xl font-serif-royal font-bold text-white tabular-nums mb-1">
              15+ Years
            </div>
            <p className="text-xs font-medium text-slate-400">
              Teaching Legacy
            </p>
          </div>

          <div className="rounded-xl bg-dark-900/75 border border-white/10 hover:border-brand-gold/40 p-5 text-center transition-colors duration-200">
            <div className="text-2xl sm:text-3xl font-serif-royal font-bold text-white tabular-nums mb-1">
              10,000+
            </div>
            <p className="text-xs font-medium text-slate-400">
              Students Mentored
            </p>
          </div>

          <div className="rounded-xl bg-dark-900/75 border border-white/10 hover:border-brand-gold/40 p-5 text-center transition-colors duration-200">
            <div className="text-2xl sm:text-3xl font-serif-royal font-bold text-brand-gold tabular-nums mb-1">
              98.4%
            </div>
            <p className="text-xs font-medium text-slate-400">
              Distinction Rate
            </p>
          </div>

          <div className="rounded-xl bg-dark-900/75 border border-white/10 hover:border-brand-gold/40 p-5 text-center transition-colors duration-200">
            <div className="text-2xl sm:text-3xl font-serif-royal font-bold text-white tabular-nums mb-1">
              Top 100
            </div>
            <p className="text-xs font-medium text-slate-400">
              WBJEE State Ranks
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};