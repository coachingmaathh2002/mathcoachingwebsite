import React, { useState } from 'react';
import { Send, CheckCircle, Loader2, Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import toast from 'react-hot-toast';

export const EnquiryForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();

    const phoneDigits = phone.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 10) {
      setValidationError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
      toast.success('Enquiry Sent! We will contact you shortly.', {
        style: {
          background: '#18181b',
          color: '#f1f5f9',
          border: '1px solid #d4af37',
        },
        iconTheme: {
          primary: '#d4af37',
          secondary: '#18181b',
        },
      });
      form.reset();
      setTimeout(() => setStatus('idle'), 3000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="max-w-4xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-gold mb-3">
            Admissions &amp; Consultations
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-royal font-bold text-white mb-4 tracking-tight">
            Take the First Step to <span className="text-transparent bg-clip-text bg-accent-gradient">Mathematical Mastery</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Have questions regarding batch schedules, offline center seat availability, or our WBJEE fast-track syllabus? Consult directly with our academic team.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            <a href={`tel:${CONTACT_INFO.phone}`} className="group relative p-7 bg-dark-900/80 rounded-2xl border border-white/10 hover:border-brand-gold/55 transition-all duration-200 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 text-brand-gold transition-colors">
                <Phone size={20} />
              </div>
              <p className="text-white font-serif-royal font-bold text-base mb-1">Direct Call</p>
              <p className="text-xs text-brand-gold font-semibold tabular-nums">{CONTACT_INFO.phone}</p>
              <span className="text-[11px] text-slate-400 block mt-1">Available 9 AM – 9 PM</span>
            </a>

            <a href={`mailto:${CONTACT_INFO.email}`} className="group relative p-7 bg-dark-900/80 rounded-2xl border border-white/10 hover:border-brand-gold/55 transition-all duration-200 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-gold group-hover:text-dark-950 text-brand-gold transition-colors">
                <Mail size={20} />
              </div>
              <p className="text-white font-serif-royal font-bold text-base mb-1">Academic Desk</p>
              <p className="text-xs text-brand-gold font-semibold break-all">{CONTACT_INFO.email}</p>
              <span className="text-[11px] text-slate-400 block mt-1">Syllabus &amp; Material Enquiries</span>
            </a>

            <div className="group relative p-7 bg-dark-900/80 rounded-2xl border border-white/10 cursor-default">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center mx-auto mb-4 text-brand-gold">
                <MapPin size={20} />
              </div>
              <p className="text-white font-serif-royal font-bold text-base mb-1">Academy Center</p>
              <p className="text-xs text-brand-gold font-semibold">{CONTACT_INFO.address}</p>
              <span className="text-[11px] text-slate-400 block mt-1">West Bengal, India</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-dark-900 p-8 md:p-12 rounded-3xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.45)] relative overflow-hidden">
            {status === 'success' ? (
              <div className="text-center py-12 relative z-10">
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-5 border border-emerald-500/40">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 font-display">Enquiry Sent!</h3>
                <p className="text-slate-300 mb-6 text-base">We will be in touch with you shortly.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-brand-gold font-semibold hover:text-white transition-colors border-b border-brand-gold pb-0.5 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10" noValidate>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white font-display">Send an Enquiry</h3>
                  <p className="text-slate-400 text-sm mt-1.5">Fields marked with * are required</p>
                </div>

                {validationError && (
                  <div role="alert" className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/35 text-xs text-red-200 text-center font-medium">
                    {validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2 ml-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors"
                      placeholder="Aritra Chatterjee"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2 ml-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors tabular-nums"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2 ml-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors"
                      placeholder="aritra.student@gmail.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="course" className="block text-sm font-medium text-slate-300 mb-2 ml-1">Interested Course *</label>
                    <select
                      name="course"
                      id="course"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a course</option>
                      <option value="Class 12 (Semester 3)">WB Board Class 12 (Third Semester)</option>
                      <option value="Class 10">WB Board Class 10</option>
                      <option value="Class 11">WB Board Class 11 (Sem 1 &amp; 2)</option>
                      <option value="Class 12">WB Board Class 12 (Sem 4)</option>
                      <option value="WBJEE">WBJEE Competitive</option>
                      <option value="CBSE">CBSE (Class 5–12)</option>
                      <option value="UG Honours">UG Maths Honours</option>
                      <option value="Other">Other Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2 ml-1">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    className="w-full px-5 py-3 bg-dark-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold outline-none transition-all shadow-inner"
                    placeholder="Any specific questions regarding timing or fees?"
                  ></textarea>
                </div>

                  <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-accent-gradient text-dark-950 font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};