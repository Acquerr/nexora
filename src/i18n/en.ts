import type { tr } from './tr';

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : { readonly [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof tr>;

export const en: Dict = {
  lang: 'en',
  siteName: 'Nexora',
  meta: {
    homeTitle: 'Nexora – Sourced calculators and guides for everyday life',
    homeDescription:
      'Calculators with visible formulas and cited sources for electricity cost, download time, storage and more, plus plain-language guides.',
    notFoundTitle: 'Page not found – Nexora',
  },
  nav: { home: 'Home', tools: 'Tools', about: 'What is Nexora', principles: 'Our principles', switchLang: 'Türkçe', switchLangLabel: 'Türkçe’ye geç', skip: 'Skip to content', mainNav: 'Main navigation' },
  hero: {
    title: 'Measure it, work it out, check it yourself.',
    lead: 'Nexora is a bilingual platform that answers everyday questions, from electricity bills to download times, with tools that show their formula and their source.',
    note: 'The first calculators are live. New ones will be added to the tools page as they are ready.',
    cta: 'Browse the tools',
  },
  about: {
    title: 'What is Nexora',
    body: [
      'Nexora is being built to answer the numeric questions that come up in daily life with clear tools and short guides.',
      'It will publish in Turkish and English. Each language is written for readers of that language, not left as raw machine translation.',
    ],
  },
  principles: {
    title: 'Our principles',
    items: [
      { t: 'The formula is visible', d: 'Every calculator will show on the page how it arrives at its result.' },
      { t: 'Sources are cited', d: 'Every factual claim will link to a source you can check.' },
      { t: 'Real functionality', d: 'We do not publish tools that do not work, invented data or misleading content.' },
      { t: 'Ads never come before readers', d: 'If ads are added, they will not interrupt content and will be clearly labelled.' },
    ],
  },
  footer: {
    tagline: 'Sourced calculators and plain guides.',
    languages: 'Languages',
    rights: 'All rights reserved.',
    legalNote: 'This site currently uses no cookies, analytics or ads.',
    legal: 'Site',
    about: 'About and editorial principles',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
  },
  notFound: { title: 'That page does not exist', body: 'The address may be mistyped, or the page may have been removed.', cta: 'Back to home' },
};
