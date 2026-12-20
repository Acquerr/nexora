import { tr } from './tr';
import { en, type Dict } from './en';
import { toolsTr } from './tools.tr';
import { toolsEn, type ToolsDict } from './tools.en';

export type Lang = 'tr' | 'en';
export const languages: Lang[] = ['tr', 'en'];
export const defaultLang: Lang = 'tr';

const dictionaries: Record<Lang, Dict> = { tr, en };

export function useTranslations(lang: Lang): Dict {
  return dictionaries[lang];
}

const toolDictionaries: Record<Lang, ToolsDict> = { tr: toolsTr, en: toolsEn };

export function useToolTexts(lang: Lang): ToolsDict {
  return toolDictionaries[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'tr' ? 'en' : 'tr';
}

/** Dil başına, dil önekinden sonraki yol. Yerelleştirilmiş adresler (slug) için kullanılır. */
export type AltPaths = Partial<Record<Lang, string>>;

/** Verilen dil için yolu seçer: `alt` içinde varsa onu, yoksa `path`'i. */
export function pathFor(lang: Lang, path = '', alt?: AltPaths): string {
  return alt?.[lang] ?? path;
}

/** `/tr/` gibi dil önekli yol üretir. path "/" ile başlamaz, "/" ile biter. */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}
