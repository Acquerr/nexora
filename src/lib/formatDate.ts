import type { Lang } from '../i18n/utils';
import { formatIsoDate, type CivilDate } from './calc/dateCalc';

/** "25 Aralık 2026 Cuma" / "Friday, December 25, 2026". UTC kullanılır; saat dilimi kayması olmaz. */
export function formatDateLong(date: CivilDate, lang: Lang): string {
  const dt = new Date(`${formatIsoDate(date)}T00:00:00Z`);
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { dateStyle: 'full', timeZone: 'UTC' }).format(dt);
}

export interface YmdLabels { y: string; m: string; d: string }

/** "36 yıl 7 ay 10 gün"; sıfır olan parçalar atlanır, hepsi sıfırsa "0 gün". */
export function formatYmd(v: { years: number; months: number; days: number }, labels: YmdLabels): string {
  const parts: string[] = [];
  if (v.years) parts.push(`${v.years} ${labels.y}`);
  if (v.months) parts.push(`${v.months} ${labels.m}`);
  if (v.days || parts.length === 0) parts.push(`${v.days} ${labels.d}`);
  return parts.join(' ');
}
