import type { Lang } from '../i18n/utils';

export type EntryType = 'tool' | 'guide' | 'page';

export interface SearchEntry {
  type: EntryType;
  title: string;
  description: string;
  /** Dil önekli, `/` ile biten adres. */
  url: string;
  /** Yalnızca aramayı kolaylaştıran eş anlamlı sözcükler; sayfada gösterilmez. */
  keywords?: string;
}

export interface SearchResult { entry: SearchEntry; score: number }

/**
 * Aramada karşılaştırma için metni sadeleştirir: küçük harf (dile uygun), aksan ve Türkçe
 * harflerin (ç ğ ı ö ş ü) sade karşılıkları, noktalama yerine boşluk.
 */
export function normalizeText(input: string, lang: Lang): string {
  return input
    .toLocaleLowerCase(lang === 'tr' ? 'tr' : 'en')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function tokenize(query: string, lang: Lang): string[] {
  const n = normalizeText(query, lang);
  return n ? n.split(' ') : [];
}

const TYPE_ORDER: Record<EntryType, number> = { tool: 0, guide: 1, page: 2 };

const startsWord = (haystack: string, token: string): boolean => (' ' + haystack).includes(' ' + token);
const isWord = (haystack: string, token: string): boolean => (' ' + haystack + ' ').includes(' ' + token + ' ');

/** Bir sözcüğün bir kayıttaki en iyi puanı; hiçbir alanda yoksa 0. */
function tokenScore(token: string, title: string, keywords: string, description: string): number {
  // Tam sözcük eşleşmesi, sözcük başı eşleşmesinden üstündür (ör. "yaş" → "yas", "yasası"nı değil "yaş"ı bulmalı).
  if (isWord(title, token)) return 14;
  if (keywords && isWord(keywords, token)) return 11;
  if (startsWord(title, token)) return 10;
  if (keywords && startsWord(keywords, token)) return 7;
  if (token.length < 2) return 0; // tek harf yalnızca sözcük başında eşleşir
  if (title.includes(token)) return 6;
  if (keywords.includes(token)) return 5;
  if (description.includes(token)) return 2;
  return 0;
}

/**
 * Tüm sorgu sözcüklerini içeren kayıtları puanlayıp sıralar (VE mantığı).
 * Boş sorguda boş liste döner. Puan eşitse: araç, rehber, sayfa; sonra başlığa göre.
 */
export function searchEntries(entries: readonly SearchEntry[], query: string, lang: Lang, limit = 30): SearchResult[] {
  const tokens = tokenize(query, lang);
  if (tokens.length === 0) return [];
  const phrase = tokens.join(' ');
  const out: SearchResult[] = [];
  for (const entry of entries) {
    const title = normalizeText(entry.title, lang);
    const keywords = entry.keywords ? normalizeText(entry.keywords, lang) : '';
    const description = normalizeText(entry.description, lang);
    let score = 0;
    let all = true;
    for (const t of tokens) {
      const s = tokenScore(t, title, keywords, description);
      if (s === 0) { all = false; break; }
      score += s;
    }
    if (!all) continue;
    if (tokens.length > 1 && title.includes(phrase)) score += 5;
    out.push({ entry, score });
  }
  out.sort(
    (a, b) =>
      b.score - a.score ||
      TYPE_ORDER[a.entry.type] - TYPE_ORDER[b.entry.type] ||
      a.entry.title.localeCompare(b.entry.title, lang),
  );
  return out.slice(0, limit);
}
