import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  Download,
  Printer,
  Check,
  Copy,
  X,
  User,
  Loader2,
  MessageCircle,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { ExamEvaluationResult } from '../utils/wbjeeExamEngine';
import {
  buildVerificationMatrix,
  computeMarksheetIds,
  exportMarksheetElementToPDF,
  getMarksheetTier,
} from '../utils/generateMarksheetPDF';
import { CONTACT_INFO } from '../constants';

export interface MarksheetData {
  studentName: string;
  testTitle: string;
  topicTitle: string;
  score: number;
  maxScore: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  percentage: number;
  testDate?: string;
  isChallengeMode?: boolean;
  registrationNo?: string;
  evaluation?: ExamEvaluationResult;
}

interface StudentMarksheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: MarksheetData;
}

const FONT_STACK = '"Noto Sans Bengali", "Plus Jakarta Sans", system-ui, sans-serif';
const SERIF_STACK = '"Playfair Display", Georgia, serif';

export const StudentMarksheetModal: React.FC<StudentMarksheetModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [candidateName, setCandidateName] = useState(data.studentName || 'Student Candidate');
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const { regNo, certId } = useMemo(() => {
    const seedInput = `${data.testTitle}|${data.topicTitle}|${data.score}|${data.maxScore}|${data.correctAnswers}|${data.incorrectAnswers}`;
    return computeMarksheetIds(seedInput, data.registrationNo);
  }, [
    data.registrationNo,
    data.testTitle,
    data.topicTitle,
    data.score,
    data.maxScore,
    data.correctAnswers,
    data.incorrectAnswers,
  ]);

  const verificationMatrix = useMemo(() => buildVerificationMatrix(certId), [certId]);

  if (!isOpen) return null;

  const testDateStr =
    data.testDate ||
    new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const pct = Math.min(Math.max(data.percentage, 0), 100);
  const tier = getMarksheetTier(pct);

  const totalQs = Math.max(
    data.evaluation
      ? data.evaluation.totalQuestions
      : data.correctAnswers + data.incorrectAnswers + data.unanswered,
    1
  );
  const correctCount = data.evaluation ? data.evaluation.totalCorrect : data.correctAnswers;
  const incorrectCount = data.evaluation ? data.evaluation.totalIncorrect : data.incorrectAnswers;
  const unansweredCount = data.evaluation ? data.evaluation.totalUnanswered : data.unanswered;
  const correctPct = (correctCount / totalQs) * 100;
  const incorrectPct = (incorrectCount / totalQs) * 100;
  const skippedPct = Math.max(0, 100 - correctPct - incorrectPct);

  const displayScore = data.evaluation
    ? `${data.evaluation.netScore.toFixed(2)}`
    : `${data.score}`;
  const displayMax = data.evaluation
    ? `${data.evaluation.maxTotalScore.toFixed(0)}`
    : `${data.maxScore}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(
        `${certId} | Ref: ${regNo} | Candidate: ${candidateName} | Exam: ${data.testTitle} | Score: ${displayScore}/${displayMax}`
      );
      setCopied(true);
      toast.success('Verification details copied.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Could not copy automatically.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!certificateRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const safeBase = `Marksheet_${candidateName}_${data.testTitle}`;
      await exportMarksheetElementToPDF(certificateRef.current, safeBase);
      toast.success('Official PDF marksheet downloaded!');
    } catch (err) {
      console.error('PDF export failed:', err);
      toast.error('PDF export failed. Please try Print → Save as PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const waShareHref = `https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello Raj Sir! I scored ${displayScore}/${displayMax} (${pct.toFixed(1)}%) in "${data.testTitle}" (${data.topicTitle}). Candidate: ${candidateName} · Verification ID: ${certId}.`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 overflow-y-auto bg-dark-950/85 backdrop-blur-md">
        <style>{`
          @media print {
            body * {
              visibility: hidden !important;
            }
            #printable-certificate, #printable-certificate * {
              visibility: visible !important;
            }
            #printable-certificate {
              position: fixed !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              max-width: none !important;
              margin: 0 !important;
              box-shadow: none !important;
              border-radius: 0 !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            .no-print {
              display: none !important;
            }
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-dark-900 border border-brand-gold/35 rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden my-auto"
        >
          {/* Top Accent Hairline */}
          <div className="h-1.5 w-full bg-accent-gradient no-print" />

          {/* Modal Toolbar Header */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/10 bg-dark-950/90">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-brand-gold/12 text-brand-gold border border-brand-gold/25 flex items-center justify-center shrink-0">
                <Award size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-serif-royal font-bold text-white truncate">
                  Official Merit Marksheet &amp; Certificate
                </h3>
                <p className="text-[11px] text-slate-400 truncate">
                  Bilingual English &amp; Bengali · Verified Academic Record
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadPDF}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent-gradient text-dark-950 font-bold text-xs hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-65 whitespace-nowrap"
              >
                {isExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                <span>{isExporting ? 'Preparing PDF...' : 'Download PDF'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs border border-white/10 transition-colors cursor-pointer"
              >
                <Printer size={14} />
                <span className="hidden sm:inline">Print</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close marksheet modal"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Scrollable Preview Body */}
          <div className="p-3 sm:p-6 max-h-[82vh] overflow-y-auto custom-scrollbar">
            {/* Candidate Name Editor */}
            <div className="no-print mb-5 px-4 py-3 rounded-2xl bg-dark-950 border border-brand-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-300">
                <User size={15} className="text-brand-gold shrink-0" />
                <span>Candidate Name (English or বাংলা):</span>
              </div>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Enter name (e.g. রাহুল দাস / Rahul Das)"
                className="w-full sm:w-80 bg-dark-900 border border-white/15 focus:border-brand-gold text-white font-semibold font-bengali text-sm rounded-xl px-3.5 py-2 outline-none transition-colors"
              />
            </div>

            {/* ─────────────────────────────────────────────────────────────────
                PRINTABLE / EXPORTABLE CERTIFICATE (Pure Hex Colors for html2canvas
                + Native Noto Sans Bengali Shaping for 100% accurate Bangla PDF)
               ───────────────────────────────────────────────────────────────── */}
            <div className="overflow-x-auto pb-1">
              <div
                id="printable-certificate"
                ref={certificateRef}
                style={{
                  backgroundColor: '#fffdf8',
                  color: '#141a24',
                  fontFamily: FONT_STACK,
                  border: '4px double #b89124',
                  borderRadius: '14px',
                  padding: '20px',
                  minWidth: '640px',
                  boxSizing: 'border-box',
                  boxShadow: '0 20px 45px rgba(0,0,0,0.45)',
                  letterSpacing: '0',
                }}
              >
                <div
                  style={{
                    border: '1px solid #e2d4ae',
                    padding: '22px 24px',
                    borderRadius: '8px',
                    backgroundColor: '#fffdf8',
                  }}
                >
                  {/* 1. Header with Brand Crest */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      paddingBottom: '16px',
                      borderBottom: '1.5px solid #d4af37',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <svg
                        width="54"
                        height="54"
                        viewBox="0 0 40 40"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ flexShrink: 0 }}
                      >
                        <rect
                          x="1.5"
                          y="1.5"
                          width="37"
                          height="37"
                          rx="9"
                          fill="#0d1420"
                          stroke="#c9a130"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="4.5"
                          y="4.5"
                          width="31"
                          height="31"
                          rx="6.5"
                          stroke="#e6cd85"
                          strokeOpacity="0.4"
                          strokeWidth="0.75"
                        />
                        <path
                          d="M19.5 12H11.5L16.5 20L11.5 28H19.5"
                          stroke="#e6cd85"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M22.5 28V12H26.4C28.4 12 29.7 13.2 29.7 15.2C29.7 17.2 28.4 18.4 26.4 18.4H22.5M25.6 18.4L29.9 28"
                          stroke="#e6cd85"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div>
                        <div
                          style={{
                            fontFamily: SERIF_STACK,
                            fontSize: '23px',
                            fontWeight: 700,
                            color: '#0d1420',
                            lineHeight: 1.15,
                          }}
                        >
                          RAJ SIR MATH ACADEMY
                        </div>
                        <div
                          style={{
                            fontSize: '12.5px',
                            fontWeight: 600,
                            color: '#8f680f',
                            marginTop: '2px',
                          }}
                        >
                          রাজ স্যার ম্যাথ একাডেমি · গণিত উৎকর্ষ কেন্দ্র
                        </div>
                        <div style={{ fontSize: '10px', color: '#57534e', marginTop: '2px' }}>
                          Est. 2009 · Kolkata, West Bengal · Official Assessment Cell
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div
                        style={{
                          display: 'inline-block',
                          padding: '5px 10px',
                          backgroundColor: '#0d1420',
                          color: '#f0dfa8',
                          fontSize: '10px',
                          fontWeight: 700,
                          borderRadius: '5px',
                        }}
                      >
                        {tier.badge}
                      </div>
                      <div
                        style={{
                          fontFamily: 'monospace',
                          fontSize: '10px',
                          color: '#64748b',
                          marginTop: '5px',
                        }}
                      >
                        ID: {certId}
                      </div>
                    </div>
                  </div>

                  {/* 2. Title Band */}
                  <div
                    style={{
                      margin: '16px 0',
                      padding: '11px 16px',
                      backgroundColor: '#0d1420',
                      borderRadius: '8px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: SERIF_STACK,
                        fontSize: '17px',
                        fontWeight: 700,
                        color: '#f0dfa8',
                      }}
                    >
                      Official Merit Performance Marksheet
                    </div>
                    <div style={{ fontSize: '12px', color: '#e2e8f0', marginTop: '2px' }}>
                      মূল্যায়ন ও মেধা সনদপত্র ·{' '}
                      {data.evaluation
                        ? 'WBJEE Category 1, 2 & 3 Pattern'
                        : data.isChallengeMode
                        ? 'Timed Challenge Assessment (+1 / -0.25)'
                        : 'Chapter Practice Assessment'}
                    </div>
                  </div>

                  {/* 3. Candidate & Exam Ledger */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px 24px',
                      padding: '14px 16px',
                      backgroundColor: '#f7f2e7',
                      border: '1px solid #dfd3b5',
                      borderRadius: '10px',
                      fontSize: '12px',
                      marginBottom: '16px',
                    }}
                  >
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        Candidate Name / পরীক্ষার্থীর নাম
                      </div>
                      <div
                        style={{
                          color: '#0d1420',
                          fontWeight: 700,
                          fontSize: '14px',
                          marginTop: '2px',
                        }}
                      >
                        {candidateName || 'Student Candidate'}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        Exam Title / পরীক্ষার নাম
                      </div>
                      <div
                        style={{
                          color: '#0d1420',
                          fontWeight: 700,
                          fontSize: '13px',
                          marginTop: '2px',
                          lineHeight: 1.4,
                        }}
                      >
                        {data.testTitle}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        Registration No / নিবন্ধন নম্বর
                      </div>
                      <div
                        style={{
                          color: '#1e293b',
                          fontWeight: 700,
                          fontFamily: 'monospace',
                          marginTop: '2px',
                        }}
                      >
                        {regNo}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        Chapter / অধ্যায়
                      </div>
                      <div
                        style={{
                          color: '#1e293b',
                          fontWeight: 600,
                          marginTop: '2px',
                          lineHeight: 1.4,
                        }}
                      >
                        {data.topicTitle}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        Assessment Date / তারিখ
                      </div>
                      <div style={{ color: '#1e293b', fontWeight: 600, marginTop: '2px' }}>
                        {testDateStr}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b6252', fontSize: '10px', fontWeight: 600 }}>
                        {data.evaluation ? 'Time Taken / মোট সময়' : 'Total Questions / মোট প্রশ্ন'}
                      </div>
                      <div style={{ color: '#1e293b', fontWeight: 600, marginTop: '2px' }}>
                        {data.evaluation
                          ? `${Math.floor(data.evaluation.totalTimeSeconds / 60)}m ${
                              data.evaluation.totalTimeSeconds % 60
                            }s (Avg ${data.evaluation.averageTimePerQuestion}s/Q)`
                          : `${totalQs} MCQs`}
                      </div>
                    </div>
                  </div>

                  {/* 4. Score KPI Strip */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gap: '10px',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#0d1420',
                        color: '#ffffff',
                        padding: '12px 10px',
                        borderRadius: '8px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '10px', color: '#e6cd85', fontWeight: 600 }}>
                        Net Score · প্রাপ্ত নম্বর
                      </div>
                      <div
                        style={{
                          fontSize: '19px',
                          fontWeight: 700,
                          marginTop: '3px',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {displayScore}
                        <span style={{ fontSize: '12px', color: '#cbd5e1' }}>/{displayMax}</span>
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: '#f3ede0',
                        border: '1px solid #d8c8a2',
                        padding: '12px 10px',
                        borderRadius: '8px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '10px', color: '#6b6252', fontWeight: 600 }}>
                        Accuracy · নির্ভুলতা
                      </div>
                      <div
                        style={{
                          fontSize: '19px',
                          fontWeight: 700,
                          color: '#0d1420',
                          marginTop: '3px',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {data.evaluation ? `${data.evaluation.accuracyRate}%` : `${pct.toFixed(1)}%`}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: '#f3ede0',
                        border: '1px solid #d8c8a2',
                        padding: '12px 10px',
                        borderRadius: '8px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '10px', color: '#6b6252', fontWeight: 600 }}>
                        Est. Percentile
                      </div>
                      <div
                        style={{
                          fontSize: '19px',
                          fontWeight: 700,
                          color: '#8f680f',
                          marginTop: '3px',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tier.percentile}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: '#f3ede0',
                        border: '1px solid #d8c8a2',
                        padding: '12px 10px',
                        borderRadius: '8px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: '10px', color: '#6b6252', fontWeight: 600 }}>
                        Grade · মান
                      </div>
                      <div
                        style={{
                          fontSize: '14px',
                          fontWeight: 700,
                          color: '#0d1420',
                          marginTop: '6px',
                        }}
                      >
                        {tier.grade}
                      </div>
                    </div>
                  </div>

                  {/* Visual Stacked Accuracy Bar */}
                  <div style={{ marginBottom: '16px' }}>
                    <div
                      style={{
                        height: '10px',
                        width: '100%',
                        backgroundColor: '#e5e7eb',
                        borderRadius: '99px',
                        overflow: 'hidden',
                        display: 'flex',
                      }}
                    >
                      <div style={{ width: `${correctPct.toFixed(1)}%`, backgroundColor: '#059669' }} />
                      <div
                        style={{ width: `${incorrectPct.toFixed(1)}%`, backgroundColor: '#dc2626' }}
                      />
                      <div style={{ width: `${skippedPct.toFixed(1)}%`, backgroundColor: '#cbd5e1' }} />
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '10.5px',
                        color: '#475569',
                        marginTop: '5px',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      <span>
                        Correct (সঠিক): <strong style={{ color: '#047857' }}>{correctCount}</strong>
                      </span>
                      <span>
                        Incorrect (ভুল): <strong style={{ color: '#b91c1c' }}>{incorrectCount}</strong>
                      </span>
                      <span>
                        Skipped (বাদ): <strong>{unansweredCount}</strong>
                      </span>
                    </div>
                  </div>

                  {/* 5. Assessment Breakdown Table */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#0d1420',
                      marginBottom: '6px',
                    }}
                  >
                    <span>
                      {data.evaluation
                        ? 'WBJEE Category-Wise Breakdown · বিভাগভিত্তিক ফলাফল'
                        : 'Score Assessment Breakdown · নম্বর বিশ্লেষণ'}
                    </span>
                    {data.evaluation && (
                      <span
                        style={{
                          fontWeight: 500,
                          color: '#57534e',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '10px',
                        }}
                      >
                        <Clock size={11} color="#8f680f" />
                        {Math.floor(data.evaluation.totalTimeSeconds / 60)}m{' '}
                        {data.evaluation.totalTimeSeconds % 60}s total
                      </span>
                    )}
                  </div>

                  {data.evaluation ? (
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '11.5px',
                        marginBottom: '16px',
                        border: '1px solid #d8c8a2',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: '#0d1420', color: '#ffffff', textAlign: 'left' }}>
                          <th style={{ padding: '8px 12px', fontWeight: 600 }}>Category &amp; Scheme</th>
                          <th style={{ padding: '8px 10px', fontWeight: 600 }}>Attempted</th>
                          <th style={{ padding: '8px 10px', fontWeight: 600 }}>Correct</th>
                          <th style={{ padding: '8px 10px', fontWeight: 600 }}>Incorrect</th>
                          <th style={{ padding: '8px 10px', fontWeight: 600 }}>Time</th>
                          <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>
                            Score
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {([1, 2, 3] as const).map((catNum, idx) => {
                          const cat = data.evaluation!.categorySummaries[catNum];
                          const scheme =
                            catNum === 1
                              ? '(+1 / -0.25)'
                              : catNum === 2
                              ? '(+2 / -0.50)'
                              : '(+2 / 0 Multi)';
                          return (
                            <tr
                              key={catNum}
                              style={{
                                borderBottom:
                                  catNum === 3 ? '1.5px solid #d4af37' : '1px solid #e5dcc6',
                                backgroundColor: idx % 2 === 0 ? '#ffffff' : '#faf6ee',
                              }}
                            >
                              <td style={{ padding: '8px 12px', fontWeight: 600, color: '#0d1420' }}>
                                Category {catNum}{' '}
                                <span style={{ fontWeight: 400, color: '#64748b', fontSize: '10px' }}>
                                  {scheme}
                                </span>
                              </td>
                              <td style={{ padding: '8px 10px' }}>
                                {cat.attempted}/{cat.totalQuestions}
                              </td>
                              <td style={{ padding: '8px 10px', color: '#047857', fontWeight: 700 }}>
                                {cat.correct}
                                {catNum === 3 && cat.partial > 0 ? ` (+${cat.partial} Part)` : ''}
                              </td>
                              <td style={{ padding: '8px 10px', color: '#b91c1c', fontWeight: 700 }}>
                                {cat.incorrect}
                              </td>
                              <td style={{ padding: '8px 10px', color: '#475569' }}>
                                {Math.floor(cat.timeSpentSeconds / 60)}m {cat.timeSpentSeconds % 60}s
                              </td>
                              <td
                                style={{
                                  padding: '8px 12px',
                                  textAlign: 'right',
                                  fontWeight: 700,
                                  color: '#8f680f',
                                }}
                              >
                                {cat.marksSecured.toFixed(2)} / {cat.maxMarks.toFixed(2)}
                              </td>
                            </tr>
                          );
                        })}
                        <tr style={{ backgroundColor: '#f5ecd6', fontWeight: 700, color: '#0d1420' }}>
                          <td style={{ padding: '9px 12px' }}>Net Aggregate Total</td>
                          <td style={{ padding: '9px 10px' }}>
                            {data.evaluation.totalAttempted}/{data.evaluation.totalQuestions}
                          </td>
                          <td style={{ padding: '9px 10px', color: '#047857' }}>
                            {data.evaluation.totalCorrect}
                          </td>
                          <td style={{ padding: '9px 10px', color: '#b91c1c' }}>
                            {data.evaluation.totalIncorrect}
                          </td>
                          <td style={{ padding: '9px 10px' }}>
                            {Math.floor(data.evaluation.totalTimeSeconds / 60)}m{' '}
                            {data.evaluation.totalTimeSeconds % 60}s
                          </td>
                          <td
                            style={{
                              padding: '9px 12px',
                              textAlign: 'right',
                              fontSize: '14px',
                              color: '#785509',
                            }}
                          >
                            {data.evaluation.netScore.toFixed(2)} /{' '}
                            {data.evaluation.maxTotalScore.toFixed(2)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  ) : (
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '11.5px',
                        marginBottom: '16px',
                        border: '1px solid #d8c8a2',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: '#0d1420', color: '#ffffff', textAlign: 'left' }}>
                          <th style={{ padding: '8px 12px', fontWeight: 600 }}>
                            Assessment Metric · মূল্যায়ন সূচক
                          </th>
                          <th style={{ padding: '8px 12px', fontWeight: 600 }}>Count / সংখ্যা</th>
                          <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>
                            Marks Impact
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #e5dcc6', backgroundColor: '#ffffff' }}>
                          <td style={{ padding: '8px 12px', fontWeight: 600, color: '#0d1420' }}>
                            Correct Answers · সঠিক উত্তর
                          </td>
                          <td style={{ padding: '8px 12px', color: '#047857', fontWeight: 700 }}>
                            {data.correctAnswers} Questions
                          </td>
                          <td
                            style={{
                              padding: '8px 12px',
                              textAlign: 'right',
                              color: '#047857',
                              fontWeight: 700,
                            }}
                          >
                            +{data.correctAnswers}.00
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e5dcc6', backgroundColor: '#faf6ee' }}>
                          <td style={{ padding: '8px 12px', fontWeight: 600, color: '#0d1420' }}>
                            Incorrect Answers · ভুল উত্তর
                          </td>
                          <td style={{ padding: '8px 12px', color: '#b91c1c', fontWeight: 700 }}>
                            {data.incorrectAnswers} Questions
                          </td>
                          <td
                            style={{
                              padding: '8px 12px',
                              textAlign: 'right',
                              color: '#b91c1c',
                              fontWeight: 700,
                            }}
                          >
                            {data.isChallengeMode
                              ? `-${(data.incorrectAnswers * 0.25).toFixed(2)}`
                              : '0.00'}
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1.5px solid #d4af37', backgroundColor: '#ffffff' }}>
                          <td style={{ padding: '8px 12px', fontWeight: 600, color: '#0d1420' }}>
                            Unanswered / Skipped · উত্তরহীন
                          </td>
                          <td style={{ padding: '8px 12px', color: '#475569', fontWeight: 600 }}>
                            {data.unanswered} Questions
                          </td>
                          <td style={{ padding: '8px 12px', textAlign: 'right', color: '#64748b' }}>
                            0.00
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: '#f5ecd6', fontWeight: 700, color: '#0d1420' }}>
                          <td style={{ padding: '9px 12px' }}>Net Final Score · মোট প্রাপ্ত নম্বর</td>
                          <td style={{ padding: '9px 12px' }}>
                            {data.score} / {data.maxScore}
                          </td>
                          <td
                            style={{
                              padding: '9px 12px',
                              textAlign: 'right',
                              fontSize: '14px',
                              color: '#785509',
                            }}
                          >
                            {pct.toFixed(1)}%
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )}

                  {/* 6. Bilingual Remarks Box */}
                  <div
                    style={{
                      backgroundColor: '#f8f3e6',
                      border: '1px solid #d4af37',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      marginBottom: '20px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        color: '#8f680f',
                        marginBottom: '4px',
                      }}
                    >
                      Faculty Remarks · শিক্ষকের মন্তব্য
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#1f2937', lineHeight: 1.5 }}>
                      {tier.remarksEn}
                    </div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        color: '#334155',
                        lineHeight: 1.65,
                        marginTop: '3px',
                      }}
                    >
                      {tier.remarksBn}
                    </div>
                  </div>

                  {/* 7. Seal, Verification Matrix & Signature */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: '16px',
                      paddingTop: '14px',
                      borderTop: '1px solid #d8c8a2',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <svg width="60" height="60" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="#fffdf8"
                          stroke="#b89124"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="31"
                          fill="none"
                          stroke="#d4af37"
                          strokeWidth="1"
                          strokeDasharray="3 2"
                        />
                        <text
                          x="40"
                          y="34"
                          textAnchor="middle"
                          fontSize="8"
                          fontWeight="700"
                          fill="#8f680f"
                          fontFamily="Georgia,serif"
                        >
                          RAJ SIR
                        </text>
                        <text
                          x="40"
                          y="44"
                          textAnchor="middle"
                          fontSize="7"
                          fontWeight="700"
                          fill="#0d1420"
                          fontFamily="sans-serif"
                        >
                          ACADEMY
                        </text>
                        <text
                          x="40"
                          y="54"
                          textAnchor="middle"
                          fontSize="6.5"
                          fontWeight="700"
                          fill="#8f680f"
                          fontFamily="monospace"
                        >
                          VERIFIED
                        </text>
                      </svg>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <svg width="42" height="42" viewBox="0 0 42 42" xmlns="http://www.w3.org/2000/svg">
                          {verificationMatrix.map((row, r) =>
                            row.map((filled, c) => (
                              <rect
                                key={`${r}-${c}`}
                                x={c * 6}
                                y={r * 6}
                                width="5"
                                height="5"
                                rx="1"
                                fill={filled ? '#0d1420' : '#ece6d8'}
                              />
                            ))
                          )}
                        </svg>
                        <div>
                          <div style={{ fontSize: '10px', fontWeight: 700, color: '#0d1420' }}>
                            Digitally Verified
                          </div>
                          <div
                            style={{
                              fontSize: '9.5px',
                              fontFamily: 'monospace',
                              color: '#64748b',
                              marginTop: '2px',
                            }}
                          >
                            {certId}
                          </div>
                          <div style={{ fontSize: '9px', color: '#78716c' }}>Ref: {regNo}</div>
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'center', minWidth: '185px' }}>
                      <div
                        style={{
                          fontFamily: SERIF_STACK,
                          fontStyle: 'italic',
                          fontSize: '21px',
                          fontWeight: 700,
                          color: '#0d1420',
                          lineHeight: 1,
                        }}
                      >
                        Raj Das
                      </div>
                      <div
                        style={{
                          height: '1px',
                          backgroundColor: '#0d1420',
                          margin: '5px 0 4px',
                        }}
                      />
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#0d1420' }}>
                        Raj Das (M.Sc. Gold Medalist)
                      </div>
                      <div style={{ fontSize: '9.5px', color: '#57534e' }}>
                        Principal Director &amp; Chief Mentor
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="no-print mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-2xl bg-dark-950 border border-white/10">
              <div className="text-xs text-slate-400">
                Verification ID:{' '}
                <strong className="text-white font-mono tabular-nums">{certId}</strong>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs border border-white/10 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied!' : 'Copy ID'}</span>
                </button>

                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-dark-900 hover:bg-dark-850 text-brand-goldLight font-semibold text-xs border border-brand-gold/30 hover:border-brand-gold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle size={14} className="text-brand-gold" />
                  <span>Share Score</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  disabled={isExporting}
                  className="px-5 py-2 rounded-xl bg-accent-gradient text-dark-950 font-bold text-xs transition-opacity hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-65 whitespace-nowrap"
                >
                  {isExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                  <span>{isExporting ? 'Generating...' : 'Download Official PDF'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
