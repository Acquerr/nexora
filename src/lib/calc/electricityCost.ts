import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export const DAYS_PER_MONTH = 30;
export const DAYS_PER_YEAR = 365;

export interface ElectricityInput {
  /** Cihaz gücü, watt */
  powerW: number;
  /** Günlük kullanım süresi, saat (0–24) */
  hoursPerDay: number;
  /** 1 kWh için birim fiyat (kullanıcının kendi para birimi) */
  pricePerKwh: number;
}

export interface ElectricityResult {
  kwhPerDay: number;
  kwhPerMonth: number;
  kwhPerYear: number;
  costPerDay: number;
  costPerMonth: number;
  costPerYear: number;
}

/** kWh = W × saat ÷ 1000; maliyet = kWh × birim fiyat. Ay = 30 gün, yıl = 365 gün. */
export function electricityCost(input: ElectricityInput): CalcResult<ElectricityResult> {
  const { powerW, hoursPerDay, pricePerKwh } = input;
  if (![powerW, hoursPerDay, pricePerKwh].every(isFiniteNumber)) return fail('invalid');
  if (powerW < 0 || hoursPerDay < 0 || pricePerKwh < 0) return fail('negative');
  if (hoursPerDay > 24) return fail('range');
  const kwhPerDay = (powerW * hoursPerDay) / 1000;
  const result: ElectricityResult = {
    kwhPerDay,
    kwhPerMonth: kwhPerDay * DAYS_PER_MONTH,
    kwhPerYear: kwhPerDay * DAYS_PER_YEAR,
    costPerDay: kwhPerDay * pricePerKwh,
    costPerMonth: kwhPerDay * DAYS_PER_MONTH * pricePerKwh,
    costPerYear: kwhPerDay * DAYS_PER_YEAR * pricePerKwh,
  };
  return Object.values(result).every(Number.isFinite) ? ok(result) : fail('range');
}
