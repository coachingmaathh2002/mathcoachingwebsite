import React, { useState } from 'react';
import { Course } from '../types';
import { BookOpen, Calendar, ChevronRight, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO } from '../constants';

interface CoursePosterCardProps {
  course: Course;
  onQuickView?: (course: Course) => void;
  onEnroll?: (course: Course) => void;
  variant?: 'default' | 'editorial';
  index?: number;
}

const parsePrice = (raw?: string): number | null => {
  if (!raw) return null;
  const digits = raw.replace(/[^0-9]/g, '');
  if (!digits) return null;
  const val = Number(digits);
  return Number.isFinite(val) && val > 0 ? val : null;
};

export const CoursePosterCard: React.FC<CoursePosterCardProps> = ({
  course,
  onQuickView,
  onEnroll,
}) => {
  const [imgError, setImgError] = useState(false);
  const isDark = course.cardTheme === 'dark';
  const accent = course.accentColor || '#d4af37';

  const currentPrice = parsePrice(course.pricePlaceholder);
  const originalPrice = parsePrice(course.mrpPlaceholder);
  const discountPct =
    currentPrice && originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : null;

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEnroll) {
      onEnroll(course);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) onQuickView(course);
  };

  const whatsappShareUrl = `https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello Raj Sir Math Academy, I want details about "${course.title}" (${course.pricePlaceholder}).`
  )}`;

  return (
    <article
      onClick={() => onQuickView && onQuickView(course)}
      className={`group relative flex-shrink-0 w-[296px] sm:w-[324px] rounded-2xl overflow-hidden cursor-pointer select-none snap-start flex flex-col border transition-all duration-300 hover:-translate-y-1 ${
        isDark
          ? 'bg-[#101318] border-white/15 hover:border-brand-gold/55 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]'
          : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-[0_16px_38px_-14px_rgba(0,0,0,0.45)]'
      }`}
    >
      {/* ── Top Colorful Banner Zone ─────────────────────────────────────────── */}
      <div className="relative h-[168px] w-full overflow-hidden shrink-0 bg-slate-900">
        {course.posterImage && !imgError ? (
          <img
            src={course.posterImage}
            alt={course.title}
            loading="lazy"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={
              course.posterFilter
                ? { filter: `${course.posterFilter} brightness(0.95) contrast(1.08)` }
                : undefined
            }
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${accent}cc 0%, #0c1017 100%)`,
            }}
          >
            <BrandLogo size={54} className="opacity-60" />
          </div>
        )}

        {/* Directional Readability Scrim (Left-weighted so right side stays vivid & colorful) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(100deg, rgba(6,9,14,0.88) 0%, rgba(6,9,14,0.68) 46%, rgba(6,9,14,0.12) 100%)`,
          }}
        />

        {/* Top Bar Inside Banner: Mode Pill + WhatsApp Quick Action */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 z-10">
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold tracking-[0.1em] uppercase text-white backdrop-blur-md border border-white/20"
            style={{ backgroundColor: 'rgba(7,10,16,0.68)' }}
          >
            {course.batchMode || (isDark ? 'OFFLINE CENTRE' : 'ONLINE + OFFLINE')}
          </span>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Ask about ${course.title} on WhatsApp`}
            className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#15803d] flex items-center justify-center shadow-md transition-transform hover:scale-105 shrink-0"
          >
            <MessageCircle size={15} className="fill-[#22c55e]/20" />
          </a>
        </div>

        {/* Bold Commercial Banner Headline Overlay */}
        <div className="absolute left-3.5 right-16 bottom-3.5 z-10">
          <p className="text-[22px] font-extrabold leading-[1.08] tracking-tight text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            {course.bannerTitle || course.title}
          </p>
          {course.bannerSubtitle && (
            <span
              className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wide text-dark-950 shadow-sm"
              style={{ backgroundColor: isDark ? '#f0dfa8' : '#fef3c7' }}
            >
              {course.bannerSubtitle}
            </span>
          )}
        </div>

        {/* Crisp Bottom Accent Seam */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px]"
          style={{ backgroundColor: accent }}
        />
      </div>

      {/* ── Structured Batch Details Body ────────────────────────────────────── */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Row 1: Class / Category Label + Medium Tag */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className="text-xs font-bold tracking-wide truncate"
            style={{ color: isDark ? '#f0dfa8' : '#b45309' }}
          >
            {course.gradeTag ? `${course.gradeTag} · ${course.category}` : course.category}
          </span>
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border shrink-0 ${
              isDark
                ? 'border-white/20 text-slate-200 bg-white/5'
                : 'border-slate-300 text-slate-700 bg-slate-50'
            }`}
          >
            {course.batchMedium || 'BENGALI'}
          </span>
        </div>

        {/* Row 2: Course Title */}
        <h3
          className={`text-[15px] sm:text-base font-bold leading-snug line-clamp-1 mb-2.5 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {course.title}
        </h3>

        {/* Row 3: Target & Schedule Info Rows */}
        <div className={`space-y-1.5 text-xs mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <div className="flex items-center gap-2">
            <BookOpen
              size={14}
              className={`shrink-0 ${isDark ? 'text-brand-gold' : 'text-slate-500'}`}
            />
            <span className="truncate">{course.batchTarget || course.tagline || course.highlight}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar
              size={14}
              className={`shrink-0 ${isDark ? 'text-brand-gold' : 'text-slate-500'}`}
            />
            <span className="truncate">
              {course.batchSchedule || course.duration || course.highlight}
            </span>
          </div>
        </div>

        {/* Divider + Price & Dual Action Footer */}
        <div
          className={`mt-auto pt-3.5 border-t flex items-end justify-between gap-3 ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span
                className={`text-lg font-extrabold tabular-nums leading-none ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {course.pricePlaceholder}
              </span>
              {course.mrpPlaceholder && discountPct && (
                <span
                  className={`text-xs line-through tabular-nums ${
                    isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  {course.mrpPlaceholder}
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] leading-tight">
              {discountPct && (
                <span className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                  {discountPct}% OFF
                </span>
              )}
              <span className={`truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                (For Full Batch)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleEnrollClick}
              className={`h-10 px-4 rounded-lg text-xs font-bold tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                isDark
                  ? 'bg-white hover:bg-brand-goldLight text-slate-950'
                  : 'bg-[#141923] hover:bg-[#000000] text-white'
              }`}
            >
              {isDark ? 'Book A Seat' : 'Enroll Now'}
            </button>
            <button
              type="button"
              onClick={handleQuickViewClick}
              aria-label={`View syllabus for ${course.title}`}
              title="View full syllabus"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'border-white/20 text-slate-200 hover:border-brand-gold hover:text-brand-gold'
                  : 'border-slate-300 text-slate-700 hover:border-slate-900 hover:bg-slate-50'
              }`}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
