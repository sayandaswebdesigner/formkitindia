export interface CropBox {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface ComplianceCheckResult {
  passed: boolean;
  checks: { label: string; ok: boolean; detail: string }[];
}

/**
 * Computes centered cover-crop box preserving target aspect ratio without stretching faces or signatures.
 */
export function computeCoverCrop(
  srcWidth: number,
  srcHeight: number,
  targetWidth: number,
  targetHeight: number
): CropBox {
  const safeSw = Math.max(1, srcWidth);
  const safeSh = Math.max(1, srcHeight);
  const targetRatio = Math.max(0.05, targetWidth / Math.max(1, targetHeight));
  const srcRatio = safeSw / safeSh;

  if (srcRatio > targetRatio) {
    const sw = Math.round(safeSh * targetRatio);
    const sx = Math.max(0, Math.floor((safeSw - sw) / 2));
    return { sx, sy: 0, sw, sh: safeSh };
  }

  const sh = Math.round(safeSw / targetRatio);
  const sy = Math.max(0, Math.floor((safeSh - sh) / 2));
  return { sx: 0, sy, sw: safeSw, sh };
}

export function validateCompliance(params: {
  sizeBytes: number;
  minKB: number;
  maxKB: number;
  widthPx: number;
  heightPx: number;
  reqWidthPx: number;
  reqHeightPx: number;
  format: 'JPG' | 'PDF';
  expectedFormat: 'JPG' | 'PDF';
}): ComplianceCheckResult {
  const kb = params.sizeBytes / 1024;
  const sizeOk = kb >= params.minKB && kb <= params.maxKB;
  const dimOk =
    params.expectedFormat === 'PDF'
      ? true
      : params.widthPx === params.reqWidthPx && params.heightPx === params.reqHeightPx;
  const fmtOk = params.format === params.expectedFormat;

  return {
    passed: sizeOk && dimOk && fmtOk,
    checks: [
      {
        label: 'Format',
        ok: fmtOk,
        detail: `${params.format} (Expected ${params.expectedFormat})`,
      },
      {
        label: 'File Size',
        ok: sizeOk,
        detail: `${kb.toFixed(1)} KB (Allowed ${params.minKB}–${params.maxKB} KB)`,
      },
      {
        label: 'Dimensions',
        ok: dimOk,
        detail:
          params.expectedFormat === 'PDF'
            ? 'A4 Fit Portrait'
            : `${params.widthPx} × ${params.heightPx} px (Target ${params.reqWidthPx} × ${params.reqHeightPx} px)`,
      },
    ],
  };
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas encoding failed'));
      },
      mime,
      quality
    );
  });
}

export interface ProcessImageOptions {
  targetWidth: number;
  targetHeight: number;
  minKB: number;
  maxKB: number;
  addDateStamp: boolean;
  stampName: string;
  stampDate: string;
  enhanceContrast: boolean;
}

export interface ProcessedImageOutput {
  blob: Blob;
  url: string;
  sizeBytes: number;
  widthPx: number;
  heightPx: number;
  qualityUsed: number;
}

export async function processImageToTargetKB(
  source: HTMLImageElement | HTMLCanvasElement,
  options: ProcessImageOptions
): Promise<ProcessedImageOutput> {
  const srcW = source instanceof HTMLImageElement ? source.naturalWidth : source.width;
  const srcH = source instanceof HTMLImageElement ? source.naturalHeight : source.height;

  const canvas = document.createElement('canvas');
  canvas.width = options.targetWidth;
  canvas.height = options.targetHeight;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (options.enhanceContrast) {
    ctx.filter = 'contrast(1.18) brightness(1.03)';
  }

  const stampH = options.addDateStamp ? Math.max(42, Math.round(canvas.height * 0.14)) : 0;
  const drawH = canvas.height - stampH;
  const crop = computeCoverCrop(srcW, srcH, canvas.width, drawH);
  ctx.drawImage(source, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, canvas.width, drawH);
  ctx.filter = 'none';

  if (options.addDateStamp && stampH > 0) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, drawH, canvas.width, stampH);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, drawH);
    ctx.lineTo(canvas.width, drawH);
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'center';
    const nameFont = Math.max(11, Math.round(stampH * 0.34));
    const dateFont = Math.max(10, Math.round(stampH * 0.31));
    const cleanName = (options.stampName.trim() || 'CANDIDATE NAME').toUpperCase();
    const cleanDate = options.stampDate.trim() || '01-12-2026';

    ctx.font = `700 ${nameFont}px sans-serif`;
    ctx.fillText(cleanName, canvas.width / 2, drawH + Math.round(stampH * 0.44), canvas.width - 16);
    ctx.font = `600 ${dateFont}px monospace`;
    ctx.fillText(`DOP: ${cleanDate}`, canvas.width / 2, drawH + Math.round(stampH * 0.84), canvas.width - 16);
  }

  // Binary search JPEG quality between 0.12 and 0.98 to hit [minKB, maxKB]
  let low = 0.12;
  let high = 0.98;
  let bestBlob = await canvasToBlob(canvas, 'image/jpeg', 0.85);
  let bestQuality = 0.85;
  const minBytes = options.minKB * 1024;
  const maxBytes = options.maxKB * 1024;

  for (let i = 0; i < 8; i++) {
    const mid = (low + high) / 2;
    const blob = await canvasToBlob(canvas, 'image/jpeg', mid);
    if (blob.size <= maxBytes) {
      bestBlob = blob;
      bestQuality = mid;
      if (blob.size >= minBytes) {
        // Near upper half of valid band keeps sharpest clarity
        low = mid;
      } else {
        low = mid;
      }
    } else {
      high = mid;
    }
  }

  if (bestBlob.size > maxBytes) {
    const minQBlob = await canvasToBlob(canvas, 'image/jpeg', 0.1);
    if (minQBlob.size < bestBlob.size) {
      bestBlob = minQBlob;
      bestQuality = 0.1;
    }
  }

  return {
    blob: bestBlob,
    url: URL.createObjectURL(bestBlob),
    sizeBytes: bestBlob.size,
    widthPx: canvas.width,
    heightPx: canvas.height,
    qualityUsed: Math.round(bestQuality * 100),
  };
}

/**
 * Generates an instant clean demo passport photo + signature canvas so users or automated checks
 * can try any portal preset in 1 click before picking their own phone gallery image.
 */
export function createSamplePortraitCanvas(isSignature: boolean): HTMLCanvasElement {
  const c = document.createElement('canvas');
  if (isSignature) {
    c.width = 640;
    c.height = 240;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(90, 155);
    ctx.bezierCurveTo(135, 50, 175, 190, 235, 115);
    ctx.bezierCurveTo(270, 75, 310, 175, 370, 125);
    ctx.bezierCurveTo(420, 90, 465, 165, 540, 115);
    ctx.stroke();
    return c;
  }

  c.width = 700;
  c.height = 900;
  const ctx = c.getContext('2d')!;
  // Soft studio backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, 900);
  grad.addColorStop(0, '#F1F5F9');
  grad.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 700, 900);
  // Subtle film texture for realistic JPEG byte sizing
  for (let y = 0; y < 900; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(30,58,138,0.025)' : 'rgba(255,255,255,0.03)';
    ctx.fillRect(0, y, 700, 3);
  }
  // Formal collar/shoulders
  ctx.fillStyle = '#1E3A8A';
  ctx.beginPath();
  ctx.ellipse(350, 820, 240, 170, 0, Math.PI, 0);
  ctx.fill();
  // Head silhouette
  ctx.fillStyle = '#D99B78';
  ctx.fillRect(305, 515, 90, 110);
  ctx.beginPath();
  ctx.ellipse(350, 370, 145, 180, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hair
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(350, 245, 150, 95, 0, Math.PI, 0);
  ctx.fill();
  return c;
}
