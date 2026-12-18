export type OutputKind = 'IMAGE_JPG' | 'DOCUMENT_PDF';

export interface PortalFaq {
  q: string;
  a: string;
}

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
  keywords: string;
  heroTitle: string;
  ruleSummary: string;
  tips: string[];
  faqs: PortalFaq[];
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
      'Free zero-upload SSC photo resizer (20–50 KB, 3.5x4.5 cm aspect) with 1-tap Name & Date Photo Taken white strip directly in your phone browser.',
    keywords: 'ssc photo resizer 20kb to 50kb with date, ssc cgl photo name date generator offline',
    heroTitle: 'SSC Photo (20–50 KB) + Name & Date Stamp',
    ruleSummary: 'JPG · 20 KB to 50 KB · 350 × 450 px (3.5×4.5 cm) · Optional white Name + Date strip',
    tips: [
      'Always use a plain white or light background with both ears clearly visible and no sunglasses or cap.',
      'SSC Photo size must remain strictly between 20 KB and 50 KB in JPG/JPEG format.',
      'Toggle the bottom strip on only when your exam notice asks for Date of Photograph (DOP).',
    ],
    faqs: [
      {
        q: 'What is the exact photo size required for SSC CGL, CHSL & MTS forms?',
        a: 'SSC requires a colour passport photo in JPEG/JPG format between 20 KB and 50 KB, with 3.5 cm width × 4.5 cm height (350 × 450 px ratio).',
      },
      {
        q: 'Can I add Name and Date of Photo Taken (DOP) on mobile without uploading?',
        a: 'Yes. FormKit India draws the clean white bottom bar with your name and date inside your phone browser without sending your photo to any server.',
      },
      {
        q: 'Why does the SSC portal reject some compressed photos?',
        a: 'Photos under 20 KB or in PNG/WEBP format are rejected automatically. FormKit India targets the exact 20–50 KB JPG window.',
      },
      {
        q: 'Does FormKit India work offline inside a cyber cafe or weak-signal area?',
        a: 'Yes. Once loaded, every resize and stamp runs locally in browser memory even with mobile data turned off.',
      },
    ],
  },
  {
    id: 'ssc-sign',
    slug: '/ssc-signature-resizer-10kb-to-20kb/',
    portalGroup: 'SSC (CGL / CHSL / MTS / GD)',
    label: 'SSC Signature (10–20 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 400,
    heightPx: 200,
    minKB: 10,
    maxKB: 20,
    supportsDateStamp: false,
    pageTitle: 'SSC Signature Resizer 10KB to 20KB (4×2 cm JPG) Offline | FormKit India',
    metaDescription:
      'Resize SSC CGL, CHSL, MTS & GD signature cleanly to 10–20 KB JPG (4.0 × 2.0 cm ratio) offline without uploading to any website.',
    keywords: 'ssc signature resizer 10kb to 20kb, ssc cgl signature 4x2 cm converter',
    heroTitle: 'SSC Signature Resizer (10–20 KB, 4×2 cm)',
    ruleSummary: 'JPG · 10 KB to 20 KB · 400 × 200 px (4:2 aspect) · White unruled paper & black ink',
    tips: [
      'Sign with a black or dark blue ballpoint pen on blank white unruled A4 paper in natural daylight.',
      'Enable "Boost contrast" to turn dull phone shadows into crisp white paper.',
      'Avoid signing in all capital letters—SSC rejects block-letter signatures.',
    ],
    faqs: [
      {
        q: 'What are the exact SSC signature dimensions and KB limits?',
        a: 'SSC requires a JPG image between 10 KB and 20 KB with approximate dimensions of 4.0 cm width × 2.0 cm height (400 × 200 px).',
      },
      {
        q: 'How do I remove grey paper shadow from my mobile camera signature photo?',
        a: 'Turn on the "Boost contrast" checkbox in FormKit India to brighten white paper while sharpening dark ink strokes.',
      },
      {
        q: 'Why does SSC reject blurred or tiny-KB signatures?',
        a: 'Signatures below 10 KB or photographed vertically are flagged as illegible during SSC form scrutiny.',
      },
      {
        q: 'Are my signature files uploaded anywhere?',
        a: 'Never. Processing stays 100% inside your browser RAM—nothing leaves your device.',
      },
    ],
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
    pageTitle: 'UPSC Photo Resizer (20–300 KB, 350–1000 px) Zero Upload | FormKit India',
    metaDescription:
      'Resize UPSC Civil Services, NDA & CDS photo between 20 KB and 300 KB (500×500 px) 100% locally in your browser without uploading.',
    keywords: 'upsc photo resizer 20kb to 300kb, upsc otr photo 350x350 500x500 converter',
    heroTitle: 'UPSC Photo Resizer (20–300 KB, 500×500 px)',
    ruleSummary: 'JPG · 20 KB to 300 KB · Square 500 × 500 px (within 350–1000 px UPSC OTR norm)',
    tips: [
      'UPSC OTR expects square resolution between 350 × 350 px minimum and 1000 × 1000 px maximum (300 px/inch feel).',
      'File size must stay strictly above 20 KB and below 300 KB in JPG format.',
      'Keep your face centered occupying ~75% of the square frame.',
    ],
    faqs: [
      {
        q: 'What pixel size does UPSC OTR accept for photos?',
        a: 'UPSC specifies minimum 350 × 350 px and maximum 1000 × 1000 px in JPG format (FormKit India outputs clean 500 × 500 px right in the sweet spot).',
      },
      {
        q: 'What if UPSC asks for Name & Date on the passport photo?',
        a: 'Check "Add SSC / Exam White Name & Date Strip at Bottom" to print your name and DOP neatly without shrinking face area.',
      },
      {
        q: 'Can I upload a PDF photo to UPSC OTR?',
        a: 'No. UPSC OTR photo and signature slots accept JPG/JPEG files only, while Photo ID is uploaded as PDF.',
      },
      {
        q: 'Why does UPSC show invalid pixel error on 350×450 photos?',
        a: 'Newer UPSC OTR validation prefers square dimensions (>=350 px both width and height). Using 500 × 500 px passes immediately.',
      },
    ],
  },
  {
    id: 'upsc-sign',
    slug: '/upsc-signature-resizer-20kb-to-300kb/',
    portalGroup: 'UPSC (CSE / NDA / CDS)',
    label: 'UPSC Signature (20–300 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 500,
    heightPx: 500,
    minKB: 20,
    maxKB: 300,
    supportsDateStamp: false,
    pageTitle: 'UPSC Signature Resizer (20–300 KB, 500×500 px) | FormKit India',
    metaDescription: 'Resize UPSC CSE, NDA & CDS signature cleanly between 20 KB and 300 KB (500×500 px) locally without uploading.',
    keywords: 'upsc signature resizer 20kb to 300kb, upsc otr signature 350x350 converter',
    heroTitle: 'UPSC Signature Resizer (20–300 KB)',
    ruleSummary: 'JPG · 20 KB to 300 KB · 500 × 500 px · Black ink on white paper',
    tips: [
      'Sign cleanly three times if testing, then crop tightly before loading into FormKit India.',
      'UPSC OTR rejects signatures smaller than 20 KB or narrower than 350 px.',
      'Use "Boost contrast" to keep background spotless white.',
    ],
    faqs: [
      {
        q: 'Why must UPSC signatures be at least 20 KB?',
        a: 'UPSC OTR rejects tiny 8–15 KB signatures with "File size must be between 20 KB and 300 KB". FormKit India targets >=20 KB automatically.',
      },
      {
        q: 'What resolution does FormKit India set for UPSC signature?',
        a: '500 × 500 px, safely between UPSC’s 350 × 350 px minimum and 1000 × 1000 px maximum limits.',
      },
      {
        q: 'Should UPSC signature use blue or black pen?',
        a: 'Black ballpoint or gel ink on bright white unlined paper produces the sharpest scan.',
      },
      {
        q: 'Does FormKit India save copies of my signature?',
        a: 'No. Everything executes purely inside your device RAM.',
      },
    ],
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
    pageTitle: 'ICAI SSP Photo Size Converter (20–50 KB JPG for CA Exam) | FormKit India',
    metaDescription:
      'Convert photo for ICAI SSP CA Foundation, Inter & Final registration and exam forms (20–50 KB JPG, 320×400 px) offline without uploading.',
    keywords: 'icai ssp photo size converter, ca foundation ssp photo 20 to 50 kb, icai exam photo resizer',
    heroTitle: 'ICAI SSP CA Registration & Exam Photo Converter',
    ruleSummary: 'JPG · 20 KB to 50 KB · 320 × 400 px (4:5 portrait ratio) · Plain white background',
    tips: [
      'ICAI Self Service Portal (SSP) requires a formal coloured passport photo with a plain white background.',
      'Avoid selfies or cropped ID scans—photos appear directly on your ICAI Admit Card.',
      'Stay strictly under 50 KB and above 20 KB in .jpg format.',
    ],
    faqs: [
      {
        q: 'What photo size does ICAI SSP require for CA Foundation & Inter?',
        a: 'ICAI SSP accepts colour passport photographs in JPG/JPEG format sized between 20 KB and 50 KB on a plain light background.',
      },
      {
        q: 'Can I reuse my Class 12 school uniform photo for ICAI SSP?',
        a: 'Yes, as long as it is a recent front-facing passport photo against a plain light background within 20–50 KB.',
      },
      {
        q: 'Why does ICAI SSP fail to upload big smartphone camera photos?',
        a: 'Phone cameras capture 3–5 MB JPGs, whereas the SSP portal times out above 100 KB and expects 20–50 KB.',
      },
      {
        q: 'Do I need Date of Photo on my ICAI SSP picture?',
        a: 'Normally no—ICAI SSP does not mandate a DOP strip, so the strip is unchecked by default here.',
      },
    ],
  },
  {
    id: 'icai-ssp-sign',
    slug: '/icai-ssp-signature-resizer/',
    portalGroup: 'ICAI SSP (CA Foundation / Inter / Final)',
    label: 'ICAI SSP Signature (10–30 KB)',
    documentType: 'Signature',
    outputKind: 'IMAGE_JPG',
    widthPx: 360,
    heightPx: 140,
    minKB: 10,
    maxKB: 30,
    supportsDateStamp: false,
    pageTitle: 'ICAI SSP Signature Resizer (10–30 KB JPG) | FormKit India',
    metaDescription: 'Resize ICAI SSP CA Foundation, Inter & Final signature cleanly to 10–30 KB JPG offline without server upload.',
    keywords: 'icai ssp signature size, ca foundation ssp signature 10kb to 30kb',
    heroTitle: 'ICAI SSP Signature Converter (10–30 KB)',
    ruleSummary: 'JPG · 10 KB to 30 KB · 360 × 140 px · Black ink on clean white paper',
    tips: [
      'Sign cleanly on blank white paper and turn on "Boost contrast" to eliminate warm room lighting tint.',
      'Target 10–30 KB so your signature prints clearly on ICAI Marksheets and Certificates.',
    ],
    faqs: [
      {
        q: 'What KB range works smoothly on ICAI SSP signature upload?',
        a: 'Keep your signature JPG between 10 KB and 30 KB with landscape orientation (360 × 140 px).',
      },
      {
        q: 'Should CA students use black ink or blue ink for SSP signature?',
        a: 'ICAI recommends black ink on plain white unruled paper for crisp admit-card scanning.',
      },
      {
        q: 'Will this tool compress my signature without making it blurry?',
        a: 'Yes—FormKit India binary-searches JPEG quality at crisp 360 × 140 px so strokes stay sharp.',
      },
      {
        q: 'Is any image data uploaded to external servers?',
        a: 'No. Zero upload—everything runs inside your browser.',
      },
    ],
  },
  {
    id: 'neet-photo',
    slug: '/neet-nta-passport-postcard-photo/',
    portalGroup: 'NEET UG & NTA Exams',
    label: 'NEET Passport Photo (10–200 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 413,
    heightPx: 531,
    minKB: 10,
    maxKB: 200,
    supportsDateStamp: true,
    pageTitle: 'NEET UG & NTA Photo Resizer (10–200 KB Passport & Postcard) | FormKit India',
    metaDescription:
      'Resize NEET UG & NTA passport photo (10–200 KB JPG, white background, 80% face) offline directly inside your browser.',
    keywords: 'neet photo resizer 10kb to 200kb, nta passport photo size converter offline',
    heroTitle: 'NEET UG / NTA Passport Photo Resizer (10–200 KB)',
    ruleSummary: 'JPG · 10 KB to 200 KB · 413 × 531 px · 80% face coverage, white background',
    tips: [
      'NTA NEET guidelines require white background with 80% face coverage and clearly visible ears.',
      'Passport photo JPG size must stay between 10 KB and 200 KB.',
      'Optional Name + Date strip can be toggled below when requested in bulletin instructions.',
    ],
    faqs: [
      {
        q: 'What is the size limit for NEET UG passport photo?',
        a: 'NTA specifies JPG/JPEG format strictly between 10 KB and 200 KB with white background.',
      },
      {
        q: 'How is NTA Postcard photo different from Passport photo?',
        a: 'Passport is 3.5×4.5 cm whereas Postcard is 4×6 inches (10–200 KB). You can adjust custom width/height (e.g. 800×1200 px) right in the box below.',
      },
      {
        q: 'Does NTA reject photos with spectacles glare or coloured background?',
        a: 'Yes—NTA requires a pure white backdrop without glasses glare or shadows.',
      },
      {
        q: 'Are Aadhaar/NEET photos uploaded anywhere?',
        a: 'Never. All processing stays strictly in local browser memory.',
      },
    ],
  },
  {
    id: 'cuet-photo',
    slug: '/cuet-ug-photo-signature-resizer/',
    portalGroup: 'CUET UG & JEE Main (NTA)',
    label: 'CUET / JEE Photo (10–200 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 350,
    heightPx: 450,
    minKB: 10,
    maxKB: 200,
    supportsDateStamp: false,
    pageTitle: 'CUET UG & JEE Main Photo Resizer (10–200 KB JPG) | FormKit India',
    metaDescription: 'Free offline CUET UG and JEE Main passport photo converter (10–200 KB JPG) with automatic compliance checker.',
    keywords: 'cuet photo resizer 10kb to 200kb, jee main photo signature size converter',
    heroTitle: 'CUET UG & JEE Main Photo Resizer (10–200 KB)',
    ruleSummary: 'JPG · 10 KB to 200 KB · 350 × 450 px · White background, clear front view',
    tips: [
      'CUET UG & JEE Main accept 10–200 KB JPG photos and 4–30 KB JPG signatures.',
      'Use custom Min/Max KB boxes (4 KB to 30 KB, 360×140 px) to resize your CUET signature immediately too.',
    ],
    faqs: [
      {
        q: 'What photo and signature size does CUET UG require?',
        a: 'CUET UG (NTA) requires a 10–200 KB JPG photograph and a 4–30 KB JPG signature.',
      },
      {
        q: 'Can this tool convert HEIC/PNG mobile photos to NTA JPG?',
        a: 'Yes. Select any supported phone photo or PNG and download a compliant JPG within target KB.',
      },
      {
        q: 'Does CUET need Name and Date printed on the photo?',
        a: 'Usually NTA does not mandate Name/Date strip on CUET/JEE photos unless stated in a specific notice.',
      },
      {
        q: 'Can I compress CUET category PDF certificates too?',
        a: 'Yes—switch to our PDF Under 200 KB or 300 KB presets for EWS/SC/ST/OBC certificates.',
      },
    ],
  },
  {
    id: 'rrb-photo',
    slug: '/rrb-ntpc-railway-photo-signature/',
    portalGroup: 'RRB Railways (NTPC / ALP / Group D)',
    label: 'RRB Railway Photo (30–70 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 320,
    heightPx: 400,
    minKB: 30,
    maxKB: 70,
    supportsDateStamp: false,
    pageTitle: 'RRB NTPC & Railway Photo Resizer (30–70 KB JPG) | FormKit India',
    metaDescription: 'Resize Railway RRB NTPC, ALP & Group D photo strictly between 30 KB and 70 KB JPG offline in seconds.',
    keywords: 'rrb ntpc photo resizer 30kb to 70kb, railway exam photo size converter',
    heroTitle: 'RRB NTPC / Railway Photo Resizer (30–70 KB)',
    ruleSummary: 'JPG · 30 KB to 70 KB · 320 × 400 px (35×45 mm) · Plain white background',
    tips: [
      'Recent RRB CEN notifications strictly specify 30 KB to 70 KB JPG with plain white background.',
      'Photos taken earlier than 2 months or against dark/patterned walls can trigger RRB rejection.',
    ],
    faqs: [
      {
        q: 'Why does RRB reject photos below 30 KB?',
        a: 'Railway Recruitment Board portals enforce a minimum 30 KB floor (30–70 KB window) to ensure clarity during biometric matching.',
      },
      {
        q: 'What signature KB does RRB NTPC / ALP accept?',
        a: 'RRB generally asks for 30–70 KB signature in 50×20 mm ratio—easily set via Min 30 KB / Max 70 KB boxes.',
      },
      {
        q: 'Is mobile upload supported without desktop cyber cafes?',
        a: 'Yes—FormKit India works directly on Android Chrome and iPhone Safari offline.',
      },
      {
        q: 'Does FormKit India add any watermark?',
        a: 'Never. Your downloaded JPG is 100% clean.',
      },
    ],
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
    pageTitle: 'IBPS & SBI Photo Resizer (200×230 px, 20–50 KB) | FormKit India',
    metaDescription:
      'Exact IBPS & SBI PO/Clerk form resizer: 200×230 px Photo (20–50 KB) and Left Thumb Impression (20–50 KB) offline without uploading.',
    keywords: 'ibps photo resizer 200x230, sbi po photo 20 to 50 kb converter',
    heroTitle: 'IBPS / SBI Photo Resizer (200×230 px, 20–50 KB)',
    ruleSummary: 'JPG · 20 KB to 50 KB · Exact 200 × 230 px IBPS norm',
    tips: [
      'IBPS strictly validates 200 × 230 pixels and 20–50 KB for applicant photographs.',
      'For Left Thumb Impression (240 × 240 px, 20–50 KB), enter 240 × 240 px right in the boxes below.',
    ],
    faqs: [
      {
        q: 'Why does IBPS ask for exact 200 × 230 pixel dimensions?',
        a: 'The IBPS/SBI application server reads image width and height headers and warns if dimensions deviate from 200 × 230 px.',
      },
      {
        q: 'Can I resize my IBPS Left Thumb Impression here too?',
        a: 'Yes! Simply change Width to 240 and Height to 240 while keeping 20–50 KB.',
      },
      {
        q: 'Can I resize my IBPS Signature (140 × 60 px, 10–20 KB)?',
        a: 'Yes—set Width 140, Height 60, Min 10 KB, Max 20 KB and enable Boost Contrast.',
      },
      {
        q: 'Does FormKit India send banking documents online?',
        a: 'No—everything processes locally inside your device browser.',
      },
    ],
  },
  {
    id: 'ibps-decl',
    slug: '/ibps-handwritten-declaration-resizer/',
    portalGroup: 'IBPS / SBI Banking Exams',
    label: 'IBPS Declaration (800×400, 50–100 KB)',
    documentType: 'Thumb / Declaration',
    outputKind: 'IMAGE_JPG',
    widthPx: 800,
    heightPx: 400,
    minKB: 50,
    maxKB: 100,
    supportsDateStamp: false,
    pageTitle: 'IBPS Handwritten Declaration Resizer (800×400 px, 50–100 KB) | FormKit India',
    metaDescription: 'Resize IBPS PO/Clerk and SBI handwritten declaration to exact 800×400 px and 50–100 KB JPG offline.',
    keywords: 'ibps handwritten declaration resizer 800x400, ibps declaration 50 to 100 kb',
    heroTitle: 'IBPS Handwritten Declaration Resizer (800×400 px)',
    ruleSummary: 'JPG · 50 KB to 100 KB · Exact 800 × 400 px landscape · Black ink on white paper',
    tips: [
      'Write the official declaration in English in your own handwriting with black ink on clean white paper (not in capital letters).',
      'Enable "Boost contrast" if mobile camera lighting made the white paper look grey.',
    ],
    faqs: [
      {
        q: 'What are the official dimensions for IBPS Handwritten Declaration?',
        a: 'IBPS specifies 800 × 400 pixels in JPG/JPEG format with file size strictly between 50 KB and 100 KB.',
      },
      {
        q: 'Why does IBPS fail uploads under 50 KB?',
        a: 'If handwritten text is compressed below 50 KB, IBPS OCR/scrutiny flags it as unreadable and rejects the upload.',
      },
      {
        q: 'Can I write IBPS handwritten declaration in blue pen?',
        a: 'IBPS specifically instructs black ink on white paper; black pen gives the highest OCR clarity.',
      },
      {
        q: 'Is it safe to process my handwritten declaration here?',
        a: '100% safe—nothing leaves your device browser.',
      },
    ],
  },
  {
    id: 'gate-photo',
    slug: '/gate-photo-signature-resizer/',
    portalGroup: 'GATE GOAPS & M.Tech Portals',
    label: 'GATE Photo (480×640, 5–100 KB)',
    documentType: 'Photo',
    outputKind: 'IMAGE_JPG',
    widthPx: 480,
    heightPx: 640,
    minKB: 5,
    maxKB: 100,
    supportsDateStamp: false,
    pageTitle: 'GATE Exam Photo Resizer (480×640 px, 5–100 KB JPG) | FormKit India',
    metaDescription: 'Resize GATE GOAPS application photograph to exact 480×640 px (3.5×4.5 cm aspect) between 5 KB and 100 KB offline.',
    keywords: 'gate photo resizer 480x640, gate goaps photo size converter',
    heroTitle: 'GATE Exam Photo Resizer (480×640 px)',
    ruleSummary: 'JPG · 5 KB to 100 KB · 480 × 640 px (3:4 / 3.5×4.5 cm norm) · White background',
    tips: [
      'GATE GOAPS expects minimum 240 × 320 px and recommended 480 × 640 px portrait JPG on a plain white background.',
      'For GATE signature, adjust dimensions to 560 × 160 px (5–100 KB).',
    ],
    faqs: [
      {
        q: 'What resolution should a GATE GOAPS photograph have?',
        a: 'Recommended resolution is 480 × 640 pixels in JPG/JPEG format within 5 KB to 100 KB.',
      },
      {
        q: 'What aspect ratio does GATE enforce for passport photos?',
        a: 'GATE requires a portrait 3:4 / 3.5:4.5 frame with face covering at least 60–70% of the height.',
      },
      {
        q: 'Can I compress GATE category/PWD PDFs too?',
        a: 'Yes, use our Under 300 KB PDF Builder preset right from the top bar.',
      },
      {
        q: 'Does FormKit India cost anything?',
        a: 'No—individual resizing is 100% free forever with zero ads blocking your download.',
      },
    ],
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
      'Convert & compress WB SVMCM Scholarship marksheets, bank passbook & income certificates into one clean PDF under 400 KB offline on your phone.',
    keywords: 'wb svmcm pdf compressor under 400kb, swami vivekananda scholarship marksheet pdf size',
    heroTitle: 'WB SVMCM Scholarship PDF Builder (Under 400 KB)',
    ruleSummary: 'PDF · 40 KB to 400 KB · Combine front & back marksheet images into 1 PDF locally',
    tips: [
      'WB SVMCM requires Madhyamik/HS marksheets (both sides if printed), Admission Receipt, Bank Passbook & Income Certificate strictly under 400 KB.',
      'Select up to 6 camera photos at once—FormKit India packs them into a single crisp A4 PDF under 400 KB.',
    ],
    faqs: [
      {
        q: 'What is the maximum PDF file size allowed on WB SVMCM Scholarship?',
        a: 'The West Bengal Swami Vivekananda Merit-cum-Means (SVMCM) portal strictly caps uploaded PDFs at 400 KB.',
      },
      {
        q: 'Can I merge both sides of my HS / Sem marksheet into one PDF under 400 KB?',
        a: 'Yes! Select both front and back photos together and FormKit India merges and compresses them cleanly below 400 KB.',
      },
      {
        q: 'Why is FormKit India safer for Aadhaar & Bank Passbook PDFs?',
        a: 'Unlike cloud PDF compressors, your personal bank passbook and income certificate never upload to any remote server.',
      },
      {
        q: 'Can I open and check the PDF before uploading to SVMCM?',
        a: 'Yes—download the clean PDF and preview its clarity directly on your phone before portal upload.',
      },
    ],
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
    keywords: 'reduce pdf size under 200kb offline, jpg to pdf 200kb converter zero upload',
    heroTitle: 'Build & Compress PDF Under 200 KB (Zero Upload)',
    ruleSummary: 'PDF · 20 KB to 200 KB · A4 fit, multi-image merge, 100% browser-side',
    tips: [
      'Most Indian state scholarships, university admissions, and job portals enforce a 200 KB PDF limit.',
      'Select up to 6 scans—FormKit India automatically balances JPEG quality so the final PDF lands safely below 200 KB.',
    ],
    faqs: [
      {
        q: 'How does FormKit India keep a multi-page PDF strictly under 200 KB?',
        a: 'Our browser engine scales pages to crisp A4 dimensions and steps down embedded image compression iteratively until total PDF bytes fall under 200 KB.',
      },
      {
        q: 'Is it safe to compress Aadhaar, PAN, or marksheets here?',
        a: 'Yes—FormKit India never uploads any image or PDF over the network.',
      },
      {
        q: 'Can I set a custom target like 100 KB or 150 KB?',
        a: 'Yes! Simply type 100 or 150 inside the Maximum Size (KB) field.',
      },
      {
        q: 'Does it work on low-RAM Android phones?',
        a: 'Yes—up to 6 document pages process quickly directly in phone memory.',
      },
    ],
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
    metaDescription: 'Convert one or multiple JPG/PNG certificate photos into a single PDF under 300 KB offline directly inside your browser.',
    keywords: 'jpg to pdf under 300kb, marksheet photo to pdf 300kb zero upload',
    heroTitle: 'JPG / PNG to PDF Under 300 KB (Zero Upload)',
    ruleSummary: 'PDF · 20 KB to 300 KB · Fast client-side A4 PDF conversion',
    tips: [
      'Used widely for UPSC Photo ID PDFs, NTA PwD/Category certificates, and DigiLocker-style uploads under 300 KB.',
      'No signup, no watermarks, and instant download.',
    ],
    faqs: [
      {
        q: 'Does converting JPG to PDF under 300 KB add any logo or watermark?',
        a: 'No—FormKit India produces completely clean, portal-ready A4 PDFs with zero watermarks.',
      },
      {
        q: 'Which portals use a 300 KB PDF limit?',
        a: 'UPSC Photo ID, NTA category certificates, state PSC forms, and college admission portals commonly enforce 300 KB PDF caps.',
      },
      {
        q: 'Can I combine PNG screenshots and JPG camera photos together?',
        a: 'Yes—select any mix of JPG, PNG or WEBP photos and pack them into one PDF.',
      },
      {
        q: 'Can I use this offline?',
        a: 'Yes—once loaded or installed as a PWA, PDF creation works completely offline.',
      },
    ],
  },
];

export function resolvePresetFromLocation(pathname: string): PortalPreset {
  const normalized = (pathname.endsWith('/') ? pathname : `${pathname}/`).toLowerCase();
  return PORTAL_PRESETS.find((p) => normalized === p.slug || normalized.endsWith(p.slug)) ?? PORTAL_PRESETS[0];
}
