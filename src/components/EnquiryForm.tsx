import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import toast from 'react-hot-toast';

interface PreparedEnquiry {
  name: string;
  phone: string;
  course: string;
  mode: string;
  message: string;
  text: string;
  waUrl: string;
}

export const EnquiryForm: React.FC = () => {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const phoneDigitsOnly = CONTACT_INFO.phone.replace(/[^0-9]/g, '');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const course = String(formData.get('course') || '').trim();
    const mode = String(formData.get('mode') || 'Online + Offline').trim();
    const message = String(formData.get('message') || '').trim();

    if (name.length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }

    const digits = phone.replace(/[^0-9]/g, '');
    if (digits.length < 10) {
      setValidationError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (!course) {
      setValidationError('Please select a course.');
      return;
    }

    const lines = [
      'Hello Raj Sir Math Academy, I would like to enquire about admission:',
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Course: ${course}`,
      `• Preferred Mode: ${mode}`,
    ];
    if (message) {
      lines.push(`• Question: ${message}`);
    }

    const text = lines.join('\n');
    const waUrl = `https://wa.me/${phoneDigitsOnly}?text=${encodeURIComponent(text)}`;

    setPrepared({ name, phone, course, mode, message, text, waUrl });
    setCopied(false);
    toast.success('Enquiry ready — tap Send on WhatsApp to connect directly.');
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      toast.success('Enquiry details copied.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Could not copy automatically. Please use WhatsApp.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-dark-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/35 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Info & Admissions Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold mb-3">
              Admissions &amp; Consultations
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif-royal font-bold text-white mb-4 leading-tight text-balance">
              Take the First Step to{' '}
              <span className="text-transparent bg-clip-text bg-accent-gradient">
                Mathematical Mastery
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-8">
              Ask about batch timings, offline seat availability, or trial demo classes. Submit the form to send your enquiry straight to our WhatsApp admissions desk.
            </p>

            {/* Clean Hairline Contact List */}
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-4 py-4 group transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold shrink-0 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <Phone size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Direct Call &amp; WhatsApp</p>
                  <p className="text-sm font-semibold text-white group-hover:text-brand-gold transition-colors tabular-nums">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-4 py-4 group transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold shrink-0 group-hover:bg-brand-gold group-hover:text-dark-950 transition-colors">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Academic Desk Email</p>
                  <p className="text-sm font-semibold text-white group-hover:text-brand-gold transition-colors break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 py-4">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold shrink-0">
                  <MapPin size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Academy Center</p>
                  <p className="text-sm font-semibold text-white">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold shrink-0">
                  <Clock size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Admissions Hours</p>
                  <p className="text-sm font-semibold text-white tabular-nums">
                    Mon – Sun · 9:00 AM – 9:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Enquiry Form with Real WhatsApp Handoff */}
          <div className="lg:col-span-7">
            <div className="bg-dark-900 p-6 sm:p-8 lg:p-10 rounded-3xl border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              {prepared ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif-royal font-bold text-white">
                        Enquiry Ready to Send
                      </h3>
                      <p className="text-xs text-slate-400">
                        Open WhatsApp below to send your pre-filled message to Raj Sir.
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-xl bg-dark-950 border border-white/10 text-xs text-slate-200 whitespace-pre-wrap font-body leading-relaxed mb-6">
                    {prepared.text}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={prepared.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent-gradient text-dark-950 text-xs sm:text-sm font-bold tracking-wider uppercase hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <MessageCircle size={17} />
                      <span>Send on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-dark-950 border border-white/15 hover:border-brand-gold/45 text-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                      <span>{copied ? 'Copied' : 'Copy Text'}</span>
                    </button>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 text-center">
                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="text-xs font-semibold text-brand-gold hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
                    >
                      Edit or submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="mb-2">
                    <h3 className="text-xl sm:text-2xl font-serif-royal font-bold text-white">
                      Book a Free Counselling / Demo
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Connects straight to our WhatsApp admissions desk — zero waiting.
                    </p>
                  </div>

                  {validationError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-red-500/10 border border-red-500/35 text-xs text-red-200 font-medium"
                    >
                      {validationError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="enquiry-name"
                        required
                        className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors"
                        placeholder="Aritra Chatterjee"
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="enquiry-phone"
                        required
                        className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors tabular-nums"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enquiry-course" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Interested Course *
                      </label>
                      <select
                        name="course"
                        id="enquiry-course"
                        required
                        defaultValue=""
                        className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors"
                      >
                        <option value="" disabled>
                          Select a course
                        </option>
                        <option value="WB Board Class 10 (Madhyamik)">WB Board Class 10 (Madhyamik)</option>
                        <option value="WB Board Class 11 (Sem 1 & 2)">WB Board Class 11 (Sem 1 &amp; 2)</option>
                        <option value="WB Board Class 12 (Semester 3)">WB Board Class 12 (Semester 3)</option>
                        <option value="WB Board 3rd Semester (MCQ & Mock Sprint)">WB Board 3rd Semester (MCQ &amp; Mock Sprint)</option>
                        <option value="WB Board Class 12 (Semester 4)">WB Board Class 12 (Semester 4)</option>
                        <option value="WBJEE Full Maths Mastery">WBJEE Full Maths Mastery</option>
                        <option value="CBSE Class 8–10">CBSE Class 8–10</option>
                        <option value="CBSE Class 11–12">CBSE Class 11–12</option>
                        <option value="ICSE Class 8–10">ICSE Class 8–10</option>
                        <option value="ICSE / ISC Class 11–12">ICSE / ISC Class 11–12</option>
                        <option value="Math Honours FYUG (NEP 2020)">Math Honours FYUG (NEP 2020)</option>
                        <option value="UG Maths Honours (B.Sc)">UG Maths Honours (B.Sc)</option>
                        <option value="General Query">General Query</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="enquiry-mode" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Preferred Mode
                      </label>
                      <select
                        name="mode"
                        id="enquiry-mode"
                        defaultValue="Online Live"
                        className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors"
                      >
                        <option value="Online Live">Online Live Classes</option>
                        <option value="Offline Centre (Kolkata)">Offline Centre (Kolkata)</option>
                        <option value="Hybrid (Online + Offline)">Hybrid (Online + Offline)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Question (Optional)
                    </label>
                    <textarea
                      name="message"
                      id="enquiry-message"
                      rows={3}
                      className="w-full px-4 py-3 bg-dark-950 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold outline-none transition-colors resize-none"
                      placeholder="Timing preference, syllabus query, or demo class request..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent-gradient text-dark-950 font-bold text-xs sm:text-sm tracking-wider uppercase py-3.5 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span>Prepare WhatsApp Enquiry</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};