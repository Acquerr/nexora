import { describe, expect, it } from 'vitest';
import { convertFuel, convertFuelToAll, MILE_KM, UK_GALLON_L, US_GALLON_L } from '../fuelEconomy';

const f = (v: number, a: Parameters<typeof convertFuel>[1], b: Parameters<typeof convertFuel>[2]) => {
  const r = convertFuel(v, a, b);
  return r.ok ? r.value : NaN;
};

describe('sabitler (tam tanımlar)', () => {
  it('mil, ABD galonu ve İngiliz galonu', () => {
    expect(MILE_KM).toBe(1.609344);
    expect(US_GALLON_L).toBe(3.785411784);
    expect(UK_GALLON_L).toBe(4.54609);
  });
  it('ABD galonu = 231 in³ (in = 2,54 cm)', () => expect(231 * 2.54 ** 3 / 1000).toBeCloseTo(US_GALLON_L, 9));
});

describe('convertFuel', () => {
  it('30 mpg (ABD) ≈ 7,8405 L/100 km', () => expect(f(30, 'mpgUS', 'L100')).toBeCloseTo(7.840486, 5));
  it('30 mpg (İngiliz) ≈ 9,4160 L/100 km', () => expect(f(30, 'mpgUK', 'L100')).toBeCloseTo(9.416031, 5));
  it('8 L/100 km ≈ 29,40 mpg (ABD) ≈ 35,31 mpg (İngiliz)', () => {
    expect(f(8, 'L100', 'mpgUS')).toBeCloseTo(29.401823, 5);
    expect(f(8, 'L100', 'mpgUK')).toBeCloseTo(35.310117, 5);
  });
  it('10 km/L = 10 L/100 km', () => expect(f(10, 'kmL', 'L100')).toBeCloseTo(10, 10));
  it('5 L/100 km = 20 km/L', () => expect(f(5, 'L100', 'kmL')).toBeCloseTo(20, 10));
  it('İngiliz mpg, ABD mpg’den yaklaşık 1,2 kat büyüktür', () => expect(f(30, 'mpgUS', 'mpgUK')).toBeCloseTo(36.0285, 3));
  it('gidiş-dönüş', () => expect(f(f(42, 'mpgUS', 'kmL'), 'kmL', 'mpgUS')).toBeCloseTo(42, 9));
  it('aynı birim değeri korur', () => expect(f(6.5, 'L100', 'L100')).toBeCloseTo(6.5, 12));
  it('sıfır tanımsız', () => expect(convertFuel(0, 'L100', 'mpgUS')).toEqual({ ok: false, error: 'zero' }));
  it('negatif ve geçersiz', () => {
    expect(convertFuel(-1, 'L100', 'kmL')).toEqual({ ok: false, error: 'negative' });
    expect(convertFuel(NaN, 'L100', 'kmL')).toEqual({ ok: false, error: 'invalid' });
    // @ts-expect-error bilerek geçersiz birim
    expect(convertFuel(1, 'xx', 'kmL')).toEqual({ ok: false, error: 'invalid' });
  });
  it('çok küçük değer taşar', () => expect(convertFuel(Number.MIN_VALUE, 'L100', 'kmL')).toEqual({ ok: false, error: 'range' }));
  it('convertFuelToAll dört birimi verir', () => {
    const r = convertFuelToAll(7.84, 'L100');
    expect(r.ok && Object.keys(r.value).sort()).toEqual(['L100', 'kmL', 'mpgUK', 'mpgUS']);
  });
});
