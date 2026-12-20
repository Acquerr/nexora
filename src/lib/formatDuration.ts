import { splitDuration } from './calc/downloadTime';

export interface DurationLabels { d: string; h: string; m: string; s: string; lessThanSecond: string }

/** Örn. "1 sa 6 dk 40 sn". Sıfır olan üst birimler atlanır; 1 saniyeden kısa süre için özel metin. */
export function formatDuration(totalSeconds: number, labels: DurationLabels, groupDays = (n: number) => String(n)): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '–';
  if (totalSeconds > 0 && totalSeconds < 0.5) return labels.lessThanSecond;
  const { days, hours, minutes, seconds } = splitDuration(totalSeconds);
  const parts: string[] = [];
  if (days) parts.push(`${groupDays(days)} ${labels.d}`);
  if (hours) parts.push(`${hours} ${labels.h}`);
  if (minutes) parts.push(`${minutes} ${labels.m}`);
  if (seconds || parts.length === 0) parts.push(`${seconds} ${labels.s}`);
  return parts.join(' ');
}
