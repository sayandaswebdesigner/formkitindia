import { PDFDocument } from 'pdf-lib';

export interface PdfBuildOutput {
  blob: Blob;
  url: string;
  sizeBytes: number;
  pageCount: number;
  qualityUsed: number;
}

function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode scan frame'));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      'image/jpeg',
      quality
    );
  });
}

function drawA4DocumentCanvas(
  source: HTMLImageElement | HTMLCanvasElement,
  scaleFactor: number
): HTMLCanvasElement {
  const srcW = source instanceof HTMLImageElement ? source.naturalWidth : source.width;
  const srcH = source instanceof HTMLImageElement ? source.naturalHeight : source.height;
  const baseLong = Math.round(1450 * scaleFactor);
  const ratio = srcW / Math.max(1, srcH);

  const canvas = document.createElement('canvas');
  if (ratio >= 1) {
    canvas.width = Math.min(srcW, baseLong);
    canvas.height = Math.max(200, Math.round(canvas.width / ratio));
  } else {
    canvas.height = Math.min(srcH, baseLong);
    canvas.width = Math.max(200, Math.round(canvas.height * ratio));
  }

  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export async function buildTargetSizePdf(
  sources: (HTMLImageElement | HTMLCanvasElement)[],
  targetMaxKB: number
): Promise<PdfBuildOutput> {
  const maxBytes = Math.max(20, targetMaxKB) * 1024;
  const attempts: { scale: number; quality: number }[] = [
    { scale: 1.0, quality: 0.82 },
    { scale: 0.9, quality: 0.65 },
    { scale: 0.8, quality: 0.48 },
    { scale: 0.7, quality: 0.34 },
    { scale: 0.58, quality: 0.24 },
  ];

  let finalBytes: Uint8Array | null = null;
  let finalQuality = 0.24;

  for (const attempt of attempts) {
    const pdfDoc = await PDFDocument.create();
    for (const src of sources) {
      const c = drawA4DocumentCanvas(src, attempt.scale);
      const jpgBytes = await canvasToJpegBytes(c, attempt.quality);
      const embedded = await pdfDoc.embedJpg(jpgBytes);
      // Standard A4 portrait points (595.28 x 841.89)
      const page = pdfDoc.addPage([595.28, 841.89]);
      const margin = 20;
      const availW = 595.28 - margin * 2;
      const availH = 841.89 - margin * 2;
      const dims = embedded.scaleToFit(availW, availH);
      page.drawImage(embedded, {
        x: (595.28 - dims.width) / 2,
        y: (841.89 - dims.height) / 2,
        width: dims.width,
        height: dims.height,
      });
    }
    const bytes = await pdfDoc.save();
    finalBytes = bytes;
    finalQuality = Math.round(attempt.quality * 100);
    if (bytes.byteLength <= maxBytes) {
      break;
    }
  }

  const outBytes = finalBytes ?? new Uint8Array();
  const safeCopy = new Uint8Array(outBytes);
  const blob = new Blob([safeCopy], { type: 'application/pdf' });
  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeBytes: blob.size,
    pageCount: sources.length,
    qualityUsed: finalQuality,
  };
}

export function createSampleMarksheetCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1100;
  c.height = 1550;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = '#1E3A8A';
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, 1004, 1454);

  ctx.fillStyle = '#1E3A8A';
  ctx.font = '700 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HIGHER SECONDARY EXAMINATION MARKSHEET', 550, 150);

  ctx.fillStyle = '#334155';
  ctx.font = '600 28px monospace';
  ctx.textAlign = 'left';
  const lines = [
    'STREAM       : COMMERCE (ACCOUNTANCY & TAX)',
    'CANDIDATE    : SAMPLE STUDENT RECORD',
    'ROLL NO      : 410922 - 0184',
    '------------------------------------------',
    'ACCOUNTANCY  : 94 / 100',
    'COST & TAX   : 91 / 100',
    'BUS. STUDIES : 90 / 100',
    'ECONOMICS    : 88 / 100',
    'COM. LAW     : 92 / 100',
    '------------------------------------------',
    'RESULT       : PASSED WITH DISTINCTION',
  ];
  lines.forEach((l, i) => {
    ctx.fillText(l, 110, 310 + i * 74);
  });
  return c;
}
