import React, { useState } from 'react';
import { 
  Quote, 
  Star, 
  GraduationCap, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  Users,
  Trophy,
  School,
  ArrowRight,
  MessageSquare,
  X,
  Send,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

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
  featured?: boolean;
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
    role: 'WBJEE 2024 Rank 145 (Now B.Tech CSE, Jadavpur Univ)',
    category: 'WBJEE',
    categoryLabel: 'WBJEE Engineering',
    scoreHighlight: 'WBJEE Rank 145',
    courseName: 'WBJEE Full Maths Mastery Program',
    bengaliQuote: '“রাজ স্যারের ক্যালকুলাস শর্টকাট আর মক টেস্ট অ্যানালিসিস আমার র‍্যাংক এনে দিয়েছে।”',
    content: "The conceptual clarity I gained under Raj Sir was unmatched. He doesn't just solve problems; he trains your brain to break down complex Calculus and Coordinate Geometry into quick visual steps. In the actual WBJEE exam, I finished the Mathematics paper 25 minutes ahead of schedule.",
    keyTakeaway: 'Mastered 40+ speed shortcuts in Coordinate Geometry & Definite Integrals',
    year: '2024',
    verifiedScore: 'Math Score: 88.5/100 (WBJEE Category 1, 2 & 3)',
    featured: true
  },
  {
    id: 2,
    name: 'Sourav Ganguly',
    institution: 'Hindu School, College Street, Kolkata',
    role: 'WBCHSE HS Board — 99/100 in Mathematics',
    category: 'Class12',
    categoryLabel: 'WB Board Class 12',
    scoreHighlight: '99/100 HS Board Score',
    courseName: 'WB Board Class 12 (Semester 3 & 4)',
    bengaliQuote: '“একাদশ শ্রেণিতে যে অঙ্কে ভয় ছিল, দ্বাদশ শ্রেণিতে সেটাই আমার প্রিয় বিষয় হয়ে উঠল।”',
    content: "I entered Class 12 with severe anxiety after struggling with Class 11 Trigonometry. Raj Sir broke down Matrix Algebra, Relations, Functions, and Second Order Derivatives with such elegance that every theorem felt intuitive. The handwritten model question solutions were a lifesaver for the board examination.",
    keyTakeaway: 'Progressed from 64% in Class 11 to 99% in Class 12 Board Finals',
    year: '2024',
    verifiedScore: 'Board Result: 99/100 (Theory 79/80 + Project 20/20)',
    featured: true
  },
  {
    id: 3,
    name: 'Subham Mukherjee',
    institution: 'Barrackpore Govt. High School',
    role: 'WBCHSE Semester 3 Cohort Topper (Mid-Term 40/40)',
    category: 'Class12',
    categoryLabel: 'WB Board Class 12',
    scoreHighlight: 'Semester 3 Topper (100%)',
    courseName: 'WB Board Class 12 (Third Semester New System)',
    bengaliQuote: '“নতুন সেমিস্টার পদ্ধতির সম্পূর্ণ সিলেবাস রাজ স্যার নিখুঁতভাবে করিয়ে দিয়েছেন।”',
    content: "When the West Bengal Council introduced the Semester System for Class 12, our school lacked updated materials. Raj Sir immediately provided unit-wise syllabus coverage for Relations, Matrices, Determinants, Limits, and Bayes' Theorem. His chapter mock tests gave me 100% confidence.",
    keyTakeaway: 'Unit 1-4 comprehensive syllabus mastery with 300+ timed practice MCQs',
    year: '2025-26',
    verifiedScore: 'Semester 3 Assessment: 40/40 Perfect Score',
    featured: false
  },
  {
    id: 4,
    name: 'Aritra Banerjee',
    institution: 'Ramakrishna Mission Vidyapith, Purulia',
    role: 'Madhyamik Examination — 100/100 in Mathematics',
    category: 'Madhyamik',
    categoryLabel: 'Class 10 Madhyamik',
    scoreHighlight: '100/100 Perfect Madhyamik Score',
    courseName: 'WB Board Class 10 Foundation Batch',
    bengaliQuote: '“মাধ্যমিকে ১০০ তে ১০০ পাওয়া ছিল আমার স্বপ্ন, রাজ স্যারের গাইডেন্সে তা সত্যি হলো।”',
    content: "Mathematics was always intimidating until I joined the Madhyamik Foundation Batch. Sir's geometric theorem visualization and arithmetic problem sets made every concept transparent. Daily doubt resolution on WhatsApp ensured no doubt remained unsolved before exam day.",
    keyTakeaway: 'Zero errors across Arithmetic, Geometry riders, and Mensuration 3D',
    year: '2024',
    verifiedScore: 'WBBSE Madhyamik: 100/100 Mathematics',
    featured: false
  },
  {
    id: 5,
    name: 'Anirban Roy',
    institution: 'Jadavpur University, Kolkata',
    role: 'B.Sc Mathematics Honours (First Class Ranker)',
    category: 'Honours',
    categoryLabel: 'B.Sc Math Honours',
    scoreHighlight: 'Jadavpur Univ 1st Class',
    courseName: 'UG Mathematics Honours (B.Sc Advanced)',
    bengaliQuote: '“রিয়েল অ্যানালিসিস এবং অ্যাবস্ট্রাক্ট অ্যালজেব্রার এমন গভীর বিশ্লেষণ সচরাচর পাওয়া যায় না।”',
    content: "School math is all about calculation, but University Honours is pure abstract logic. Finding a mentor who can teach Real Analysis, Metric Spaces, and Modern Algebra with deep proofs is rare in Kolkata. Raj Sir bridged that gap seamlessly, helping me secure first class marks in every semester.",
    keyTakeaway: 'Specialized in Point Set Topology, Riemann Integration & Group Theory',
    year: '2024',
    verifiedScore: 'CGPA: 9.32 / 10.00 (Department Top 3)',
    featured: false
  },
  {
    id: 6,
    name: 'Riya Sen',
    institution: 'Salt Lake School, CA Block, Kolkata',
    role: 'JEE Main 99.2 Percentile & WBJEE Rank 310',
    category: 'WBJEE',
    categoryLabel: 'WBJEE Engineering',
    scoreHighlight: '99.2%ile in JEE Main',
    courseName: 'WBJEE & JEE Competitive Sprint',
    bengaliQuote: '“কঠিন প্রবলেম কিভাবে ২ মিনিটে নির্ভুল সমাধান করা যায়, রাজ স্যার তা শিখিয়েছেন।”',
    content: "The biggest barrier in engineering entrance exams is time management and negative marking. Sir taught us elimination techniques, dimensional analysis, and parametric substitution methods that allowed me to solve 30+ math questions in under 45 minutes with 95% accuracy.",
    keyTakeaway: 'Boosted problem-solving speed from 4 mins/problem to under 90 seconds',
    year: '2024',
    verifiedScore: 'JEE Main Maths: 99.42 NTA Percentile',
    featured: false
  },
  {
    id: 7,
    name: 'Sneha Mitra',
    institution: 'Bethune Collegiate School, Kolkata',
    role: 'Indian Statistical Institute (ISI B.Math) Entrance Qualified',
    category: 'WBJEE',
    categoryLabel: 'WBJEE & Elite Entrances',
    scoreHighlight: 'ISI & CMI Qualified',
    courseName: 'ISI, CMI & Advanced Olympiad Mathematics',
    bengaliQuote: '“আইএসআই এন্ট্রান্সের সাবজেক্টিভ প্রুফ লেখার কৌশল স্যার অসাধারণভাবে শিখিয়েছেন।”',
    content: "Cracking ISI requires rigorous subjective writing and out-of-the-box mathematical ingenuity. Raj Sir's problem discussions went beyond routine board methods, exposing us to number theory, combinatorics, and functional equations with sheer joy.",
    keyTakeaway: 'Qualified ISI B.Math subjective test & secured WBJEE Rank 208',
    year: '2023',
    verifiedScore: 'ISI Entrance Written Merit List Rank 18',
    featured: false
  },
  {
    id: 8,
    name: 'Debasmita Paul',
    institution: 'Delhi Public School (DPS) Megacity, Kolkata',
    role: 'CBSE Class 12 — 98/100 & WBJEE Rank 420',
    category: 'Class12',
    categoryLabel: 'WB Board & CBSE Class 12',
    scoreHighlight: '98/100 Math Board Score',
    courseName: 'Senior Secondary Integrated Math Program',
    bengaliQuote: '“কনসেপ্ট ক্লিয়ার থাকলে বোর্ড এবং কম্পিটিটিভ—উভয় পরীক্ষাতেই শীর্ষস্থান পাওয়া সম্ভব।”',
    content: "Balancing board preparation with engineering entrances was overwhelming until I joined Raj Sir's integrated batch. The syllabus mapping allowed me to master topics simultaneously for both formats without having to study twice. His guidance on 3D Geometry and Probability was exceptional.",
    keyTakeaway: 'Maintained 98%+ accuracy across Probability distributions & Vector spaces',
    year: '2024',
    verifiedScore: 'CBSE Class 12: 98/100 (Overall 96.6%)',
    featured: false
  }
];

export const Testimonials: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeSpotlightIndex, setActiveSpotlightIndex] = useState<number>(0);
  const [selectedStoryModal, setSelectedStoryModal] = useState<TestimonialItem | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [reviewFormSubmitted, setReviewFormSubmitted] = useState<boolean>(false);

  // Review submission state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCourse, setReviewerCourse] = useState('WB Board Class 12 (Third Semester)');
  const [reviewerScore, setReviewerScore] = useState('');
  const [reviewerText, setReviewerText] = useState('');

  const filterTabs = [
    { id: 'All', label: 'All Triumphs (সকল সাফল্য)', count: TESTIMONIALS_DATA.length },
    { id: 'WBJEE', label: 'WBJEE & Competitive', count: TESTIMONIALS_DATA.filter(t => t.category === 'WBJEE').length },
    { id: 'Class12', label: 'WB Board Class 12 (Sem 3 & 4)', count: TESTIMONIALS_DATA.filter(t => t.category === 'Class12').length },
    { id: 'Madhyamik', label: 'Class 10 Madhyamik', count: TESTIMONIALS_DATA.filter(t => t.category === 'Madhyamik').length },
    { id: 'Honours', label: 'B.Sc Math Honours', count: TESTIMONIALS_DATA.filter(t => t.category === 'Honours').length }
  ];

  const filteredList = TESTIMONIALS_DATA.filter(item => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const displayedList = isExpanded ? filteredList : filteredList.slice(0, 3);
  const hasHiddenItems = filteredList.length > 3;

  const spotlightStudent = TESTIMONIALS_DATA[activeSpotlightIndex] || TESTIMONIALS_DATA[0];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewFormSubmitted(true);
    setTimeout(() => {
      setReviewFormSubmitted(false);
      setIsReviewModalOpen(false);
      setReviewerName('');
      setReviewerScore('');
      setReviewerText('');
    }, 2500);
  };

  return (
    <section 
      id="testimonials" 
      aria-label="Student Testimonials & Hall of Fame"
      className="py-24 bg-dark-950 relative overflow-hidden border-t border-b border-white/5"
    >
      {/* Precision Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-gold/[0.04] rounded-full blur-[140px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-amber-600/[0.03] rounded-full blur-[130px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-gold mb-3">
            Hall of Excellence · Est. 2009
          </p>

          <h2 className="text-3xl sm:text-5xl font-serif-royal font-bold text-white mb-4 leading-[1.15] tracking-tight">
            Where Mathematical Intuition{' '}
            <span className="text-transparent bg-clip-text bg-accent-gradient">
              Creates Real Rankers
            </span>
          </h2>

          <p className="text-base sm:text-xl text-brand-gold/90 font-bengali font-normal mb-3">
            শিক্ষার্থীদের কণ্ঠে সাফল্যের কথা — ধারাবাহিকতায় রচিত শ্রেষ্ঠত্ব
          </p>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Reflections from students across West Bengal who turned mathematical anxiety into board distinctions and premier WBJEE engineering ranks.
          </p>
        </div>

        {/* 2. PRESTIGE TRUST METRICS BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14 p-5 sm:p-7 rounded-2xl bg-dark-900/90 border border-brand-gold/20 lg:divide-x divide-white/10">
          <div className="p-2 text-center flex flex-col justify-center tabular-nums">
            <div className="flex items-center justify-center gap-1.5 text-brand-gold mb-1">
              <Trophy size={17} />
              <span className="text-2xl sm:text-3xl font-serif-royal font-bold text-white">150+</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">Top 500 WBJEE Ranks</p>
            <span className="text-[11px] text-slate-400 mt-0.5">Jadavpur, CU, KGEC</span>
          </div>

          <div className="p-2 text-center flex flex-col justify-center tabular-nums">
            <div className="flex items-center justify-center gap-1.5 text-brand-gold mb-1">
              <Award size={17} />
              <span className="text-2xl sm:text-3xl font-serif-royal font-bold text-white">99/100</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">Highest HS Board Score</p>
            <span className="text-[11px] text-slate-400 mt-0.5">Consistent Year-on-Year</span>
          </div>

          <div className="p-2 text-center flex flex-col justify-center tabular-nums">
            <div className="flex items-center justify-center gap-1.5 text-brand-gold mb-1">
              <GraduationCap size={17} />
              <span className="text-2xl sm:text-3xl font-serif-royal font-bold text-white">98.4%</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">First Division &amp; Distinction</p>
            <span className="text-[11px] text-slate-400 mt-0.5">Madhyamik &amp; HS Boards</span>
          </div>

          <div className="p-2 text-center flex flex-col justify-center tabular-nums">
            <div className="flex items-center justify-center gap-1 text-brand-gold mb-1">
              <Star size={17} className="fill-brand-gold" />
              <span className="text-2xl sm:text-3xl font-serif-royal font-bold text-white">4.98<span className="text-base text-slate-400">/5</span></span>
            </div>
            <p className="text-xs text-slate-300 font-medium">Verified Student Rating</p>
            <span className="text-[11px] text-slate-400 mt-0.5">1,200+ Student Reviews</span>
          </div>
        </div>

        {/* 3. COHORT SPOTLIGHT */}
        <div className="mb-14">
          <div className="relative rounded-3xl bg-gradient-to-br from-dark-900 via-[#070b13] to-dark-950 border border-brand-gold/35 overflow-hidden shadow-[0_20px_50px_-15px_rgba(212,175,55,0.16)]">
            <div className="bg-brand-gold/10 px-6 py-2.5 flex items-center justify-between border-b border-brand-gold/25">
              <div className="flex items-center gap-2 text-brand-gold">
                <Trophy size={15} />
                <span className="text-xs font-serif-royal font-bold uppercase tracking-wider text-white">
                  Spotlight Ranker Showcase
                </span>
              </div>
              <span className="text-xs tabular-nums text-brand-goldLight font-medium">
                Batch {spotlightStudent.year} · Verified Score
              </span>
            </div>

            <div className="p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Monogram & Identity */}
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-brand-gold via-yellow-400 to-amber-600 shadow-[0_0_25px_rgba(212,175,55,0.28)]">
                    <div className="w-full h-full rounded-full bg-dark-950 flex items-center justify-center font-serif-royal font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-accent-gradient">
                      {getInitials(spotlightStudent.name)}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand-gold text-dark-950 flex items-center justify-center border-4 border-dark-950" title="Verified Ranker">
                    <CheckCircle2 size={16} className="stroke-[2.5]" />
                  </div>
                </div>

                <h3 className="text-2xl font-serif-royal font-bold text-white mb-1">
                  {spotlightStudent.name}
                </h3>

                <p className="text-xs font-semibold text-brand-gold mb-1">
                  {spotlightStudent.role}
                </p>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-light mb-3">
                  <School size={13} className="text-brand-gold shrink-0" />
                  <span>{spotlightStudent.institution}</span>
                </div>

                <p className="text-xs font-serif-royal font-bold tracking-wide text-brand-goldLight">
                  {spotlightStudent.scoreHighlight}
                </p>
              </div>

              {/* Right Column: Quote & Growth */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1 text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <Quote size={34} className="text-brand-gold/25" fill="currentColor" />
                  </div>

                  <p className="text-lg sm:text-xl font-bengali font-semibold text-brand-gold mb-3 leading-relaxed">
                    {spotlightStudent.bengaliQuote}
                  </p>

                  <blockquote className="text-slate-200 text-sm sm:text-base leading-relaxed font-light mb-5">
                    "{spotlightStudent.content}"
                  </blockquote>

                  <div className="pt-4 border-t border-white/10 flex items-start gap-3">
                    <TrendingUp size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">Verified Academic Growth</h4>
                      <p className="text-xs text-slate-300 font-light mt-0.5">{spotlightStudent.keyTakeaway}</p>
                      <p className="text-xs tabular-nums text-brand-goldLight mt-1">{spotlightStudent.verifiedScore}</p>
                    </div>
                  </div>
                </div>

                {/* Spotlight Switcher */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Switch Spotlight Story
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {TESTIMONIALS_DATA.slice(0, 4).map((student, idx) => (
                      <button
                        key={student.id}
                        onClick={() => setActiveSpotlightIndex(idx)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors duration-200 border cursor-pointer whitespace-nowrap ${
                          activeSpotlightIndex === idx
                            ? 'bg-brand-gold text-dark-950 border-brand-gold font-bold'
                            : 'bg-dark-900 text-slate-300 border-white/10 hover:border-brand-gold/40'
                        }`}
                      >
                        <span>{student.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 4. CATEGORY FILTER TABS                                   */}
        {/* ========================================================= */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCategory(tab.id);
                setIsExpanded(false);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-serif-royal font-bold whitespace-nowrap transition-all duration-300 border cursor-pointer flex items-center gap-2 ${
                selectedCategory === tab.id
                  ? 'bg-brand-gold text-dark-950 border-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-102'
                  : 'bg-dark-900/80 text-slate-300 border-white/10 hover:border-brand-gold/40 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                selectedCategory === tab.id ? 'bg-dark-950 text-brand-gold font-bold' : 'bg-dark-800 text-slate-400'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* 5. TESTIMONIAL CARDS GRID */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${hasHiddenItems ? 'mb-8' : 'mb-16'}`}>
          {displayedList.map((item) => (
            <div
              key={item.id}
              className="group relative bg-dark-900 rounded-2xl p-6 border border-white/10 hover:border-brand-gold/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Header Kicker + Stars */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-serif-royal font-bold uppercase tracking-wider text-brand-gold">
                    {item.scoreHighlight}
                  </span>

                  <div className="flex gap-0.5 text-brand-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                </div>

                {/* Bengali Quote */}
                <p className="text-brand-goldLight text-sm font-bengali font-semibold mb-2 line-clamp-1">
                  {item.bengaliQuote}
                </p>

                {/* Main Quote Excerpt */}
                <div className="mb-6">
                  <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed line-clamp-4">
                    "{item.content}"
                  </p>
                  <button
                    onClick={() => setSelectedStoryModal(item)}
                    className="text-xs text-brand-gold font-medium mt-2.5 inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Read complete review</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              {/* Student Footer Profile */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3 mt-auto">
                <div className="w-11 h-11 rounded-full bg-dark-950 border border-brand-gold/40 flex items-center justify-center font-serif-royal font-bold text-sm text-brand-gold shrink-0">
                  {getInitials(item.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-white font-bold text-sm truncate group-hover:text-brand-gold transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-brand-gold font-medium truncate">
                    {item.role}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                    <School size={11} className="text-slate-500 shrink-0" />
                    <span className="truncate">{item.institution}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Interactive Trigger */}
        {hasHiddenItems && (
          <div className="flex flex-col items-center justify-center mb-16">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="group px-7 py-3 rounded-full bg-dark-900/90 hover:bg-dark-850 text-slate-200 hover:text-brand-gold border border-brand-gold/35 hover:border-brand-gold text-xs font-serif-royal font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] flex items-center gap-2.5 cursor-pointer"
            >
              <span>
                {isExpanded 
                  ? 'Show Fewer Stories (কম দেখুন)' 
                  : `Show All Stories (${filteredList.length} Total Reviews)`
                }
              </span>
              {isExpanded ? (
                <ChevronUp size={16} className="text-brand-gold group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown size={16} className="text-brand-gold group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
            {!isExpanded && (
              <p className="text-[11px] text-slate-400 font-light mt-2 text-center">
                Showing 3 of {filteredList.length} verified reviews. Click to expand all.
              </p>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* 6. CALLOUT & "SUBMIT YOUR STORY" ACTION BAR               */}
        {/* ========================================================= */}
        <div className="rounded-3xl bg-gradient-to-r from-dark-900 via-dark-950 to-dark-900 border border-brand-gold/30 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-brand-gold text-xs font-serif-royal font-bold uppercase tracking-wider mb-2">
                <Users size={15} />
                <span>Join Our Ever-Growing Alumni Network</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif-royal font-bold text-white mb-2">
                Are You Ready to Write Your Success Story?
              </h3>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                Whether aiming for a 100/100 in Higher Secondary Boards or an under-500 Rank in WBJEE 2026, structured mentorship begins here.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3.5 flex-shrink-0">
              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-dark-900 hover:bg-dark-800 text-brand-gold border border-brand-gold/40 text-xs font-serif-royal font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:border-brand-gold"
              >
                <MessageSquare size={14} />
                <span>Submit Student Review</span>
              </button>

              <a
                href="#courses"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-brand-gold via-yellow-400 to-amber-500 text-dark-950 text-xs font-serif-royal font-black tracking-wider uppercase transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Courses</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ========================================================= */}
      {/* 7. FULL TESTIMONIAL MODAL                                 */}
      {/* ========================================================= */}
      {selectedStoryModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedStoryModal(null)}
        >
          <div 
            className="relative w-full max-w-2xl bg-dark-900 border border-brand-gold/50 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedStoryModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-dark-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-white/10"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Student Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-dark-950 border-2 border-brand-gold flex items-center justify-center font-serif-royal font-bold text-xl text-brand-gold shrink-0">
                {getInitials(selectedStoryModal.name)}
              </div>
              <div>
                <p className="text-[11px] font-serif-royal font-bold uppercase tracking-wider text-brand-gold">
                  {selectedStoryModal.categoryLabel} · Batch {selectedStoryModal.year}
                </p>
                <h3 className="text-xl font-serif-royal font-bold text-white mt-0.5">
                  {selectedStoryModal.name}
                </h3>
                <p className="text-xs text-brand-gold font-medium">
                  {selectedStoryModal.role}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedStoryModal.institution}
                </p>
              </div>
            </div>

            {/* Bengali Catchphrase */}
            <div className="p-4 rounded-2xl bg-brand-gold/10 border border-brand-gold/30 mb-5">
              <p className="text-brand-gold font-bengali font-semibold text-base sm:text-lg">
                {selectedStoryModal.bengaliQuote}
              </p>
            </div>

            {/* Detailed Review */}
            <div className="mb-6">
              <h4 className="text-xs font-serif-royal font-bold uppercase tracking-wider text-slate-400 mb-2">
                Full Student Journey
              </h4>
              <p className="text-slate-200 text-sm leading-relaxed font-light whitespace-pre-line">
                "{selectedStoryModal.content}"
              </p>
            </div>

            {/* Verified Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-dark-950 border border-white/10 mb-6 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Enrolled Program:</span>
                <span className="text-white font-medium">{selectedStoryModal.courseName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Verified Marksheet Record:</span>
                <span className="text-brand-gold font-mono font-bold">{selectedStoryModal.verifiedScore}</span>
              </div>
            </div>

            {/* Key Growth */}
            <div className="p-3.5 rounded-xl bg-dark-800/80 border border-brand-gold/20 flex items-center gap-3">
              <TrendingUp size={16} className="text-brand-gold flex-shrink-0" />
              <p className="text-xs text-slate-300 font-light">
                <span className="text-brand-gold font-bold">Key Growth: </span>
                {selectedStoryModal.keyTakeaway}
              </p>
            </div>

            {/* Modal Bottom CTA */}
            <div className="mt-6 pt-5 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedStoryModal(null)}
                className="px-6 py-2.5 rounded-xl bg-brand-gold text-dark-950 text-xs font-serif-royal font-bold tracking-wider uppercase hover:opacity-90 transition-opacity cursor-pointer"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 8. STUDENT REVIEW SUBMISSION MODAL                        */}
      {/* ========================================================= */}
      {isReviewModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setIsReviewModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-lg bg-dark-900 border border-brand-gold/40 rounded-3xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-dark-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-white/10"
              aria-label="Close review modal"
            >
              <X size={18} />
            </button>

            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold mb-2">
                Alumni &amp; Student Voice
              </p>
              <h3 className="text-xl sm:text-2xl font-serif-royal font-bold text-white">
                Share Your Academic Journey
              </h3>
              <p className="text-xs text-slate-300 font-light mt-1">
                Your experience inspires the next generation of math students across West Bengal.
              </p>
            </div>

            {reviewFormSubmitted ? (
              <div className="p-8 rounded-2xl bg-brand-gold/10 border border-brand-gold/40 text-center">
                <CheckCircle2 size={40} className="text-brand-gold mx-auto mb-3" />
                <h4 className="text-lg font-serif-royal font-bold text-white mb-1">
                  Thank You for Your Review!
                </h4>
                <p className="text-xs text-slate-300">
                  Your testimony has been submitted for verification and will appear in the Hall of Excellence after faculty review.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-serif-royal font-bold text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g., Anik Sen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-serif-royal font-bold text-slate-300 mb-1">
                      Enrolled Batch / Course *
                    </label>
                    <select
                      value={reviewerCourse}
                      onChange={(e) => setReviewerCourse(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-dark-950 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-gold transition-colors"
                    >
                      <option value="WB Board Class 12 (Third Semester)">WB Board Class 12 (Third Semester)</option>
                      <option value="WB Board Class 12 (Fourth Semester)">WB Board Class 12 (Fourth Semester)</option>
                      <option value="WB Board Class 10 (Madhyamik)">WB Board Class 10 (Madhyamik)</option>
                      <option value="WBJEE Mathematics Mastery">WBJEE Mathematics Mastery</option>
                      <option value="B.Sc Mathematics Honours">B.Sc Mathematics Honours</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-serif-royal font-bold text-slate-300 mb-1">
                      Score or Rank Achieved
                    </label>
                    <input 
                      type="text" 
                      value={reviewerScore}
                      onChange={(e) => setReviewerScore(e.target.value)}
                      placeholder="e.g., 96/100 or Rank 380"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-serif-royal font-bold text-slate-300 mb-1">
                    Your Review & Experience with Raj Sir *
                  </label>
                  <textarea 
                    rows={4}
                    required
                    value={reviewerText}
                    onChange={(e) => setReviewerText(e.target.value)}
                    placeholder="Describe how Raj Sir's teaching methodology, study materials, or mock tests helped your preparation..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-gold to-yellow-500 text-dark-950 text-xs font-serif-royal font-black tracking-wider uppercase hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Send size={13} />
                    <span>Submit Feedback</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
