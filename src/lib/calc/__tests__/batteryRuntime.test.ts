import { describe, expect, it } from 'vitest';
import { batteryRuntime } from '../batteryRuntime';

describe('batteryRuntime', () => {
  it('20000 mAh, 3,7 V = 74 Wh; 10 W ile 7,4 saat', () => {
    const r = batteryRuntime({ capacity: 20000, unit: 'mAh', voltage: 3.7, loadW: 10 });
    expect(r.ok && r.value.energyWh).toBeCloseTo(74, 10);
    expect(r.ok && r.value.hours).toBeCloseTo(7.4, 10);
  });
  it('%80 verimlilik: 74 Wh → 59,2 Wh, 5,92 saat', () => {
    const r = batteryRuntime({ capacity: 20000, unit: 'mAh', voltage: 3.7, loadW: 10, efficiencyPercent: 80 });
    expect(r.ok && r.value.usableWh).toBeCloseTo(59.2, 10);
    expect(r.ok && r.value.hours).toBeCloseTo(5.92, 10);
  });
  it('Ah birimi: 2 Ah × 12 V = 24 Wh', () => {
    const r = batteryRuntime({ capacity: 2, unit: 'Ah', voltage: 12, loadW: 12 });
    expect(r.ok && r.value.energyWh).toBe(24);
    expect(r.ok && r.value.hours).toBe(2);
  });
  it('Wh birimi gerilim istemez', () => {
    const r = batteryRuntime({ capacity: 50, unit: 'Wh', loadW: 25 });
    expect(r.ok && r.value.hours).toBe(2);
  });
  it('565 mAh × 18 V = 10,17 Wh; 10 W ile ≈ 1,017 saat', () => {
    const r = batteryRuntime({ capacity: 565, unit: 'mAh', voltage: 18, loadW: 10 });
    expect(r.ok && r.value.hours).toBeCloseTo(1.017, 3);
  });
  it('sıfır kapasite → 0 saat', () => {
    const r = batteryRuntime({ capacity: 0, unit: 'Wh', loadW: 5 });
    expect(r.ok && r.value.hours).toBe(0);
  });
  it('güç 0 → zero', () => expect(batteryRuntime({ capacity: 1, unit: 'Wh', loadW: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif güç → negative', () => expect(batteryRuntime({ capacity: 1, unit: 'Wh', loadW: -1 })).toEqual({ ok: false, error: 'negative' }));
  it('negatif kapasite → negative', () => expect(batteryRuntime({ capacity: -1, unit: 'Wh', loadW: 1 })).toEqual({ ok: false, error: 'negative' }));
  it('mAh için gerilim yok → invalid', () => expect(batteryRuntime({ capacity: 1000, unit: 'mAh', loadW: 1 })).toEqual({ ok: false, error: 'invalid' }));
  it('gerilim 0 → zero', () => expect(batteryRuntime({ capacity: 1000, unit: 'mAh', voltage: 0, loadW: 1 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif gerilim → negative', () => expect(batteryRuntime({ capacity: 1000, unit: 'mAh', voltage: -3, loadW: 1 })).toEqual({ ok: false, error: 'negative' }));
  it('verimlilik aralık dışı → range', () => {
    expect(batteryRuntime({ capacity: 1, unit: 'Wh', loadW: 1, efficiencyPercent: 0 })).toEqual({ ok: false, error: 'range' });
    expect(batteryRuntime({ capacity: 1, unit: 'Wh', loadW: 1, efficiencyPercent: 101 })).toEqual({ ok: false, error: 'range' });
  });
  it('NaN → invalid', () => expect(batteryRuntime({ capacity: NaN, unit: 'Wh', loadW: 1 })).toEqual({ ok: false, error: 'invalid' }));
});
