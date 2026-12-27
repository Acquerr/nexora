import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/** 1 mil = 1,609344 km (tam). 1 ABD galonu = 3,785411784 L (231 in³, tam). 1 İngiliz (imperial) galonu = 4,54609 L (tam). */
export const MILE_KM = 1.609344;
export const US_GALLON_L = 3.785411784;
export const UK_GALLON_L = 4.54609;

export type FuelUnit = 'L100' | 'kmL' | 'mpgUS' | 'mpgUK';
export const FUEL_UNITS: readonly FuelUnit[] = ['L100', 'kmL', 'mpgUS', 'mpgUK'];

/** Hepsi "100 km'de litre" üzerinden çevrilir. */
function toL100(v: number, u: FuelUnit): number {
  switch (u) {
    case 'L100': return v;
    case 'kmL': return 100 / v;
    case 'mpgUS': return (100 * US_GALLON_L) / (MILE_KM * v);
    case 'mpgUK': return (100 * UK_GALLON_L) / (MILE_KM * v);
  }
}
function fromL100(l: number, u: FuelUnit): number {
  switch (u) {
    case 'L100': return l;
    case 'kmL': return 100 / l;
    case 'mpgUS': return (100 * US_GALLON_L) / (MILE_KM * l);
    case 'mpgUK': return (100 * UK_GALLON_L) / (MILE_KM * l);
  }
}

/** Yakıt tüketimi birimleri arasında çevirir. Değer sıfırdan büyük olmalıdır (sıfır tüketim tanımsızdır). */
export function convertFuel(value: number, from: FuelUnit, to: FuelUnit): CalcResult<number> {
  if (!isFiniteNumber(value) || !FUEL_UNITS.includes(from) || !FUEL_UNITS.includes(to)) return fail('invalid');
  if (value < 0) return fail('negative');
  if (value === 0) return fail('zero');
  const out = fromL100(toL100(value, from), to);
  return Number.isFinite(out) && out > 0 ? ok(out) : fail('range');
}

export function convertFuelToAll(value: number, from: FuelUnit): CalcResult<Record<FuelUnit, number>> {
  const out = {} as Record<FuelUnit, number>;
  for (const u of FUEL_UNITS) {
    const r = convertFuel(value, from, u);
    if (!r.ok) return r;
    out[u] = r.value;
  }
  return ok(out);
}
