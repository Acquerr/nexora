import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { convertFuel } from '../lib/calc/fuelEconomy';
import { adjustByPercent, percentChange } from '../lib/calc/percent';

const guide = (id: string) => GUIDES.find((g) => g.id === id)!;
const text = (id: string, lang: 'tr' | 'en') => {
  const g = guide(id)[lang];
  return [g.lead, ...g.sections.flatMap((s) => [s.h, ...s.p, ...(s.list ?? [])])].join('\n');
};
const fuel = (v: number, a: Parameters<typeof convertFuel>[1], b: Parameters<typeof convertFuel>[2]) => {
  const r = convertFuel(v, a, b);
  return r.ok ? r.value : NaN;
};
const pc = (a: number, b: number) => {
  const r = percentChange(a, b);
  return r.ok ? r.value.percent : NaN;
};

describe('rehber: yüzde artış ile yüzde puan', () => {
  it('kayıtlı, ilgili araca bağlı ve iki dilde var', () => {
    const g = guide('percent-vs-points');
    expect(g.tr.tool).toBe('percent');
    expect(g.en.tool).toBe('percent');
  });
  it('örnek sayılar kodla doğrulanır (puan farkı ve yüzde değişim)', () => {
    expect(pc(20, 25)).toBeCloseTo(25, 10);
    expect(pc(4, 6)).toBeCloseTo(50, 10);
    expect(pc(60, 66)).toBeCloseTo(10, 10);
    expect(25 - 20).toBe(5);
    expect(6 - 4).toBe(2);
    expect(66 - 60).toBe(6);
    for (const lang of ['tr', 'en'] as const) {
      const t = text('percent-vs-points', lang);
      for (const s of ['2 ', '5 ', '6 ']) expect(t).toContain(s);
    }
    expect(text('percent-vs-points', 'tr')).toContain('%50 artış');
    expect(text('percent-vs-points', 'tr')).toContain('%25 artış');
    expect(text('percent-vs-points', 'tr')).toContain('%10 artış');
    expect(text('percent-vs-points', 'en')).toContain('a 50% increase');
    expect(text('percent-vs-points', 'en')).toContain('a 25% increase');
    expect(text('percent-vs-points', 'en')).toContain('a 10% increase');
  });
  it('ardışık yüzde örnekleri: 100 → 110 → 99 ve 100 → 80 → 96', () => {
    const up = adjustByPercent(100, 10, 'increase');
    const upDown = up.ok ? adjustByPercent(up.value.result, 10, 'decrease') : up;
    expect(up.ok && up.value.result).toBeCloseTo(110, 10);
    expect(upDown.ok && upDown.value.result).toBeCloseTo(99, 10);
    const down = adjustByPercent(100, 20, 'decrease');
    const downUp = down.ok ? adjustByPercent(down.value.result, 20, 'increase') : down;
    expect(down.ok && down.value.result).toBeCloseTo(80, 10);
    expect(downUp.ok && downUp.value.result).toBeCloseTo(96, 10);
    expect(text('percent-vs-points', 'tr')).toContain('100 → 110 → 99');
    expect(text('percent-vs-points', 'tr')).toContain('100 → 80 → 96');
    expect(text('percent-vs-points', 'en')).toContain('100 → 110 → 99');
    expect(text('percent-vs-points', 'en')).toContain('100 → 80 → 96');
  });
});

describe('rehber: mpg ve L/100 km', () => {
  it('kayıtlı ve araca bağlı', () => {
    expect(guide('mpg-vs-l100').tr.tool).toBe('fuelEconomy');
    expect(guide('mpg-vs-l100').en.tool).toBe('fuelEconomy');
  });
  it('formül katsayıları koddaki sabitlerle uyumlu', () => {
    expect(fuel(1, 'mpgUS', 'L100')).toBeCloseTo(235.2146, 4);
    expect(fuel(1, 'mpgUK', 'L100')).toBeCloseTo(282.4809, 4);
    expect(text('mpg-vs-l100', 'tr')).toContain('235,2146');
    expect(text('mpg-vs-l100', 'tr')).toContain('282,4809');
    expect(text('mpg-vs-l100', 'en')).toContain('235.2146');
    expect(text('mpg-vs-l100', 'en')).toContain('282.4809');
  });
  it('örnekler: 30 mpg ve 8 L/100 km', () => {
    expect(fuel(30, 'mpgUS', 'L100')).toBeCloseTo(7.84, 2);
    expect(fuel(30, 'mpgUK', 'L100')).toBeCloseTo(9.42, 2);
    expect(fuel(8, 'L100', 'mpgUS')).toBeCloseTo(29.4, 1);
    expect(fuel(8, 'L100', 'mpgUK')).toBeCloseTo(35.31, 2);
    expect(fuel(30, 'mpgUS', 'mpgUK')).toBeCloseTo(36.03, 2);
    const tr = text('mpg-vs-l100', 'tr'), en = text('mpg-vs-l100', 'en');
    for (const s of ['7,84', '9,42', '29,40', '35,31', '36,03']) expect(tr).toContain(s);
    for (const s of ['7.84', '9.42', '29.40', '35.31', '36.03']) expect(en).toContain(s);
  });
  it('doğrusal olmayan tasarruf: 10→20 mpg, 30→40 mpg', () => {
    const l = (m: number) => fuel(m, 'mpgUS', 'L100');
    expect(l(10)).toBeCloseTo(23.52, 2);
    expect(l(20)).toBeCloseTo(11.76, 2);
    expect(l(30)).toBeCloseTo(7.84, 2);
    expect(l(40)).toBeCloseTo(5.88, 2);
    expect(l(10) - l(20)).toBeCloseTo(11.76, 2);
    expect(l(30) - l(40)).toBeCloseTo(1.96, 2);
    const tr = text('mpg-vs-l100', 'tr'), en = text('mpg-vs-l100', 'en');
    for (const s of ['23,52', '11,76', '7,84', '5,88', '1,96']) expect(tr).toContain(s);
    for (const s of ['23.52', '11.76', '7.84', '5.88', '1.96']) expect(en).toContain(s);
  });
  it('sabitler rehberde kod değerleriyle aynı', () => {
    for (const s of ['3,785411784', '4,54609', '1,609344']) expect(text('mpg-vs-l100', 'tr')).toContain(s);
    for (const s of ['3.785411784', '4.54609', '1.609344']) expect(text('mpg-vs-l100', 'en')).toContain(s);
  });
});
