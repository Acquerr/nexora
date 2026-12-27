import { describe, expect, it } from 'vitest';
import { adjustByPercent, percentChange, percentOf, whatPercent } from '../percent';

const v = <T>(r: { ok: boolean; value?: T }) => (r.ok ? r.value : undefined);

describe('percentOf', () => {
  it('80’in %20’si = 16 (OpenStax bahşiş örneği)', () => expect(v(percentOf(20, 80))).toBeCloseTo(16, 10));
  it('%0 ve %100', () => {
    expect(v(percentOf(0, 80))).toBe(0);
    expect(v(percentOf(100, 80))).toBe(80);
  });
  it('%100’ü aşabilir', () => expect(v(percentOf(250, 40))).toBe(100));
  it('negatif ve geçersiz', () => {
    expect(percentOf(-1, 5)).toEqual({ ok: false, error: 'negative' });
    expect(percentOf(5, -1)).toEqual({ ok: false, error: 'negative' });
    expect(percentOf(NaN, 5)).toEqual({ ok: false, error: 'invalid' });
  });
  it('taşma', () => expect(percentOf(Number.MAX_VALUE, Number.MAX_VALUE)).toEqual({ ok: false, error: 'range' }));
});

describe('whatPercent', () => {
  it('70 / 190 ≈ %36,84 (OpenStax kalori örneği)', () => expect(v(whatPercent(70, 190))).toBeCloseTo(36.842105, 5));
  it('bütünden büyük parça %100’ü aşar', () => expect(v(whatPercent(150, 100))).toBe(150));
  it('0 parça', () => expect(v(whatPercent(0, 5))).toBe(0));
  it('bütün sıfır olamaz', () => expect(whatPercent(5, 0)).toEqual({ ok: false, error: 'zero' }));
  it('negatif', () => expect(whatPercent(-1, 5)).toEqual({ ok: false, error: 'negative' }));
});

describe('percentChange', () => {
  it('26 → 36: %38,46 artış (OpenStax ücret örneği)', () => {
    const r = percentChange(26, 36);
    expect(r.ok && r.value.change).toBe(10);
    expect(r.ok && r.value.percent).toBeCloseTo(38.461538, 5);
  });
  it('42000 → 37800: %10 azalış', () => {
    const r = percentChange(42000, 37800);
    expect(r.ok && r.value.percent).toBeCloseTo(-10, 10);
    expect(r.ok && r.value.change).toBe(-4200);
  });
  it('3,71 → 3,64: yaklaşık −%1,89', () => expect((percentChange(3.71, 3.64) as { value: { percent: number } }).value.percent).toBeCloseTo(-1.8868, 3));
  it('aynı değer %0', () => expect((percentChange(5, 5) as { value: { percent: number } }).value.percent).toBe(0));
  it('yeni değer 0 → −%100', () => expect((percentChange(5, 0) as { value: { percent: number } }).value.percent).toBe(-100));
  it('eski değer sıfır olamaz', () => expect(percentChange(0, 5)).toEqual({ ok: false, error: 'zero' }));
  it('negatif', () => expect(percentChange(-1, 5)).toEqual({ ok: false, error: 'negative' }));
});

describe('adjustByPercent', () => {
  it('200’e %15 ekle = 230', () => {
    const r = adjustByPercent(200, 15, 'increase');
    expect(r.ok && r.value.result).toBeCloseTo(230, 10);
    expect(r.ok && r.value.amount).toBeCloseTo(30, 10);
  });
  it('200’den %15 çıkar = 170 (indirim)', () => {
    const r = adjustByPercent(200, 15, 'decrease');
    expect(r.ok && r.value.result).toBeCloseTo(170, 10);
    expect(r.ok && r.value.amount).toBeCloseTo(30, 10);
  });
  it('%100 indirim 0 yapar', () => expect((adjustByPercent(80, 100, 'decrease') as { value: { result: number } }).value.result).toBe(0));
  it('%100’den fazla indirim olmaz', () => expect(adjustByPercent(80, 101, 'decrease')).toEqual({ ok: false, error: 'range' }));
  it('%100’den fazla artış olur', () => expect((adjustByPercent(50, 200, 'increase') as { value: { result: number } }).value.result).toBe(150));
  it('negatif', () => expect(adjustByPercent(-5, 10, 'increase')).toEqual({ ok: false, error: 'negative' }));
  it('artış ve azalış aynı yüzdeyle başa dönmez (%10 ekle, %10 çıkar)', () => {
    const up = adjustByPercent(100, 10, 'increase');
    const down = up.ok ? adjustByPercent(up.value.result, 10, 'decrease') : up;
    expect(down.ok && down.value.result).toBeCloseTo(99, 10);
  });
});
