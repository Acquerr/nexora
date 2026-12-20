import { describe, expect, it } from 'vitest';
import { formatInteger, formatMoney, formatNumber } from '../formatNumber';

describe('formatNumber', () => {
  it('sıfır', () => expect(formatNumber(0, 'tr')).toBe('0'));
  it('tr: ondalık virgül', () => expect(formatNumber(1.5, 'tr')).toBe('1,5'));
  it('en: ondalık nokta', () => expect(formatNumber(1.5, 'en')).toBe('1.5'));
  it('7 anlamlı basamak', () => expect(formatNumber(238.4185791015625, 'en')).toBe('238.4186'));
  it('binlik ayırıcı', () => expect(formatNumber(1000, 'en')).toBe('1,000'));
  it('çok büyük: bilimsel', () => expect(formatNumber(8e15, 'en')).toBe('8 × 10¹⁵'));
  it('çok küçük: bilimsel', () => expect(formatNumber(0.00001234, 'en')).toBe('1.234 × 10⁻⁵'));
  it('sonlu olmayan', () => expect(formatNumber(NaN, 'en')).toBe('–'));
});

describe('formatMoney', () => {
  it('2 ondalık, en', () => expect(formatMoney(1234.5, 'en')).toBe('1,234.50'));
  it('2 ondalık, tr', () => expect(formatMoney(1234.5, 'tr')).toBe('1.234,50'));
});

describe('formatInteger', () => {
  it('büyük tam sayı eksiksiz', () => expect(formatInteger(123456789012, 'en')).toBe('123,456,789,012'));
  it('tr binlik nokta', () => expect(formatInteger(1234567, 'tr')).toBe('1.234.567'));
  it('güvenli aralık dışı bilimsel', () => expect(formatInteger(1e20, 'en')).toBe('1 × 10²⁰'));
  it('sonlu olmayan', () => expect(formatInteger(Infinity, 'en')).toBe('–'));
});
