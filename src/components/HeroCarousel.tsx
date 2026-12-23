import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  ExternalLink,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import hero1Webp from '../assets/hero/mock-test-hero01.webp';
import hero2Webp from '../assets/hero/mock-test-hero02.webp';
import hero3Webp from '../assets/hero/mock-test-hero03.webp';
import hero4Webp from '../assets/hero/mock-test-hero04.webp';
import hero5Webp from '../assets/hero/mock-test-hero05.webp';
import hero6Webp from '../assets/hero/mock-test-hero06.webp';

interface CustomBannerItem {
  id: string;
  webpSrc: string;
  fallbackWebp: string;
  fallbackJpg: string;
  tabNumber: string;
  tabLabel: string;
  title: string;
  link: string;
}

const CUSTOM_BANNERS: CustomBannerItem[] = [
  {
    id: 'mock-test-hero-01',
    webpSrc: hero1Webp,
    fallbackWebp: '/mock-test-hero01.webp',
    fallbackJpg: '/mock-test-hero01.jpg',
    tabNumber: '01',
    tabLabel: 'WBJEE 2026 Special',
    title: 'WBJEE Higher Mathematics Mastery & Problem Solving Sets',
    link: '/assignments',
  },
  {
    id: 'mock-test-hero-02',
    webpSrc: hero2Webp,
    fallbackWebp: '/mock-test-hero02.webp',
    fallbackJpg: '/mock-test-hero02.jpg',
    tabNumber: '02',
    tabLabel: 'Full Mock Test',
    title: 'Live Timed Online Mock Tests with Instant Rank Analysis',
    link: '/tests',
  },
  {
    id: 'mock-test-hero-03',
    webpSrc: hero3Webp,
    fallbackWebp: '/mock-test-hero03.webp',
    fallbackJpg: '/mock-test-hero03.jpg',
    tabNumber: '03',
    tabLabel: 'Coordinate & Conics',
    title: 'Circles, Parabola, Hyperbola & Analytical Geometry',
    link: '/study-materials',
  },
  {
    id: 'mock-test-hero-04',
    webpSrc: hero4Webp,
    fallbackWebp: '/mock-test-hero04.webp',
    fallbackJpg: '/mock-test-hero04.jpg',
    tabNumber: '04',
    tabLabel: 'Advanced Calculus',
    title: 'Differential Calculus & Integral Formulations Vault',
    link: '/assignments',
  },
  {
    id: 'mock-test-hero-05',
    webpSrc: hero5Webp,
    fallbackWebp: '/mock-test-hero05.webp',
    fallbackJpg: '/mock-test-hero05.jpg',
    tabNumber: '05',
    tabLabel: 'Vectors & Matrices',
    title: 'Vectors, Determinants & Linear Algebra Practice Sets',
    link: '/tests',
  },
  {
    id: 'mock-test-hero-06',
    webpSrc: hero6Webp,
    fallbackWebp: '/mock-test-hero06.webp',
    fallbackJpg: '/mock-test-hero06.jpg',
    tabNumber: '06',
    tabLabel: 'Rank Booster Bank',
    title: 'Exclusive Curated Mathematics Problem Bank by Raj Sir',
    link: '/study-materials',
  },
];

interface HeroCarouselProps {
  embedded?: boolean;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ embedded = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const navigate = useNavigate();

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % CUSTOM_BANNERS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + CUSTOM_BANNERS.length) % CUSTOM_BANNERS.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setPrefersReducedMotion(mq.matches);
      const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight') nextSlide();
      else if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) nextSlide();
    else if (distance < -40) prevSlide();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>,
    banner: CustomBannerItem
  ) => {
    const target = e.currentTarget;
    const attempt = Number(target.dataset.attempt || '0');
    if (attempt === 0) {
      target.dataset.attempt = '1';
      target.src = banner.fallbackWebp;
    } else if (attempt === 1) {
      target.dataset.attempt = '2';
      target.src = banner.fallbackJpg;
    } else if (attempt === 2) {
      target.dataset.attempt = '3';
      target.src = `/banner-${banner.tabNumber}.jpg`;
    }
  };

  const handleBannerClick = (banner: CustomBannerItem) => {
    if (banner.link.startsWith('/#')) {
      const id = banner.link.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
      }
    } else {
      navigate(banner.link);
      window.scrollTo(0, 0);
    }
  };

  const activeBanner = CUSTOM_BANNERS[currentSlide];

  const carouselBody = (
    <div
      className="w-full flex flex-col justify-between"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Control Strip */}
      <div className="flex items-center justify-between mb-2.5 px-0.5">
        <span className="text-xs font-semibold tracking-[0.14em] uppercase text-brand-goldLight">
          Featured Highlights
        </span>

        <div className="flex items-center gap-2.5 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            title={isPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
            aria-label={isPaused ? 'Play slide rotation' : 'Pause slide rotation'}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-brand-gold transition-colors cursor-pointer"
          >
            {isPaused ? <Play size={13} className="text-brand-gold" /> : <Pause size={13} />}
          </button>
          <div className="flex items-center gap-1 font-mono tabular-nums text-xs">
            <span className="font-bold text-brand-gold">{activeBanner.tabNumber}</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">0{CUSTOM_BANNERS.length}</span>
          </div>
        </div>
      </div>

      {/* Interactive Slide Frame */}
      <div
        className="relative w-full rounded-2xl border border-brand-gold/25 shadow-[0_20px_50px_rgba(0,0,0,0.65)] bg-dark-950 overflow-hidden touch-pan-y group/carousel"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {CUSTOM_BANNERS.map((banner, index) => (
            <button
              type="button"
              key={banner.id}
              onClick={() => handleBannerClick(banner)}
              className="w-full flex-shrink-0 relative cursor-pointer bg-[#050811] aspect-[1860/846] flex items-center justify-center overflow-hidden select-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/60"
              aria-label={`Explore ${banner.title}`}
            >
              <picture className="w-full h-full flex items-center justify-center">
                <source srcSet={banner.webpSrc} type="image/webp" />
                <source srcSet={banner.fallbackWebp} type="image/webp" />
                <img
                  src={banner.fallbackJpg}
                  alt={banner.title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageError(e, banner)}
                  className="w-full h-full object-cover block transition-transform duration-500 group-hover/carousel:scale-[1.015]"
                />
              </picture>

              <span className="absolute top-3 right-3 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-200 pointer-events-none hidden sm:inline-flex items-center gap-1.5 bg-dark-950/90 backdrop-blur-md border border-brand-gold/40 px-3 py-1.5 rounded-lg text-brand-gold text-xs font-semibold shadow-lg">
                <span>Explore</span>
                <ExternalLink size={12} />
              </span>
            </button>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          id="btn-carousel-prev"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          aria-label="Previous slide"
          className="flex absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-dark-950/80 hover:bg-dark-900 text-brand-gold hover:text-white rounded-full items-center justify-center backdrop-blur-md transition-all z-20 border border-brand-gold/35 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          id="btn-carousel-next"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          aria-label="Next slide"
          className="flex absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-dark-950/80 hover:bg-dark-900 text-brand-gold hover:text-white rounded-full items-center justify-center backdrop-blur-md transition-all z-20 border border-brand-gold/35 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        {/* Bottom Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-dark-900/80 z-20">
          <div
            className="h-full bg-accent-gradient transition-all duration-500"
            style={{ width: `${((currentSlide + 1) / CUSTOM_BANNERS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Active Caption + Dots */}
      <div className="mt-3 flex flex-col gap-2.5 px-0.5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-slate-300 leading-snug min-w-0">
            <span className="text-brand-gold font-semibold">{activeBanner.tabLabel}</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
            <span className="text-slate-300">{activeBanner.title}</span>
          </p>
          <button
            type="button"
            onClick={() => handleBannerClick(activeBanner)}
            className="text-xs font-semibold text-brand-gold hover:text-brand-goldLight underline underline-offset-4 decoration-brand-gold/40 flex items-center gap-0.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open</span>
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select banner slide">
          {CUSTOM_BANNERS.map((banner, idx) => (
            <button
              type="button"
              key={banner.id}
              role="tab"
              aria-selected={currentSlide === idx}
              aria-label={`Slide ${banner.tabNumber}: ${banner.tabLabel}`}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                currentSlide === idx
                  ? 'w-7 bg-brand-gold'
                  : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return carouselBody;
  }

  return (
    <section
      id="hero-banners-section"
      aria-label="Academy Banner Presentation"
      className="w-full pt-[96px] pb-6 bg-dark-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{carouselBody}</div>
    </section>
  );
};
