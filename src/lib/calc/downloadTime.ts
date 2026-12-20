import { toBits, type DataUnitId } from './dataUnits';
import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/** Hız birimleri. Ağ hızları onluk (SI) tanımlıdır: 1 Mbps = 1.000.000 bit/sn. */
export type SpeedUnitId = 'Kbps' | 'Mbps' | 'Gbps' | 'KBps' | 'MBps' | 'GBps';

export const SPEED_UNITS: readonly { id: SpeedUnitId; bitsPerSecond: number }[] = [
  { id: 'Kbps', bitsPerSecond: 1e3 },
  { id: 'Mbps', bitsPerSecond: 1e6 },
  { id: 'Gbps', bitsPerSecond: 1e9 },
  { id: 'KBps', bitsPerSecond: 8e3 },
  { id: 'MBps', bitsPerSecond: 8e6 },
  { id: 'GBps', bitsPerSecond: 8e9 },
];

export interface DownloadInput {
  size: number;
  sizeUnit: DataUnitId;
  speed: number;
  speedUnit: SpeedUnitId;
  /** Gerçek hızın anma hızına oranı, yüzde (1–100). Varsayılan 100: kuramsal en iyi durum. */
  efficiencyPercent?: number;
}

/** Saniye cinsinden indirme süresi: süre = (boyut × 8 ÷ hız) ÷ verimlilik. */
export function downloadSeconds(input: DownloadInput): CalcResult<number> {
  const { size, sizeUnit, speed, speedUnit, efficiencyPercent = 100 } = input;
  const unit = SPEED_UNITS.find((u) => u.id === speedUnit);
  if (!unit || !isFiniteNumber(speed) || !isFiniteNumber(efficiencyPercent)) return fail('invalid');
  if (speed < 0) return fail('negative');
  if (speed === 0) return fail('zero');
  if (efficiencyPercent <= 0 || efficiencyPercent > 100) return fail('range');
  const bits = toBits(size, sizeUnit);
  if (!bits.ok) return bits;
  const seconds = bits.value / (speed * unit.bitsPerSecond) / (efficiencyPercent / 100);
  return Number.isFinite(seconds) ? ok(seconds) : fail('range');
}

export interface Duration { days: number; hours: number; minutes: number; seconds: number }

/** Saniyeyi gün/saat/dakika/saniyeye böler; saniye en yakın tam sayıya yuvarlanır. */
export function splitDuration(totalSeconds: number): Duration {
  let rest = Math.round(totalSeconds);
  const days = Math.floor(rest / 86400); rest -= days * 86400;
  const hours = Math.floor(rest / 3600); rest -= hours * 3600;
  const minutes = Math.floor(rest / 60); rest -= minutes * 60;
  return { days, hours, minutes, seconds: rest };
}
