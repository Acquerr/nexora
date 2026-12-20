import { describe, expect, it } from 'vitest';
import { electricityCost } from '../electricityCost';

describe('electricityCost', () => {
  it('100 W × 10 sa = 1 kWh/gün', () => {
    const r = electricityCost({ powerW: 100, hoursPerDay: 10, pricePerKwh: 2 });
    expect(r.ok && r.value.kwhPerDay).toBeCloseTo(1, 10);
    expect(r.ok && r.value.costPerDay).toBeCloseTo(2, 10);
    expect(r.ok && r.value.kwhPerMonth).toBeCloseTo(30, 10);
    expect(r.ok && r.value.costPerYear).toBeCloseTo(730, 8);
  });
  it('2000 W × 0,5 sa × 3 birim = 3 birim/gün', () => {
    const r = electricityCost({ powerW: 2000, hoursPerDay: 0.5, pricePerKwh: 3 });
    expect(r.ok && r.value.costPerDay).toBeCloseTo(3, 10);
  });
  it('sıfır güç sıfır maliyet', () => {
    const r = electricityCost({ powerW: 0, hoursPerDay: 5, pricePerKwh: 3 });
    expect(r.ok && r.value.costPerYear).toBe(0);
  });
  it('24 saatten fazla → range', () => expect(electricityCost({ powerW: 10, hoursPerDay: 25, pricePerKwh: 1 })).toEqual({ ok: false, error: 'range' }));
  it('negatif girdi → negative', () => {
    expect(electricityCost({ powerW: -1, hoursPerDay: 1, pricePerKwh: 1 })).toEqual({ ok: false, error: 'negative' });
    expect(electricityCost({ powerW: 1, hoursPerDay: 1, pricePerKwh: -1 })).toEqual({ ok: false, error: 'negative' });
  });
  it('NaN → invalid', () => expect(electricityCost({ powerW: NaN, hoursPerDay: 1, pricePerKwh: 1 })).toEqual({ ok: false, error: 'invalid' }));
  it('taşma → range', () => expect(electricityCost({ powerW: Number.MAX_VALUE, hoursPerDay: 24, pricePerKwh: 1 })).toEqual({ ok: false, error: 'range' }));
});
