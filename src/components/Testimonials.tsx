import React, { useState, useRef } from 'react';
import {
  Star,
  GraduationCap,
  Award,
  TrendingUp,
  Trophy,
  School,
  ArrowRight,
  MessageSquare,
  X,
  Send,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export interface TestimonialItem {
  id: number;
  name: string;
  institution: string;
  role: string;
  category: 'WBJEE' | 'Class12' | 'Madhyamik' | 'Honours';
  categoryLabel: string;
  scoreHighlight: string;
  courseName: string;
  bengaliQuote: string;
  content: string;
  keyTakeaway: string;
  year: string;
  verifiedScore: string;
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 1,
    name: 'Priya Das',
    institution: 'South Point High School, Kolkata',
    role: 'WBJEE 2024 Rank 145 (B.Tech CSE, Jadavpur Univ)',
    category: 'WBJEE',
    categoryLabel: 'WBJEE Engineering',
    scoreHighlight: 'WBJEE Rank 145',
    courseName: 'WBJEE Full Maths Mastery Program',
    bengaliQuote: '“রাজ স্যারের ক্যালকুলাস শর্টকাট আর মক টেস্ট অ্যানালিসিস আমার র‍্যাংক এনে দিয়েছে।”',
    content:
      "The conceptual clarity I gained under Raj Sir was unmatched. He doesn't just solve problems; he trains your brain to break down complex Calculus and Coordinate Geometry into quick visual steps. In the actual WBJEE exam, I finished the Mathematics paper 25 minutes ahead of schedule.",
    keyTakeaway: 'Mastered 40+ speed shortcuts in Coordinate Geometry & Definite Integrals',
    year: '2024',
    verifiedScore: 'Math Score: 88.5/100 (WBJEE Category 1, 2 & 3)',
  },
  {
    id: 2,
    name: 'Sourav Ganguly',
    institution: 'Hindu School, College Street, Kolkata',
    role: 'WBCHSE HS Board — 99/100 in Mathematics',
    category: 'Class12',
    categoryLabel: 'WB Board Class 12',
    scoreHighlight: '99/100 HS Board',
    courseName: 'WB Board Class 12 (Semester 3 & 4)',
    bengaliQuote: '“একাদশ শ্রেণিতে যে অঙ্কে ভয় ছিল, দ্বাদশ শ্রেণিতে সেটাই আমার প্রিয় বিষয় হয়ে উঠল।”',
    content:
      'I entered Class 12 with severe anxiety after struggling with Class 11 Trigonometry. Raj Sir broke down Matrix Algebra, Relations, Functions, and Second Order Derivatives with such elegance that every theorem felt intuitive. The handwritten model question solutions were a lifesaver for the board examination.',
    keyTakeaway: 'Progressed from 64% in Class 11 to 99% in Class 12 Board Finals',
    year: '2024',
    verifiedScore: 'Board Result: 99/100 (Theory 79/80 + Project 20/20)',
  },
  {
    id: 3,
    name: 'Subham Mukherjee',
    institution: 'Barrackpore Govt. High School',
    role: 'WBCHSE Semester 3 Topper (Mid-Term 40/40)',
    category: 'Class12',
    categoryLabel: 'WB Board Class 12',
    scoreHighlight: '40/40 Sem 3 Topper',
    courseName: 'WB Board Class 12 (Third Semester New System)',
    bengaliQuote: '“নতুন সেমিস্টার পদ্ধতির সম্পূর্ণ সিলেবাস রাজ স্যার নিখুঁতভাবে করিয়ে দিয়েছেন।”',
    content:
      "When the West Bengal Council introduced the Semester System for Class 12, our school lacked updated materials. Raj Sir immediately provided unit-wise syllabus coverage for Relations, Matrices, Determinants, Limits, and Bayes' Theorem. His chapter mock tests gave me 100% confidence.",
    keyTakeaway: 'Unit 1–4 comprehensive syllabus mastery with 300+ timed practice MCQs',
    year: '2025–26',
    verifiedScore: 'Semester 3 Assessment: 40/40 Perfect Score',
  },
  {
    id: 4,
    name: 'Aritra Banerjee',
    institution: 'Ramakrishna Mission Vidyapith, Purulia',
    role: 'Madhyamik Examination — 100/100 in Mathematics',
    category: 'Madhyamik',
    categoryLabel: 'Class 10 Madhyamik',
    scoreHighlight: '100/100 Madhyamik',
    courseName: 'WB Board Class 10 Foundation Batch',
    bengaliQuote: '“মাধ্যমিকে ১০০ তে ১০০ পাওয়া ছিল আমার স্বপ্ন, রাজ স্যারের গাইডেন্সে তা সত্যি হলো।”',
    content:
      "Mathematics was always intimidating until I joined the Madhyamik Foundation Batch. Sir's geometric theorem visualization and arithmetic problem sets made every concept transparent. Daily doubt resolution on WhatsApp ensured no doubt remained unsolved before exam day.",
    keyTakeaway: 'Zero errors across Arithmetic, Geometry riders, and Mensuration 3D',
    year: '2024',
    verifiedScore: 'WBBSE Madhyamik: 100/100 Mathematics',
  },
  {
    id: 5,
    name: 'Anirban Roy',
    institution: 'Jadavpur University, Kolkata',
    role: 'B.Sc Mathematics Honours (First Class Ranker)',
    category: 'Honours',
    categoryLabel: 'B.Sc Math Honours',
    scoreHighlight: '9.32 CGPA · JU',
    courseName: 'UG Mathematics Honours (B.Sc Advanced)',
    bengaliQuote: '“রিয়েল অ্যানালিসিস এবং অ্যাবস্ট্রাক্ট অ্যালজেব্রার এমন গভীর বিশ্লেষণ সচরাচর পাওয়া যায় না।”',
    content:
      'School math is all about calculation, but University Honours is pure abstract logic. Finding a mentor who can teach Real Analysis, Metric Spaces, and Modern Algebra with deep proofs is rare in Kolkata. Raj Sir bridged that gap seamlessly, helping me secure first class marks in every semester.',
    keyTakeaway: 'Specialized in Point Set Topology, Riemann Integration & Group Theory',
    year: '2024',
    verifiedScore: 'CGPA: 9.32 / 10.00 (Department Top 3)',
  },
  {
    id: 6,
    name: 'Riya Sen',
    institution: 'Salt Lake School, CA Block, Kolkata',
    role: 'JEE Main 99.2%ile & WBJEE Rank 310',
    category: 'WBJEE',
    categoryLabel: 'WBJEE Engineering',
    scoreHighlight: '99.2%ile JEE Main',
    courseName: 'WBJEE & JEE Competitive Sprint',
    bengaliQuote: '“কঠিন প্রবলেম কিভাবে ২ মিনিটে নির্ভুল সমাধান করা যায়, রাজ স্যার তা শিখিয়েছেন।”',
    content:
      'The biggest barrier in engineering entrance exams is time management and negative marking. Sir taught us elimination techniques, dimensional analysis, and parametric substitution methods that allowed me to solve 30+ math questions in under 45 minutes with 95% accuracy.',
    keyTakeaway: 'Boosted problem-solving speed from 4 mins/problem to under 90 seconds',
    year: '2024',
    verifiedScore: 'JEE Main Maths: 99.42 NTA Percentile',
  },
  {
    id: 7,
    name: 'Sneha Mitra',
    institution: 'Bethune Collegiate School, Kolkata',
    role: 'ISI B.Math Entrance Qualified',
    category: 'WBJEE',
    categoryLabel: 'WBJEE & Elite Entrances',
    scoreHighlight: 'ISI Rank 18',
    courseName: 'ISI, CMI & Advanced Olympiad Mathematics',
    bengaliQuote: '“আইএসআই এন্ট্রান্সের সাবজেক্টিভ প্রুফ লেখার কৌশল স্যার অসাধারণভাবে শিখিয়েছেন।”',
    content:
      "Cracking ISI requires rigorous subjective writing and out-of-the-box mathematical ingenuity. Raj Sir's problem discussions went beyond routine board methods, exposing us to number theory, combinatorics, and functional equations with sheer joy.",
    keyTakeaway: 'Qualified ISI B.Math subjective test & secured WBJEE Rank 208',
    year: '2023',
    verifiedScore: 'ISI Entrance Written Merit List Rank 18',
  },
  {
    id: 8,
    name: 'Debasmita Paul',
    institution: 'DPS Megacity, Kolkata',
    role: 'CBSE Class 12 — 98/100 & WBJEE Rank 420',
    category: 'Class12',
    categoryLabel: 'WB Board & CBSE Class 12',
    scoreHighlight: '98/100 CBSE Board',
    courseName: 'Senior Secondary Integrated Math Program',
    bengaliQuote: '“কনসেপ্ট ক্লিয়ার থাকলে বোর্ড এবং কম্পিটিটিভ—উভয় পরীক্ষাতেই শীর্ষস্থান পাওয়া সম্ভব।”',
    content:
      "Balancing board preparation with engineering entrances was overwhelming until I joined Raj Sir's integrated batch. The syllabus mapping allowed me to master topics simultaneously for both formats without having to study twice. His guidance on 3D Geometry and Probability was exceptional.",
    keyTakeaway: 'Maintained 98%+ accuracy across Probability distributions & Vector spaces',
    year: '2024',
    verifiedScore: 'CBSE Class 12: 98/100 (Overall 96.6%)',
  },
];

const METRICS = [
  { icon: Trophy, value: '150+', label: 'Top 500 WBJEE Ranks' },
  { icon: Award, value: '99/100', label: 'Highest HS Board Score' },
  { icon: GraduationCap, value: '98.4%', label: 'Distinction Rate' },
  { icon: Star, value: '4.98/5', label: 'Student Rating' },
];

export const Testimonials: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStoryModal, setSelectedStoryModal] = useState<TestimonialItem | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewFormSubmitted, setReviewFormSubmitted] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);

  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCourse, setReviewerCourse] = useState('WB Board Class 12 (Third Semester)');
  const [reviewerScore, setReviewerScore] = useState('');
  const [reviewerText, setReviewerText] = useState('');

  const filterTabs = [
    { id: 'All', label: 'All', count: TESTIMONIALS_DATA.length },
    { id: 'WBJEE', label: 'WBJEE', count: TESTIMONIALS_DATA.filter((t) => t.category === 'WBJEE').length },
    { id: 'Class12', label: 'Class 12', count: TESTIMONIALS_DATA.filter((t) => t.category === 'Class12').length },
    { id: 'Madhyamik', label: 'Class 10', count: TESTIMONIALS_DATA.filter((t) => t.category === 'Madhyamik').length },
    { id: 'Honours', label: 'Honours', count: TESTIMONIALS_DATA.filter((t) => t.category === 'Honours').length },
  ];

  const filteredList =
    selectedCategory === 'All'
      ? TESTIMONIALS_DATA
      : TESTIMONIALS_DATA.filter((item) => item.category === selectedCategory);

  const scrollRail = (direction: 'prev' | 'next') => {
    if (!railRef.current) return;
    const step = Math.max(railRef.current.clientWidth * 0.8, 320);
    railRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const reviewWaHref = `https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Student Review for Raj Sir Math Academy:\nName: ${reviewerName}\nCourse: ${reviewerCourse}\nScore/Rank: ${reviewerScore || 'N/A'}\nReview: ${reviewerText}`
  )}`;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewFormSubmitted(true);
  };

  const closeReviewModal = () => {
    setIsReviewModalOpen(false);
    setReviewFormSubmitted(false);
    setReviewerName('');
    setReviewerScore('');
    setReviewerText('');
  };

  return (
    <section
      id="testimonials"
      aria-label="Results and Rankers"
      className="py-16 sm:py-20 bg-dark-900 relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold mb-2">
              Results &amp; Rankers · Est. 2009
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif-royal font-bold text-white leading-tight text-balance">
              Proven Board &amp;{' '}
              <span className="text-transparent bg-clip-text bg-accent-gradient">
                WBJEE Outcomes
              </span>
            </h2>
            <p className="text-sm text-brand-gold/90 font-bengali mt-1.5">
              শিক্ষার্থীদের কণ্ঠে সাফল্যের কথা — ধারাবাহিকতায় রচিত শ্রেষ্ঠত্ব
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-dark-950 border border-brand-gold/30 hover:border-brand-gold text-brand-gold text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <MessageSquare size={13} />
              <span>Share Review</span>
            </button>
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                aria-label="Scroll results left"
                className="w-9 h-9 rounded-full bg-dark-950 border border-white/15 hover:border-brand-gold/50 text-slate-300 hover:text-brand-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('next')}
                aria-label="Scroll results right"
                className="w-9 h-9 rounded-full bg-dark-950 border border-white/15 hover:border-brand-gold/50 text-slate-300 hover:text-brand-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 pb-8 border-b border-white/10">
          {METRICS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="flex items-center gap-3 rounded-xl bg-dark-950/70 border border-white/10 px-4 py-3"
              >
                <div className="w-9 h-9 rounded-lg bg-brand-gold/10 text-brand-gold flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </div>
                <div className="min-w-0 tabular-nums">
                  <div className="text-lg font-serif-royal font-bold text-white leading-tight">
                    {m.value}
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">{m.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Underline Filter Tabs */}
        <div className="flex items-center gap-6 overflow-x-auto border-b border-white/10 mb-6 no-scrollbar">
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => handleCategoryChange(tab.id)}
                className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  active ? 'text-brand-goldLight font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 text-[11px] tabular-nums text-slate-500">
                  ({tab.count})
                </span>
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Horizontal Results & Rankers Carousel */}
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
        >
          {filteredList.map((item) => (
            <article
              key={item.id}
              className="snap-start flex-shrink-0 w-[85%] sm:w-[360px] lg:w-[380px] rounded-2xl bg-dark-950 border border-white/10 hover:border-brand-gold/45 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-brand-gold tabular-nums">
                    {item.scoreHighlight} · {item.year}
                  </span>
                  <div className="flex gap-0.5 text-brand-gold" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <p className="text-brand-goldLight text-xs sm:text-sm font-bengali font-medium mb-2 line-clamp-1">
                  {item.bengaliQuote}
                </p>

                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed line-clamp-3 mb-3">
                  &ldquo;{item.content}&rdquo;
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedStoryModal(item)}
                  className="text-xs text-brand-gold font-medium inline-flex items-center gap-1 hover:underline cursor-pointer mb-5"
                >
                  <span>Read full story</span>
                  <ArrowRight size={12} />
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-dark-900 border border-brand-gold/35 flex items-center justify-center font-serif-royal font-bold text-xs text-brand-gold shrink-0">
                  {getInitials(item.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-semibold text-sm truncate">{item.name}</h3>
                  <p className="text-[11px] text-brand-gold truncate">{item.role}</p>
                  <p className="text-[11px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                    <School size={11} className="text-slate-500 shrink-0" />
                    <span className="truncate">{item.institution}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Testimonial Modal */}
      {selectedStoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedStoryModal(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-dark-900 border border-brand-gold/40 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStoryModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-dark-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-white/10"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-4 mb-6 pr-10">
              <div className="w-14 h-14 rounded-full bg-dark-950 border border-brand-gold flex items-center justify-center font-serif-royal font-bold text-lg text-brand-gold shrink-0">
                {getInitials(selectedStoryModal.name)}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                  {selectedStoryModal.categoryLabel} · Batch {selectedStoryModal.year}
                </p>
                <h3 className="text-xl font-serif-royal font-bold text-white mt-0.5">
                  {selectedStoryModal.name}
                </h3>
                <p className="text-xs text-brand-gold font-medium">{selectedStoryModal.role}</p>
                <p className="text-xs text-slate-400 mt-0.5">{selectedStoryModal.institution}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-brand-gold/10 border border-brand-gold/25 mb-5">
              <p className="text-brand-gold font-bengali font-semibold text-base sm:text-lg">
                {selectedStoryModal.bengaliQuote}
              </p>
            </div>

            <p className="text-slate-200 text-sm leading-relaxed font-light mb-6">
              &ldquo;{selectedStoryModal.content}&rdquo;
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-dark-950 border border-white/10 mb-5 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Enrolled Program</span>
                <span className="text-white font-medium">{selectedStoryModal.courseName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Verified Record</span>
                <span className="text-brand-gold font-mono font-bold tabular-nums">
                  {selectedStoryModal.verifiedScore}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-300 mb-6">
              <TrendingUp size={15} className="text-brand-gold flex-shrink-0 mt-0.5" />
              <p>
                <span className="text-brand-gold font-semibold">Key Growth: </span>
                {selectedStoryModal.keyTakeaway}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStoryModal(null)}
                className="px-6 py-2.5 rounded-xl bg-accent-gradient text-dark-950 text-xs font-bold tracking-wider uppercase hover:opacity-90 transition-opacity cursor-pointer"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review Submission Modal */}
      {isReviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={closeReviewModal}
        >
          <div
            className="relative w-full max-w-lg bg-dark-900 border border-brand-gold/40 rounded-3xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeReviewModal}
              className="absolute top-5 right-5 p-2 rounded-full bg-dark-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-white/10"
              aria-label="Close review modal"
            >
              <X size={18} />
            </button>

            <div className="mb-5 pr-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold mb-1.5">
                Student Voice
              </p>
              <h3 className="text-xl sm:text-2xl font-serif-royal font-bold text-white">
                Share Your Academic Journey
              </h3>
            </div>

            {reviewFormSubmitted ? (
              <div className="p-6 rounded-2xl bg-dark-950 border border-brand-gold/30 text-center">
                <CheckCircle2 size={36} className="text-brand-gold mx-auto mb-3" />
                <h4 className="text-lg font-serif-royal font-bold text-white mb-1.5">
                  Review Ready to Send
                </h4>
                <p className="text-xs text-slate-300 mb-5">
                  Send your review directly to Raj Sir Math Academy on WhatsApp for verification.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                  <a
                    href={reviewWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent-gradient text-dark-950 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    <Send size={13} />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeReviewModal}
                    className="px-4 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g., Anik Sen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/15 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Course *
                    </label>
                    <select
                      value={reviewerCourse}
                      onChange={(e) => setReviewerCourse(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-dark-950 border border-white/15 text-white text-xs focus:outline-none focus:border-brand-gold transition-colors"
                    >
                      <option value="WB Board Class 12 (Third Semester)">Class 12 (Semester 3)</option>
                      <option value="WB Board Class 12 (Fourth Semester)">Class 12 (Semester 4)</option>
                      <option value="WB Board Class 10 (Madhyamik)">Class 10 (Madhyamik)</option>
                      <option value="WBJEE Mathematics Mastery">WBJEE Mastery</option>
                      <option value="B.Sc Mathematics Honours">B.Sc Honours</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Score or Rank
                    </label>
                    <input
                      type="text"
                      value={reviewerScore}
                      onChange={(e) => setReviewerScore(e.target.value)}
                      placeholder="e.g., 96/100"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/15 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Your Experience *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={reviewerText}
                    onChange={(e) => setReviewerText(e.target.value)}
                    placeholder="Share how Raj Sir's classes, notes, or mock tests helped your preparation..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/15 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-accent-gradient text-dark-950 text-xs font-bold tracking-wider uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={13} />
                  <span>Continue to WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
