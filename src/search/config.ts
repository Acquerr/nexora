import { localePath, type AltPaths, type Lang } from '../i18n/utils';

/** Arama sayfasının klasörü, dil başına. */
export const SEARCH_SEGMENT: Record<Lang, string> = { tr: 'ara', en: 'search' };

export const searchHref = (lang: Lang): string => localePath(lang, SEARCH_SEGMENT[lang]);
export const searchAlt = (): AltPaths => ({ tr: SEARCH_SEGMENT.tr, en: SEARCH_SEGMENT.en });

export const SEARCH_UI = {
  tr: {
    nav: 'Ara',
    metaTitle: 'Sitede ara – Nexora',
    metaDescription: 'Nexora’daki hesaplayıcılarda ve rehberlerde arama yapın.',
    h1: 'Sitede ara',
    lead: 'Hesaplayıcı, rehber ve politika sayfalarında arayın. Arama tarayıcınızda çalışır; yazdıklarınız hiçbir yere gönderilmez ve saklanmaz.',
    label: 'Arama',
    placeholder: 'Örn. gib, ppi, kwh, pil',
    button: 'Ara',
    hint: 'Bir araç veya rehber adı yazın. Türkçe harfleri yazmasanız da sonuç bulunur (ör. “cevirici”).',
    none: 'Sonuç bulunamadı. Başka bir sözcük deneyin ya da tüm içeriğe göz atın.',
    count: '{n} sonuç',
    browseTools: 'Tüm araçlar',
    browseGuides: 'Tüm rehberler',
    types: { tool: 'Araç', guide: 'Rehber', page: 'Sayfa' },
    noscript: 'Arama JavaScript gerektirir. Aşağıda tüm içerik listelenmiştir.',
    recentTitle: 'Son güncellenenler',
    recentNewTool: 'Yeni araç',
    recentGuide: 'Rehber',
    homeLabel: 'Sitede ara',
  },
  en: {
    nav: 'Search',
    metaTitle: 'Search the site – Nexora',
    metaDescription: 'Search the calculators and guides on Nexora.',
    h1: 'Search the site',
    lead: 'Search calculators, guides and policy pages. Search runs in your browser; what you type is not sent anywhere and is not stored.',
    label: 'Search',
    placeholder: 'e.g. gib, ppi, kwh, battery',
    button: 'Search',
    hint: 'Type the name of a tool or guide. Turkish letters are optional (e.g. “cevirici” finds “çevirici”).',
    none: 'No results found. Try another word or browse everything.',
    count: '{n} results',
    browseTools: 'All tools',
    browseGuides: 'All guides',
    types: { tool: 'Tool', guide: 'Guide', page: 'Page' },
    noscript: 'Search needs JavaScript. All content is listed below.',
    recentTitle: 'Recently updated',
    recentNewTool: 'New tool',
    recentGuide: 'Guide',
    homeLabel: 'Search the site',
  },
} as const;
