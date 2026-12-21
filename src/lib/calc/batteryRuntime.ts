import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export type CapacityUnit = 'mAh' | 'Ah' | 'Wh';
export const CAPACITY_UNITS: readonly CapacityUnit[] = ['mAh', 'Ah', 'Wh'];

export interface BatteryInput {
  capacity: number;
  unit: CapacityUnit;
  /** Nominal gerilim, volt. mAh ve Ah için gereklidir; Wh için kullanılmaz. */
  voltage?: number;
  /** Cihazın çektiği güç, watt (> 0). */
  loadW: number;
  /** Kullanılabilir enerjinin yüzdesi (1–100). Varsayılan 100: kuramsal en iyi durum. */
  efficiencyPercent?: number;
}

export interface BatteryResult {
  /** Etiket kapasitesinin enerji karşılığı, Wh. */
  energyWh: number;
  /** Verimlilik uygulandıktan sonra kullanılabilir enerji, Wh. */
  usableWh: number;
  /** Çalışma süresi, saat. */
  hours: number;
}

/**
 * Enerji (Wh) = kapasite (Ah) × gerilim (V); mAh için ÷ 1000.
 * Süre (saat) = enerji × verimlilik ÷ 100 ÷ güç (W).
 */
export function batteryRuntime(input: BatteryInput): CalcResult<BatteryResult> {
  const { capacity, unit, voltage, loadW, efficiencyPercent = 100 } = input;
  if (!CAPACITY_UNITS.includes(unit)) return fail('invalid');
  if (!isFiniteNumber(capacity) || !isFiniteNumber(loadW) || !isFiniteNumber(efficiencyPercent)) return fail('invalid');
  if (capacity < 0 || loadW < 0) return fail('negative');
  if (loadW === 0) return fail('zero');
  if (efficiencyPercent <= 0 || efficiencyPercent > 100) return fail('range');

  let energyWh = capacity;
  if (unit !== 'Wh') {
    if (voltage === undefined || !isFiniteNumber(voltage)) return fail('invalid');
    if (voltage < 0) return fail('negative');
    if (voltage === 0) return fail('zero');
    energyWh = unit === 'mAh' ? (capacity * voltage) / 1000 : capacity * voltage;
  }
  const usableWh = (energyWh * efficiencyPercent) / 100;
  const hours = usableWh / loadW;
  const out: BatteryResult = { energyWh, usableWh, hours };
  return Object.values(out).every(Number.isFinite) ? ok(out) : fail('range');
}
