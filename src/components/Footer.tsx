import React from 'react';
import { Facebook, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleNav = (path: string, hash?: string) => {
    navigate(path);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const openCourse = (courseId: string) => {
    const dispatch = () => {
      const el = document.getElementById('courses');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('open-course-modal', { detail: courseId }));
    };
    if (window.location.pathname !== '/') {
      navigate('/');
      window.setTimeout(dispatch, 150);
    } else {
      dispatch();
    }
  };

  return (
    <footer id="footer" className="bg-dark-950 text-slate-400 py-16 border-t border-brand-gold/20 font-light relative overflow-hidden">
      {/* Background Ambient Radiance */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-gold/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-12">
          
          {/* Brand Presentation */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5 mb-5">
              <BrandLogo size={42} className="shrink-0" />
              <div>
                <span className="text-lg font-serif-royal font-semibold text-white block leading-tight">
                  Raj Sir <span className="gold-text-sheen">Math Academy</span>
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase font-medium text-brand-goldLight/80 block mt-0.5">
                  Centre of Mathematical Excellence
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              West Bengal's distinguished academy dedicated to transforming mathematics learning into an intuitive, high-scoring discipline for Board, WBJEE, and Honours scholars.
            </p>

            <p className="text-xs font-bengali text-brand-goldLight/90 mb-6 tracking-wide">
              "গণিত কোনো ভীতি নয় — গণিত হলো যুক্তির শুদ্ধতম সৌন্দর্য।"
            </p>

            {/* Social Links — cohesive obsidian & gold aesthetic */}
            <div className="flex gap-2.5">
              <a
                href="https://www.facebook.com/share/17wjL1p9Hw/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 flex items-center justify-center hover:border-brand-gold/50 hover:text-brand-gold hover:bg-dark-850 transition-colors duration-200 text-slate-300"
                aria-label="Facebook Page"
              >
                <Facebook size={16} />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 flex items-center justify-center hover:border-brand-gold/50 hover:text-brand-gold hover:bg-dark-850 transition-colors duration-200 text-slate-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 flex items-center justify-center hover:border-brand-gold/50 hover:text-brand-gold hover:bg-dark-850 transition-colors duration-200 text-slate-300"
                aria-label="Email Academy"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-2 sm:col-span-6">
            <h4 className="text-white font-serif-royal font-bold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-white/10">
              Academic Hub
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/', '#courses')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Course Catalog
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/tests')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Mock Exam Suite
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/assignments')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Assignment Vault
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/study-materials')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Notes &amp; Formulas
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/', '#faq')} className="hover:text-brand-gold hover:translate-x-1 transition-all cursor-pointer">
                  Admissions FAQ
                </button>
              </li>
            </ul>
          </div>
          
          {/* Courses */}
          <div className="md:col-span-3 sm:col-span-6">
            <h4 className="text-white font-serif-royal font-bold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-white/10">
              Flagship Programs
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button type="button" onClick={() => openCourse('wb-12-s3')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  WB Board Class 12 (3rd Semester)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('wb-12-s3-sprint')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  WB 3rd Semester MCQ Sprint
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('wbjee')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  WBJEE Full Maths Mastery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('cbse-10')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  CBSE Class 8 to 12
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('icse-10')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  ICSE &amp; ISC Class 8 to 12
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('fyug-sem1-2')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  Math Honours FYUG (NEP 2020)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCourse('ug-honours')} className="hover:text-brand-gold hover:translate-x-1 transition-all text-left cursor-pointer">
                  B.Sc Mathematics Honours (UG)
                </button>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-white font-serif-royal font-bold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-white/10">
              Campus & Queries
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-brand-gold flex-shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-brand-gold text-slate-300 transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-brand-gold flex-shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-gold text-slate-300 transition-colors break-all">
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-dark-900/90 border border-brand-gold/20 flex items-center justify-between gap-3">
              <div className="text-[11px]">
                <span className="text-slate-400 block">Admission Desk</span>
                <span className="text-brand-goldLight font-semibold">Mon – Sun · 9am – 9pm</span>
              </div>
              <a
                href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-dark-850 border border-brand-gold/35 text-brand-gold hover:bg-brand-gold hover:text-dark-950 transition-colors"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Raj Sir Math Academy. All rights reserved.</p>
          <p className="text-slate-500 text-[11px] flex items-center gap-1.5">
            <span>Crafted for Mathematical Excellence</span>
            <span className="text-brand-gold">•</span>
            <span>West Bengal, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
};