import { describe, expect, it } from 'vitest';
import { downloadSeconds, splitDuration } from '../downloadTime';

const sec = (r: ReturnType<typeof downloadSeconds>) => (r.ok ? r.value : NaN);

describe('downloadSeconds', () => {
  it('100 MB, 100 Mbps = 8 sn', () => expect(sec(downloadSeconds({ size: 100, sizeUnit: 'MB', speed: 100, speedUnit: 'Mbps' }))).toBeCloseTo(8, 10));
  it('1 GB, 8 Mbps = 1000 sn', () => expect(sec(downloadSeconds({ size: 1, sizeUnit: 'GB', speed: 8, speedUnit: 'Mbps' }))).toBeCloseTo(1000, 8));
  it('1 GB, 1 MBps = 1000 sn', () => expect(sec(downloadSeconds({ size: 1, sizeUnit: 'GB', speed: 1, speedUnit: 'MBps' }))).toBeCloseTo(1000, 8));
  it('1 GiB, 1 Gbps ≈ 8,59 sn', () => expect(sec(downloadSeconds({ size: 1, sizeUnit: 'GiB', speed: 1, speedUnit: 'Gbps' }))).toBeCloseTo(8.589934592, 8));
  it('%50 verimlilik süreyi ikiye katlar', () => expect(sec(downloadSeconds({ size: 100, sizeUnit: 'MB', speed: 100, speedUnit: 'Mbps', efficiencyPercent: 50 }))).toBeCloseTo(16, 10));
  it('sıfır boyut 0 sn', () => expect(sec(downloadSeconds({ size: 0, sizeUnit: 'MB', speed: 10, speedUnit: 'Mbps' }))).toBe(0));
  it('hız sıfır → zero', () => expect(downloadSeconds({ size: 1, sizeUnit: 'MB', speed: 0, speedUnit: 'Mbps' })).toEqual({ ok: false, error: 'zero' }));
  it('negatif hız → negative', () => expect(downloadSeconds({ size: 1, sizeUnit: 'MB', speed: -5, speedUnit: 'Mbps' })).toEqual({ ok: false, error: 'negative' }));
  it('negatif boyut → negative', () => expect(downloadSeconds({ size: -1, sizeUnit: 'MB', speed: 5, speedUnit: 'Mbps' })).toEqual({ ok: false, error: 'negative' }));
  it('verimlilik aralık dışı → range', () => {
    expect(downloadSeconds({ size: 1, sizeUnit: 'MB', speed: 5, speedUnit: 'Mbps', efficiencyPercent: 0 })).toEqual({ ok: false, error: 'range' });
    expect(downloadSeconds({ size: 1, sizeUnit: 'MB', speed: 5, speedUnit: 'Mbps', efficiencyPercent: 101 })).toEqual({ ok: false, error: 'range' });
  });
  it('NaN → invalid', () => expect(downloadSeconds({ size: NaN, sizeUnit: 'MB', speed: 5, speedUnit: 'Mbps' })).toEqual({ ok: false, error: 'invalid' }));
});

describe('splitDuration', () => {
  it('90061 sn = 1 g 1 sa 1 dk 1 sn', () => expect(splitDuration(90061)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 }));
  it('59,6 sn yuvarlanınca 1 dk', () => expect(splitDuration(59.6)).toEqual({ days: 0, hours: 0, minutes: 1, seconds: 0 }));
  it('0 sn', () => expect(splitDuration(0)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 }));
});
