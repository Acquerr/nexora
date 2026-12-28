import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/**
 * Takvim tarihi hesapları (Gregoryen takvim, öngörülü/proleptic: yıl 1–9999). Saat dilimi ve yaz saati yoktur;
 * yalnızca takvim günleri sayılır.
 *
 * Kurallar (bu aracın tanımı):
 * - Artık yıl: 4'e bölünür, ancak 100'e bölünüyorsa 400'e de bölünmelidir.
 * - Ay ekleme/çıkarma: gün, hedef ayda yoksa ayın son gününe indirilir (31 Ocak + 1 ay = 28/29 Şubat).
 * - Yıl ekleme/çıkarma, 12 ay eklemeyle aynıdır (29 Şubat + 1 yıl = 28 Şubat).
 */

export interface CivilDate { y: number; m: number; d: number }

export const MIN_YEAR = 1;
export const MAX_YEAR = 9999;

export const isLeapYear = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const daysInMonth = (y: number, m: number): number => (m === 2 && isLeapYear(y) ? 29 : MONTH_DAYS[m - 1]);

const inRange = (y: number): boolean => y >= MIN_YEAR && y <= MAX_YEAR;

export function isValidDate(y: number, m: number, d: number): boolean {
  return [y, m, d].every(Number.isInteger) && inRange(y) && m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
}

/** "YYYY-MM-DD" biçimini çözer (tarayıcının date alanı bu biçimi verir). */
export function parseIsoDate(s: string): CalcResult<CivilDate> {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return fail('invalid');
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return isValidDate(y, mo, d) ? ok({ y, m: mo, d }) : fail('invalid');
}

export const formatIsoDate = ({ y, m, d }: CivilDate): string =>
  `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** 1970-01-01'den beri gün sayısı (Howard Hinnant'ın days_from_civil algoritması). */
export function toDays({ y, m, d }: CivilDate): number {
  const yy = m <= 2 ? y - 1 : y;
  const era = Math.floor(yy / 400);
  const yoe = yy - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

export function fromDays(n: number): CivilDate {
  const z = n + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp + (mp < 10 ? 3 : -9);
  return { y: yoe + era * 400 + (m <= 2 ? 1 : 0), m, d };
}

/** 0 = Pazar … 6 = Cumartesi. (1970-01-01 Perşembe'ydi.) */
export const weekday = (date: CivilDate): number => (((toDays(date) + 4) % 7) + 7) % 7;

const cmp = (a: CivilDate, b: CivilDate): number => toDays(a) - toDays(b);

/** Ay ekler/çıkarır; gün hedef ayda yoksa ayın son gününe iner. Yıl aralığı dışına çıkarsa 'range'. */
export function addMonths(date: CivilDate, months: number): CalcResult<CivilDate> {
  if (!Number.isInteger(months)) return fail('invalid');
  const total = date.y * 12 + (date.m - 1) + months;
  const y = Math.floor(total / 12);
  const m = (((total % 12) + 12) % 12) + 1;
  if (!inRange(y)) return fail('range');
  return ok({ y, m, d: Math.min(date.d, daysInMonth(y, m)) });
}

export function addDays(date: CivilDate, days: number): CalcResult<CivilDate> {
  if (!Number.isInteger(days)) return fail('invalid');
  const r = fromDays(toDays(date) + days);
  return inRange(r.y) ? ok(r) : fail('range');
}

export interface DateDifference {
  /** Başlangıç bitişten sonraysa true; fark yine pozitif verilir. */
  reversed: boolean;
  totalDays: number;
  weeks: number;
  /** Tam haftalardan artan gün (0–6) */
  remainderDays: number;
  years: number;
  months: number;
  days: number;
}

/** İki tarih arasındaki fark: toplam gün, hafta + gün ve yıl + ay + gün. Başlangıç gününü saymaz (bitiş − başlangıç). */
export function dateDifference(a: CivilDate, b: CivilDate): CalcResult<DateDifference> {
  const reversed = cmp(a, b) > 0;
  const [from, to] = reversed ? [b, a] : [a, b];
  const totalDays = toDays(to) - toDays(from);

  let months = (to.y - from.y) * 12 + (to.m - from.m);
  let anchor = addMonths(from, months);
  if (anchor.ok && cmp(anchor.value, to) > 0) {
    months -= 1;
    anchor = addMonths(from, months);
  }
  if (!anchor.ok) return fail('range');
  const days = toDays(to) - toDays(anchor.value);
  return ok({
    reversed,
    totalDays,
    weeks: Math.floor(totalDays / 7),
    remainderDays: totalDays % 7,
    years: Math.floor(months / 12),
    months: months % 12,
    days,
  });
}

export type ShiftUnit = 'day' | 'week' | 'month' | 'year';

/** Bir tarihe gün, hafta, ay veya yıl ekler ya da çıkarır. Miktar negatif olmayan tam sayıdır. */
export function shiftDate(date: CivilDate, amount: number, unit: ShiftUnit, op: 'add' | 'subtract'): CalcResult<CivilDate> {
  if (!isFiniteNumber(amount) || !Number.isInteger(amount)) return fail('invalid');
  if (amount < 0) return fail('negative');
  const n = op === 'add' ? amount : -amount;
  switch (unit) {
    case 'day': return addDays(date, n);
    case 'week': return addDays(date, n * 7);
    case 'month': return addMonths(date, n);
    case 'year': return addMonths(date, n * 12);
  }
}

export interface Age {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  /** Bir sonraki doğum günü (hesap tarihi doğum günüyse hesap tarihinin kendisi). */
  nextBirthday: CivilDate;
  daysToNextBirthday: number;
}

/**
 * Doğum tarihinden hesap tarihine yaş. Doğum tarihi hesap tarihinden sonra olamaz.
 * 29 Şubat doğumlular için artık olmayan yıllarda doğum günü 28 Şubat sayılır.
 */
export function ageOn(birth: CivilDate, on: CivilDate): CalcResult<Age> {
  if (cmp(birth, on) > 0) return fail('negative');
  const diff = dateDifference(birth, on);
  if (!diff.ok) return diff;

  const birthdayIn = (year: number): CivilDate => ({ y: year, m: birth.m, d: Math.min(birth.d, daysInMonth(year, birth.m)) });
  let next = birthdayIn(on.y);
  if (cmp(next, on) < 0) {
    if (on.y + 1 > MAX_YEAR) return fail('range');
    next = birthdayIn(on.y + 1);
  }
  return ok({
    years: diff.value.years,
    months: diff.value.months,
    days: diff.value.days,
    totalDays: diff.value.totalDays,
    nextBirthday: next,
    daysToNextBirthday: toDays(next) - toDays(on),
  });
}
