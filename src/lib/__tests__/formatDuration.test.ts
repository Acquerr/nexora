import { describe, expect, it } from 'vitest';
import { formatDuration } from '../formatDuration';

const L = { d: 'gün', h: 'sa', m: 'dk', s: 'sn', lessThanSecond: '< 1 sn' };

describe('formatDuration', () => {
  it('4000 sn = 1 sa 6 dk 40 sn', () => expect(formatDuration(4000, L)).toBe('1 sa 6 dk 40 sn'));
  it('sıfır üst birimler atlanır', () => expect(formatDuration(3600, L)).toBe('1 sa'));
  it('gün içerir', () => expect(formatDuration(90061, L)).toBe('1 gün 1 sa 1 dk 1 sn'));
  it('0 sn', () => expect(formatDuration(0, L)).toBe('0 sn'));
  it('1 saniyeden kısa', () => expect(formatDuration(0.2, L)).toBe('< 1 sn'));
  it('0,5 sn yuvarlanınca 1 sn', () => expect(formatDuration(0.6, L)).toBe('1 sn'));
  it('geçersiz', () => expect(formatDuration(NaN, L)).toBe('–'));
});
