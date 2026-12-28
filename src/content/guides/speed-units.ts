import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'NIST – Guide to the SI, Chapter 5: Units Outside the SI', url: 'https://www.nist.gov/pml/nist-guide-si-chapter-5', note: '1 deniz mili = 1852 m; 1 knot = 1 deniz mili/saat = (1852/3600) m/s.' },
    { label: 'UK Statutory Instrument 1995/1804 – Units of Measurement Regulations', url: 'https://legislation.gov.uk/uksi/1995/1804/data.pdf', note: 'Tam değer: 1 mil = 1,609344 km.' },
  ],
  en: [
    { label: 'NIST – Guide to the SI, Chapter 5: Units Outside the SI', url: 'https://www.nist.gov/pml/nist-guide-si-chapter-5', note: '1 nautical mile = 1852 m; 1 knot = 1 nautical mile per hour = (1852/3600) m/s.' },
    { label: 'UK Statutory Instrument 1995/1804 – Units of Measurement Regulations', url: 'https://legislation.gov.uk/uksi/1995/1804/data.pdf', note: 'Exact value: 1 mile = 1.609344 km.' },
  ],
} as const;

export const speedUnitsGuide: Guide = {
  id: 'speed-units',
  tr: {
    title: 'km/sa, mph ve knot nasıl çevrilir?',
    description: '100 km/sa kaç mph ve kaç knot eder? Üç birimin tam tanımları, çevirme formülleri ve örnekler, kaynaklarıyla.',
    slug: 'km-sa-mph-ve-knot-cevirme',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-27',
    updated: '2026-12-27',
    sources: sources.tr,
    tool: 'unitConvert',
    lead: 'Karayolunda km/sa, ABD ve İngiltere’de mph, denizde ve havacılıkta knot kullanılır. Üçü de tam tanımlı birimlerdir; çevirmek için yalnızca iki sabit gerekir.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          '1 mph = 1,609344 km/sa ve 1 knot = 1,852 km/sa’tir (ikisi de tam değer). km/sa değerini mph’e çevirmek için 1,609344’e, knot’a çevirmek için 1,852’ye bölün.',
        ],
      },
      {
        h: 'Tanımlar',
        list: [
          '1 mil = 1609,344 m; 1 mph = 1609,344 ÷ 3600 = 0,44704 m/sn',
          '1 deniz mili = 1852 m; 1 knot = 1852 ÷ 3600 m/sn ≈ 0,514444 m/sn',
          '1 km/sa = 1000 ÷ 3600 m/sn ≈ 0,277778 m/sn',
        ],
        p: [],
      },
      {
        h: 'Örnekler',
        list: [
          '100 km/sa ≈ 62,14 mph ≈ 54,00 knot',
          '60 mph ≈ 96,56 km/sa',
          '30 knot = 55,56 km/sa',
          '1 knot ≈ 1,1508 mph',
        ],
        p: [],
      },
      {
        h: 'Hızlı tahmin',
        p: [
          'mph değerini km/sa’e kabaca çevirmek için 1,6 ile çarpabilirsiniz: 60 mph yaklaşık 96 km/sa eder (tam değer 96,56). Kesin sonuç için aşağıdaki aracı kullanın.',
        ],
      },
    ],
  },
  en: {
    title: 'How to convert km/h, mph and knots',
    description: 'How many mph and knots is 100 km/h? The exact definitions of the three units, conversion formulas and examples, with sources.',
    slug: 'convert-kmh-mph-knots',
    lang: 'en',
    category: 'guides',
    published: '2026-12-27',
    updated: '2026-12-27',
    sources: sources.en,
    tool: 'unitConvert',
    lead: 'Roads use km/h, the US and the UK use mph, and the sea and the air use knots. All three are exactly defined units; converting between them needs only two constants.',
    sections: [
      {
        h: 'Short answer',
        p: [
          '1 mph = 1.609344 km/h and 1 knot = 1.852 km/h (both exact). To convert km/h to mph, divide by 1.609344; to knots, divide by 1.852.',
        ],
      },
      {
        h: 'Definitions',
        list: [
          '1 mile = 1609.344 m; 1 mph = 1609.344 ÷ 3600 = 0.44704 m/s',
          '1 nautical mile = 1852 m; 1 knot = 1852 ÷ 3600 m/s ≈ 0.514444 m/s',
          '1 km/h = 1000 ÷ 3600 m/s ≈ 0.277778 m/s',
        ],
        p: [],
      },
      {
        h: 'Examples',
        list: [
          '100 km/h ≈ 62.14 mph ≈ 54.00 knots',
          '60 mph ≈ 96.56 km/h',
          '30 knots = 55.56 km/h',
          '1 knot ≈ 1.1508 mph',
        ],
        p: [],
      },
      {
        h: 'A quick estimate',
        p: [
          'To roughly convert mph to km/h, multiply by 1.6: 60 mph is about 96 km/h (the exact value is 96.56). For an exact result, use the tool below.',
        ],
      },
    ],
  },
};
