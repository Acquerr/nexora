import type { Lang } from '../i18n/utils';
import { localePath } from '../i18n/utils';
import type { ToolId } from '../tools/registry';
import { duplicateSlugs, validateContent, type ContentMeta } from './model';
import { storageGuide } from './guides/storage-gib';
import { speedGuide } from './guides/mbps-vs-mbytes';
import { ppiGuide } from './guides/screen-ppi';
import { kwhGuide } from './guides/kwh-cost';
import { ohmsGuide } from './guides/ohms-law';
import { mahGuide } from './guides/mah-vs-wh';
import { percentGuide } from './guides/percent-vs-points';
import { fuelGuide } from './guides/mpg-vs-l100';
import { leapGuide } from './guides/leap-year-days';
import { speedUnitsGuide } from './guides/speed-units';

export interface GuideSection { h: string; p: readonly string[]; list?: readonly string[] }

/** Bir rehberin tek bir dildeki hali. Her dilin metni ayrı yazılır. */
export interface GuideText extends ContentMeta {
  category: 'guides';
  lead: string;
  sections: readonly GuideSection[];
  /** Rehberin bağlandığı araç. */
  tool: ToolId;
}

export interface Guide { id: string; tr: GuideText; en: GuideText }

export const GUIDE_LIST_SEGMENT: Record<Lang, string> = { tr: 'rehberler', en: 'guides' };

export const GUIDE_UI = {
  tr: {
    nav: 'Rehberler',
    listTitle: 'Rehberler – Nexora',
    listDescription: 'Birimler, hız ve kapasite gibi günlük teknik sorulara kaynaklı, sade açıklamalar.',
    listH1: 'Rehberler',
    listLead: 'Her rehber kaynaklarını listeler ve ilgili hesaplayıcıya bağlanır.',
    homeTitle: 'Rehberler',
    read: 'Rehberi oku',
    breadcrumb: 'Sayfa yolu',
    published: 'Yayın',
    updated: 'Güncelleme',
    toolCta: 'İlgili araç',
    openTool: 'Aracı aç',
    sources: 'Kaynaklar',
    relatedGuides: 'İlgili rehberler',
  },
  en: {
    nav: 'Guides',
    listTitle: 'Guides – Nexora',
    listDescription: 'Sourced, plain explanations for everyday technical questions about units, speed and capacity.',
    listH1: 'Guides',
    listLead: 'Each guide lists its sources and links to the matching calculator.',
    homeTitle: 'Guides',
    read: 'Read the guide',
    breadcrumb: 'Breadcrumb',
    published: 'Published',
    updated: 'Updated',
    toolCta: 'Related tool',
    openTool: 'Open the tool',
    sources: 'Sources',
    relatedGuides: 'Related guides',
  },
} as const;

export const GUIDES: readonly Guide[] = [storageGuide, speedGuide, ppiGuide, kwhGuide, ohmsGuide, mahGuide, percentGuide, fuelGuide, leapGuide, speedUnitsGuide];

// Derleme sırasında hatalı içeriği yayımlamayı engeller.
for (const g of GUIDES) {
  for (const lang of ['tr', 'en'] as const) {
    const issues = validateContent(g[lang]);
    if (issues.length) throw new Error(`Rehber "${g.id}" (${lang}) geçersiz: ${issues.join(', ')}`);
  }
}
const dups = duplicateSlugs(GUIDES.flatMap((g) => [g.tr, g.en]));
if (dups.length) throw new Error(`Yinelenen rehber adresi: ${dups.join(', ')}`);

export const guidePath = (lang: Lang, g: Guide) => `${GUIDE_LIST_SEGMENT[lang]}/${g[lang].slug}`;
export const guideAlt = (g: Guide) => ({ tr: guidePath('tr', g), en: guidePath('en', g) });
export const guideHref = (lang: Lang, g: Guide) => localePath(lang, guidePath(lang, g));
export const guideListHref = (lang: Lang) => localePath(lang, GUIDE_LIST_SEGMENT[lang]);
export const guideListAlt = () => ({ tr: GUIDE_LIST_SEGMENT.tr, en: GUIDE_LIST_SEGMENT.en });

/** Bir araca bağlı rehberler. */
export const guidesForTool = (id: ToolId): Guide[] => GUIDES.filter((g) => g.tr.tool === id);
