import { describe, expect, it } from 'vitest';
import { solvePower } from '../power';

const close = (r: ReturnType<typeof solvePower>, v: number, i: number, rr: number, p: number) => {
  expect(r.ok).toBe(true);
  if (!r.ok) return;
  expect(r.value.V).toBeCloseTo(v, 10);
  expect(r.value.I).toBeCloseTo(i, 10);
  expect(r.value.R).toBeCloseTo(rr, 10);
  expect(r.value.P).toBeCloseTo(p, 10);
};

describe('solvePower — 12 V, 2 A, 6 Ω, 24 W devresi her çiftten çözülür', () => {
  it('V, I', () => close(solvePower({ V: 12, I: 2 }), 12, 2, 6, 24));
  it('V, R', () => close(solvePower({ V: 12, R: 6 }), 12, 2, 6, 24));
  it('V, P', () => close(solvePower({ V: 12, P: 24 }), 12, 2, 6, 24));
  it('I, R', () => close(solvePower({ I: 2, R: 6 }), 12, 2, 6, 24));
  it('I, P', () => close(solvePower({ I: 2, P: 24 }), 12, 2, 6, 24));
  it('R, P', () => close(solvePower({ R: 6, P: 24 }), 12, 2, 6, 24));
});

describe('solvePower — kenar durumlar', () => {
  it('V=0, R>0 → I=0, P=0', () => close(solvePower({ V: 0, R: 5 }), 0, 0, 5, 0));
  it('I=0, R>0 → V=0, P=0', () => close(solvePower({ I: 0, R: 5 }), 0, 0, 5, 0));
  it('I=0 ile V → zero', () => expect(solvePower({ V: 5, I: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('R=0 ile V → zero', () => expect(solvePower({ V: 5, R: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('R=0 ile P → zero', () => expect(solvePower({ R: 0, P: 5 })).toEqual({ ok: false, error: 'zero' }));
  it('P=0 ile V → zero', () => expect(solvePower({ V: 5, P: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif → negative', () => expect(solvePower({ V: -1, I: 2 })).toEqual({ ok: false, error: 'negative' }));
  it('NaN → invalid', () => expect(solvePower({ V: NaN, I: 2 })).toEqual({ ok: false, error: 'invalid' }));
  it('bir büyüklük → invalid', () => expect(solvePower({ V: 5 })).toEqual({ ok: false, error: 'invalid' }));
  it('üç büyüklük → invalid', () => expect(solvePower({ V: 5, I: 1, R: 5 })).toEqual({ ok: false, error: 'invalid' }));
});
