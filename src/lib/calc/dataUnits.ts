import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/**
 * Veri birimleri. Taban birim bit'tir (1 bayt = 8 bit).
 * - Onluk (SI) ön ekler: 1 KB = 1000 bayt, 1 MB = 1000² bayt ...
 * - İkili (IEC) ön ekler: 1 KiB = 1024 bayt, 1 MiB = 1024² bayt ...
 */
export type DataUnitId =
  | 'bit' | 'Kbit' | 'Mbit' | 'Gbit'
  | 'B' | 'KB' | 'MB' | 'GB' | 'TB' | 'PB'
  | 'KiB' | 'MiB' | 'GiB' | 'TiB' | 'PiB';

export interface DataUnit { id: DataUnitId; bits: number; family: 'bit' | 'decimal' | 'binary' }

export const DATA_UNITS: readonly DataUnit[] = [
  { id: 'bit', bits: 1, family: 'bit' },
  { id: 'Kbit', bits: 1e3, family: 'bit' },
  { id: 'Mbit', bits: 1e6, family: 'bit' },
  { id: 'Gbit', bits: 1e9, family: 'bit' },
  { id: 'B', bits: 8, family: 'decimal' },
  { id: 'KB', bits: 8 * 1e3, family: 'decimal' },
  { id: 'MB', bits: 8 * 1e6, family: 'decimal' },
  { id: 'GB', bits: 8 * 1e9, family: 'decimal' },
  { id: 'TB', bits: 8 * 1e12, family: 'decimal' },
  { id: 'PB', bits: 8 * 1e15, family: 'decimal' },
  { id: 'KiB', bits: 8 * 1024, family: 'binary' },
  { id: 'MiB', bits: 8 * 1024 ** 2, family: 'binary' },
  { id: 'GiB', bits: 8 * 1024 ** 3, family: 'binary' },
  { id: 'TiB', bits: 8 * 1024 ** 4, family: 'binary' },
  { id: 'PiB', bits: 8 * 1024 ** 5, family: 'binary' },
];

const byId = new Map(DATA_UNITS.map((u) => [u.id, u]));

export function getUnit(id: string): DataUnit | undefined {
  return byId.get(id as DataUnitId);
}

/** Bir değeri bit cinsine çevirir. */
export function toBits(value: number, unit: DataUnitId): CalcResult<number> {
  const u = getUnit(unit);
  if (!u || !isFiniteNumber(value)) return fail('invalid');
  if (value < 0) return fail('negative');
  const bits = value * u.bits;
  return Number.isFinite(bits) ? ok(bits) : fail('range');
}

export function convertData(value: number, from: DataUnitId, to: DataUnitId): CalcResult<number> {
  const target = getUnit(to);
  if (!target) return fail('invalid');
  const bits = toBits(value, from);
  if (!bits.ok) return bits;
  return ok(bits.value / target.bits);
}

/** Tüm birimlere çevrilmiş değerler (kaynak birim hariç). */
export function convertToAll(value: number, from: DataUnitId): CalcResult<Record<DataUnitId, number>> {
  const bits = toBits(value, from);
  if (!bits.ok) return bits;
  const out = {} as Record<DataUnitId, number>;
  for (const u of DATA_UNITS) out[u.id] = bits.value / u.bits;
  return ok(out);
}
