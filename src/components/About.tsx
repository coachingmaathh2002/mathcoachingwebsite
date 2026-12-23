import React from 'react';
import { UserCheck, BookOpen, Users, Trophy, Award, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Precision Geometric Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>
      
      {/* Background Radiance */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-gold mb-3">
            Institutional Heritage
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-royal font-bold text-white mb-4 leading-tight">
            We Don't Merely Teach. <br />
            <span className="text-transparent bg-clip-text bg-accent-gradient">
              We Engineer Mathematical Thinkers.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Since 2009, Raj Sir Math Academy has stood as Bengal's premier benchmark for mathematics education — seamlessly uniting the rigorous discipline of board examinations with the speed and intuition of WBJEE.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">

          {/* Left Column: Academic Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-dark-950/75 border border-white/10 hover:border-brand-gold/45 p-5 group transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <UserCheck size={20} />
                </div>
                <h3 className="text-base font-bold text-white font-serif-royal mb-1.5">
                  Distinguished Faculty
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  15+ years of pedagogical expertise under Raj Sir, specializing in Calculus, Coordinate Geometry, and Abstract Algebra.
                </p>
              </div>

              <div className="rounded-2xl bg-dark-950/75 border border-white/10 hover:border-brand-gold/45 p-5 group transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <BookOpen size={20} />
                </div>
                <h3 className="text-base font-bold text-white font-serif-royal mb-1.5">
                  Proprietary Question Banks
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Curated chapter modules with WBJEE Category 1, 2, and 3 level problems, previous 15-year solved papers, and model answers.
                </p>
              </div>

              <div className="rounded-2xl bg-dark-950/75 border border-white/10 hover:border-brand-gold/45 p-5 group transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <Users size={20} />
                </div>
                <h3 className="text-base font-bold text-white font-serif-royal mb-1.5">
                  Micro-Batch Mentorship
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Strict limit of 15–20 students per cohort ensuring individual attention, step-by-step correction, and direct doubt clearing.
                </p>
              </div>

              <div className="rounded-2xl bg-dark-950/75 border border-white/10 hover:border-brand-gold/45 p-5 group transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <Trophy size={20} />
                </div>
                <h3 className="text-base font-bold text-white font-serif-royal mb-1.5">
                  Proven Rank Acceleration
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Consistent top 100 ranks in WBJEE, 95%+ marks in Higher Secondary Mathematics, and admissions into Jadavpur Univ &amp; IITs.
                </p>
              </div>
            </div>

            {/* Ethos Quote */}
            <div className="py-4 border-t border-white/10 flex items-start gap-4">
              <span className="text-3xl leading-none font-serif text-brand-gold/70 select-none">“</span>
              <div>
                <p className="text-xs sm:text-sm text-slate-200 font-medium italic">
                  Mathematics is neither memorization nor fear — it is the purest form of structured human reason.
                </p>
                <p className="text-xs font-semibold text-brand-gold mt-1">
                  — Raj Sir, Founder &amp; Chief Mentor
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Mentor Card (Single Elevation) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl bg-dark-950 p-7 sm:p-8 border border-brand-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-center relative overflow-hidden">
              <div className="w-24 h-24 mx-auto mb-5 rounded-2xl bg-dark-900 border border-brand-gold/30 flex items-center justify-center shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
                <BrandLogo size={64} />
              </div>

              <h3 className="text-2xl font-serif-royal font-bold text-white mb-1">
                Raj Sir
              </h3>
              <p className="text-xs font-semibold text-brand-gold tracking-[0.12em] uppercase mb-3">
                Founder &amp; Chief Mentor
              </p>

              <p className="text-xs text-slate-300 font-medium mb-2 tabular-nums">
                M.Sc Mathematics (Gold Medalist)
                <span aria-hidden="true" className="mx-1.5 text-brand-gold/50">·</span>
                Est. 2009
              </p>

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 mb-5">
                <span className="inline-flex items-center gap-1">
                  <Award size={12} className="text-brand-gold shrink-0" />
                  <span>15+ Yrs Teaching</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} className="text-brand-gold shrink-0" />
                  <span>Kolkata, WB</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-bengali leading-relaxed mb-6">
                পশ্চিমবঙ্গের হাজার হাজার ছাত্রছাত্রীর গণিতের ভয় দূর করে বোর্ড ও WBJEE সাফল্যের নির্ভরযোগ্য পথপ্রদর্শক।
              </p>

              <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-4 text-left text-xs tabular-nums">
                <div>
                  <span className="text-[11px] text-slate-400 block">Board Average</span>
                  <span className="text-lg font-serif-royal font-bold text-brand-gold">94.8%</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">WBJEE Top Ranks</span>
                  <span className="text-lg font-serif-royal font-bold text-white">100+</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};