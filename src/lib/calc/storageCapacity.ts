import { toBits, type DataUnitId } from './dataUnits';
import { fail, isFiniteNumber, ok, type CalcResult } from './result';

/** Üreticiler onluk (SI) birim kullanır: 1 TB = 10¹² bayt. */
export type AdvertisedUnit = 'GB' | 'TB' | 'PB';

const DECIMAL_BYTES: Record<AdvertisedUnit, number> = { GB: 1e9, TB: 1e12, PB: 1e15 };

export interface StorageResult {
  /** Etiketteki kapasite, bayt. */
  bytes: number;
  /** Aynı kapasite ikili birimlerle (işletim sistemleri bazen böyle gösterir). */
  gib: number;
  tib: number;
  /** İkili gösterimin etiketten ne kadar küçük göründüğü, yüzde. */
  shownSmallerPercent: number;
}

/** Etiket kapasitesini bayta ve GiB/TiB'a çevirir. Dosya sistemi ayrılan alan hesaba katılmaz. */
export function advertisedCapacity(capacity: number, unit: AdvertisedUnit): CalcResult<StorageResult> {
  const mult = DECIMAL_BYTES[unit];
  if (!mult || !isFiniteNumber(capacity)) return fail('invalid');
  if (capacity < 0) return fail('negative');
  const bytes = capacity * mult;
  if (!Number.isFinite(bytes)) return fail('range');
  const gib = bytes / 1024 ** 3;
  return ok({
    bytes,
    gib,
    tib: bytes / 1024 ** 4,
    shownSmallerPercent: bytes === 0 ? 0 : (1 - gib / (bytes / 1e9)) * 100,
  });
}

/** Belirtilen boyutta kaç tam dosya sığar (alt tam sayı). */
export function filesThatFit(
  capacity: number, capacityUnit: DataUnitId, fileSize: number, fileUnit: DataUnitId,
): CalcResult<number> {
  const cap = toBits(capacity, capacityUnit);
  if (!cap.ok) return cap;
  const file = toBits(fileSize, fileUnit);
  if (!file.ok) return file;
  if (file.value === 0) return fail('zero');
  return ok(Math.floor(cap.value / file.value));
}
