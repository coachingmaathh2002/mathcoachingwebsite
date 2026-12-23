import React, { useState } from 'react';
import { ChevronDown, MessageCircle, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const faqs = [
  {
    question: 'Do you teach in Bengali or English medium?',
    answer:
      'Both! We provide bilingual explanations (Bengali & English) so students from West Bengal Board (WBBSE/WBCHSE) as well as CBSE/ICSE can grasp concepts intuitively without language barriers.',
  },
  {
    question: 'Do you provide online classes for students outside Kolkata?',
    answer:
      'Yes, we host high-definition interactive live classes with digital whiteboard pen tablets, recorded backup sessions, and instant doubt chat on our portal.',
  },
  {
    question: 'What is the batch size and personal attention model?',
    answer:
      "We strictly cap our batches at 15–20 students. This guarantees that Raj Sir reviews every student's step-by-step working and provides personalized feedback.",
  },
  {
    question: 'Are printed notes and WBJEE question banks provided?',
    answer:
      'Absolutely. Enrolled students receive printed chapter modules, previous 15-year chapter-wise solved archives, formula cheat sheets, and weekly timed mock tests.',
  },
  {
    question: 'How are doubt-clearing sessions scheduled?',
    answer:
      'Beyond regular lecture hours, we host dedicated weekend 1-on-1 doubt clinics where students can resolve difficult problems from any standard textbook (S.N. Dey, ML Khanna, RD Sharma, Cengage).',
  },
  {
    question: 'What are the payment options and demo class policy?',
    answer:
      'Fees can be remitted monthly or semester-wise via UPI, net banking, or at our academy office. We also provide trial demo sessions prior to final enrollment.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const waHref = `https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Raj Sir Math Academy, I have a question about batch timings and admissions.'
  )}`;

  return (
    <section id="faq" className="py-20 sm:py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column: Heading + WhatsApp Help Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold mb-3">
              Clarity &amp; Admissions
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif-royal font-bold text-white mb-4 leading-tight text-balance">
              Frequently Asked{' '}
              <span className="text-transparent bg-clip-text bg-accent-gradient">
                Inquiries
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-8 max-w-md">
              Everything you need to know about our batches, teaching medium, mock tests, and enrolment process.
            </p>

            {/* WhatsApp Help Card */}
            <div className="rounded-2xl bg-dark-950 border border-brand-gold/25 p-6 max-w-md">
              <div className="flex items-start gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/12 border border-brand-gold/25 flex items-center justify-center text-brand-gold shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <h3 className="text-base font-serif-royal font-bold text-white">
                    Still have a question?
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Speak directly with our admissions desk for batch schedules, fees, or demo class slots.
                  </p>
                </div>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent-gradient text-dark-950 text-xs font-bold tracking-wider uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>Ask on WhatsApp</span>
                <ArrowRight size={14} />
              </a>
              <p className="text-[11px] text-slate-500 mt-2.5 text-center tabular-nums">
                Replies daily · 9:00 AM – 9:00 PM IST
              </p>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${
                    isOpen
                      ? 'bg-dark-950 border-brand-gold/45'
                      : 'bg-dark-950/60 border-white/10 hover:border-brand-gold/25 hover:bg-dark-950/85'
                  }`}
                >
                  <button
                    type="button"
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between text-left group cursor-pointer gap-4"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm sm:text-base font-serif-royal font-semibold transition-colors duration-200 ${
                        isOpen ? 'text-brand-goldLight' : 'text-slate-100 group-hover:text-white'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 flex-shrink-0 ${
                        isOpen
                          ? 'bg-brand-gold text-dark-950 rotate-180'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <ChevronDown size={16} />
                    </div>
                  </button>
                  <div
                    className={`px-5 sm:px-6 overflow-hidden transition-all duration-200 ease-out ${
                      isOpen ? 'max-h-56 pb-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed border-t border-white/10 pt-3.5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
