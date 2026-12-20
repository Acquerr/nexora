import type { Lang } from '../i18n/utils';

export const CATEGORIES = ['calculators', 'guides', 'comparisons', 'knowledge-base'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Source { label: string; url: string; note?: string }

/** Bir içerik (rehber, karşılaştırma, bilgi bankası maddesi) için ortak üst veri. */
export interface ContentMeta {
  title: string;
  description: string;
  /** Küçük harf, rakam ve tire. Dil başına benzersizdir; diller arası farklı olabilir. */
  slug: string;
  lang: Lang;
  category: Category;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD; yayın tarihinden önce olamaz. */
  updated: string;
  /** Olgusal her içerik en az bir doğrulanmış kaynak taşır. */
  sources: readonly Source[];
}

export type ContentIssue =
  | 'title' | 'description' | 'slug' | 'lang' | 'category'
  | 'published' | 'updated' | 'updatedBeforePublished' | 'sources' | 'sourceUrl' | 'sourceLabel';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Gerçek bir takvim tarihi mi (2026-02-30 geçersiz). */
export function isIsoDate(s: string): boolean {
  const m = DATE.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function isHttpsUrl(s: string): boolean {
  try { return new URL(s).protocol === 'https:'; } catch { return false; }
}

/** Sorunların listesini döndürür; boş liste = geçerli. Derleme sırasında hata verdirmek için kullanılır. */
export function validateContent(m: ContentMeta): ContentIssue[] {
  const issues: ContentIssue[] = [];
  if (!m.title.trim()) issues.push('title');
  if (!m.description.trim()) issues.push('description');
  if (!SLUG.test(m.slug)) issues.push('slug');
  if (m.lang !== 'tr' && m.lang !== 'en') issues.push('lang');
  if (!(CATEGORIES as readonly string[]).includes(m.category)) issues.push('category');
  const pubOk = isIsoDate(m.published);
  const updOk = isIsoDate(m.updated);
  if (!pubOk) issues.push('published');
  if (!updOk) issues.push('updated');
  if (pubOk && updOk && m.updated < m.published) issues.push('updatedBeforePublished');
  if (m.sources.length === 0) issues.push('sources');
  if (m.sources.some((s) => !isHttpsUrl(s.url))) issues.push('sourceUrl');
  if (m.sources.some((s) => !s.label.trim())) issues.push('sourceLabel');
  return issues;
}

/** Aynı dilde aynı slug iki içerikte kullanılmışsa o içeriklerin "dil/slug" anahtarlarını döndürür. */
export function duplicateSlugs(items: readonly Pick<ContentMeta, 'lang' | 'slug'>[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const { lang, slug } of items) {
    const key = `${lang}/${slug}`;
    if (seen.has(key)) dup.add(key);
    seen.add(key);
  }
  return [...dup];
}
