import React, { useEffect } from 'react';
import { Course } from '../types';
import { X, Star, Clock, Users, Award, CheckCircle2, ShieldCheck, ArrowRight, BookOpen, Folder, Printer } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (course: Course) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose, onEnroll }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (course) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-dark-950/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-dark-900 border border-brand-gold/40 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden z-10 flex flex-col my-8 max-h-[90vh]">
        {/* Header Poster Banner */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden flex-shrink-0 bg-gradient-to-br from-dark-850 via-dark-900 to-dark-950">
          {course.posterImage ? (
            <img
              src={course.posterImage}
              alt={course.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-90 contrast-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.16),transparent_60%)]">
              <BrandLogo size={64} className="opacity-85" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-dark-950/80 text-slate-300 hover:text-white hover:bg-dark-950 border border-white/10 transition-colors z-20 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          {/* Unboxed Category & Badge Kicker */}
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="text-brand-goldLight">
              {course.category}
              {course.badge ? (
                <>
                  <span aria-hidden="true" className="mx-1.5 text-brand-gold/50">·</span>
                  <span className="text-brand-gold">{course.badge}</span>
                </>
              ) : null}
            </span>
          </div>
        </div>

        {/* Modal Body Scrollable */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-grow custom-scrollbar">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-brand-gold font-semibold mb-2 tabular-nums">
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-brand-gold" />
                <span>{course.rating || 4.9}</span>
                <span className="text-slate-400 font-normal">({course.reviewsCount || 200}+ verified reviews)</span>
              </div>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300 font-medium">{course.difficulty || 'All Levels'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
              {course.title}
            </h2>

            {course.tagline && (
              <p className="text-sm font-semibold text-brand-gold mb-3">
                {course.tagline}
              </p>
            )}

            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {course.description}
            </p>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-white/10 text-xs tabular-nums">
            <div className="flex items-center gap-2.5">
              <Clock size={16} className="text-brand-gold shrink-0" />
              <div>
                <p className="text-slate-400 text-[11px]">Duration</p>
                <p className="text-white font-semibold">{course.duration || course.highlight}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Users size={16} className="text-brand-gold shrink-0" />
              <div>
                <p className="text-slate-400 text-[11px]">Enrolled</p>
                <p className="text-white font-semibold">{course.enrolledCount || 500}+ Students</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
              <Award size={16} className="text-brand-gold shrink-0" />
              <div>
                <p className="text-slate-400 text-[11px]">Lead Mentor</p>
                <p className="text-white font-semibold">{course.instructor || 'Raj Sir'}</p>
              </div>
            </div>
          </div>

          {/* Syllabus Topics */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
              <BookOpen size={16} className="text-brand-gold" /> Syllabus &amp; Key Coverage
            </h3>

            {course.syllabusUnits && course.syllabusUnits.length > 0 ? (
              <div className="space-y-3.5">
                {course.syllabusUnits.map((unit, uIdx) => (
                  <div
                    key={uIdx}
                    className="p-4 rounded-2xl bg-dark-950/70 border border-brand-gold/25 hover:border-brand-gold/45 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2.5">
                      <Folder size={15} className="text-brand-gold flex-shrink-0" />
                      <h4 className="text-xs sm:text-sm font-bold text-brand-goldLight font-serif-royal tracking-wide">
                        {unit.unitTitle}
                      </h4>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 pl-1">
                      {unit.subtopics.map((sub, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 size={13} className="text-brand-gold flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-2.5">
                {(course.syllabusTopics || [
                  'Complete Chapter-wise Coverage',
                  'Mock Test Series & PYQ Solutions',
                  'Shortcut Methods & Time Saving Tricks',
                  'Personalized Doubt Resolution'
                ]).map((topic, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-3 rounded-xl bg-dark-950/40 border border-white/10 text-xs text-slate-200">
                    <CheckCircle2 size={15} className="text-brand-gold flex-shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Features Checklist */}
          <div className="p-4 rounded-2xl bg-brand-gold/5 border border-brand-gold/20 flex items-center gap-3 text-xs text-slate-300">
            <ShieldCheck size={24} className="text-brand-gold flex-shrink-0" />
            <p>
              Includes live interactive classes, recorded video backup, doubt solving sessions, and printed/PDF assignment sets.
            </p>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-5 sm:p-6 bg-dark-950 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block">Full Batch Fee</span>
            <span className="text-2xl font-display font-bold text-white tabular-nums">{course.pricePlaceholder}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-dark-900 border border-white/15 hover:border-brand-gold/45 text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap print:hidden"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnroll(course);
              }}
              className="px-6 py-3 rounded-xl bg-accent-gradient text-dark-950 font-bold text-sm tracking-wide flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span>Enroll in Course</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
