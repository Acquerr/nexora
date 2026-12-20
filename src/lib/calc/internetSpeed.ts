import { toBits, type DataUnitId } from './dataUnits';
import { SPEED_UNITS, type SpeedUnitId } from './downloadTime';
import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export interface MeasuredSpeedInput {
  size: number;
  sizeUnit: DataUnitId;
  /** Aktarımın sürdüğü süre, saniye (> 0). */
  seconds: number;
}

/** Ölçülen hız (bit/sn): hız = boyut × 8 ÷ süre. */
export function measuredBitsPerSecond(input: MeasuredSpeedInput): CalcResult<number> {
  const { size, sizeUnit, seconds } = input;
  if (!isFiniteNumber(seconds)) return fail('invalid');
  if (seconds < 0) return fail('negative');
  if (seconds === 0) return fail('zero');
  const bits = toBits(size, sizeUnit);
  if (!bits.ok) return bits;
  const bps = bits.value / seconds;
  return Number.isFinite(bps) ? ok(bps) : fail('range');
}

/** Bit/sn değerini seçilen hız birimine çevirir. */
export function bitsPerSecondTo(bps: number, unit: SpeedUnitId): CalcResult<number> {
  const u = SPEED_UNITS.find((x) => x.id === unit);
  if (!u || !isFiniteNumber(bps)) return fail('invalid');
  if (bps < 0) return fail('negative');
  return ok(bps / u.bitsPerSecond);
}

/** Hız birimleri arası çevirim (örn. Mbps ↔ MBps). */
export function convertSpeed(value: number, from: SpeedUnitId, to: SpeedUnitId): CalcResult<number> {
  const f = SPEED_UNITS.find((x) => x.id === from);
  if (!f || !isFiniteNumber(value)) return fail('invalid');
  if (value < 0) return fail('negative');
  return bitsPerSecondTo(value * f.bitsPerSecond, to);
}

/** Tüm hız birimlerindeki karşılıkları. */
export function speedInAllUnits(value: number, from: SpeedUnitId): CalcResult<Record<SpeedUnitId, number>> {
  const out = {} as Record<SpeedUnitId, number>;
  for (const u of SPEED_UNITS) {
    const r = convertSpeed(value, from, u.id);
    if (!r.ok) return r;
    out[u.id] = r.value;
  }
  return ok(out);
}
