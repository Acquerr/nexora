import { describe, expect, it } from 'vitest';
import { screenPpi } from '../screenPpi';

describe('screenPpi', () => {
  it('1920×1080, 24" ≈ 91,79 ppi', () => {
    const r = screenPpi({ widthPx: 1920, heightPx: 1080, diagonalInch: 24 });
    expect(r.ok && r.value.ppi).toBeCloseTo(91.7882, 3);
    expect(r.ok && r.value.pixelPitchMm).toBeCloseTo(0.27673, 4);
    expect(r.ok && r.value.megapixels).toBeCloseTo(2.0736, 10);
  });
  it('3-4-5 üçgeni: 300×400 px, 5" = 100 ppi, 3"×4"', () => {
    const r = screenPpi({ widthPx: 300, heightPx: 400, diagonalInch: 5 });
    expect(r.ok && r.value.ppi).toBeCloseTo(100, 10);
    expect(r.ok && r.value.widthInch).toBeCloseTo(3, 10);
    expect(r.ok && r.value.heightInch).toBeCloseTo(4, 10);
    expect(r.ok && r.value.widthCm).toBeCloseTo(7.62, 10);
  });
  it('4K 27" ≈ 163,18 ppi', () => {
    const r = screenPpi({ widthPx: 3840, heightPx: 2160, diagonalInch: 27 });
    expect(r.ok && r.value.ppi).toBeCloseTo(163.1783, 3);
  });
  it('sıfır köşegen → zero', () => expect(screenPpi({ widthPx: 1, heightPx: 1, diagonalInch: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif → negative', () => expect(screenPpi({ widthPx: -1, heightPx: 1, diagonalInch: 5 })).toEqual({ ok: false, error: 'negative' }));
  it('ondalıklı piksel → invalid', () => expect(screenPpi({ widthPx: 10.5, heightPx: 10, diagonalInch: 5 })).toEqual({ ok: false, error: 'invalid' }));
  it('NaN → invalid', () => expect(screenPpi({ widthPx: NaN, heightPx: 10, diagonalInch: 5 })).toEqual({ ok: false, error: 'invalid' }));
});
