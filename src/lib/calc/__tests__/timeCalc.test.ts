import { describe, expect, it } from 'vitest';
import { addOrSubtract, clockDifference, durationToSeconds, parseClock } from '../timeCalc';

const d = (days: number, hours: number, minutes: number, seconds: number) => ({ days, hours, minutes, seconds });

describe('durationToSeconds', () => {
  it('1 g 1 sa 1 dk 1 sn = 90061', () => expect(durationToSeconds(d(1, 1, 1, 1))).toEqual({ ok: true, value: 90061 }));
  it('negatif parça → negative', () => expect(durationToSeconds(d(0, -1, 0, 0))).toEqual({ ok: false, error: 'negative' }));
  it('NaN → invalid', () => expect(durationToSeconds(d(NaN, 0, 0, 0))).toEqual({ ok: false, error: 'invalid' }));
});

describe('addOrSubtract', () => {
  it('1 sa 45 dk + 30 dk = 8100 sn', () => expect(addOrSubtract(d(0, 1, 45, 0), d(0, 0, 30, 0), 'add')).toEqual({ ok: true, value: 8100 }));
  it('2 sa − 30 dk = 5400 sn', () => expect(addOrSubtract(d(0, 2, 0, 0), d(0, 0, 30, 0), 'subtract')).toEqual({ ok: true, value: 5400 }));
  it('eşit süreler çıkarılınca 0', () => expect(addOrSubtract(d(0, 1, 0, 0), d(0, 1, 0, 0), 'subtract')).toEqual({ ok: true, value: 0 }));
  it('sonuç negatifse negative', () => expect(addOrSubtract(d(0, 0, 10, 0), d(0, 0, 20, 0), 'subtract')).toEqual({ ok: false, error: 'negative' }));
});

describe('parseClock', () => {
  it('09:30 = 34200', () => expect(parseClock('09:30')).toEqual({ ok: true, value: 34200 }));
  it('23:59:59 = 86399', () => expect(parseClock('23:59:59')).toEqual({ ok: true, value: 86399 }));
  it('24:00 → range', () => expect(parseClock('24:00')).toEqual({ ok: false, error: 'range' }));
  it('12:60 → range', () => expect(parseClock('12:60')).toEqual({ ok: false, error: 'range' }));
  it('metin → invalid', () => expect(parseClock('abc')).toEqual({ ok: false, error: 'invalid' }));
});

describe('clockDifference', () => {
  it('09:00 → 17:30 = 8,5 saat', () => expect(clockDifference('09:00', '17:30')).toEqual({ ok: true, value: 30600 }));
  it('22:00 → 06:00 gece yarısını geçer = 8 saat', () => expect(clockDifference('22:00', '06:00')).toEqual({ ok: true, value: 28800 }));
  it('aynı saat = 0', () => expect(clockDifference('08:00', '08:00')).toEqual({ ok: true, value: 0 }));
  it('geçersiz giriş → invalid', () => expect(clockDifference('x', '08:00')).toEqual({ ok: false, error: 'invalid' }));
});
