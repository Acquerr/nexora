import { useToolTexts, type Lang } from '../i18n/utils';
import { GUIDES, guideHref } from './guides';
import { TOOLS, toolHref, type ToolId } from '../tools/registry';
import { isIsoDate } from './model';

/**
 * Araçların yayına alındığı gün (YYYY-MM-DD). Kaynak: deponun commit geçmişi.
 * Burada tarihi olmayan araç "Son güncellenenler" listesine girmez (arama ve araç listesinde yine görünür).
 * Yeni araç eklendiğinde buraya gerçek tarihi yazılır.
 */
export const TOOL_ADDED: Partial<Record<ToolId, string>> = {
  dataUnits: '2026-12-20',
  downloadTime: '2026-12-20',
  electricityCost: '2026-12-20',
  speedCalc: '2026-12-20',
  storageCapacity: '2026-12-20',
  screenPpi: '2026-12-20',
  ohmsLaw: '2026-12-20',
  timeCalc: '2026-12-20',
  batteryRuntime: '2026-12-21',
  videoSize: '2026-12-22',
  percent: '2026-12-25',
  dateCalc: '2026-12-27',
  unitConvert: '2026-12-25',
  fuelEconomy: '2026-12-25',
};

export interface UpdateItem {
  /** YYYY-MM-DD */
  date: string;
  kind: 'tool' | 'guide';
  title: string;
  summary: string;
  href: string;
}

/** En yeni içerikten eskiye; tarih eşitse araçlar rehberlerden önce, sonra başlığa göre. */
export function recentUpdates(lang: Lang, limit = 6): UpdateItem[] {
  const tt = useToolTexts(lang);
  const items: UpdateItem[] = [];
  for (const tool of TOOLS) {
    const date = TOOL_ADDED[tool.id];
    if (!date) continue;
    items.push({ date, kind: 'tool', title: tt[tool.id].name, summary: tt[tool.id].cardSummary, href: toolHref(lang, tool.id) });
  }
  for (const g of GUIDES) {
    items.push({ date: g[lang].updated, kind: 'guide', title: g[lang].title, summary: g[lang].description, href: guideHref(lang, g) });
  }
  items.sort((a, b) => b.date.localeCompare(a.date) || (a.kind === b.kind ? 0 : a.kind === 'tool' ? -1 : 1) || a.title.localeCompare(b.title, lang));
  return items.slice(0, limit);
}

/** "20 Aralık 2026" / "December 20, 2026". Saat dilimi sapması olmaması için UTC kullanılır. */
export function formatUpdateDate(iso: string, lang: Lang): string {
  if (!isIsoDate(iso)) return iso;
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

// Derleme sırasında bozuk tarihi engeller.
for (const [id, d] of Object.entries(TOOL_ADDED)) {
  if (!d || !isIsoDate(d)) throw new Error(`Araç tarihi geçersiz: ${id} = ${d}`);
}
