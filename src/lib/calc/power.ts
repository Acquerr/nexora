import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/** Doğru akım / dirençsel devre büyüklükleri: V gerilim (volt), I akım (amper), R direnç (ohm), P güç (watt). */
export type Quantity = 'V' | 'I' | 'R' | 'P';
export type PowerInput = Partial<Record<Quantity, number>>;
export type PowerResult = Record<Quantity, number>;

/**
 * Tam olarak iki büyüklük verilir, kalan ikisi Ohm yasası (V = I·R) ve P = V·I ile bulunur:
 * P = V·I = I²·R = V²÷R.
 * Negatif değer kabul edilmez. Bölme gerektiren durumlarda sıfır → 'zero'.
 */
export function solvePower(input: PowerInput): CalcResult<PowerResult> {
  const given = (Object.keys(input) as Quantity[]).filter((k) => input[k] !== undefined);
  if (given.length !== 2) return fail('invalid');
  if (!given.every((k) => ['V', 'I', 'R', 'P'].includes(k) && isFiniteNumber(input[k]))) return fail('invalid');
  if (given.some((k) => (input[k] as number) < 0)) return fail('negative');

  const { V, I, R, P } = input;
  let v: number, i: number, r: number, p: number;

  if (V !== undefined && I !== undefined) {
    if (I === 0) return fail('zero');
    v = V; i = I; r = V / I; p = V * I;
  } else if (V !== undefined && R !== undefined) {
    if (R === 0) return fail('zero');
    v = V; r = R; i = V / R; p = (V * V) / R;
  } else if (V !== undefined && P !== undefined) {
    if (V === 0 || P === 0) return fail('zero');
    v = V; p = P; i = P / V; r = (V * V) / P;
  } else if (I !== undefined && R !== undefined) {
    v = I * R; i = I; r = R; p = I * I * R;
  } else if (I !== undefined && P !== undefined) {
    if (I === 0) return fail('zero');
    i = I; p = P; v = P / I; r = P / (I * I);
  } else if (R !== undefined && P !== undefined) {
    if (R === 0) return fail('zero');
    r = R; p = P; v = Math.sqrt(P * R); i = Math.sqrt(P / R);
  } else {
    return fail('invalid');
  }

  const out: PowerResult = { V: v, I: i, R: r, P: p };
  return Object.values(out).every(Number.isFinite) ? ok(out) : fail('range');
}
