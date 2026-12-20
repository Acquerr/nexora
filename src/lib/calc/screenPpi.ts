import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export const MM_PER_INCH = 25.4;

export interface PpiInput {
  widthPx: number;
  heightPx: number;
  /** Ekran köşegeni, inç. */
  diagonalInch: number;
}

export interface PpiResult {
  ppi: number;
  /** Piksel aralığı, mm (= 25,4 ÷ ppi). */
  pixelPitchMm: number;
  megapixels: number;
  widthInch: number;
  heightInch: number;
  widthCm: number;
  heightCm: number;
}

const isPositiveInt = (n: number) => isFiniteNumber(n) && Number.isInteger(n) && n > 0;

/** ppi = √(en² + boy²) ÷ köşegen. Fiziksel boyut, piksel oranı korunarak köşegenden bulunur. */
export function screenPpi(input: PpiInput): CalcResult<PpiResult> {
  const { widthPx, heightPx, diagonalInch } = input;
  if (![widthPx, heightPx, diagonalInch].every(isFiniteNumber)) return fail('invalid');
  if (widthPx < 0 || heightPx < 0 || diagonalInch < 0) return fail('negative');
  if (widthPx === 0 || heightPx === 0 || diagonalInch === 0) return fail('zero');
  if (!isPositiveInt(widthPx) || !isPositiveInt(heightPx)) return fail('invalid');
  const diagPx = Math.hypot(widthPx, heightPx);
  const ppi = diagPx / diagonalInch;
  const widthInch = (widthPx / diagPx) * diagonalInch;
  const heightInch = (heightPx / diagPx) * diagonalInch;
  const result: PpiResult = {
    ppi,
    pixelPitchMm: MM_PER_INCH / ppi,
    megapixels: (widthPx * heightPx) / 1e6,
    widthInch,
    heightInch,
    widthCm: (widthInch * MM_PER_INCH) / 10,
    heightCm: (heightInch * MM_PER_INCH) / 10,
  };
  return Object.values(result).every(Number.isFinite) ? ok(result) : fail('range');
}
