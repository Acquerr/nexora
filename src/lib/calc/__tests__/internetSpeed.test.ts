import { describe, expect, it } from 'vitest';
import { bitsPerSecondTo, convertSpeed, measuredBitsPerSecond, speedInAllUnits } from '../internetSpeed';

const val = (r: { ok: boolean; value?: number }) => (r.ok ? (r.value as number) : NaN);

describe('measuredBitsPerSecond', () => {
  it('100 MB / 8 sn = 100 Mbit/sn', () => expect(val(measuredBitsPerSecond({ size: 100, sizeUnit: 'MB', seconds: 8 }))).toBeCloseTo(1e8, 4));
  it('süre 0 → zero', () => expect(measuredBitsPerSecond({ size: 1, sizeUnit: 'MB', seconds: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif süre → negative', () => expect(measuredBitsPerSecond({ size: 1, sizeUnit: 'MB', seconds: -1 })).toEqual({ ok: false, error: 'negative' }));
  it('negatif boyut → negative', () => expect(measuredBitsPerSecond({ size: -1, sizeUnit: 'MB', seconds: 1 })).toEqual({ ok: false, error: 'negative' }));
  it('NaN süre → invalid', () => expect(measuredBitsPerSecond({ size: 1, sizeUnit: 'MB', seconds: NaN })).toEqual({ ok: false, error: 'invalid' }));
});

describe('convertSpeed', () => {
  it('100 Mbps = 12,5 MBps', () => expect(val(convertSpeed(100, 'Mbps', 'MBps'))).toBeCloseTo(12.5, 10));
  it('1 Gbps = 1000 Mbps', () => expect(val(convertSpeed(1, 'Gbps', 'Mbps'))).toBeCloseTo(1000, 10));
  it('1 MBps = 8 Mbps', () => expect(val(convertSpeed(1, 'MBps', 'Mbps'))).toBeCloseTo(8, 10));
  it('negatif → negative', () => expect(convertSpeed(-1, 'Mbps', 'MBps')).toEqual({ ok: false, error: 'negative' }));
  it('bitsPerSecondTo 1e6 → 1 Mbps', () => expect(val(bitsPerSecondTo(1e6, 'Mbps'))).toBe(1));
  it('tüm birimler', () => {
    const r = speedInAllUnits(8, 'Mbps');
    expect(r.ok && r.value.MBps).toBeCloseTo(1, 10);
    expect(r.ok && r.value.Kbps).toBeCloseTo(8000, 8);
  });
});
