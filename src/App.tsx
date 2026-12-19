import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileCheck2,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Upload,
  AlertTriangle,
} from 'lucide-react';
import { PORTAL_PRESETS, resolvePresetFromLocation, type PortalPreset } from './engines/portalPresets.ts';
import {
  createSamplePortraitCanvas,
  processImageToTargetKB,
  validateCompliance,
  type ProcessedImageOutput,
} from './engines/imageProcessor.ts';
import {
  buildTargetSizePdf,
  createSampleMarksheetCanvas,
  type PdfBuildOutput,
} from './engines/pdfBuilder.ts';
import { trackEvent, trackPageView } from './engines/analytics.ts';

interface LoadedSource {
  name: string;
  element: HTMLImageElement | HTMLCanvasElement;
}

function loadImageFile(file: File): Promise<LoadedSource> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve({ name: file.name, element: img });
      img.onerror = () => reject(new Error(`Could not read ${file.name}`));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

function formatTodayDDMMYYYY(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export interface AppProps {
  initialPath?: string;
}

function withBase(path: string, baseUrl = '/'): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (path === '/') return `${cleanBase}/`;
  return `${cleanBase}${path.startsWith('/') ? path : `/${path}`}`;
}

export function App({ initialPath }: AppProps) {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const [preset, setPreset] = useState<PortalPreset>(() =>
    resolvePresetFromLocation(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );
  const [sources, setSources] = useState<LoadedSource[]>([]);
  const [targetWidth, setTargetWidth] = useState<number>(preset.widthPx);
  const [targetHeight, setTargetHeight] = useState<number>(preset.heightPx);
  const [minKB, setMinKB] = useState<number>(preset.minKB);
  const [maxKB, setMaxKB] = useState<number>(preset.maxKB);
  const [addDateStamp, setAddDateStamp] = useState<boolean>(preset.id === 'ssc-photo');
  const [stampName, setStampName] = useState<string>('formkitindia');
  const [stampDate, setStampDate] = useState<string>('18-12-2026');
  const [enhanceContrast, setEnhanceContrast] = useState<boolean>(false);

  const [imgOutput, setImgOutput] = useState<ProcessedImageOutput | null>(null);
  const [pdfOutput, setPdfOutput] = useState<PdfBuildOutput | null>(null);
  const [busy, setBusy] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [showBatchModal, setShowBatchModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setStampDate(formatTodayDDMMYYYY());
  }, []);

  useEffect(() => {
    const normalizedBase = baseUrl.replace(/\/+$/, '');
    const currentPath = window.location.pathname.replace(/\/+$/, '');
    const isHome = currentPath === normalizedBase;
    if (isHome) {
      const homeUrl = `${window.location.origin}${normalizedBase}/`;
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute('href', homeUrl);
      trackPageView(`${normalizedBase}/`, document.title);
      return;
    }
    document.title = preset.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', preset.metaDescription);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', `${window.location.origin}${withBase(preset.slug, baseUrl)}`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', preset.pageTitle);
    trackPageView(withBase(preset.slug, baseUrl), preset.pageTitle);
  }, [preset, baseUrl]);

  const applyPreset = (next: PortalPreset) => {
    setPreset(next);
    setTargetWidth(next.widthPx);
    setTargetHeight(next.heightPx);
    setMinKB(next.minKB);
    setMaxKB(next.maxKB);
    setAddDateStamp(next.id === 'ssc-photo');
    setImgOutput(null);
    setPdfOutput(null);
    setErrorMsg('');
    const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
    window.history.pushState(null, '', `${base}${next.slug}`);
  };

  const runProcessing = async (activeSources: LoadedSource[], activePreset: PortalPreset) => {
    if (activeSources.length === 0) return;
    setBusy(true);
    setErrorMsg('');
    try {
      if (activePreset.outputKind === 'DOCUMENT_PDF') {
        const out = await buildTargetSizePdf(
          activeSources.map((s) => s.element),
          maxKB
        );
        setPdfOutput(out);
        setImgOutput(null);
        trackEvent('file_processed', { preset: activePreset.id, kind: 'DOCUMENT_PDF' });
      } else {
        const out = await processImageToTargetKB(activeSources[0].element, {
          targetWidth,
          targetHeight,
          minKB,
          maxKB,
          addDateStamp: activePreset.supportsDateStamp && addDateStamp,
          stampName,
          stampDate,
          enhanceContrast,
        });
        setImgOutput(out);
        setPdfOutput(null);
        trackEvent('file_processed', { preset: activePreset.id, kind: 'IMAGE_JPG' });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Processing error');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (sources.length > 0) {
      void runProcessing(sources, preset);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetWidth, targetHeight, minKB, maxKB, addDateStamp, stampName, stampDate, enhanceContrast, preset]);

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg('');
    try {
      const loaded = await Promise.all(Array.from(files).slice(0, 6).map(loadImageFile));
      setSources(loaded);
      await runProcessing(loaded, preset);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not load image');
    }
  };

  const loadDemoSample = async () => {
    const sample: LoadedSource =
      preset.outputKind === 'DOCUMENT_PDF'
        ? { name: 'Sample_Marksheet.png', element: createSampleMarksheetCanvas() }
        : preset.documentType === 'Signature'
          ? { name: 'Sample_Signature.png', element: createSamplePortraitCanvas(true) }
          : { name: 'Sample_Passport_Photo.png', element: createSamplePortraitCanvas(false) };
    const nextSources = [sample];
    setSources(nextSources);
    await runProcessing(nextSources, preset);
  };

  const compliance =
    preset.outputKind === 'DOCUMENT_PDF' && pdfOutput
      ? validateCompliance({
          sizeBytes: pdfOutput.sizeBytes,
          minKB,
          maxKB,
          widthPx: targetWidth,
          heightPx: targetHeight,
          reqWidthPx: targetWidth,
          reqHeightPx: targetHeight,
          format: 'PDF',
          expectedFormat: 'PDF',
        })
      : imgOutput
        ? validateCompliance({
            sizeBytes: imgOutput.sizeBytes,
            minKB,
            maxKB,
            widthPx: imgOutput.widthPx,
            heightPx: imgOutput.heightPx,
            reqWidthPx: targetWidth,
            reqHeightPx: targetHeight,
            format: 'JPG',
            expectedFormat: 'JPG',
          })
        : null;

  const uniqueSlugRoutes = Array.from(
    new Map(PORTAL_PRESETS.map((p) => [p.slug, p])).values()
  );

  return (
    <div className="shell">
      <header className="topbar">
        <a
          href={withBase('/', baseUrl)}
          className="brand brand-link"
          onClick={(e) => {
            e.preventDefault();
            applyPreset(PORTAL_PRESETS[0]);
          }}
        >
          <div className="brand-mark mono">FK</div>
          <div>
            <span className="brand-title display">formkitindia</span>
            <p>Zero-Upload Exam Photo, Signature &amp; Target-KB PDF Kit</p>
          </div>
        </a>

        <div className="top-badges">
          <span className="privacy-pill">
            <ShieldCheck size={14} />
            100% On-Device · Never Uploads Files
          </span>
          <button type="button" className="install-btn" onClick={() => setShowBatchModal(true)}>
            <Sparkles size={14} />
            Cyber Cafe Batch Pack
          </button>
        </div>
      </header>

      <section className="hero">
        <h1 className="display">{preset.heroTitle}</h1>
        <p>
          Pick an official Indian exam or scholarship preset below, upload your photo or marksheet (stays 100% inside your phone), verify the green compliance check, and download cleanly with zero spam ads.
        </p>
      </section>

      <nav className="portal-strip" aria-label="Portal Presets">
        {PORTAL_PRESETS.map((p) => (
          <a
            key={p.id}
            href={withBase(p.slug, baseUrl)}
            className={`portal-link ${p.id === preset.id ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              applyPreset(p);
            }}
          >
            {p.outputKind === 'DOCUMENT_PDF' ? <FileText size={14} /> : <ImageIcon size={14} />}
            {p.label}
          </a>
        ))}
      </nav>

      <main className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>1. Upload &amp; Portal Settings</h3>
            <span className="mono" style={{ fontSize: '0.74rem', color: '#1E3A8A', fontWeight: 700 }}>
              {preset.portalGroup}
            </span>
          </div>

          <div className="rule-pill mono">{preset.ruleSummary}</div>

          <div className="dropzone">
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {sources.length > 0
                ? `Loaded ${sources.length} file: ${sources.map((s) => s.name).join(', ')}`
                : preset.outputKind === 'DOCUMENT_PDF'
                  ? 'Select 1 to 6 Marksheet / Certificate Photos (JPG/PNG)'
                  : `Select ${preset.documentType} Image (JPG / PNG / WebP)`}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: 4 }}>
              Processed locally in browser RAM. Your Aadhaar, marksheet &amp; photo never touch a server.
            </div>
            <div className="drop-actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple={preset.outputKind === 'DOCUMENT_PDF'}
                style={{ display: 'none' }}
                onChange={(e) => void handleFilesSelected(e.target.files)}
              />
              <button
                type="button"
                className="btn-navy"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                Choose File From Phone
              </button>
              <button type="button" className="btn-soft" onClick={() => void loadDemoSample()}>
                <Sparkles size={15} />
                Try Demo {preset.outputKind === 'DOCUMENT_PDF' ? 'Marksheet' : preset.documentType}
              </button>
            </div>
          </div>

          <div className="field-grid">
            <div className="field">
              <label htmlFor="fk-minkb">Minimum Size (KB)</label>
              <input
                id="fk-minkb"
                type="number"
                min={1}
                value={minKB}
                onChange={(e) => setMinKB(Math.max(1, Number(e.target.value) || 1))}
              />
            </div>
            <div className="field">
              <label htmlFor="fk-maxkb">Maximum Size (KB)</label>
              <input
                id="fk-maxkb"
                type="number"
                min={5}
                value={maxKB}
                onChange={(e) => setMaxKB(Math.max(5, Number(e.target.value) || 5))}
              />
            </div>

            {preset.outputKind === 'IMAGE_JPG' && (
              <>
                <div className="field">
                  <label htmlFor="fk-w">Width (px)</label>
                  <input
                    id="fk-w"
                    type="number"
                    min={50}
                    max={2500}
                    value={targetWidth}
                    onChange={(e) => setTargetWidth(Math.max(50, Number(e.target.value) || 200))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fk-h">Height (px)</label>
                  <input
                    id="fk-h"
                    type="number"
                    min={50}
                    max={2500}
                    value={targetHeight}
                    onChange={(e) => setTargetHeight(Math.max(50, Number(e.target.value) || 200))}
                  />
                </div>
              </>
            )}
          </div>

          {preset.supportsDateStamp && (
            <>
              <label className="toggle-row">
                <span>Add SSC / Exam White Name &amp; Date Strip at Bottom</span>
                <input
                  type="checkbox"
                  checked={addDateStamp}
                  onChange={(e) => setAddDateStamp(e.target.checked)}
                />
              </label>

              {addDateStamp && (
                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="fk-name">Candidate Name</label>
                    <input
                      id="fk-name"
                      type="text"
                      value={stampName}
                      placeholder="Enter candidate name"
                      onChange={(e) => setStampName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="fk-date">Date Photo Taken (DOP)</label>
                    <input
                      id="fk-date"
                      type="text"
                      value={stampDate}
                      placeholder="DD-MM-YYYY"
                      onChange={(e) => setStampDate(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {preset.outputKind === 'IMAGE_JPG' && (
            <label className="toggle-row">
              <span>Boost contrast (great for dim ink signatures)</span>
              <input
                type="checkbox"
                checked={enhanceContrast}
                onChange={(e) => setEnhanceContrast(e.target.checked)}
              />
            </label>
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <h3>2. Instant Portal Compliance Preview</h3>
            {busy && <span className="mono" style={{ fontSize: '0.75rem' }}>Compressing...</span>}
          </div>

          <div className="preview-stage">
            {errorMsg ? (
              <div style={{ color: '#B91C1C', fontWeight: 700 }}>{errorMsg}</div>
            ) : imgOutput ? (
              <img src={imgOutput.url} alt="Processed form output preview" />
            ) : pdfOutput ? (
              <div style={{ textAlign: 'center' }}>
                <FileCheck2 size={46} color="#15803D" />
                <div style={{ fontWeight: 700, marginTop: 8 }}>
                  Ready: {pdfOutput.pageCount}-page A4 PDF
                </div>
                <div className="mono" style={{ fontSize: '0.84rem', color: '#334155', marginTop: 4 }}>
                  {(pdfOutput.sizeBytes / 1024).toFixed(1)} KB (Quality {pdfOutput.qualityUsed}%)
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#64748B', fontSize: '0.86rem' }}>
                Click <strong>Try Demo {preset.outputKind === 'DOCUMENT_PDF' ? 'Marksheet' : preset.documentType}</strong> or pick a photo from your phone to preview exact KB &amp; dimensions here.
              </div>
            )}
          </div>

          {compliance && (
            <div className={`compliance-box ${compliance.passed ? 'ok' : 'warn'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.86rem', marginBottom: 6 }}>
                {compliance.passed ? (
                  <>
                    <CheckCircle2 size={16} color="#15803D" />
                    <span style={{ color: '#15803D' }}>Portal Ready — Passed All Checks</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle size={16} color="#B45309" />
                    <span style={{ color: '#B45309' }}>Size / Dimension Warning — Adjust Limits Below</span>
                  </>
                )}
              </div>
              {compliance.checks.map((chk) => (
                <div key={chk.label} className="check-item">
                  <strong>{chk.label}</strong>
                  <span className="mono" style={{ color: chk.ok ? '#15803D' : '#B45309', fontWeight: 700 }}>
                    {chk.ok ? '✓ ' : '! '}
                    {chk.detail}
                  </span>
                </div>
              ))}
            </div>
          )}

          {(imgOutput || pdfOutput) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              <a
                className="btn-green"
                href={imgOutput?.url ?? pdfOutput?.url}
                download={
                  pdfOutput
                    ? `${preset.id}-${Math.round(pdfOutput.sizeBytes / 1024)}kb.pdf`
                    : `${preset.id}-${Math.round((imgOutput?.sizeBytes ?? 0) / 1024)}kb.jpg`
                }
                onClick={() =>
                  trackEvent('file_downloaded', {
                    preset: preset.id,
                    kb: Math.round((pdfOutput?.sizeBytes ?? imgOutput?.sizeBytes ?? 0) / 1024),
                  })
                }
                style={{ flex: 1 }}
              >
                <Download size={16} />
                Download Clean {pdfOutput ? 'PDF' : 'JPG'}
              </a>
            </div>
          )}
        </div>
      </main>

      <section className="seo-guide" aria-label={`${preset.portalGroup} Rules, Size Table and FAQs`}>
        <h2 className="display" style={{ margin: 0, fontSize: '1.3rem' }}>
          {preset.label} — Official Rules &amp; Checklist
        </h2>
        <div className="guide-cols" style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.6 }}>
          <div>
            <strong>Portal Checklist ({preset.portalGroup}):</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              {preset.tips.map((tip) => (
                <li key={tip} style={{ marginBottom: 4 }}>{tip}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong>Why Zero-Upload Matters for Students:</strong> Most online compressors upload your Aadhaar, PAN, marksheet, and signature onto remote servers. formkitindia processes every pixel inside your browser memory—so your files work even in Airplane mode after initial load.
          </div>
        </div>

        <div style={{ marginTop: 18, overflowX: 'auto' }}>
          <h3 className="display" style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>
            2026 Indian Exam Photo, Signature &amp; PDF Quick Size Chart
          </h3>
          <table className="spec-table">
            <thead>
              <tr>
                <th>Exam / Portal</th>
                <th>Document Type</th>
                <th>Target File Size</th>
                <th>Dimensions (px)</th>
              </tr>
            </thead>
            <tbody>
              {PORTAL_PRESETS.map((p) => (
                <tr key={p.id}>
                  <td>
                    <a
                      href={withBase(p.slug, baseUrl)}
                      onClick={(e) => {
                        e.preventDefault();
                        applyPreset(p);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      {p.label}
                    </a>
                  </td>
                  <td>{p.documentType}</td>
                  <td className="mono">{p.minKB}–{p.maxKB} KB</td>
                  <td className="mono">{p.widthPx} × {p.heightPx} px</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 18 }}>
          <h3 className="display" style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>
            Frequently Asked Questions ({preset.portalGroup})
          </h3>
          <div className="faq-grid">
            {preset.faqs.map((faq) => (
              <details key={faq.q} className="faq-item" open>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <strong>Direct Exam &amp; PDF Tool Pages:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {uniqueSlugRoutes.map((r) => (
              <a
                key={r.slug}
                href={withBase(r.slug, baseUrl)}
                className={`hub-chip ${r.slug === preset.slug ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  applyPreset(r);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {r.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>formkitindia</strong> — 100% Client-Side Photo, Signature &amp; Target-KB PDF Kit.
        </div>
        <div>Always cross-verify exact limits with your exam&apos;s latest official notification.</div>
      </footer>

      {showBatchModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
            zIndex: 60,
          }}
          onClick={() => setShowBatchModal(false)}
        >
          <div className="card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <h3 className="display" style={{ marginTop: 0 }}>Cyber Cafe Batch ZIP Mode (Optional Pro Slot)</h3>
            <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.6 }}>
              Individual photo, signature, and marksheet PDF processing on <strong>formkitindia</strong> is 100% free forever with zero ads blocking your download.
            </p>
            <p style={{ fontSize: '0.84rem', background: '#FEF3C7', padding: 10, borderRadius: 10, color: '#92400E', fontWeight: 600 }}>
              Monetization hook ready: connect a ₹49/month Razorpay/UPI unlock for Cyber Cafes batch-resizing 20+ applicant photos into one ZIP file.
            </p>
            <button type="button" className="btn-navy" onClick={() => setShowBatchModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
