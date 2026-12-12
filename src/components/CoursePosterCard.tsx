import React, { useState } from 'react';
import { Course } from '../types';
import { Star, Clock, Users, ArrowUpRight, Award, CheckCircle2, Eye } from 'lucide-react';

interface CoursePosterCardProps {
  course: Course;
  onQuickView?: (course: Course) => void;
  onEnroll?: (course: Course) => void;
}

export const CoursePosterCard: React.FC<CoursePosterCardProps> = ({ course, onQuickView, onEnroll }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEnroll) {
      onEnroll(course);
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(course);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onQuickView && onQuickView(course)}
      className="group relative flex-shrink-0 w-[280px] sm:w-[320px] h-[450px] rounded-2xl bg-dark-900 border border-white/10 hover:border-brand-gold/55 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(212,175,55,0.18)] overflow-hidden cursor-pointer select-none snap-start flex flex-col justify-between"
    >
      {/* Background Poster Image or Resilient CSS Fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-dark-850 via-dark-900 to-dark-950">
        {course.posterImage && !imgError ? (
          <img
            src={course.posterImage}
            alt={course.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out filter brightness-75 contrast-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.16),transparent_60%)]">
            <span className="font-serif-royal font-black text-5xl text-brand-gold/25 select-none">∑R</span>
          </div>
        )}
        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/85 to-dark-950/35" />
      </div>

      {/* Top Unboxed Kicker */}
      <div className="relative z-10 px-5 pt-5 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="text-brand-goldLight truncate">
          {course.category}
          {course.badge ? (
            <>
              <span aria-hidden="true" className="mx-1.5 text-brand-gold/50">·</span>
              <span className="text-brand-gold">{course.badge}</span>
            </>
          ) : null}
        </span>
      </div>

      {/* Center Content */}
      <div className="relative z-10 px-5 pt-2 flex-grow flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-2 text-xs tabular-nums">
          {course.difficulty && (
            <>
              <span className="text-slate-300 font-medium">{course.difficulty}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
            </>
          )}
          <div className="flex items-center gap-1 text-brand-gold font-semibold">
            <Star size={13} className="fill-brand-gold" />
            <span>{course.rating || 4.9}</span>
            <span className="text-slate-400 font-normal">({course.reviewsCount || 200}+)</span>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-snug tracking-tight group-hover:text-brand-gold transition-colors duration-200">
          {course.title}
        </h3>

        {course.tagline && (
          <p className="text-xs text-slate-200 font-medium mt-1 line-clamp-1 opacity-90">
            {course.tagline}
          </p>
        )}

        <p className="text-xs text-slate-300 font-light mt-2 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10 text-[11px] text-slate-300 tabular-nums">
          <div className="flex items-center gap-1.5 truncate">
            <Clock size={13} className="text-brand-gold shrink-0" />
            <span className="truncate">{course.duration || course.highlight}</span>
          </div>
          {course.enrolledCount && (
            <div className="flex items-center gap-1.5 shrink-0">
              <Users size={13} className="text-brand-gold shrink-0" />
              <span>{course.enrolledCount}+</span>
            </div>
          )}
        </div>
      </div>

      {/* Slide-Up Overlay on Hover for Syllabus Preview */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-dark-900/95 backdrop-blur-xl border-t border-brand-gold/40 p-5 transition-all duration-300 ease-out flex flex-col justify-between ${
          isHovered ? 'translate-y-0 opacity-100 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ height: '66%' }}
      >
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
              <Award size={14} /> Instructor
            </span>
            <span className="text-xs text-slate-200 font-semibold truncate max-w-[160px]">{course.instructor || 'Raj Sir'}</span>
          </div>

          <p className="text-xs font-bold text-white mb-2 uppercase tracking-wide">Key Syllabus Coverage</p>
          <ul className="space-y-1.5 mb-3 text-xs text-slate-300">
            {(course.syllabusTopics || ['Comprehensive Curriculum', 'Board Pattern Practice', 'Mock Exams & PYQs', 'Doubt Clearing']).map((topic, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle2 size={13} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="line-clamp-1">{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Course Fee</p>
            <p className="text-xl font-display font-bold text-white tabular-nums">{course.pricePlaceholder}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleQuickViewClick}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 cursor-pointer"
              title="View Full Syllabus"
              aria-label={`View syllabus for ${course.title}`}
            >
              <Eye size={16} />
            </button>
            <button
              onClick={handleEnrollClick}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-gold via-yellow-500 to-brand-gold hover:opacity-95 text-dark-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-brand-gold/25 transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
            >
              <span>Enroll</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Default Bottom Bar */}
      <div className={`relative z-10 px-5 py-3.5 border-t border-white/10 flex items-center justify-between bg-dark-950/85 backdrop-blur-md ${isHovered ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Course Fee</p>
          <p className="text-lg font-display font-bold text-brand-goldLight tabular-nums">
            {course.pricePlaceholder}
          </p>
        </div>

        <button
          onClick={handleEnrollClick}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-brand-gold hover:text-dark-950 text-white border border-brand-gold/30 text-xs font-bold tracking-wide transition-colors duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <span>Enroll</span>
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
};
