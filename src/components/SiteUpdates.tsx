import React from 'react';
import { CONTACT_INFO } from '../constants';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const SiteUpdates: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  };

  const updates = [
    { 
      text: "Free Mock Test Available Now!", 
      ctaText: "Take Test", 
      action: () => navigate('/tests'),
      isNew: true
    },
    { 
      text: "New Batches Starting Soon for 2026-2027 Session!", 
      ctaText: "Enroll Now", 
      action: () => handleScrollTo('courses') 
    },
    { 
      text: "Special Discount for Early Birds" 
    },
    { 
      text: `Call Now: ${CONTACT_INFO.phone}`, 
      ctaText: "Contact Us", 
      action: () => handleScrollTo('contact') 
    },
    { 
      text: "Comprehensive Study Materials Provided", 
      ctaText: "View Materials", 
      action: () => navigate('/study-materials') 
    },
    { 
      text: "100% Success Rate in Board Exams" 
    }
  ];

  return (
    <div className="bg-dark-950/95 text-slate-200 py-1.5 overflow-hidden relative z-50 flex border-b border-brand-gold/20 group">
      <div className="flex whitespace-nowrap animate-marquee items-center w-max shrink-0 group-hover:[animation-play-state:paused]">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            {updates.map((item, j) => (
              <React.Fragment key={j}>
                <span className="mx-5 text-xs font-medium tracking-wide flex items-center gap-2">
                  {item.isNew && (
                    <span className="text-[11px] font-bold tracking-wider uppercase text-brand-gold">
                      New
                    </span>
                  )}
                  <span className="text-slate-300">{item.text}</span>
                  {item.ctaText && (
                    <button
                      onClick={item.action}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-goldLight underline underline-offset-4 decoration-brand-gold/50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowRight size={12} />
                    </button>
                  )}
                </span>
                <span aria-hidden="true" className="text-brand-gold/35 text-xs">·</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
