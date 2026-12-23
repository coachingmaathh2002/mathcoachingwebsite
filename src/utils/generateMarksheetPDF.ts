import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ExamEvaluationResult } from './wbjeeExamEngine';

export interface MarksheetPDFOptions {
  candidateName: string;
  testTitle: string;
  topicTitle: string;
  registrationNo?: string;
  certId?: string;
  testDate?: string;
  evaluation: ExamEvaluationResult;
}

export interface MarksheetTierInfo {
  percentile: string;
  grade: string;
  badge: string;
  remarksEn: string;
  remarksBn: string;
}

export function computeMarksheetIds(seedInput: string, providedRegNo?: string) {
  let hash = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    hash ^= seedInput.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const unsigned = hash >>> 0;
  const numPart = 10000 + (unsigned % 90000);
  const codePart = unsigned.toString(36).toUpperCase().padStart(7, '0').slice(0, 7);
  return {
    regNo: providedRegNo || `RSMA-${new Date().getFullYear()}-${numPart}`,
    certId: `RSMA-${codePart}`,
  };
}

export function getMarksheetTier(percentage: number): MarksheetTierInfo {
  const pct = Math.min(Math.max(percentage, 0), 100);
  if (pct >= 90) {
    return {
      percentile: '99.5th',
      grade: 'A+ (Ranker)',
      badge: 'TOPPER EXCELLENCE',
      remarksEn:
        'Outstanding mathematical rigor and speed. Demonstrates Top-100 WBJEE caliber across concepts.',
      remarksBn:
        'অসাধারণ গাণিতিক দক্ষতা ও নির্ভুলতা! এই ধারাবাহিকতা বজায় রাখলে শীর্ষ র‍্যাংক নিশ্চিত।',
    };
  }
  if (pct >= 80) {
    return {
      percentile: '95.8th',
      grade: 'A (Distinction)',
      badge: 'ADVANCED MERIT',
      remarksEn:
        'Strong conceptual clarity and disciplined time management. Ready for higher-difficulty mock sets.',
      remarksBn:
        'চমৎকার কনসেপ্ট এবং সময় ব্যবস্থাপনা। আরও কঠিন মক টেস্ট অনুশীলনের জন্য প্রস্তুত।',
    };
  }
  if (pct >= 65) {
    return {
      percentile: '88.0th',
      grade: 'B+ (Proficient)',
      badge: 'MERIT QUALIFIED',
      remarksEn:
        'Solid foundational command. Focus on minimizing negative penalties in tricky Category 1 & 2 questions.',
      remarksBn:
        'ভালো প্রস্তুতি হয়েছে। নেগেটিভ মার্কিং কমানো এবং কঠিন প্রশ্ন রিভিশনে জোর দাও।',
    };
  }
  if (pct >= 50) {
    return {
      percentile: '75.0th',
      grade: 'B (Intermediate)',
      badge: 'QUALIFIED',
      remarksEn:
        'Encouraging progress. Regular timed practice and reviewing worked solutions will elevate your rank.',
      remarksBn:
        'ভালো প্রচেষ্টা। নিয়মিত সময়সীমাবদ্ধ মক টেস্ট এবং সমাধান বিশ্লেষণে দ্রুত উন্নতি হবে।',
    };
  }
  return {
    percentile: '60.0th',
    grade: 'C (Developing)',
    badge: 'KEEP PRACTICING',
    remarksEn:
      'Build core chapter intuition first, avoid guesswork under negative marking, and re-attempt after revision.',
    remarksBn:
      'মূল সূত্র ও অধ্যায়ভিত্তিক ধারণা আরও মজবুত করো এবং রিভিশনের পর আবার চেষ্টা করো।',
  };
}

/** Deterministic 7×7 visual verification matrix from certId */
export function buildVerificationMatrix(seed: string): boolean[][] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const size = 7;
  const grid: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      // Corner anchor squares for authentic verification look
      const inAnchor =
        (r < 2 && c < 2) || (r < 2 && c >= size - 2) || (r >= size - 2 && c < 2);
      if (inAnchor) {
        row.push(true);
      } else {
        const bitIdx = (r * size + c) % 31;
        row.push((((h >>> bitIdx) ^ (r * 7 + c * 3)) & 1) === 1);
      }
    }
    grid.push(row);
  }
  return grid;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFilename(value: string): string {
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  return cleaned || 'Marksheet';
}

/**
 * Renders an actual HTML element (including shaped Bengali Unicode text via Noto Sans Bengali)
 * to a crisp A4 portrait PDF via html2canvas + jsPDF.
 * Callers should ensure the element uses pure hex/rgba colors (avoid Tailwind v4 oklch() inside it).
 */
export async function exportMarksheetElementToPDF(
  element: HTMLElement,
  filenameBase: string
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    backgroundColor: '#fffdf8',
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 8;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;

  let renderWidth = maxWidth;
  let renderHeight = (canvas.height * renderWidth) / canvas.width;

  if (renderHeight > maxHeight) {
    renderHeight = maxHeight;
    renderWidth = (canvas.width * renderHeight) / canvas.height;
  }

  const offsetX = (pageWidth - renderWidth) / 2;
  const offsetY = (pageHeight - renderHeight) / 2;

  pdf.addImage(imgData, 'PNG', offsetX, offsetY, renderWidth, renderHeight, undefined, 'FAST');
  pdf.save(`${sanitizeFilename(filenameBase)}.pdf`);
}

function buildOffscreenCertificateHTML(options: MarksheetPDFOptions): {
  html: string;
  filename: string;
} {
  const { candidateName, testTitle, topicTitle, evaluation } = options;
  const testDate =
    options.testDate ||
    new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const seed = `${testTitle}|${topicTitle}|${evaluation.netScore}|${evaluation.maxTotalScore}|${evaluation.totalCorrect}|${evaluation.totalIncorrect}`;
  const { regNo, certId } = computeMarksheetIds(seed, options.registrationNo);
  const finalCertId = options.certId || certId;
  const tier = getMarksheetTier(evaluation.percentage);
  const matrix = buildVerificationMatrix(finalCertId);

  const totalQs = Math.max(evaluation.totalQuestions, 1);
  const correctPct = (evaluation.totalCorrect / totalQs) * 100;
  const incorrectPct = (evaluation.totalIncorrect / totalQs) * 100;
  const skippedPct = Math.max(0, 100 - correctPct - incorrectPct);

  const cat1 = evaluation.categorySummaries[1];
  const cat2 = evaluation.categorySummaries[2];
  const cat3 = evaluation.categorySummaries[3];

  const qrCells = matrix
    .map((row, r) =>
      row
        .map(
          (filled, c) =>
            `<rect x="${c * 6}" y="${r * 6}" width="5" height="5" rx="1" fill="${
              filled ? '#0d1420' : '#ece6d8'
            }" />`
        )
        .join('')
    )
    .join('');

  const html = `
    <div style="width:794px;padding:28px 32px;background:#fffdf8;color:#141a24;font-family:'Noto Sans Bengali','Plus Jakarta Sans',system-ui,sans-serif;box-sizing:border-box;border:4px double #b89124;position:relative;">
      <div style="border:1px solid #e2d4ae;padding:26px 28px;background:#fffdf8;">

        <!-- Header -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:18px;border-bottom:1.5px solid #d4af37;">
          <div style="display:flex;align-items:center;gap:14px;">
            <svg width="56" height="56" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#0d1420" stroke="#c9a130" stroke-width="1.5"/>
              <rect x="4.5" y="4.5" width="31" height="31" rx="6.5" stroke="#e6cd85" stroke-opacity="0.4" stroke-width="0.75"/>
              <path d="M19.5 12H11.5L16.5 20L11.5 28H19.5" stroke="#e6cd85" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22.5 28V12H26.4C28.4 12 29.7 13.2 29.7 15.2C29.7 17.2 28.4 18.4 26.4 18.4H22.5M25.6 18.4L29.9 28" stroke="#e6cd85" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div>
              <div style="font-family:'Playfair Display',Georgia,serif;font-size:24px;font-weight:700;color:#0d1420;line-height:1.15;">RAJ SIR MATH ACADEMY</div>
              <div style="font-size:13px;font-weight:600;color:#8f680f;margin-top:2px;letter-spacing:0;">রাজ স্যার ম্যাথ একাডেমি · গণিত উৎকর্ষ কেন্দ্র</div>
              <div style="font-size:10px;color:#57534e;margin-top:2px;">Est. 2009 · Kolkata, West Bengal · Official Assessment Cell</div>
            </div>
          </div>
          <div style="text-align:right;flex-shrink:0;">
            <div style="display:inline-block;padding:5px 10px;background:#0d1420;color:#f0dfa8;font-size:10px;font-weight:700;border-radius:4px;">${escapeHtml(tier.badge)}</div>
            <div style="font-family:monospace;font-size:10px;color:#64748b;margin-top:5px;">ID: ${escapeHtml(finalCertId)}</div>
          </div>
        </div>

        <!-- Title Banner -->
        <div style="margin:18px 0;padding:12px 18px;background:#0d1420;border-radius:8px;text-align:center;">
          <div style="font-family:'Playfair Display',Georgia,serif;font-size:17px;font-weight:700;color:#f0dfa8;">Official Merit Performance Marksheet</div>
          <div style="font-size:12px;color:#e2e8f0;margin-top:2px;letter-spacing:0;">মূল্যায়ন ও মেধা সনদপত্র · WBJEE CBT Scorecard</div>
        </div>

        <!-- Candidate Details -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;padding:16px 18px;background:#f7f2e7;border:1px solid #dfd3b5;border-radius:10px;font-size:12px;margin-bottom:18px;">
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Candidate Name / পরীক্ষার্থীর নাম</div>
            <div style="color:#0d1420;font-weight:700;font-size:14px;margin-top:2px;letter-spacing:0;">${escapeHtml(candidateName)}</div>
          </div>
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Exam Title / পরীক্ষার নাম</div>
            <div style="color:#0d1420;font-weight:700;font-size:13px;margin-top:2px;letter-spacing:0;line-height:1.35;">${escapeHtml(testTitle)}</div>
          </div>
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Registration No / নিবন্ধন নম্বর</div>
            <div style="color:#1e293b;font-weight:700;font-family:monospace;margin-top:2px;">${escapeHtml(regNo)}</div>
          </div>
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Chapter / অধ্যায়</div>
            <div style="color:#1e293b;font-weight:600;margin-top:2px;letter-spacing:0;line-height:1.35;">${escapeHtml(topicTitle)}</div>
          </div>
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Assessment Date / তারিখ</div>
            <div style="color:#1e293b;font-weight:600;margin-top:2px;">${escapeHtml(testDate)}</div>
          </div>
          <div>
            <div style="color:#6b6252;font-size:10px;font-weight:600;">Time Taken / মোট সময়</div>
            <div style="color:#1e293b;font-weight:600;margin-top:2px;">${Math.floor(evaluation.totalTimeSeconds / 60)}m ${evaluation.totalTimeSeconds % 60}s (Avg ${evaluation.averageTimePerQuestion}s/Q)</div>
          </div>
        </div>

        <!-- Score Summary KPI Row -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px;">
          <div style="background:#0d1420;color:#ffffff;padding:12px 10px;border-radius:8px;text-align:center;">
            <div style="font-size:10px;color:#e6cd85;font-weight:600;">Net Score</div>
            <div style="font-size:18px;font-weight:700;margin-top:3px;">${evaluation.netScore.toFixed(2)}<span style="font-size:11px;color:#cbd5e1;">/${evaluation.maxTotalScore.toFixed(0)}</span></div>
          </div>
          <div style="background:#f3ede0;border:1px solid #d8c8a2;padding:12px 10px;border-radius:8px;text-align:center;">
            <div style="font-size:10px;color:#6b6252;font-weight:600;">Accuracy</div>
            <div style="font-size:18px;font-weight:700;color:#0d1420;margin-top:3px;">${evaluation.accuracyRate}%</div>
          </div>
          <div style="background:#f3ede0;border:1px solid #d8c8a2;padding:12px 10px;border-radius:8px;text-align:center;">
            <div style="font-size:10px;color:#6b6252;font-weight:600;">Est. Percentile</div>
            <div style="font-size:18px;font-weight:700;color:#8f680f;margin-top:3px;">${tier.percentile}</div>
          </div>
          <div style="background:#f3ede0;border:1px solid #d8c8a2;padding:12px 10px;border-radius:8px;text-align:center;">
            <div style="font-size:10px;color:#6b6252;font-weight:600;">Grade</div>
            <div style="font-size:15px;font-weight:700;color:#0d1420;margin-top:5px;">${tier.grade}</div>
          </div>
        </div>

        <!-- Visual Attempt Bar -->
        <div style="margin-bottom:18px;">
          <div style="height:10px;width:100%;background:#e5e7eb;border-radius:99px;overflow:hidden;display:flex;">
            <div style="width:${correctPct.toFixed(1)}%;background:#059669;"></div>
            <div style="width:${incorrectPct.toFixed(1)}%;background:#dc2626;"></div>
            <div style="width:${skippedPct.toFixed(1)}%;background:#cbd5e1;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#475569;margin-top:5px;">
            <span>Correct (সঠিক): <strong style="color:#047857;">${evaluation.totalCorrect}</strong></span>
            <span>Incorrect (ভুল): <strong style="color:#b91c1c;">${evaluation.totalIncorrect}</strong></span>
            <span>Skipped (বাদ): <strong>${evaluation.totalUnanswered}</strong></span>
          </div>
        </div>

        <!-- Breakdown Table -->
        <div style="font-size:11px;font-weight:700;color:#0d1420;margin-bottom:6px;letter-spacing:0;">WBJEE Category-Wise Breakdown · বিভাগভিত্তিক ফলাফল</div>
        <table style="width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:18px;border:1px solid #d8c8a2;">
          <thead>
            <tr style="background:#0d1420;color:#ffffff;text-align:left;">
              <th style="padding:9px 12px;font-weight:600;">Category &amp; Scheme</th>
              <th style="padding:9px 10px;font-weight:600;">Attempted</th>
              <th style="padding:9px 10px;font-weight:600;">Correct</th>
              <th style="padding:9px 10px;font-weight:600;">Incorrect</th>
              <th style="padding:9px 10px;font-weight:600;">Time</th>
              <th style="padding:9px 12px;font-weight:600;text-align:right;">Marks</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid #e5dcc6;background:#ffffff;">
              <td style="padding:8px 12px;font-weight:600;color:#0d1420;">Category 1 <span style="font-weight:400;color:#64748b;font-size:10px;">(+1 / -0.25)</span></td>
              <td style="padding:8px 10px;">${cat1.attempted}/${cat1.totalQuestions}</td>
              <td style="padding:8px 10px;color:#047857;font-weight:700;">${cat1.correct}</td>
              <td style="padding:8px 10px;color:#b91c1c;font-weight:700;">${cat1.incorrect}</td>
              <td style="padding:8px 10px;color:#475569;">${Math.floor(cat1.timeSpentSeconds / 60)}m ${cat1.timeSpentSeconds % 60}s</td>
              <td style="padding:8px 12px;text-align:right;font-weight:700;color:#8f680f;">${cat1.marksSecured.toFixed(2)} / ${cat1.maxMarks.toFixed(2)}</td>
            </tr>
            <tr style="border-bottom:1px solid #e5dcc6;background:#faf6ee;">
              <td style="padding:8px 12px;font-weight:600;color:#0d1420;">Category 2 <span style="font-weight:400;color:#64748b;font-size:10px;">(+2 / -0.50)</span></td>
              <td style="padding:8px 10px;">${cat2.attempted}/${cat2.totalQuestions}</td>
              <td style="padding:8px 10px;color:#047857;font-weight:700;">${cat2.correct}</td>
              <td style="padding:8px 10px;color:#b91c1c;font-weight:700;">${cat2.incorrect}</td>
              <td style="padding:8px 10px;color:#475569;">${Math.floor(cat2.timeSpentSeconds / 60)}m ${cat2.timeSpentSeconds % 60}s</td>
              <td style="padding:8px 12px;text-align:right;font-weight:700;color:#8f680f;">${cat2.marksSecured.toFixed(2)} / ${cat2.maxMarks.toFixed(2)}</td>
            </tr>
            <tr style="border-bottom:1px solid #d4af37;background:#ffffff;">
              <td style="padding:8px 12px;font-weight:600;color:#0d1420;">Category 3 <span style="font-weight:400;color:#64748b;font-size:10px;">(+2 / 0 Multi)</span></td>
              <td style="padding:8px 10px;">${cat3.attempted}/${cat3.totalQuestions}</td>
              <td style="padding:8px 10px;color:#047857;font-weight:700;">${cat3.correct}${cat3.partial > 0 ? ` (+${cat3.partial} Part)` : ''}</td>
              <td style="padding:8px 10px;color:#b91c1c;font-weight:700;">${cat3.incorrect}</td>
              <td style="padding:8px 10px;color:#475569;">${Math.floor(cat3.timeSpentSeconds / 60)}m ${cat3.timeSpentSeconds % 60}s</td>
              <td style="padding:8px 12px;text-align:right;font-weight:700;color:#8f680f;">${cat3.marksSecured.toFixed(2)} / ${cat3.maxMarks.toFixed(2)}</td>
            </tr>
            <tr style="background:#f5ecd6;font-weight:700;color:#0d1420;">
              <td style="padding:10px 12px;">Net Aggregate Total</td>
              <td style="padding:10px 10px;">${evaluation.totalAttempted}/${evaluation.totalQuestions}</td>
              <td style="padding:10px 10px;color:#047857;">${evaluation.totalCorrect}</td>
              <td style="padding:10px 10px;color:#b91c1c;">${evaluation.totalIncorrect}</td>
              <td style="padding:10px 10px;">${Math.floor(evaluation.totalTimeSeconds / 60)}m ${evaluation.totalTimeSeconds % 60}s</td>
              <td style="padding:10px 12px;text-align:right;font-size:14px;color:#785509;">${evaluation.netScore.toFixed(2)} / ${evaluation.maxTotalScore.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        <!-- Bilingual Faculty Remarks -->
        <div style="background:#f8f3e6;border:1px solid #d4af37;border-radius:8px;padding:12px 16px;margin-bottom:24px;">
          <div style="font-size:10px;font-weight:700;color:#8f680f;margin-bottom:4px;">Faculty Remarks · শিক্ষকের মন্তব্য</div>
          <div style="font-size:11.5px;color:#1f2937;line-height:1.5;">${escapeHtml(tier.remarksEn)}</div>
          <div style="font-size:11.5px;color:#334155;line-height:1.6;margin-top:3px;letter-spacing:0;">${escapeHtml(tier.remarksBn)}</div>
        </div>

        <!-- Seal, Verification Grid & Signature -->
        <div style="display:flex;align-items:flex-end;justify-content:space-between;padding-top:16px;border-top:1px solid #d8c8a2;">
          <div style="display:flex;align-items:center;gap:12px;">
            <svg width="62" height="62" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="36" fill="#fffdf8" stroke="#b89124" stroke-width="2.5"/>
              <circle cx="40" cy="40" r="31" fill="none" stroke="#d4af37" stroke-width="1" stroke-dasharray="3 2"/>
              <text x="40" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f680f" font-family="Georgia,serif">RAJ SIR</text>
              <text x="40" y="44" text-anchor="middle" font-size="7" font-weight="700" fill="#0d1420" font-family="sans-serif">ACADEMY</text>
              <text x="40" y="54" text-anchor="middle" font-size="6.5" font-weight="700" fill="#8f680f" font-family="monospace">VERIFIED</text>
            </svg>
            <div style="display:flex;align-items:center;gap:10px;">
              <svg width="42" height="42" viewBox="0 0 42 42" xmlns="http://www.w3.org/2000/svg">${qrCells}</svg>
              <div>
                <div style="font-size:10px;font-weight:700;color:#0d1420;">Digitally Verified</div>
                <div style="font-size:9.5px;font-family:monospace;color:#64748b;margin-top:2px;">${escapeHtml(finalCertId)}</div>
                <div style="font-size:9px;color:#78716c;">Ref: ${escapeHtml(regNo)}</div>
              </div>
            </div>
          </div>

          <div style="text-align:center;min-width:190px;">
            <div style="font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:22px;font-weight:700;color:#0d1420;line-height:1;">Raj Das</div>
            <div style="height:1px;background:#0d1420;margin:5px 0 4px;"></div>
            <div style="font-size:11px;font-weight:700;color:#0d1420;">Raj Das (M.Sc. Gold Medalist)</div>
            <div style="font-size:9.5px;color:#57534e;">Principal Director &amp; Chief Mentor</div>
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    html,
    filename: `WBJEE_Marksheet_${sanitizeFilename(candidateName)}_${sanitizeFilename(testTitle)}`,
  };
}

/**
 * Generates and downloads a Bengali-safe A4 PDF marksheet even when called directly
 * (outside the preview modal) by rendering a temporary off-screen HTML certificate.
 */
export async function generateMarksheetPDF(options: MarksheetPDFOptions): Promise<void> {
  const { html, filename } = buildOffscreenCertificateHTML(options);
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.zIndex = '-1';
  host.style.background = '#fffdf8';
  host.innerHTML = html;
  document.body.appendChild(host);

  try {
    const target = host.firstElementChild as HTMLElement;
    await exportMarksheetElementToPDF(target, filename);
  } finally {
    document.body.removeChild(host);
  }
}
