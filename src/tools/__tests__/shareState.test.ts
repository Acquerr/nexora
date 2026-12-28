import { describe, expect, it } from 'vitest';
import { buildResultText, decodeState, encodeState, isSafeValue } from '../shareState';

describe('encodeState / decodeState', () => {
  it('gidiş-dönüş: sayılar, virgül, boşluk, boş değer', () => {
    const s = { 'dt-size': '1,5', 'dt-speed': '1 000', 'ol-I': '', 'dt-unit': 'GB' };
    expect(decodeState(encodeState(s))).toEqual(s);
  });
  it('başındaki # atılır', () => expect(decodeState('#a=1&b=2')).toEqual({ a: '1', b: '2' }));
  it('özel karakterler kodlanır ve geri gelir', () => {
    const s = { x: '<img src=x onerror=alert(1)>&y=2' };
    expect(decodeState(encodeState(s))).toEqual(s);
  });
  it('geçersiz anahtarlar atlanır', () => {
    expect(encodeState({ 'a b': '1', ok: '2', '../x': '3' })).toBe('ok=2');
    expect(decodeState('a%20b=1&ok=2&%3Cscript%3E=3')).toEqual({ ok: '2' });
  });
  it('çapa (#main, #about) zararsız', () => expect(decodeState('#main')).toEqual({ main: '' }));
  it('çok uzun değer atılır', () => expect(decodeState(`#a=${'x'.repeat(65)}&b=1`)).toEqual({ b: '1' }));
  it('bozuk kodlama hata vermez', () => expect(() => decodeState('#a=%E0%A4%A')).not.toThrow());
  it('boş hash boş nesne', () => expect(decodeState('')).toEqual({}));
});

describe('isSafeValue', () => {
  it('sayı alanı: sayısal karakterler geçer', () => {
    for (const v of ['', '100', '1,5', '1.234,56', '-3', '1e3', ' 1 000 ']) expect(isSafeValue('number', v)).toBe(true);
  });
  it('sayı alanı: harf, etiket, tırnak reddedilir', () => {
    for (const v of ['abc', '<script>', '1;2', '"x"', "1'2", 'javascript:1']) expect(isSafeValue('number', v)).toBe(false);
  });
  it('sayı alanı: 30 karakterden uzun reddedilir', () => expect(isSafeValue('number', '1'.repeat(31))).toBe(false));
  it('saat alanı', () => {
    expect(isSafeValue('time', '22:00')).toBe(true);
    expect(isSafeValue('time', '06:30:15')).toBe(true);
    expect(isSafeValue('time', '25')).toBe(false);
    expect(isSafeValue('time', '<b>')).toBe(false);
  });
  it('tarih alanı', () => {
    expect(isSafeValue('date', '2026-12-25')).toBe(true);
    expect(isSafeValue('date', '')).toBe(false);
    expect(isSafeValue('date', '25.12.2026')).toBe(false);
    expect(isSafeValue('date', '2026-12-25<b>')).toBe(false);
  });
  it('seçim alanı yalnızca var olan seçeneği kabul eder', () => {
    expect(isSafeValue('select', 'GB', ['MB', 'GB'])).toBe(true);
    expect(isSafeValue('select', 'EVIL', ['MB', 'GB'])).toBe(false);
    expect(isSafeValue('select', 'GB')).toBe(false);
  });
});

describe('buildResultText', () => {
  it('başlık, bloklar ve bağlantı', () => {
    const t = buildResultText({ title: 'İndirme süresi hesaplayıcı', url: 'https://x.org/a/#s=1', blocks: ['Tahmini süre\n1 sa 6 dk', 'Toplam saniye: 4.000'] });
    expect(t).toBe('Nexora – İndirme süresi hesaplayıcı\n\nTahmini süre\n1 sa 6 dk\n\nToplam saniye: 4.000\n\nhttps://x.org/a/#s=1');
  });
  it('boş blokları atlar ve fazla satır sonlarını sadeleştirir', () => {
    const t = buildResultText({ title: 'T', url: 'u', blocks: ['', 'a\n\n\n\nb', '  '] });
    expect(t).toBe('Nexora – T\n\na\n\nb\n\nu');
  });
});
