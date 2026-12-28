import { describe, expect, it } from 'vitest';
import { convertToAll, convertUnit, unitsOf, type Category } from '../unitConvert';

const c = (cat: Category, val: number, from: string, to: string) => {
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

describe('alan (tam tanımlar)', () => {
  it('1 ha = 10 000 m²', () => expect(c('area', 1, 'ha', 'm2')).toBeCloseTo(10000, 8));
  it('1 km² = 100 ha', () => expect(c('area', 1, 'km2', 'ha')).toBeCloseTo(100, 8));
  it('1 ft² = 0,09290304 m²', () => expect(c('area', 1, 'ft2', 'm2')).toBeCloseTo(0.09290304, 12));
  it('1 acre = 4046,8564224 m²', () => expect(c('area', 1, 'acre', 'm2')).toBeCloseTo(4046.8564224, 7));
  it('1 acre = 43 560 ft²', () => expect(c('area', 1, 'acre', 'ft2')).toBeCloseTo(43560, 6));
  it('1 acre ≈ 0,4047 ha', () => expect(c('area', 1, 'acre', 'ha')).toBeCloseTo(0.40468564224, 10));
  it('1 m² = 10 000 cm²', () => expect(c('area', 1, 'm2', 'cm2')).toBeCloseTo(10000, 8));
  it('negatif reddedilir', () => expect(convertUnit('area', -1, 'm2', 'ha')).toEqual({ ok: false, error: 'negative' }));
});

describe('hacim (tam tanımlar)', () => {
  it('1 m³ = 1000 L = 10⁶ mL', () => {
    expect(c('volume', 1, 'm3', 'L')).toBeCloseTo(1000, 8);
    expect(c('volume', 1, 'm3', 'mL')).toBeCloseTo(1e6, 4);
  });
  it('1 ABD galonu = 3,785411784 L', () => expect(c('volume', 1, 'galUS', 'L')).toBeCloseTo(3.785411784, 9));
  it('1 İngiliz galonu = 4,54609 L', () => expect(c('volume', 1, 'galUK', 'L')).toBeCloseTo(4.54609, 9));
  it('1 İngiliz galonu ≈ 1,20095 ABD galonu', () => expect(c('volume', 1, 'galUK', 'galUS')).toBeCloseTo(1.200949926, 8));
  it('1 L = 1000 mL', () => expect(c('volume', 1, 'L', 'mL')).toBeCloseTo(1000, 9));
  it('negatif reddedilir', () => expect(convertUnit('volume', -1, 'L', 'mL')).toEqual({ ok: false, error: 'negative' }));
});

describe('hız (tam tanımlar)', () => {
  it('36 km/sa = 10 m/sn', () => expect(c('speed', 36, 'kmh', 'ms')).toBeCloseTo(10, 10));
  it('1 mph = 0,44704 m/sn = 1,609344 km/sa', () => {
    expect(c('speed', 1, 'mph', 'ms')).toBeCloseTo(0.44704, 12);
    expect(c('speed', 1, 'mph', 'kmh')).toBeCloseTo(1.609344, 9);
  });
  it('1 knot = 1,852 km/sa = 1852/3600 m/sn', () => {
    expect(c('speed', 1, 'kn', 'kmh')).toBeCloseTo(1.852, 9);
    expect(c('speed', 1, 'kn', 'ms')).toBeCloseTo(1852 / 3600, 12);
  });
  it('100 km/sa ≈ 62,1371 mph ≈ 53,9957 knot', () => {
    expect(c('speed', 100, 'kmh', 'mph')).toBeCloseTo(62.137119, 5);
    expect(c('speed', 100, 'kmh', 'kn')).toBeCloseTo(53.99568, 4);
  });
  it('negatif reddedilir', () => expect(convertUnit('speed', -1, 'kmh', 'mph')).toEqual({ ok: false, error: 'negative' }));
});

describe('geriye uyumluluk (eski kategoriler değişmedi)', () => {
  it('1 in = 25,4 mm, 1 lb = 453,59237 g, 100 °C = 212 °F', () => {
    expect(c('length', 1, 'in', 'mm')).toBeCloseTo(25.4, 10);
    expect(c('mass', 1, 'lb', 'g')).toBeCloseTo(453.59237, 8);
    expect(c('temperature', 100, 'C', 'F')).toBeCloseTo(212, 10);
  });
  it('kategori listesi sırası: önce eskiler', () => {
    expect(unitsOf('length').map((u) => u.id)).toEqual(['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi']);
    expect(unitsOf('mass').map((u) => u.id)).toEqual(['mg', 'g', 'kg', 't', 'oz', 'lb']);
    expect(unitsOf('temperature').map((u) => u.id)).toEqual(['C', 'F', 'K']);
  });
  it('yeni kategoriler tüm birimlere çevirir', () => {
    for (const cat of ['area', 'volume', 'speed'] as const) {
      const r = convertToAll(cat, 1, unitsOf(cat)[0].id);
      expect(r.ok && Object.keys(r.value)).toEqual(unitsOf(cat).map((u) => u.id));
    }
  });
});
