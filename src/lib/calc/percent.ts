import { fail, isFiniteNumber, ok, type CalcResult } from './result';

const bad = (...n: number[]): 'invalid' | 'negative' | null => {
  if (!n.every(isFiniteNumber)) return 'invalid';
  if (n.some((x) => x < 0)) return 'negative';
  return null;
};
const done = (n: number): CalcResult<number> => (Number.isFinite(n) ? ok(n) : fail('range'));

/** X'in %Y'si: sonuç = taban × yüzde ÷ 100. */
export function percentOf(percent: number, base: number): CalcResult<number> {
  const e = bad(percent, base);
  return e ? fail(e) : done((base * percent) / 100);
}

/** A, B'nin yüzde kaçı: sonuç = parça ÷ bütün × 100. Bütün sıfır olamaz. */
export function whatPercent(part: number, whole: number): CalcResult<number> {
  const e = bad(part, whole);
  if (e) return fail(e);
  if (whole === 0) return fail('zero');
  return done((part / whole) * 100);
}

export interface PercentChange {
  /** yeni − eski (azalışta negatif) */
  change: number;
  /** (yeni − eski) ÷ eski × 100 (azalışta negatif) */
  percent: number;
}

/** Yüzde değişim: farkın eski değere oranı. Eski değer sıfır olamaz. */
export function percentChange(from: number, to: number): CalcResult<PercentChange> {
  const e = bad(from, to);
  if (e) return fail(e);
  if (from === 0) return fail('zero');
  const change = to - from;
  const percent = (change / from) * 100;
  return Number.isFinite(percent) ? ok({ change, percent }) : fail('range');
}

export interface Adjusted {
  /** Eklenen veya çıkarılan miktar (her zaman pozitif) */
  amount: number;
  result: number;
}

/** Bir değere yüzde ekler (KDV, zam) veya yüzde çıkarır (indirim). Çıkarmada yüzde en çok 100 olabilir. */
export function adjustByPercent(value: number, percent: number, mode: 'increase' | 'decrease'): CalcResult<Adjusted> {
  const e = bad(value, percent);
  if (e) return fail(e);
  if (mode === 'decrease' && percent > 100) return fail('range');
  const amount = (value * percent) / 100;
  const result = mode === 'increase' ? value + amount : value - amount;
  return Number.isFinite(result) ? ok({ amount, result }) : fail('range');
}
