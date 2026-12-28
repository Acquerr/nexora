import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { dateDifference, isLeapYear, parseIsoDate, shiftDate, formatIsoDate, type CivilDate } from '../lib/calc/dateCalc';
import { convertUnit } from '../lib/calc/unitConvert';

const guide = (id: string) => GUIDES.find((g) => g.id === id)!;
const text = (id: string, lang: 'tr' | 'en') => {
  const g = guide(id)[lang];
  return [g.lead, ...g.sections.flatMap((s) => [s.h, ...s.p, ...(s.list ?? [])])].join('\n');
};
const D = (s: string): CivilDate => { const r = parseIsoDate(s); if (!r.ok) throw new Error(s); return r.value; };
const days = (a: string, b: string) => { const r = dateDifference(D(a), D(b)); return r.ok ? r.value.totalDays : NaN; };
const sp = (v: number, a: string, b: string) => { const r = convertUnit('speed', v, a, b); return r.ok ? r.value : NaN; };
const shifted = (d: string, n: number, u: 'month' | 'year') => { const r = shiftDate(D(d), n, u, 'add'); return r.ok ? formatIsoDate(r.value) : 'HATA'; };

describe('rehber: artık yıl ve gün sayımı', () => {
  it('araca bağlı, iki dilde var', () => {
    expect(guide('leap-year-days').tr.tool).toBe('dateCalc');
    expect(guide('leap-year-days').en.tool).toBe('dateCalc');
  });
  it('örnek yıllar kuralla uyumlu', () => {
    expect([2024, 2023, 1900, 2000, 2100].map(isLeapYear)).toEqual([true, false, false, true, false]);
  });
  it('gün sayıları kodla doğrulanır', () => {
    expect(days('2024-01-01', '2025-01-01')).toBe(366);
    expect(days('2023-01-01', '2024-01-01')).toBe(365);
    expect(days('2026-01-01', '2026-01-02')).toBe(1);
    expect(days('2001-01-01', '2401-01-01')).toBe(146097);
    for (const lang of ['tr', 'en'] as const) {
      const t = text('leap-year-days', lang);
      for (const s of ['366', '365', '146', '97']) expect(t).toContain(s);
    }
    expect(text('leap-year-days', 'tr')).toContain('365,2425');
    expect(text('leap-year-days', 'en')).toContain('365.2425');
  });
  it('ay sonu örnekleri kodla doğrulanır', () => {
    expect(shifted('2023-01-31', 1, 'month')).toBe('2023-02-28');
    expect(shifted('2024-01-31', 1, 'month')).toBe('2024-02-29');
    expect(shifted('2024-02-29', 1, 'year')).toBe('2025-02-28');
    expect(text('leap-year-days', 'tr')).toContain('31 Ocak 2023 + 1 ay = 28 Şubat 2023');
    expect(text('leap-year-days', 'tr')).toContain('31 Ocak 2024 + 1 ay = 29 Şubat 2024');
    expect(text('leap-year-days', 'tr')).toContain('29 Şubat 2024 + 1 yıl = 28 Şubat 2025');
    expect(text('leap-year-days', 'en')).toContain('31 January 2023 + 1 month = 28 February 2023');
    expect(text('leap-year-days', 'en')).toContain('29 February 2024 + 1 year = 28 February 2025');
  });
});

describe('rehber: km/sa, mph ve knot', () => {
  it('araca bağlı', () => {
    expect(guide('speed-units').tr.tool).toBe('unitConvert');
    expect(guide('speed-units').en.tool).toBe('unitConvert');
  });
  it('tam sabitler', () => {
    expect(sp(1, 'mph', 'kmh')).toBeCloseTo(1.609344, 9);
    expect(sp(1, 'kn', 'kmh')).toBeCloseTo(1.852, 9);
    expect(sp(1, 'mph', 'ms')).toBeCloseTo(0.44704, 12);
    expect(sp(1, 'kn', 'ms')).toBeCloseTo(0.514444, 6);
    expect(sp(1, 'kmh', 'ms')).toBeCloseTo(0.277778, 6);
    for (const [lang, sep] of [['tr', ','], ['en', '.']] as const) {
      const t = text('speed-units', lang);
      for (const s of [`1${sep}609344`, `1${sep}852`, `0${sep}44704`, `0${sep}514444`, `0${sep}277778`]) expect(t).toContain(s);
    }
  });
  it('örnekler', () => {
    expect(sp(100, 'kmh', 'mph')).toBeCloseTo(62.14, 2);
    expect(sp(100, 'kmh', 'kn')).toBeCloseTo(54.0, 2);
    expect(sp(60, 'mph', 'kmh')).toBeCloseTo(96.56, 2);
    expect(sp(30, 'kn', 'kmh')).toBeCloseTo(55.56, 2);
    expect(sp(1, 'kn', 'mph')).toBeCloseTo(1.1508, 4);
    expect(60 * 1.6).toBeCloseTo(96, 10);
    const tr = text('speed-units', 'tr'), en = text('speed-units', 'en');
    for (const s of ['62,14', '54,00', '96,56', '55,56', '1,1508']) expect(tr).toContain(s);
    for (const s of ['62.14', '54.00', '96.56', '55.56', '1.1508']) expect(en).toContain(s);
  });
});
