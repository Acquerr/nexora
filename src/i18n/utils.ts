import { tr } from './tr';
import { en, type Dict } from './en';

export type Lang = 'tr' | 'en';
export const languages: Lang[] = ['tr', 'en'];
export const defaultLang: Lang = 'tr';

const dictionaries: Record<Lang, Dict> = { tr, en };

export function useTranslations(lang: Lang): Dict {
  return dictionaries[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'tr' ? 'en' : 'tr';
}

/** `/tr/` gibi dil önekli yol üretir. path "/" ile başlamaz, "/" ile biter. */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}
