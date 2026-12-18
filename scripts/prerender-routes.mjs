import fs from 'node:fs';
import path from 'node:path';

const siteUrl = (process.env.SITE_URL || 'https://sayandaswebdesigner.github.io/formkitindia').replace(/\/+$/, '');
const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const baseHtml = fs.readFileSync(templatePath, 'utf8');

const ROUTES = [
  {
    slug: 'upsc-photo-signature-resizer',
    title: 'UPSC Photo & Signature Resizer (20–300 KB, 350–1000 px) | FormKit India',
    description:
      'Resize UPSC Civil Services, NDA & CDS photo & signature between 20 KB and 300 KB (500×500 px) 100% locally in your browser without uploading.',
  },
  {
    slug: 'ssc-photo-date-stamp-resizer',
    title: 'SSC Photo Resizer 20KB to 50KB With Name & Date Stamp | FormKit India',
    description:
      'Free zero-upload SSC photo resizer (20–50 KB) with 1-tap Name & Date Photo Taken white strip plus 10–20 KB signature preset.',
  },
  {
    slug: 'icai-ssp-photo-signature-converter',
    title: 'ICAI SSP Photo & Signature Size Converter (CA Registration/Exam) | FormKit India',
    description:
      'Convert photo & signature for ICAI SSP CA Foundation, Inter & Final registration and exam forms (20–50 KB JPG) offline without uploading.',
  },
  {
    slug: 'wb-svmcm-pdf-photo-compressor',
    title: 'WB SVMCM Marksheet & Income Certificate PDF Compressor Under 400 KB | FormKit India',
    description:
      'Convert & compress WB SVMCM Scholarship marksheets, bank passbook & income certificates into a single PDF under 400 KB offline on your phone.',
  },
  {
    slug: 'ibps-banking-photo-thumb-signature',
    title: 'IBPS & SBI Photo, Signature, Thumb & Declaration Resizer | FormKit India',
    description:
      'Exact IBPS & SBI form resizer: 200×230 px Photo (20–50 KB), Signature (10–20 KB) & Handwritten Declaration (50–100 KB).',
  },
  {
    slug: 'reduce-pdf-under-200kb',
    title: 'Reduce Image Scans to PDF Under 200 KB Offline (Zero Upload) | FormKit India',
    description:
      'Turn phone camera photos or marksheet scans into a crisp A4 PDF strictly under 200 KB without uploading Aadhaar or documents to any server.',
  },
  {
    slug: 'jpg-to-pdf-under-300kb',
    title: 'JPG to PDF Under 300 KB Online Without Server Upload | FormKit India',
    description: 'Convert one or multiple JPG/PNG certificate photos into a single PDF under 300 KB offline.',
  },
];

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const route of ROUTES) {
  const canonicalUrl = `${siteUrl}/${route.slug}/`;
  const html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    )
    .replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`);

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

fs.writeFileSync(
  templatePath,
  baseHtml.replace('</head>', `  <link rel="canonical" href="${siteUrl}/" />\n  </head>`),
  'utf8'
);

const allLocs = [`${siteUrl}/`, ...ROUTES.map((r) => `${siteUrl}/${r.slug}/`)];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allLocs
  .map((u) => `  <url><loc>${u}</loc></url>`)
  .join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  'utf8'
);

console.log(`Prerendered ${ROUTES.length} FormKit India SEO route directories in dist/ for ${siteUrl}`);
