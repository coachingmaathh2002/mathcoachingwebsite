import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MessageCircle, Home as HomeIcon, ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CourseGrid } from './components/CourseGrid';
import { FreeResourcesStrip } from './components/FreeResourcesStrip';
import { About } from './components/About';
import { EnquiryForm } from './components/EnquiryForm';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { BrandLogo } from './components/BrandLogo';
import { CONTACT_INFO } from './constants';

// Route-level code splitting for faster initial landing load
const FreeTests = lazy(() =>
  import('./components/FreeTests').then((m) => ({ default: m.FreeTests }))
);
const StudyMaterials = lazy(() =>
  import('./components/StudyMaterials').then((m) => ({ default: m.StudyMaterials }))
);
const WBJEEAssignments = lazy(() =>
  import('./components/WBJEEAssignments').then((m) => ({ default: m.WBJEEAssignments }))
);

const RouteLoader = () => (
  <div className="min-h-[65vh] bg-dark-950 flex flex-col items-center justify-center gap-4 pt-28 pb-16">
    <BrandLogo size={44} className="opacity-90" />
    <div className="w-28 h-[1px] bg-white/10 overflow-hidden rounded-full">
      <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-brand-gold to-transparent animate-pulse" />
    </div>
    <p className="text-xs tracking-[0.16em] uppercase text-slate-400">Loading module</p>
  </div>
);

const Home = () => (
  <>
    <Hero />
    <CourseGrid />
    <Testimonials />
    <FreeResourcesStrip />
    <About />
    <FAQ />
    <EnquiryForm />
  </>
);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Raj Sir Math Academy - Master Mathematics with Confidence',
  '/tests': 'Mock Tests | Raj Sir Math Academy',
  '/study-materials': 'Study Materials & Notes | Raj Sir Math Academy',
  '/assignments': 'WBJEE Assignments & AP/GP Mocks | Raj Sir Math Academy',
};

const RouteTitleManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[location.pathname] || 'Page Not Found | Raj Sir Math Academy';
  }, [location.pathname]);

  return null;
};

const NotFound: React.FC = () => (
  <section className="min-h-[70vh] bg-dark-950 flex items-center justify-center px-4 pt-32 pb-20">
    <div className="max-w-lg w-full text-center rounded-3xl bg-dark-900 border border-brand-gold/25 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
      <BrandLogo size={52} className="mx-auto mb-5" />
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-gold mb-2">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-serif-royal font-bold text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-300 leading-relaxed mb-7">
        The link you opened doesn&apos;t exist or may have moved. Head back to explore our batches, mock tests, or study materials.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent-gradient text-dark-950 text-xs font-bold tracking-wider uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <HomeIcon size={15} />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/assignments"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-dark-950 border border-brand-gold/30 hover:border-brand-gold text-brand-goldLight text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <span>WBJEE Assignments</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  </section>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <RouteTitleManager />
      <div className="min-h-screen flex flex-col font-body overflow-x-hidden bg-dark-950">
        <Header />
        <main className="flex-grow">
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tests" element={<FreeTests />} />
              <Route path="/study-materials" element={<StudyMaterials />} />
              <Route path="/assignments" element={<WBJEEAssignments />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />

        {/* Refined Obsidian & Gold Concierge Action */}
        <a
          href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 h-12 px-4 sm:px-5 rounded-full bg-dark-900/95 backdrop-blur-md border border-brand-gold/40 text-brand-goldLight hover:border-brand-gold hover:bg-dark-850 hover:text-white flex items-center gap-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/60"
          aria-label="Chat with Raj Sir Math Academy on WhatsApp"
        >
          <MessageCircle size={18} className="text-brand-gold shrink-0" />
          <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
            Admissions Desk
          </span>
        </a>

        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#0c1017',
              color: '#f1f5f9',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              fontSize: '13px',
            },
          }}
        />
      </div>
    </Router>
  );
};

export default App;