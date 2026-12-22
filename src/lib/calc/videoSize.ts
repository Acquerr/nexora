import { toBits, type DataUnitId } from './dataUnits';
import { fail, isFiniteNumber, ok, type CalcResult } from './result';

export interface VideoSizeInput {
  /** Görüntü akışı, bit/sn (≥ 0). */
  videoBps: number;
  /** Ses akışı (tüm kanallar toplamı), bit/sn (≥ 0). */
  audioBps?: number;
  /** Süre, saniye (> 0). */
  seconds: number;
}

/** bayt = (video + ses) bit/sn × saniye ÷ 8. Kap ve altyazı gibi ek yükler hesaba katılmaz. */
export function mediaFileBytes(input: VideoSizeInput): CalcResult<number> {
  const { videoBps, audioBps = 0, seconds } = input;
  if (![videoBps, audioBps, seconds].every(isFiniteNumber)) return fail('invalid');
  if (videoBps < 0 || audioBps < 0 || seconds < 0) return fail('negative');
  if (seconds === 0) return fail('zero');
  const bytes = ((videoBps + audioBps) * seconds) / 8;
  return Number.isFinite(bytes) ? ok(bytes) : fail('range');
}

export interface TargetBitrateInput {
  size: number;
  sizeUnit: DataUnitId;
  seconds: number;
  /** Ses akışı, bit/sn. Toplamdan çıkarılarak görüntü için kalan bulunur. */
  audioBps?: number;
}

export interface TargetBitrateResult {
  /** Dosyanın tamamı için ortalama bit/sn. */
  totalBps: number;
  /** Ses çıkarıldıktan sonra görüntüye kalan bit/sn. */
  videoBps: number;
}

/** Hedef boyuttan ortalama bit hızı: bit/sn = boyut (bit) ÷ saniye. Ses toplamdan çıkarılır. */
export function targetBitrate(input: TargetBitrateInput): CalcResult<TargetBitrateResult> {
  const { size, sizeUnit, seconds, audioBps = 0 } = input;
  if (!isFiniteNumber(seconds) || !isFiniteNumber(audioBps)) return fail('invalid');
  if (seconds < 0 || audioBps < 0) return fail('negative');
  if (seconds === 0) return fail('zero');
  const bits = toBits(size, sizeUnit);
  if (!bits.ok) return bits;
  const totalBps = bits.value / seconds;
  const videoBps = totalBps - audioBps;
  if (!Number.isFinite(totalBps) || videoBps <= 0) return fail('range');
  return ok({ totalBps, videoBps });
}
