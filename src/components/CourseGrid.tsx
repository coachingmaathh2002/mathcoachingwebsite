import React, { useState, useRef, useEffect } from 'react';
import { COURSES } from '../constants';
import { Course } from '../types';
import { CoursePosterCard } from './CoursePosterCard';
import { CourseModal } from './CourseModal';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  ArrowRight,
  LayoutGrid,
  Rows,
} from 'lucide-react';

interface CourseSectionGroup {
  id: 'flagship' | 'semester' | 'cbse' | 'icse' | 'fyug';
  title: string;
  subtitle: string;
  filterKey: string;
}

const SECTION_GROUPS: CourseSectionGroup[] = [
  {
    id: 'flagship',
    title: 'Flagship & WBJEE Courses',
    subtitle: 'High-impact WB Board & engineering entrance batches',
    filterKey: 'WBJEE',
  },
  {
    id: 'semester',
    title: 'West Bengal Board Semester Batches',
    subtitle: 'Class 11 Sem 1–2, 3rd Semester MCQ Sprint & Class 12 Sem 4',
    filterKey: 'WB Board',
  },
  {
    id: 'cbse',
    title: 'CBSE Class 8 to 12 Courses',
    subtitle: 'NCERT, Exemplar, Board & CUET mathematics mastery',
    filterKey: 'CBSE',
  },
  {
    id: 'icse',
    title: 'ICSE & ISC Class 8 to 12 Courses',
    subtitle: 'CISCE Selina/ML Aggarwal foundation & board tracks',
    filterKey: 'ICSE',
  },
  {
    id: 'fyug',
    title: 'Mathematics Honours (FYUG · NEP 2020)',
    subtitle: '4-Year UG Honours batches for CU, JU, VU, BU & WBSU',
    filterKey: 'FYUG Honours',
  },
];

const FILTER_TABS = [
  'All',
  'WB Board',
  'WBJEE',
  'CBSE',
  'ICSE',
  'FYUG Honours',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
];

const BatchRowCarousel: React.FC<{
  title: string;
  subtitle: string;
  courses: Course[];
  onQuickView: (course: Course) => void;
  onEnroll: (course: Course) => void;
  onViewAll: () => void;
}> = ({ title, subtitle, courses, onQuickView, onEnroll, onViewAll }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollRow = (dir: 'left' | 'right') => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir === 'left' ? -348 : 348, behavior: 'smooth' });
    }
  };

  if (courses.length === 0) return null;

  return (
    <div>
      {/* Row Header */}
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">{subtitle}</p>
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollRow('left')}
            aria-label={`Scroll ${title} left`}
            className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 hover:border-brand-gold/50 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollRow('right')}
            aria-label={`Scroll ${title} right`}
            className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 hover:border-brand-gold/50 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Batch Track (next card peeks in cleanly) */}
      <div
        ref={rowRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 pt-1 px-0.5 snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {courses.map((course) => (
          <CoursePosterCard
            key={course.id}
            course={course}
            onQuickView={onQuickView}
            onEnroll={onEnroll}
          />
        ))}
      </div>

      {/* Centered "View All Batches ›" Button matching Reference Rhythm */}
      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 border border-brand-gold/25 hover:border-brand-gold/55 text-brand-goldLight text-xs font-semibold tracking-wide transition-colors cursor-pointer"
        >
          <span>View All Batches</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export const CourseGrid: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeModalCourse, setActiveModalCourse] = useState<Course | null>(null);

  useEffect(() => {
    const handleOpenCourseModal = (e: Event) => {
      const courseId = (e as CustomEvent<string>).detail;
      const found = COURSES.find((c) => c.id === courseId);
      if (found) {
        setActiveModalCourse(found);
      }
    };
    window.addEventListener('open-course-modal', handleOpenCourseModal);
    return () => window.removeEventListener('open-course-modal', handleOpenCourseModal);
  }, []);

  const handleEnroll = (course: Course) => {
    const courseSelectMap: Record<string, string> = {
      'wb-10': 'WB Board Class 10 (Madhyamik)',
      'wb-11-s1': 'WB Board Class 11 (Sem 1 & 2)',
      'wb-11-s2': 'WB Board Class 11 (Sem 1 & 2)',
      'wb-12-s3': 'WB Board Class 12 (Semester 3)',
      'wb-12-s3-sprint': 'WB Board 3rd Semester (MCQ & Mock Sprint)',
      'wb-12-s4': 'WB Board Class 12 (Semester 4)',
      'wbjee': 'WBJEE Full Maths Mastery',
      'cbse-8': 'CBSE Class 8–10',
      'cbse-9': 'CBSE Class 8–10',
      'cbse-10': 'CBSE Class 8–10',
      'cbse-11': 'CBSE Class 11–12',
      'cbse-12': 'CBSE Class 11–12',
      'icse-8': 'ICSE Class 8–10',
      'icse-9': 'ICSE Class 8–10',
      'icse-10': 'ICSE Class 8–10',
      'icse-11': 'ICSE / ISC Class 11–12',
      'icse-12': 'ICSE / ISC Class 11–12',
      'fyug-sem1-2': 'Math Honours FYUG (NEP 2020)',
      'fyug-sem3-4': 'Math Honours FYUG (NEP 2020)',
      'fyug-sem5-8': 'Math Honours FYUG (NEP 2020)',
      'ug-honours': 'UG Maths Honours (B.Sc)',
    };

    const courseSelect = document.getElementById('enquiry-course') as HTMLSelectElement | null;
    if (courseSelect) {
      const mappedValue = courseSelectMap[course.id];
      if (mappedValue) {
        courseSelect.value = mappedValue;
        courseSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 76,
        behavior: 'smooth',
      });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }, 550);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (course: Course) => {
    if (!normalizedQuery) return true;
    const haystack = [
      course.title,
      course.tagline,
      course.category,
      course.gradeTag,
      course.batchTarget,
      ...(course.syllabusTopics || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const matchesTab = (course: Course, tab: string) => {
    if (tab === 'All') return true;
    if (tab === 'CBSE') return course.courseGroup === 'cbse';
    if (tab === 'ICSE') return course.courseGroup === 'icse';
    if (tab === 'FYUG Honours') return course.courseGroup === 'fyug';
    if (tab === 'WB Board') {
      return course.id.startsWith('wb-') && course.id !== 'wbjee';
    }
    return course.gradeTag === tab;
  };

  const filteredCourses = COURSES.filter((course) => {
    if (!matchesSearch(course)) return false;
    return matchesTab(course, selectedTab);
  });

  const showGroupedRows =
    viewMode === 'carousel' && selectedTab === 'All' && !normalizedQuery;

  return (
    <section id="courses" className="py-16 sm:py-24 bg-[#0a0e16] relative overflow-hidden">
      {/* Subtle Top & Bottom Hairline Dividers */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/35 to-transparent pointer-events-none" />
      <div className="absolute top-24 left-1/4 w-[480px] h-[360px] bg-brand-gold/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading & View Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold mb-2">
              Batch Catalog
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Explore Our <span className="gold-text-sheen">Academic Batches</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Compact Search Bar (Matches Reference Header Utility) */}
            <div className="relative w-56 sm:w-64">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search batches or topics..."
                aria-label="Search batches or topics"
                className="w-full h-10 pl-9 pr-8 rounded-lg bg-dark-900 border border-white/12 focus:border-brand-gold/60 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Carousel / Grid Toggle */}
            <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-dark-900 border border-white/10">
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                aria-label="Row scroll view"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-brand-gold text-dark-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Rows size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-brand-gold text-dark-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Minimal Underline Filter Tabs (Directly inspired by reference screenshot) */}
        <div
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar border-b border-white/10 mb-10"
          role="tablist"
          aria-label="Filter courses by class or exam"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = selectedTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTab(tab)}
                className={`relative px-3.5 sm:px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  isActive ? 'text-brand-goldLight' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] bg-brand-gold rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Grouped Horizontal Batch Carousels (Default "All" View) ───────── */}
        {showGroupedRows ? (
          <div className="space-y-14">
            {SECTION_GROUPS.map((group) => (
              <BatchRowCarousel
                key={group.id}
                title={group.title}
                subtitle={group.subtitle}
                courses={COURSES.filter((c) => c.courseGroup === group.id).sort((a, b) =>
                  (a.cardTheme === 'dark' ? 1 : 0) - (b.cardTheme === 'dark' ? 1 : 0)
                )}
                onQuickView={setActiveModalCourse}
                onEnroll={handleEnroll}
                onViewAll={() => {
                  setSelectedTab(group.filterKey);
                  setViewMode('grid');
                }}
              />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          /* ── Filtered / Search / Full Grid View ─────────────────────────── */
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-300">
                Showing <span className="font-bold text-white">{filteredCourses.length}</span>{' '}
                {selectedTab !== 'All' ? `${selectedTab} ` : ''}
                {filteredCourses.length === 1 ? 'batch' : 'batches'}
                {normalizedQuery ? ` for “${searchQuery.trim()}”` : ''}
              </p>
              {(selectedTab !== 'All' || normalizedQuery || viewMode === 'grid') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTab('All');
                    setSearchQuery('');
                    setViewMode('carousel');
                  }}
                  className="text-xs font-semibold text-brand-gold hover:text-brand-goldLight underline underline-offset-4 cursor-pointer"
                >
                  Back to Grouped View
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center sm:justify-items-stretch">
              {filteredCourses.map((course) => (
                <div key={course.id} className="w-full flex justify-center [&>article]:w-full [&>article]:max-w-[380px]">
                  <CoursePosterCard
                    course={course}
                    onQuickView={setActiveModalCourse}
                    onEnroll={handleEnroll}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ── Empty Search State ─────────────────────────────────────────── */
          <div className="text-center py-16 rounded-2xl border border-dashed border-white/15 bg-dark-900/50">
            <p className="text-base font-semibold text-white mb-1">No matching batches found</p>
            <p className="text-xs text-slate-400 mb-5">
              Try searching for WBJEE, Calculus, Semester 3, Class 10, or Honours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTab('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-lg bg-brand-gold text-dark-950 text-xs font-bold cursor-pointer"
            >
              Show All Batches
            </button>
          </div>
        )}

        {/* Bottom Guidance Callout */}
        <div className="text-center mt-16 pt-8 border-t border-white/10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-dark-900 hover:bg-dark-850 border border-brand-gold/30 hover:border-brand-gold/60 text-white text-sm font-semibold transition-colors group"
          >
            <span>Need help selecting the right batch? Request Free Guidance</span>
            <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Quick View Modal */}
      <CourseModal
        course={activeModalCourse}
        onClose={() => setActiveModalCourse(null)}
        onEnroll={handleEnroll}
      />
    </section>
  );
};
