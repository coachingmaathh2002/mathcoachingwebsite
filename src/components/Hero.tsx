import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HeroCarousel } from './HeroCarousel';

const TRUST_STATS = [
  { value: '15+ Years', label: 'Teaching Legacy', accent: false },
  { value: '10,000+', label: 'Students Mentored', accent: false },
  { value: '98.4%', label: 'Distinction Rate', accent: true },
  { value: 'Top 100', label: 'WBJEE State Ranks', accent: false },
];

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  const scrollToCourses = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('courses');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 76, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-hero-gradient relative overflow-hidden pt-[108px] sm:pt-[116px] lg:pt-[120px] pb-10 sm:pb-12 border-b border-white/5">
      {/* Subtle Ambient Light */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[480px] bg-brand-gold/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.025)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,black,transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Balanced Above-the-Fold Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Subcopy, CTAs */}
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-goldLight mb-3.5">
              Kolkata, West Bengal
              <span aria-hidden="true" className="mx-2 text-brand-gold/50">·</span>
              Est. 2009
              <span aria-hidden="true" className="mx-2 text-brand-gold/50">·</span>
              Admissions Open
            </p>

            <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-serif-royal font-bold text-white leading-[1.12] mb-4 tracking-tight text-balance">
              Master Higher Math with{' '}
              <span className="text-transparent bg-clip-text bg-accent-gradient">
                Absolute Clarity
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-200 font-bengali mb-3 font-normal tracking-wide">
              গণিতে শ্রেষ্ঠত্ব অর্জন করুন —{' '}
              <span className="text-brand-gold font-semibold">আত্মবিশ্বাসের সাথে</span>
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-xl">
              WB Board (Class 10–12), WBJEE Entrance, CBSE, and B.Sc Mathematics Honours — uniting rigorous proof foundations with exam-speed problem solving.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href="#courses"
                onClick={scrollToCourses}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-gradient text-dark-950 font-bold text-xs sm:text-sm tracking-wider uppercase rounded-xl transition-opacity duration-200 hover:opacity-90 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/60"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => {
                  navigate('/tests');
                  window.scrollTo(0, 0);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-dark-900/90 border border-brand-gold/35 text-slate-100 font-semibold text-xs sm:text-sm tracking-wide hover:border-brand-gold hover:bg-dark-850 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Take Free Mock Test</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
                <span>15–20 Student Batches</span>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
                <span>Printed Chapter Notes</span>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
                <span>Live &amp; Offline Classes</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Slide Showcase */}
          <div className="lg:col-span-6 w-full">
            <HeroCarousel embedded />
          </div>
        </div>

        {/* Full-Width 4-Column Trust Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-brand-gold/15">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-dark-900/70 border border-white/10 hover:border-brand-gold/35 px-4 py-3.5 text-center transition-colors duration-200"
            >
              <div
                className={`text-xl sm:text-2xl font-serif-royal font-bold tabular-nums leading-tight ${
                  stat.accent ? 'text-brand-gold' : 'text-white'
                }`}
              >
                {stat.value}
              </div>
              <p className="text-xs font-medium text-slate-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};