import { localePath, type AltPaths, type Lang } from '../i18n/utils';

export type ToolId = 'dataUnits' | 'downloadTime' | 'electricityCost' | 'batteryRuntime' | 'videoSize' | 'percent' | 'dateCalc' | 'unitConvert' | 'fuelEconomy' | 'speedCalc' | 'storageCapacity' | 'screenPpi' | 'ohmsLaw' | 'timeCalc';

export interface ToolMeta {
  id: ToolId;
  /** Dil başına adres parçası (dil ve liste klasöründen sonra). */
  slug: Record<Lang, string>;
}

/** Araç listesi klasörü, dil başına. */
export const LIST_SEGMENT: Record<Lang, string> = { tr: 'araclar', en: 'tools' };

export const TOOLS: readonly ToolMeta[] = [
  { id: 'dataUnits', slug: { tr: 'veri-birimi-donusturucu', en: 'data-unit-converter' } },
  { id: 'downloadTime', slug: { tr: 'indirme-suresi-hesaplayici', en: 'download-time-calculator' } },
  { id: 'electricityCost', slug: { tr: 'elektrik-maliyeti-hesaplayici', en: 'electricity-cost-calculator' } },
  { id: 'batteryRuntime', slug: { tr: 'pil-powerbank-suresi-hesaplayici', en: 'battery-runtime-calculator' } },
  { id: 'videoSize', slug: { tr: 'video-dosya-boyutu-hesaplayici', en: 'video-file-size-calculator' } },
  { id: 'dateCalc', slug: { tr: 'tarih-hesaplayici', en: 'date-calculator' } },
  { id: 'percent', slug: { tr: 'yuzde-hesaplayici', en: 'percentage-calculator' } },
  { id: 'unitConvert', slug: { tr: 'birim-cevirici', en: 'unit-converter' } },
  { id: 'fuelEconomy', slug: { tr: 'yakit-tuketimi-cevirici', en: 'fuel-economy-converter' } },
  { id: 'speedCalc', slug: { tr: 'hiz-hesaplayici', en: 'speed-calculator' } },
  { id: 'storageCapacity', slug: { tr: 'depolama-kapasitesi-hesaplayici', en: 'storage-capacity-calculator' } },
  { id: 'screenPpi', slug: { tr: 'ekran-ppi-hesaplayici', en: 'screen-ppi-calculator' } },
  { id: 'ohmsLaw', slug: { tr: 'ohm-yasasi-guc-hesaplayici', en: 'ohms-law-power-calculator' } },
  { id: 'timeCalc', slug: { tr: 'sure-hesaplayici', en: 'time-calculator' } },
];

export function toolMeta(id: ToolId): ToolMeta {
  const t = TOOLS.find((x) => x.id === id);
  if (!t) throw new Error(`Bilinmeyen araç: ${id}`);
  return t;
}

/** Dil önekinden sonraki yol, örn. "araclar/veri-birimi-donusturucu". */
export function toolPath(lang: Lang, id: ToolId): string {
  return `${LIST_SEGMENT[lang]}/${toolMeta(id).slug[lang]}`;
}

export function toolAlt(id: ToolId): AltPaths {
  return { tr: toolPath('tr', id), en: toolPath('en', id) };
}

export function listAlt(): AltPaths {
  return { tr: LIST_SEGMENT.tr, en: LIST_SEGMENT.en };
}

export function toolHref(lang: Lang, id: ToolId): string {
  return localePath(lang, toolPath(lang, id));
}

export function listHref(lang: Lang): string {
  return localePath(lang, LIST_SEGMENT[lang]);
}
