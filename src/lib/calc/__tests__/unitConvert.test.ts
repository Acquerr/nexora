import { describe, expect, it } from 'vitest';
import { convertToAll, convertUnit, unitsOf } from '../unitConvert';

const c = (cat: 'length' | 'mass' | 'temperature', val: number, from: string, to: string) => {
  const r = convertUnit(cat, val, from, to);
  return r.ok ? r.value : NaN;
};

describe('uzunluk (tam tanımlar)', () => {
  it('1 in = 25,4 mm', () => expect(c('length', 1, 'in', 'mm')).toBeCloseTo(25.4, 10));
  it('1 ft = 30,48 cm', () => expect(c('length', 1, 'ft', 'cm')).toBeCloseTo(30.48, 10));
  it('1 yd = 0,9144 m', () => expect(c('length', 1, 'yd', 'm')).toBeCloseTo(0.9144, 10));
  it('1 mi = 1,609344 km', () => expect(c('length', 1, 'mi', 'km')).toBeCloseTo(1.609344, 10));
  it('1 mi = 5280 ft = 1760 yd', () => {
    expect(c('length', 1, 'mi', 'ft')).toBeCloseTo(5280, 8);
    expect(c('length', 1, 'mi', 'yd')).toBeCloseTo(1760, 8);
  });
  it('1 ft = 12 in', () => expect(c('length', 1, 'ft', 'in')).toBeCloseTo(12, 10));
  it('100 cm = 1 m, 1 km = 1000 m', () => {
    expect(c('length', 100, 'cm', 'm')).toBeCloseTo(1, 12);
    expect(c('length', 1, 'km', 'm')).toBe(1000);
  });
  it('aynı birim değeri korur', () => expect(c('length', 12.5, 'ft', 'ft')).toBeCloseTo(12.5, 10));
  it('sıfır geçerli', () => expect(c('length', 0, 'km', 'mi')).toBe(0));
  it('negatif reddedilir', () => expect(convertUnit('length', -1, 'm', 'km')).toEqual({ ok: false, error: 'negative' }));
});

describe('kütle (tam tanımlar)', () => {
  it('1 lb = 453,59237 g', () => expect(c('mass', 1, 'lb', 'g')).toBeCloseTo(453.59237, 8));
  it('1 oz = 28,349523125 g', () => expect(c('mass', 1, 'oz', 'g')).toBeCloseTo(28.349523125, 9));
  it('1 lb = 16 oz', () => expect(c('mass', 1, 'lb', 'oz')).toBeCloseTo(16, 10));
  it('1 kg ≈ 2,2046226 lb', () => expect(c('mass', 1, 'kg', 'lb')).toBeCloseTo(2.2046226, 6));
  it('1 t = 1000 kg, 1 g = 1000 mg', () => {
    expect(c('mass', 1, 't', 'kg')).toBe(1000);
    expect(c('mass', 1, 'g', 'mg')).toBeCloseTo(1000, 9);
  });
  it('negatif reddedilir', () => expect(convertUnit('mass', -1, 'kg', 'g')).toEqual({ ok: false, error: 'negative' }));
});

describe('sıcaklık', () => {
  it('100 °C = 212 °F = 373,15 K', () => {
    expect(c('temperature', 100, 'C', 'F')).toBeCloseTo(212, 10);
    expect(c('temperature', 100, 'C', 'K')).toBeCloseTo(373.15, 10);
  });
  it('0 °C = 32 °F = 273,15 K', () => {
    expect(c('temperature', 0, 'C', 'F')).toBe(32);
    expect(c('temperature', 0, 'C', 'K')).toBe(273.15);
  });
  it('−40 °C = −40 °F', () => expect(c('temperature', -40, 'C', 'F')).toBeCloseTo(-40, 10));
  it('98,6 °F ≈ 37 °C ≈ 310,15 K', () => {
    expect(c('temperature', 98.6, 'F', 'C')).toBeCloseTo(37, 9);
    expect(c('temperature', 98.6, 'F', 'K')).toBeCloseTo(310.15, 9);
  });
  it('mutlak sıfır: 0 K = −273,15 °C = −459,67 °F', () => {
    expect(c('temperature', 0, 'K', 'C')).toBeCloseTo(-273.15, 10);
    expect(c('temperature', 0, 'K', 'F')).toBeCloseTo(-459.67, 9);
  });
  it('−459,67 °F geçerli (yuvarlama payı)', () => expect(convertUnit('temperature', -459.67, 'F', 'K').ok).toBe(true));
  it('mutlak sıfırın altı reddedilir', () => {
    expect(convertUnit('temperature', -273.16, 'C', 'K')).toEqual({ ok: false, error: 'range' });
    expect(convertUnit('temperature', -1, 'K', 'C')).toEqual({ ok: false, error: 'range' });
    expect(convertUnit('temperature', -460, 'F', 'C')).toEqual({ ok: false, error: 'range' });
  });
  it('gidiş-dönüş F → C → F', () => {
    const cc = c('temperature', 77, 'F', 'C');
    expect(c('temperature', cc, 'C', 'F')).toBeCloseTo(77, 10);
  });
});

describe('genel', () => {
  it('geçersiz birim ve sayı', () => {
    expect(convertUnit('length', 1, 'xx', 'm')).toEqual({ ok: false, error: 'invalid' });
    expect(convertUnit('length', NaN, 'm', 'km')).toEqual({ ok: false, error: 'invalid' });
    expect(convertUnit('length', 1, 'kg', 'm')).toEqual({ ok: false, error: 'invalid' });
  });
  it('taşma', () => expect(convertUnit('length', Number.MAX_VALUE, 'mi', 'mm')).toEqual({ ok: false, error: 'range' }));
  it('convertToAll tüm birimleri verir', () => {
    const r = convertToAll('length', 1, 'm');
    expect(r.ok && Object.keys(r.value)).toEqual(unitsOf('length').map((u) => u.id));
    expect(r.ok && r.value.cm).toBeCloseTo(100, 10);
  });
  it('convertToAll hata iletir', () => expect(convertToAll('mass', -5, 'kg')).toEqual({ ok: false, error: 'negative' }));
});
