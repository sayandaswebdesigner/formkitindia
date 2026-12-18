import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PORTAL_PRESETS, resolvePresetFromLocation } from '../src/engines/portalPresets.ts';
import { computeCoverCrop, validateCompliance } from '../src/engines/imageProcessor.ts';
import { sanitizeAnalyticsConfig } from '../src/engines/analytics.ts';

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

  it('has unique SEO slugs, titles, and FAQ coverage for all 15 exam presets', () => {
    assert.equal(PORTAL_PRESETS.length, 15);
    const slugs = new Set(PORTAL_PRESETS.map((p) => p.slug));
    const titles = new Set(PORTAL_PRESETS.map((p) => p.pageTitle));
    assert.equal(slugs.size, PORTAL_PRESETS.length);
    assert.equal(titles.size, PORTAL_PRESETS.length);
    for (const p of PORTAL_PRESETS) {
      assert.ok(p.faqs.length >= 4, `Expected >=4 FAQs on ${p.slug}`);
      assert.equal(resolvePresetFromLocation(`/formkitindia${p.slug}`).id, p.id);
    }
  });

  it('sanitizes analytics IDs cleanly and rejects invalid strings', () => {
    const valid = sanitizeAnalyticsConfig({ gaId: ' g-99887766aa ', goatCode: 'FormKit-India', cfToken: 'abcdef1234567890abcdef12' });
    assert.equal(valid.gaId, 'G-99887766AA');
    assert.equal(valid.goatCode, 'formkit-india');
    assert.equal(valid.cfToken, 'abcdef1234567890abcdef12');

    const bad = sanitizeAnalyticsConfig({ gaId: 'invalid', goatCode: 'no spaces', cfToken: 'short' });
    assert.deepEqual(bad, { gaId: '', goatCode: '', cfToken: '' });
  });
});
