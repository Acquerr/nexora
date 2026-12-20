import { describe, expect, it } from 'vitest';
import { advertisedCapacity, filesThatFit } from '../storageCapacity';

describe('advertisedCapacity', () => {
  it('1 TB = 10^12 bayt ≈ 931,32 GiB', () => {
    const r = advertisedCapacity(1, 'TB');
    expect(r.ok && r.value.bytes).toBe(1e12);
    expect(r.ok && r.value.gib).toBeCloseTo(931.3225746, 6);
    expect(r.ok && r.value.tib).toBeCloseTo(0.9094947, 6);
    expect(r.ok && r.value.shownSmallerPercent).toBeCloseTo(6.8677, 3);
  });
  it('500 GB ≈ 465,66 GiB', () => {
    const r = advertisedCapacity(500, 'GB');
    expect(r.ok && r.value.gib).toBeCloseTo(465.6612873, 6);
  });
  it('0 → 0, yüzde 0', () => {
    const r = advertisedCapacity(0, 'GB');
    expect(r.ok && r.value.shownSmallerPercent).toBe(0);
  });
  it('negatif → negative', () => expect(advertisedCapacity(-1, 'GB')).toEqual({ ok: false, error: 'negative' }));
  it('NaN → invalid', () => expect(advertisedCapacity(NaN, 'GB')).toEqual({ ok: false, error: 'invalid' }));
});

describe('filesThatFit', () => {
  it('1 GB içine 3 MB dosyadan 333', () => expect(filesThatFit(1, 'GB', 3, 'MB')).toEqual({ ok: true, value: 333 }));
  it('1 GiB içine 1 MiB dosyadan 1024', () => expect(filesThatFit(1, 'GiB', 1, 'MiB')).toEqual({ ok: true, value: 1024 }));
  it('dosya boyutu 0 → zero', () => expect(filesThatFit(1, 'GB', 0, 'MB')).toEqual({ ok: false, error: 'zero' }));
  it('dosya kapasiteden büyükse 0', () => expect(filesThatFit(1, 'MB', 1, 'GB')).toEqual({ ok: true, value: 0 }));
});
