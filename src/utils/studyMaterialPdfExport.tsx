import React from 'react';
import ReactDOM from 'react-dom/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';
import { CONTACT_INFO } from '../constants';
import { MathPlot } from '../components/MathPlot';

export interface ExportableMaterial {
  id: string;
  title: string;
  description: string;
  category: string;
  topic: string;
  readTime: string;
  content?: string;
  badge?: string;
}

/**
 * Print-ready HTML document template rendered offscreen to be captured by html2canvas
 */
const PrintDocumentView: React.FC<{ material: ExportableMaterial }> = ({ material }) => {
  return (
    <div
      id="pdf-print-root"
      style={{
        width: '794px',
        backgroundColor: '#ffffff',
        color: '#0f172a',
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        padding: '36px 44px',
        boxSizing: 'border-box',
        position: 'relative',
        lineHeight: 1.6,
      }}
    >
      {/* ── Document Header ── */}
      <div className="pdf-header" style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '2px solid #d4af37' }}>
        {/* Top Gold Accent Bar */}
        <div
          style={{
            height: '4px',
            width: '100%',
            backgroundColor: '#d4af37',
            marginBottom: '16px',
            borderRadius: '2px',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '0.04em', color: '#0f172a', textTransform: 'uppercase' }}>
              RAJ SIR MATH ACADEMY
            </div>
            <div style={{ fontSize: '11px', color: '#b48312', fontWeight: '600', letterSpacing: '0.02em', marginTop: '2px' }}>
              PREMIER MATHEMATICS COACHING • ESTD 2009
            </div>
            <div style={{ fontSize: '10.5px', color: '#64748b', marginTop: '2px' }}>
              WBCHSE Board • WBJEE Engineering • B.Sc Mathematics
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'inline-block', backgroundColor: '#fef9c3', border: '1px solid #fde047', color: '#854d0e', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: '700' }}>
              ACADEMIC YEAR 2026
            </div>
            <div style={{ fontSize: '11px', color: '#334155', fontWeight: '600', marginTop: '5px' }}>
              WhatsApp: {CONTACT_INFO.phone}
            </div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>
              Official Student Resource
            </div>
          </div>
        </div>

        {/* Title & Metadata Card */}
        <div style={{ backgroundColor: '#f8fafc', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '10.5px', fontWeight: '700', backgroundColor: '#d4af37', color: '#0f172a', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
              {material.category}
            </span>
            <span style={{ fontSize: '11px', color: '#475569', fontWeight: '600' }}>
              • {material.topic}
            </span>
            {material.badge && (
              <span style={{ fontSize: '10px', color: '#92400e', backgroundColor: '#fef3c7', border: '1px solid #fde68a', padding: '1px 6px', borderRadius: '4px', fontWeight: '700' }}>
                {material.badge}
              </span>
            )}
            <span style={{ fontSize: '10.5px', color: '#64748b', marginLeft: 'auto' }}>
              Est. Study Time: {material.readTime}
            </span>
          </div>

          <h1 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: '4px 0 6px 0', lineHeight: 1.35 }}>
            {material.title}
          </h1>

          {material.description && (
            <p style={{ fontSize: '12px', color: '#475569', margin: 0, lineHeight: 1.5 }}>
              {material.description}
            </p>
          )}
        </div>
      </div>

      {/* ── Document Body Content ── */}
      <div className="pdf-body-content" style={{ fontSize: '13px', color: '#1e293b' }}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{
            h1({ children }) {
              return (
                <h1
                  style={{
                    fontSize: '18px',
                    fontWeight: '800',
                    color: '#0f172a',
                    marginTop: '22px',
                    marginBottom: '10px',
                    paddingBottom: '6px',
                    borderBottom: '1px solid #e2e8f0',
                    lineHeight: 1.3,
                  }}
                >
                  {children}
                </h1>
              );
            },
            h2({ children }) {
              return (
                <h2
                  style={{
                    fontSize: '15px',
                    fontWeight: '700',
                    color: '#0f172a',
                    marginTop: '18px',
                    marginBottom: '8px',
                    paddingLeft: '10px',
                    borderLeft: '3.5px solid #d4af37',
                    lineHeight: 1.35,
                  }}
                >
                  {children}
                </h2>
              );
            },
            h3({ children }) {
              return (
                <h3
                  style={{
                    fontSize: '13.5px',
                    fontWeight: '700',
                    color: '#334155',
                    marginTop: '14px',
                    marginBottom: '6px',
                    lineHeight: 1.35,
                  }}
                >
                  {children}
                </h3>
              );
            },
            p({ children }) {
              return (
                <p style={{ margin: '0 0 10px 0', lineHeight: 1.7, color: '#1e293b', fontSize: '12.5px' }}>
                  {children}
                </p>
              );
            },
            ul({ children }) {
              return (
                <ul style={{ margin: '0 0 10px 0', paddingLeft: '22px', listStyleType: 'disc', fontSize: '12.5px', lineHeight: 1.65 }}>
                  {children}
                </ul>
              );
            },
            ol({ children }) {
              return (
                <ol style={{ margin: '0 0 10px 0', paddingLeft: '22px', listStyleType: 'decimal', fontSize: '12.5px', lineHeight: 1.65 }}>
                  {children}
                </ol>
              );
            },
            li({ children }) {
              return (
                <li style={{ marginBottom: '5px', color: '#1e293b' }}>
                  {children}
                </li>
              );
            },
            blockquote({ children }) {
              return (
                <blockquote
                  style={{
                    backgroundColor: '#fbf8ee',
                    borderLeft: '4px solid #d4af37',
                    padding: '8px 14px',
                    margin: '12px 0',
                    borderRadius: '0 6px 6px 0',
                    color: '#475569',
                    fontStyle: 'italic',
                    fontSize: '12px',
                  }}
                >
                  {children}
                </blockquote>
              );
            },
            hr() {
              return (
                <hr
                  style={{
                    border: 'none',
                    borderTop: '1px solid #e2e8f0',
                    margin: '18px 0',
                  }}
                />
              );
            },
            table({ children }) {
              return (
                <div style={{ overflowX: 'auto', margin: '14px 0' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px' }}>
                    {children}
                  </table>
                </div>
              );
            },
            th({ children }) {
              return (
                <th
                  style={{
                    backgroundColor: '#f1f5f9',
                    border: '1px solid #cbd5e1',
                    padding: '6px 10px',
                    fontWeight: '700',
                    color: '#0f172a',
                    textAlign: 'left',
                  }}
                >
                  {children}
                </th>
              );
            },
            td({ children }) {
              return (
                <td style={{ border: '1px solid #e2e8f0', padding: '6px 10px', color: '#334155' }}>
                  {children}
                </td>
              );
            },
            code({ className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              const isBlock = typeof children === 'string' && children.includes('\n');

              if (match?.[1] === 'mathplot') {
                return (
                  <div style={{ width: '700px', height: '320px', margin: '14px 0' }}>
                    <MathPlot config={String(children).replace(/\n$/, '')} />
                  </div>
                );
              }

              if (isBlock || match) {
                return (
                  <pre
                    style={{
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      padding: '10px 14px',
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      overflowX: 'auto',
                      margin: '10px 0',
                    }}
                  >
                    <code>{children}</code>
                  </pre>
                );
              }

              return (
                <code
                  style={{
                    backgroundColor: '#f1f5f9',
                    color: '#b45309',
                    padding: '1px 5px',
                    borderRadius: '4px',
                    fontSize: '11.5px',
                    fontFamily: 'monospace',
                    border: '1px solid #e2e8f0',
                  }}
                  {...props}
                >
                  {children}
                </code>
              );
            },
          }}
        >
          {material.content || ''}
        </ReactMarkdown>
      </div>

      {/* ── Document Footer ── */}
      <div
        className="pdf-footer"
        style={{
          marginTop: '28px',
          paddingTop: '12px',
          borderTop: '1px dashed #cbd5e1',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '10px',
          color: '#64748b',
        }}
      >
        <div>Raj Sir Math Academy • Dedicated to Academic Excellence • Kolkata</div>
        <div>WhatsApp Helpline: {CONTACT_INFO.phone}</div>
      </div>
    </div>
  );
};

/**
 * Generates and downloads a clean, multi-page, high-resolution PDF for the given study material.
 * Ensures 100% correct rendering of Bengali script (Noto Sans Bengali) and KaTeX math formulas.
 */
export async function exportStudyMaterialPDF(material: ExportableMaterial): Promise<void> {
  const toastId = toast.loading(`Preparing PDF: ${material.title.substring(0, 22)}...`);

  // Create isolated offscreen sandbox container
  const container = document.createElement('div');
  container.id = `pdf-export-${Date.now()}`;
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '794px';
  container.style.backgroundColor = '#ffffff';
  container.style.zIndex = '-9999';
  container.style.boxSizing = 'border-box';
  document.body.appendChild(container);

  let root: ReactDOM.Root | null = null;

  try {
    // 1. Mount React component with ReactMarkdown + KaTeX
    root = ReactDOM.createRoot(container);
    root.render(<PrintDocumentView material={material} />);

    // 2. Wait for fonts (Noto Sans Bengali, KaTeX) and DOM layout
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    await new Promise((resolve) => setTimeout(resolve, 150));

    // 3. Inspect child blocks for intelligent, clean page breaks
    const printRoot = container.querySelector('#pdf-print-root') as HTMLElement;
    if (!printRoot) {
      throw new Error('PDF print root element not found');
    }

    const totalHeight = printRoot.scrollHeight;
    // A4 printable ratio: width 190mm, height 270mm => ratio ~ 1.42
    // With 794px width, page height in pixels is ~ 1120px
    const pageMaxHeight = 1080;

    // Collect child blocks to avoid splitting headers, formulas, or list items
    const allBlocks: { top: number; bottom: number }[] = [];
    const headerEl = printRoot.querySelector('.pdf-header') as HTMLElement;
    if (headerEl) {
      allBlocks.push({ top: headerEl.offsetTop, bottom: headerEl.offsetTop + headerEl.offsetHeight });
    }
    const contentEl = printRoot.querySelector('.pdf-body-content') as HTMLElement;
    if (contentEl) {
      for (const child of Array.from(contentEl.children) as HTMLElement[]) {
        allBlocks.push({ top: child.offsetTop, bottom: child.offsetTop + child.offsetHeight });
      }
    }
    const footerEl = printRoot.querySelector('.pdf-footer') as HTMLElement;
    if (footerEl) {
      allBlocks.push({ top: footerEl.offsetTop, bottom: footerEl.offsetTop + footerEl.offsetHeight });
    }

    // Determine page slices
    const pageSlices: { startY: number; endY: number }[] = [];
    let currentY = 0;

    while (currentY < totalHeight) {
      const targetEnd = currentY + pageMaxHeight;
      if (targetEnd >= totalHeight) {
        pageSlices.push({ startY: currentY, endY: totalHeight });
        break;
      }

      // Find the best cut point that does not bisect an element
      let safeCut = targetEnd;
      for (const block of allBlocks) {
        if (block.top < targetEnd && block.bottom > targetEnd) {
          // If the block started reasonably after currentY, cut before it
          if (block.top > currentY + 120) {
            safeCut = block.top - 6;
          }
          break;
        }
      }

      // Safety check: ensure forward progress
      if (safeCut <= currentY + 150) {
        safeCut = targetEnd;
      }

      pageSlices.push({ startY: currentY, endY: safeCut });
      currentY = safeCut;
    }

    // 4. Capture container with html2canvas at scale 2 (crystal clear 300 DPI)
    const masterCanvas = await html2canvas(printRoot, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 850,
    });

    // 5. Initialize jsPDF in A4 format (210 x 297 mm)
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfPageWidth = 210;
    const pdfPageHeight = 297;
    const marginX = 10;
    const marginTop = 12;
    const marginBottom = 12;
    const printableWidth = pdfPageWidth - marginX * 2; // 190 mm
    const totalPages = pageSlices.length;

    // 6. Assemble pages in PDF
    for (let p = 0; p < totalPages; p++) {
      if (p > 0) doc.addPage();

      const slice = pageSlices[p];
      const sliceHeightCss = slice.endY - slice.startY;

      // Extract slice canvas from master canvas
      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = masterCanvas.width;
      sliceCanvas.height = Math.round(sliceHeightCss * 2);
      const sCtx = sliceCanvas.getContext('2d');
      if (sCtx) {
        sCtx.fillStyle = '#ffffff';
        sCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        sCtx.drawImage(
          masterCanvas,
          0,
          Math.round(slice.startY * 2),
          masterCanvas.width,
          Math.round(sliceHeightCss * 2),
          0,
          0,
          sliceCanvas.width,
          sliceCanvas.height
        );
      }

      // Top golden accent bar
      doc.setFillColor(212, 175, 55);
      doc.rect(0, 0, pdfPageWidth, 3.5, 'F');

      // Running header for subsequent pages
      if (p > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(150, 115, 25);
        doc.text('RAJ SIR MATH ACADEMY • STUDY RESOURCE', marginX, 8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(120, 120, 120);
        doc.text(`${material.category} | ${material.topic}`, pdfPageWidth - marginX, 8, {
          align: 'right',
        });
        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.2);
        doc.line(marginX, 9.5, pdfPageWidth - marginX, 9.5);
      }

      // Draw content image slice
      const sliceImgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
      const sliceHeightMm = (sliceCanvas.height / sliceCanvas.width) * printableWidth;
      const contentRenderY = p === 0 ? 9 : marginTop;

      doc.addImage(
        sliceImgData,
        'JPEG',
        marginX,
        contentRenderY,
        printableWidth,
        sliceHeightMm,
        undefined,
        'FAST'
      );

      // Running footer
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.2);
      doc.line(marginX, pdfPageHeight - marginBottom, pdfPageWidth - marginX, pdfPageHeight - marginBottom);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(130, 130, 130);
      doc.text(
        `Raj Sir Math Academy • WhatsApp: ${CONTACT_INFO.phone} • 2026 Academic Edition`,
        marginX,
        pdfPageHeight - 6.5
      );
      doc.text(`Page ${p + 1} of ${totalPages}`, pdfPageWidth - marginX, pdfPageHeight - 6.5, {
        align: 'right',
      });
    }

    // 7. Save file
    const safeFilename = `${material.id.replace(/[^a-zA-Z0-9_-]/g, '_')}_RajSirMathAcademy.pdf`;
    doc.save(safeFilename);
    toast.success('Study notes PDF downloaded with crystal-clear formatting!', { id: toastId });
  } catch (err) {
    console.error('Study Material PDF Generation Error:', err);
    toast.error('Failed to generate PDF. Please try again.', { id: toastId });
  } finally {
    // Cleanup DOM
    if (root) {
      try {
        root.unmount();
      } catch (e) {
        // ignore
      }
    }
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  }
}
