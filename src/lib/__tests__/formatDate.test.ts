import { describe, expect, it } from 'vitest';
import { formatDateLong, formatYmd } from '../formatDate';

describe('formatDateLong', () => {
  it('tr: gün adıyla', () => expect(formatDateLong({ y: 2026, m: 12, d: 25 }, 'tr')).toBe('25 Aralık 2026 Cuma'));
  it('en: gün adıyla', () => expect(formatDateLong({ y: 2026, m: 12, d: 25 }, 'en')).toBe('Friday, December 25, 2026'));
  it('artık gün', () => expect(formatDateLong({ y: 2024, m: 2, d: 29 }, 'tr')).toBe('29 Şubat 2024 Perşembe'));
});

describe('formatYmd', () => {
  const L = { y: 'yıl', m: 'ay', d: 'gün' };
  it('hepsi', () => expect(formatYmd({ years: 36, months: 7, days: 10 }, L)).toBe('36 yıl 7 ay 10 gün'));
  it('sıfır parçalar atlanır', () => expect(formatYmd({ years: 1, months: 0, days: 0 }, L)).toBe('1 yıl'));
  it('hepsi sıfır', () => expect(formatYmd({ years: 0, months: 0, days: 0 }, L)).toBe('0 gün'));
  it('yalnız gün', () => expect(formatYmd({ years: 0, months: 0, days: 5 }, L)).toBe('5 gün'));
});
