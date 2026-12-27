import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'NIST – SP 1038: The International System of Units (SI) – Conversion Factors for General Use', url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication1038.pdf', note: 'İnç, pound ve galon gibi ABD birimlerinin SI karşılıkları olarak tanımlanması; inç tam 2,54 cm.' },
    { label: 'EIA – Monthly Energy Review, Appendix B', url: 'https://www.eia.doe.gov/mer/pdf/mer_b.pdf', note: '1 mil = 1,609344 km (tam); 1 ABD galonu ≈ 3,785412 L.' },
    { label: 'Wikipedia – Litre', url: 'https://www.wikipedia.org/wiki/Liter', note: 'Tam değerler: 1 ABD galonu = 3,785411784 L, 1 İngiliz galonu = 4,54609 L.' },
  ],
  en: [
    { label: 'NIST – SP 1038: The International System of Units (SI) – Conversion Factors for General Use', url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication1038.pdf', note: 'US units such as the inch, pound and gallon are defined in terms of SI units; the inch is exactly 2.54 cm.' },
    { label: 'EIA – Monthly Energy Review, Appendix B', url: 'https://www.eia.doe.gov/mer/pdf/mer_b.pdf', note: '1 mile = 1.609344 km (exact); 1 US gallon ≈ 3.785412 L.' },
    { label: 'Wikipedia – Litre', url: 'https://www.wikipedia.org/wiki/Liter', note: 'Exact values: 1 US gallon = 3.785411784 L, 1 imperial gallon = 4.54609 L.' },
  ],
} as const;

export const fuelGuide: Guide = {
  id: 'mpg-vs-l100',
  tr: {
    title: 'mpg ve L/100 km: ABD ile İngiliz galonu farkı',
    description: '30 mpg kaç L/100 km eder? ABD ve İngiliz galonu neden farklı sonuç verir; formüller ve örnekler, kaynaklarıyla.',
    slug: 'mpg-ve-l-100-km-farki',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-25',
    updated: '2026-12-25',
    sources: sources.tr,
    tool: 'fuelEconomy',
    lead: 'Türkiye’de yakıt tüketimi genellikle 100 km’de litre olarak verilir; ABD ve Birleşik Krallık’ta ise mpg (galon başına mil) kullanılır. İkisini çevirmek için hangi galonun kastedildiğini bilmek gerekir.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'mpg, bir galon yakıtla gidilen mildir; L/100 km ise 100 km için gereken litredir. İkisi ters yönde çalışır: mpg büyüdükçe L/100 km küçülür.',
          'Çevirmek için L/100 km = 235,2146 ÷ mpg (ABD galonu) veya L/100 km = 282,4809 ÷ mpg (İngiliz galonu) kullanılır.',
        ],
      },
      {
        h: 'Neden iki ayrı mpg var?',
        list: [
          '1 ABD galonu = 3,785411784 L',
          '1 İngiliz galonu = 4,54609 L',
          '1 mil = 1,609344 km',
        ],
        p: [
          'İngiliz galonu daha büyük olduğu için aynı araç İngiliz mpg ile daha yüksek görünür: 30 mpg (ABD) yaklaşık 36,03 mpg (İngiliz) eder.',
        ],
      },
      {
        h: 'Sayısal örnekler',
        list: [
          '30 mpg (ABD) ≈ 7,84 L/100 km',
          '30 mpg (İngiliz) ≈ 9,42 L/100 km',
          '8 L/100 km ≈ 29,40 mpg (ABD) ≈ 35,31 mpg (İngiliz)',
        ],
        p: [],
      },
      {
        h: 'mpg artışı neden yanıltıcı olabilir?',
        p: [
          'mpg ile yakıt tasarrufu doğrusal değildir, çünkü iki birim birbirinin tersidir. 100 km’de harcanan yakıt (ABD mpg ile): 10 mpg için 23,52 L, 20 mpg için 11,76 L, 30 mpg için 7,84 L, 40 mpg için 5,88 L.',
        ],
        list: [
          '10 mpg’den 20 mpg’ye çıkmak 100 km’de 11,76 L tasarruf sağlar',
          '30 mpg’den 40 mpg’ye çıkmak ise yalnızca 1,96 L tasarruf sağlar',
        ],
      },
      {
        h: 'Kapsam',
        p: [
          'Bu rehber ve araç yalnızca birim çevirir; aracın gerçek tüketimini ölçmez. Gerçek tüketim yola, hıza ve yüke göre değişir.',
        ],
      },
    ],
  },
  en: {
    title: 'mpg vs L/100 km: US and UK gallons',
    description: 'How many L/100 km is 30 mpg? Why US and UK gallons give different results; formulas and worked examples, with sources.',
    slug: 'mpg-vs-l-100-km-us-uk-gallons',
    lang: 'en',
    category: 'guides',
    published: '2026-12-25',
    updated: '2026-12-25',
    sources: sources.en,
    tool: 'fuelEconomy',
    lead: 'Much of the world quotes fuel use in liters per 100 km, while the US and the UK use mpg (miles per gallon). Converting between them requires knowing which gallon is meant.',
    sections: [
      {
        h: 'Short answer',
        p: [
          'mpg is the miles driven on one gallon of fuel; L/100 km is the liters needed for 100 km. They work in opposite directions: as mpg rises, L/100 km falls.',
          'To convert, use L/100 km = 235.2146 ÷ mpg (US gallon) or L/100 km = 282.4809 ÷ mpg (imperial gallon).',
        ],
      },
      {
        h: 'Why are there two different mpg figures?',
        list: [
          '1 US gallon = 3.785411784 L',
          '1 imperial gallon = 4.54609 L',
          '1 mile = 1.609344 km',
        ],
        p: [
          'Because the imperial gallon is larger, the same car shows a higher figure in UK mpg: 30 mpg (US) is about 36.03 mpg (UK).',
        ],
      },
      {
        h: 'Worked examples',
        list: [
          '30 mpg (US) ≈ 7.84 L/100 km',
          '30 mpg (UK) ≈ 9.42 L/100 km',
          '8 L/100 km ≈ 29.40 mpg (US) ≈ 35.31 mpg (UK)',
        ],
        p: [],
      },
      {
        h: 'Why can an mpg gain be misleading?',
        p: [
          'Fuel savings are not linear in mpg, because the two units are inverses of each other. Fuel used per 100 km (with US mpg): 23.52 L at 10 mpg, 11.76 L at 20 mpg, 7.84 L at 30 mpg and 5.88 L at 40 mpg.',
        ],
        list: [
          'Going from 10 mpg to 20 mpg saves 11.76 L per 100 km',
          'Going from 30 mpg to 40 mpg saves only 1.96 L per 100 km',
        ],
      },
      {
        h: 'Scope',
        p: [
          'This guide and the tool only convert units; they do not measure a vehicle’s real consumption. Real consumption varies with road, speed and load.',
        ],
      },
    ],
  },
};
