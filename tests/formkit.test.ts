import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PORTAL_PRESETS, resolvePresetFromLocation } from '../src/engines/portalPresets.ts';
import { computeCoverCrop, validateCompliance } from '../src/engines/imageProcessor.ts';

describe('FormKit India Engines', () => {
  it('resolves clean SEO portal slugs and default fallback', () => {
    assert.equal(resolvePresetFromLocation('/ssc-photo-date-stamp-resizer').id, 'ssc-photo');
    assert.equal(resolvePresetFromLocation('/upsc-photo-signature-resizer/').id, 'upsc-photo');
    assert.equal(resolvePresetFromLocation('/wb-svmcm-pdf-photo-compressor/').outputKind, 'DOCUMENT_PDF');
    assert.equal(resolvePresetFromLocation('/').id, PORTAL_PRESETS[0].id);
  });

  it('computes aspect-ratio preserving cover crop without stretching', () => {
    const cropWide = computeCoverCrop(1600, 900, 350, 450);
    assert.equal(cropWide.sh, 900);
    assert.equal(cropWide.sw, 700);
    assert.equal(cropWide.sx, 450);

    const cropTall = computeCoverCrop(600, 1200, 800, 400);
    assert.equal(cropTall.sw, 600);
    assert.equal(cropTall.sh, 300);
    assert.equal(cropTall.sy, 450);
  });

  it('validates KB bounds and pixel dimensions accurately', () => {
    const pass = validateCompliance({
      sizeBytes: 34 * 1024,
      minKB: 20,
      maxKB: 50,
      widthPx: 350,
      heightPx: 450,
      reqWidthPx: 350,
      reqHeightPx: 450,
      format: 'JPG',
      expectedFormat: 'JPG',
    });
    assert.equal(pass.passed, true);

    const failUnder = validateCompliance({
      sizeBytes: 12 * 1024,
      minKB: 20,
      maxKB: 50,
      widthPx: 350,
      heightPx: 450,
      reqWidthPx: 350,
      reqHeightPx: 450,
      format: 'JPG',
      expectedFormat: 'JPG',
    });
    assert.equal(failUnder.passed, false);
  });
});
