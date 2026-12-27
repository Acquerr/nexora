import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export type Category = 'length' | 'mass' | 'temperature';

/** Uzunluk: taban metre. Çarpanlar tam (exact) tanımlardır: 1 in = 0,0254 m, 1 ft = 0,3048 m, 1 yd = 0,9144 m, 1 mi = 1609,344 m. */
export const LENGTH_UNITS = [
  { id: 'mm', factor: 0.001 },
  { id: 'cm', factor: 0.01 },
  { id: 'm', factor: 1 },
  { id: 'km', factor: 1000 },
  { id: 'in', factor: 0.0254 },
  { id: 'ft', factor: 0.3048 },
  { id: 'yd', factor: 0.9144 },
  { id: 'mi', factor: 1609.344 },
] as const;

/** Kütle: taban kilogram. 1 lb = 0,45359237 kg (tam), 1 oz = 1 lb ÷ 16 = 0,028349523125 kg. */
export const MASS_UNITS = [
  { id: 'mg', factor: 1e-6 },
  { id: 'g', factor: 0.001 },
  { id: 'kg', factor: 1 },
  { id: 't', factor: 1000 },
  { id: 'oz', factor: 0.028349523125 },
  { id: 'lb', factor: 0.45359237 },
] as const;

export const TEMPERATURE_UNITS = [{ id: 'C' }, { id: 'F' }, { id: 'K' }] as const;

export type LengthUnit = (typeof LENGTH_UNITS)[number]['id'];
export type MassUnit = (typeof MASS_UNITS)[number]['id'];
export type TemperatureUnit = (typeof TEMPERATURE_UNITS)[number]['id'];
export type AnyUnit = LengthUnit | MassUnit | TemperatureUnit;

export function unitsOf(category: Category): readonly { id: string }[] {
  return category === 'length' ? LENGTH_UNITS : category === 'mass' ? MASS_UNITS : TEMPERATURE_UNITS;
}

const ABSOLUTE_ZERO_C = -273.15;
const EPS = 1e-9;

function toCelsius(v: number, u: string): number {
  if (u === 'F') return (v - 32) / 1.8;
  if (u === 'K') return v - 273.15;
  return v;
}
function fromCelsius(c: number, u: string): number {
  if (u === 'F') return c * 1.8 + 32;
  if (u === 'K') return c + 273.15;
  return c;
}

/**
 * Bir değeri aynı kategorideki başka bir birime çevirir.
 * Uzunluk ve kütle negatif olamaz; sıcaklık negatif olabilir ama mutlak sıfırın (−273,15 °C) altında olamaz.
 */
export function convertUnit(category: Category, value: number, from: string, to: string): CalcResult<number> {
  const units = unitsOf(category);
  if (!isFiniteNumber(value) || !units.some((u) => u.id === from) || !units.some((u) => u.id === to)) return fail('invalid');

  if (category === 'temperature') {
    const c = toCelsius(value, from);
    if (c < ABSOLUTE_ZERO_C - EPS) return fail('range');
    const out = fromCelsius(Math.max(c, ABSOLUTE_ZERO_C), to);
    return Number.isFinite(out) ? ok(out) : fail('range');
  }

  if (value < 0) return fail('negative');
  const factor = (id: string) => (units as readonly { id: string; factor: number }[]).find((u) => u.id === id)!.factor;
  const out = (value * factor(from)) / factor(to);
  return Number.isFinite(out) ? ok(out) : fail('range');
}

/** Değerin kategorideki tüm birimlerdeki karşılığı. */
export function convertToAll(category: Category, value: number, from: string): CalcResult<Record<string, number>> {
  const out: Record<string, number> = {};
  for (const u of unitsOf(category)) {
    const r = convertUnit(category, value, from, u.id);
    if (!r.ok) return r;
    out[u.id] = r.value;
  }
  return ok(out);
}
