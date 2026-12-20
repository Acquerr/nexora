import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export interface DurationParts { days: number; hours: number; minutes: number; seconds: number }

export const SECONDS_PER_DAY = 86400;

/** Parçalı süreyi saniyeye çevirir. Parçalar negatif olamaz. */
export function durationToSeconds(d: DurationParts): CalcResult<number> {
  const parts = [d.days, d.hours, d.minutes, d.seconds];
  if (!parts.every(isFiniteNumber)) return fail('invalid');
  if (parts.some((n) => n < 0)) return fail('negative');
  const total = d.days * 86400 + d.hours * 3600 + d.minutes * 60 + d.seconds;
  return Number.isFinite(total) ? ok(total) : fail('range');
}

/** Süre toplama veya çıkarma. Çıkarmada sonuç negatif olursa 'negative'. */
export function addOrSubtract(a: DurationParts, b: DurationParts, op: 'add' | 'subtract'): CalcResult<number> {
  const x = durationToSeconds(a);
  if (!x.ok) return x;
  const y = durationToSeconds(b);
  if (!y.ok) return y;
  const total = op === 'add' ? x.value + y.value : x.value - y.value;
  if (total < 0) return fail('negative');
  return Number.isFinite(total) ? ok(total) : fail('range');
}

/** "HH:MM" veya "HH:MM:SS" metnini gün başlangıcından itibaren saniyeye çevirir. */
export function parseClock(text: string): CalcResult<number> {
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(text.trim());
  if (!m) return fail('invalid');
  const h = Number(m[1]), min = Number(m[2]), s = m[3] === undefined ? 0 : Number(m[3]);
  if (h > 23 || min > 59 || s > 59) return fail('range');
  return ok(h * 3600 + min * 60 + s);
}

/**
 * İki saat arasındaki süre. Bitiş başlangıçtan önceyse bitişin ertesi gün olduğu varsayılır
 * (gece yarısını geçen vardiya). Aynı saat → 0 sn (24 saat değil).
 */
export function clockDifference(start: string, end: string): CalcResult<number> {
  const s = parseClock(start);
  if (!s.ok) return s;
  const e = parseClock(end);
  if (!e.ok) return e;
  return ok(e.value >= s.value ? e.value - s.value : e.value + SECONDS_PER_DAY - s.value);
}
