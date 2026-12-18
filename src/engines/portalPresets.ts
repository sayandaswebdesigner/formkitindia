export type OutputKind = 'IMAGE_JPG' | 'DOCUMENT_PDF';

export interface PortalPreset {
  id: string;
  slug: string;
  portalGroup: string;
  label: string;
  documentType: 'Photo' | 'Signature' | 'Thumb / Declaration' | 'Marksheet / Certificate PDF';
  outputKind: OutputKind;
  widthPx: number;
  heightPx: number;
  minKB: number;
  maxKB: number;
  supportsDateStamp: boolean;
  pageTitle: string;
  metaDescription: string;
  heroTitle: string;
  ruleSummary: string;
}

export const PORTAL_PRESETS: PortalPreset[] = [
  {
    id: 'ssc-photo',
    slug: '/ssc-photo-date-stamp-resizer/',
    portalGroup: 'SSC (CGL / CHSL / MTS / GD)',
    label: 'SSC Photo + Name & Date Strip',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 350,
    heightPx: 450,
    minKB: 20,
    maxKB: 50,
    supportsDateStamp: true,
    pageTitle: 'SSC Photo Resizer 20KB to 50KB With Name & Date Stamp | FormKit India',
    metaDescription:
      'Free zero-upload SSC photo resizer (20–50 KB, 3.5x4.5 cm aspect) with 1-tap Name & Date Photo Taken white strip plus 10–20 KB signature preset.',
    heroTitle: 'SSC Photo (20–50 KB) + Name & Date Stamp',
    ruleSummary: 'JPG · 20 KB to 50 KB · 350 × 450 px · Optional white Name + Date strip at bottom',
  },
  {
    id: 'ssc-sign',
    slug: '/ssc-photo-date-stamp-resizer/',
    portalGroup: 'SSC (CGL / CHSL / MTS / GD)',
    label: 'SSC Signature (10–20 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 400,
    heightPx: 200,
    minKB: 10,
    maxKB: 20,
    supportsDateStamp: false,
    pageTitle: 'SSC Photo & Signature Resizer (10–20 KB) | FormKit India',
    metaDescription: 'Resize SSC signature to 10–20 KB JPG offline directly in your mobile browser.',
    heroTitle: 'SSC Signature Resizer (10–20 KB)',
    ruleSummary: 'JPG · 10 KB to 20 KB · 400 × 200 px (4:2 aspect) · White clean background',
  },
  {
    id: 'upsc-photo',
    slug: '/upsc-photo-signature-resizer/',
    portalGroup: 'UPSC (CSE / NDA / CDS)',
    label: 'UPSC Photo (20–300 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 500,
    heightPx: 500,
    minKB: 20,
    maxKB: 300,
    supportsDateStamp: true,
    pageTitle: 'UPSC Photo & Signature Resizer (20–300 KB, 350–1000 px) | FormKit India',
    metaDescription:
      'Resize UPSC Civil Services, NDA & CDS photo & signature between 20 KB and 300 KB (500×500 px) 100% locally in your browser without uploading.',
    heroTitle: 'UPSC Photo & Signature Resizer (20–300 KB)',
    ruleSummary: 'JPG · 20 KB to 300 KB · Square 500 × 500 px (within 350–1000 px UPSC norm)',
  },
  {
    id: 'upsc-sign',
    slug: '/upsc-photo-signature-resizer/',
    portalGroup: 'UPSC (CSE / NDA / CDS)',
    label: 'UPSC Signature (20–300 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 500,
    heightPx: 500,
    minKB: 20,
    maxKB: 300,
    supportsDateStamp: false,
    pageTitle: 'UPSC Signature Resizer (20–300 KB) | FormKit India',
    metaDescription: 'Resize UPSC signature between 20 KB and 300 KB locally without uploading.',
    heroTitle: 'UPSC Signature Resizer (20–300 KB)',
    ruleSummary: 'JPG · 20 KB to 300 KB · 500 × 500 px · Sharp black ink',
  },
  {
    id: 'icai-ssp-photo',
    slug: '/icai-ssp-photo-signature-converter/',
    portalGroup: 'ICAI SSP (CA Foundation / Inter / Final)',
    label: 'ICAI SSP Photo (20–50 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 320,
    heightPx: 400,
    minKB: 20,
    maxKB: 50,
    supportsDateStamp: false,
    pageTitle: 'ICAI SSP Photo & Signature Size Converter (CA Registration/Exam) | FormKit India',
    metaDescription:
      'Convert photo & signature for ICAI SSP CA Foundation, Inter & Final registration and exam forms (20–50 KB JPG) offline without uploading.',
    heroTitle: 'ICAI SSP Photo & Signature Converter',
    ruleSummary: 'JPG · 20 KB to 50 KB · 320 × 400 px (4:5 portrait ratio) · Plain light background',
  },
  {
    id: 'icai-ssp-sign',
    slug: '/icai-ssp-photo-signature-converter/',
    portalGroup: 'ICAI SSP (CA Foundation / Inter / Final)',
    label: 'ICAI SSP Signature (10–30 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 360,
    heightPx: 140,
    minKB: 10,
    maxKB: 30,
    supportsDateStamp: false,
    pageTitle: 'ICAI SSP Signature Resizer | FormKit India',
    metaDescription: 'Resize ICAI SSP signature cleanly to 10–30 KB JPG.',
    heroTitle: 'ICAI SSP Signature Converter (10–30 KB)',
    ruleSummary: 'JPG · 10 KB to 30 KB · 360 × 140 px · Black ink on white paper',
  },
  {
    id: 'ibps-photo',
    slug: '/ibps-banking-photo-thumb-signature/',
    portalGroup: 'IBPS / SBI Banking Exams',
    label: 'IBPS Photo (20–50 KB, 200×230)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 200,
    heightPx: 230,
    minKB: 20,
    maxKB: 50,
    supportsDateStamp: false,
    pageTitle: 'IBPS & SBI Photo, Signature, Thumb & Declaration Resizer | FormKit India',
    metaDescription:
      'Exact IBPS & SBI form resizer: 200×230 px Photo (20–50 KB), 140×60 px Signature (10–20 KB), Left Thumb (20–50 KB), & Handwritten Declaration (50–100 KB).',
    heroTitle: 'IBPS / SBI Photo, Signature, Thumb & Declaration Kit',
    ruleSummary: 'JPG · 20 KB to 50 KB · Exact 200 × 230 px IBPS norm',
  },
  {
    id: 'ibps-decl',
    slug: '/ibps-banking-photo-thumb-signature/',
    portalGroup: 'IBPS / SBI Banking Exams',
    label: 'IBPS Declaration (50–100 KB, 800×400)',
    documentType: 'Thumb / Declaration',
    outputKind: 'IMAGE_JPG',
    widthPx: 800,
    heightPx: 400,
    minKB: 50,
    maxKB: 100,
    supportsDateStamp: false,
    pageTitle: 'IBPS Handwritten Declaration Resizer (800×400, 50–100 KB) | FormKit India',
    metaDescription: 'Resize IBPS/SBI handwritten declaration to 800×400 px and 50–100 KB offline.',
    heroTitle: 'IBPS Handwritten Declaration Resizer (50–100 KB)',
    ruleSummary: 'JPG · 50 KB to 100 KB · Exact 800 × 400 px landscape',
  },
  {
    id: 'svmcm-pdf',
    slug: '/wb-svmcm-pdf-photo-compressor/',
    portalGroup: 'WB SVMCM Scholarship & State Portals',
    label: 'WB SVMCM Document PDF (Under 400 KB)',
    documentType: 'Marksheet / Certificate PDF',
    outputKind: 'DOCUMENT_PDF',
    widthPx: 1240,
    heightPx: 1754,
    minKB: 40,
    maxKB: 400,
    supportsDateStamp: false,
    pageTitle: 'WB SVMCM Marksheet & Income Certificate PDF Compressor Under 400 KB | FormKit India',
    metaDescription:
      'Convert & compress WB SVMCM Scholarship marksheets, bank passbook & income certificates into a single PDF under 400 KB offline on your phone.',
    heroTitle: 'WB SVMCM Scholarship PDF Builder (Under 400 KB)',
    ruleSummary: 'PDF · 40 KB to 400 KB · Multi-page marksheet/income certificate merge locally in browser',
  },
  {
    id: 'pdf-200kb',
    slug: '/reduce-pdf-under-200kb/',
    portalGroup: 'Universal Target-KB PDF Tools',
    label: 'JPG/Scans to PDF Under 200 KB',
    documentType: 'Marksheet / Certificate PDF',
    outputKind: 'DOCUMENT_PDF',
    widthPx: 1200,
    heightPx: 1697,
    minKB: 20,
    maxKB: 200,
    supportsDateStamp: false,
    pageTitle: 'Reduce Image Scans to PDF Under 200 KB Offline (Zero Upload) | FormKit India',
    metaDescription:
      'Turn phone camera photos or marksheet scans into a crisp A4 PDF strictly under 200 KB without uploading Aadhaar or documents to any server.',
    heroTitle: 'Build & Compress PDF Under 200 KB (Zero Upload)',
    ruleSummary: 'PDF · 20 KB to 200 KB · A4 fit, multi-image merge, 100% browser-side',
  },
  {
    id: 'pdf-300kb',
    slug: '/jpg-to-pdf-under-300kb/',
    portalGroup: 'Universal Target-KB PDF Tools',
    label: 'JPG to PDF Under 300 KB',
    documentType: 'Marksheet / Certificate PDF',
    outputKind: 'DOCUMENT_PDF',
    widthPx: 1240,
    heightPx: 1754,
    minKB: 20,
    maxKB: 300,
    supportsDateStamp: false,
    pageTitle: 'JPG to PDF Under 300 KB Online Without Server Upload | FormKit India',
    metaDescription: 'Convert one or multiple JPG/PNG certificate photos into a single PDF under 300 KB offline.',
    heroTitle: 'JPG / PNG to PDF Under 300 KB (Zero Upload)',
    ruleSummary: 'PDF · 20 KB to 300 KB · Fast client-side A4 PDF conversion',
  },
];

export function resolvePresetFromLocation(pathname: string): PortalPreset {
  const normalized = (pathname.endsWith('/') ? pathname : `${pathname}/`).toLowerCase();
  return PORTAL_PRESETS.find((p) => normalized === p.slug || normalized.endsWith(p.slug)) ?? PORTAL_PRESETS[0];
}
