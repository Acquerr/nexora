import { useToolTexts, type Lang } from '../i18n/utils';
import { legalHref, type LegalId } from '../i18n/legal.paths';
import { legalTr } from '../i18n/legal.tr';
import { legalEn } from '../i18n/legal.en';
import { GUIDES, guideHref } from '../content/guides';
import { TOOLS, toolHref, type ToolId } from '../tools/registry';
import type { SearchEntry } from '../lib/search';

/**
 * Yalnızca aramayı kolaylaştıran eş anlamlı sözcükler (sayfada gösterilmez).
 * Burada olmayan bir araç da bulunur: başlığı ve özeti her zaman aranır.
 */
export const TOOL_KEYWORDS: Partial<Record<ToolId, Record<Lang, string>>> = {
  dataUnits: {
    tr: 'kb mb gb tb pb kib mib gib tib bit bayt kilobayt megabayt gigabayt dönüştürücü çevirici birim',
    en: 'kb mb gb tb pb kib mib gib tib bit byte kilobyte megabyte gigabyte converter conversion unit',
  },
  downloadTime: {
    tr: 'indir indirme dosya boyutu hız mbps süre ne kadar sürer',
    en: 'download file size speed mbps how long time',
  },
  electricityCost: {
    tr: 'elektrik fatura kwh watt maliyet tüketim',
    en: 'electricity bill kwh watt cost consumption power',
  },
  batteryRuntime: {
    tr: 'pil batarya powerbank mah wh ah şarj çalışma süresi',
    en: 'battery power bank powerbank mah wh ah runtime',
  },
  dateCalc: {
    tr: 'tarih gün farkı kaç gün yaş hesaplama doğum günü artık yıl takvim hafta ay yıl ekle çıkar',
    en: 'date days between age calculator birthday leap year calendar week month year add subtract',
  },
  percent: {
    tr: 'yüzde indirim kdv zam artış azalış oran yüzde kaçı yüzde değişim',
    en: 'percent percentage discount vat tax increase decrease ratio percent change',
  },
  unitConvert: {
    tr: 'uzunluk kütle ağırlık sıcaklık alan hacim hız metre inç fit mil kilogram pound ons celsius fahrenheit kelvin hektar dönüm acre litre galon km/sa mph knot deniz mili çevirici dönüştürücü',
    en: 'length mass weight temperature area volume speed meter inch foot mile kilogram pound ounce celsius fahrenheit kelvin hectare acre liter gallon km/h mph knot nautical mile converter',
  },
  fuelEconomy: {
    tr: 'yakıt tüketim mpg litre 100 km galon benzin dizel',
    en: 'fuel consumption economy mpg liters per 100 km gallon petrol diesel',
  },
  videoSize: {
    tr: 'video film dosya boyutu bitrate bit hızı mbps kbps süre gb kaç gb tutar sıkıştırma',
    en: 'video movie file size bitrate mbps kbps duration gb how big compression encode',
  },
  speedCalc: {
    tr: 'hız internet mbps mb/sn aktarım çevir',
    en: 'speed internet mbps mb/s transfer convert',
  },
  storageCapacity: {
    tr: 'depolama disk ssd hdd hafıza kartı kapasite gb gib tb tib kaç dosya',
    en: 'storage disk ssd hdd memory card capacity gb gib tb tib how many files',
  },
  screenPpi: {
    tr: 'ekran ppi piksel yoğunluğu çözünürlük inç köşegen monitör',
    en: 'screen ppi pixel density resolution inch diagonal monitor display',
  },
  ohmsLaw: {
    tr: 'ohm yasası gerilim akım direnç güç volt amper watt',
    en: 'ohm law voltage current resistance power volt ampere watt',
  },
  timeCalc: {
    tr: 'zaman süre saat dakika saniye toplama çıkarma fark vardiya',
    en: 'time duration hour minute second add subtract difference shift',
  },
};

const LEGAL_IDS: readonly LegalId[] = ['privacy', 'cookies', 'about'];

/** Bir dilin arama dizini: tüm araçlar, rehberler ve politika sayfaları. Kayıtlardan otomatik üretilir. */
export function buildSearchIndex(lang: Lang): SearchEntry[] {
  const tt = useToolTexts(lang);
  const entries: SearchEntry[] = [];

  for (const tool of TOOLS) {
    const text = tt[tool.id];
    entries.push({
      type: 'tool',
      title: text.name,
      description: text.cardSummary,
      url: toolHref(lang, tool.id),
      keywords: TOOL_KEYWORDS[tool.id]?.[lang],
    });
  }
  for (const g of GUIDES) {
    entries.push({ type: 'guide', title: g[lang].title, description: g[lang].description, url: guideHref(lang, g) });
  }
  const legal = lang === 'tr' ? legalTr : legalEn;
  for (const id of LEGAL_IDS) {
    const page = legal[id];
    entries.push({ type: 'page', title: page.h1, description: page.metaDescription, url: legalHref(lang, id) });
  }
  return entries;
}
