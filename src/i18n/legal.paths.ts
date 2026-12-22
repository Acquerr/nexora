import { localePath, type AltPaths, type Lang } from './utils';

export type LegalId = 'privacy' | 'cookies' | 'about';

/** Dil önekinden sonraki yol, dil başına. */
export const LEGAL_PATHS: Record<LegalId, Record<Lang, string>> = {
  privacy: { tr: 'gizlilik', en: 'privacy' },
  cookies: { tr: 'cerez-politikasi', en: 'cookie-policy' },
  about: { tr: 'hakkinda', en: 'about' },
};

export const legalAlt = (id: LegalId): AltPaths => LEGAL_PATHS[id];
export const legalHref = (lang: Lang, id: LegalId): string => localePath(lang, LEGAL_PATHS[id][lang]);
