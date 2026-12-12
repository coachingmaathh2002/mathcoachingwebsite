import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SiteUpdates } from './SiteUpdates';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Mock Tests', path: '/tests', hash: '' },
    { name: 'Materials', path: '/study-materials', hash: '' },
    { name: 'Assignments', path: '/assignments', hash: '' },
    { name: 'Courses', path: '/', hash: '#courses' },
    { name: 'About', path: '/', hash: '#about' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { path: string, hash: string }) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (location.pathname !== link.path) {
      navigate(link.path + link.hash);
      if (!link.hash) {
        window.scrollTo(0, 0);
      }
    } else {
      if (link.hash) {
        const id = link.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <SiteUpdates />
      <div className={`transition-all duration-200 w-full border-b ${
        scrolled ? 'glass-nav py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)] border-brand-gold/20' : 'bg-dark-950/90 backdrop-blur-xl py-3 border-white/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 group whitespace-nowrap shrink-0"
            >
              <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-gold via-yellow-500 to-brand-goldDark flex items-center justify-center p-0.5 shadow-[0_0_16px_rgba(212,175,55,0.3)] group-hover:shadow-[0_0_24px_rgba(212,175,55,0.55)] transition-shadow duration-200">
                <span className="w-full h-full rounded-[6px] bg-dark-950 flex items-center justify-center font-serif-royal font-black text-sm text-transparent bg-clip-text bg-accent-gradient">
                  ∑R
                </span>
              </span>
              <span className="text-lg md:text-xl font-serif-royal font-bold text-white tracking-wide whitespace-nowrap">
                Raj Sir <span className="text-transparent bg-clip-text bg-accent-gradient">Academy</span>
              </span>
            </a>

            {/* Zone 2: Concise Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path && (!link.hash || location.hash === link.hash);
                return (
                  <a
                    key={link.name}
                    href={link.path + link.hash}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`font-medium transition-colors relative py-1.5 text-sm whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-brand-gold font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 h-[2px] bg-brand-gold transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action & Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, { path: '/', hash: '#contact' })}
                className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold text-dark-950 text-xs font-extrabold tracking-wider uppercase transition-transform duration-200 hover:scale-[1.03] shadow-[0_0_18px_rgba(212,175,55,0.3)] whitespace-nowrap shrink-0"
              >
                Enquire Now
              </a>

              <button
                onClick={toggleMenu}
                aria-label="Toggle Navigation Menu"
                aria-expanded={isMenuOpen}
                className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:text-brand-gold hover:border-brand-gold/40 transition-colors cursor-pointer"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-72 bg-dark-950 z-50 shadow-2xl transform transition-transform duration-200 ease-out lg:hidden border-l border-brand-gold/20 flex flex-col justify-between ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
            <span className="text-base font-serif-royal font-bold text-white">Navigation</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close Navigation Menu"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-white rounded-lg cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, { path: '/', hash: '' })}
              className="min-h-[44px] flex items-center text-base text-slate-200 font-medium hover:text-brand-gold transition-colors border-b border-white/5"
            >
              Home
            </a>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path + link.hash}
                onClick={(e) => handleNavClick(e, link)}
                className="min-h-[44px] flex items-center text-base text-slate-200 font-medium hover:text-brand-gold transition-colors border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-white/10">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, { path: '/', hash: '#contact' })}
            className="w-full min-h-[44px] flex items-center justify-center px-5 py-3 rounded-xl bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold text-dark-950 text-xs font-extrabold tracking-wider uppercase shadow-lg"
          >
            Enquire Now
          </a>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};