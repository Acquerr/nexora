import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'Eurostat – Glossary: Percentage point', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_point', note: 'Yüzde puan, iki farklı yüzdeyi karşılaştırırken kullanılır; %10’dan %12’ye çıkış 2 yüzde puandır.' },
    { label: 'Eurostat – Glossary: Percentage change', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change', note: 'Yüzde değişim: (sonraki değer ÷ önceki değer − 1) × 100.' },
    { label: 'OpenStax – Prealgebra, 6.2 Solve General Applications of Percent', url: 'https://openstax.org/books/prealgebra/pages/6-2-solve-general-applications-of-percent', note: 'Yüzde artış ve azalışın özgün (eski) miktarın yüzdesi olarak bulunması.' },
  ],
  en: [
    { label: 'Eurostat – Glossary: Percentage point', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_point', note: 'The term percentage point is used when comparing two different percentages; a rise from 10% to 12% is 2 percentage points.' },
    { label: 'Eurostat – Glossary: Percentage change', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Percentage_change', note: 'Percentage change: (later value ÷ earlier value − 1) × 100.' },
    { label: 'OpenStax – Prealgebra, 6.2 Solve General Applications of Percent', url: 'https://openstax.org/books/prealgebra/pages/6-2-solve-general-applications-of-percent', note: 'Percent increase and decrease as a percent of the original amount.' },
  ],
} as const;

export const percentGuide: Guide = {
  id: 'percent-vs-points',
  tr: {
    title: 'Yüzde artış ile yüzde puan farkı nedir?',
    description: 'Faiz %20’den %25’e çıkınca 5 yüzde puan mı, %25 mi artmıştır? İkisinin farkı, formülleri ve sık yapılan hatalar, kaynaklarıyla.',
    slug: 'yuzde-artis-ile-yuzde-puan-farki',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-25',
    updated: '2026-12-25',
    sources: sources.tr,
    tool: 'percent',
    lead: 'Haberlerde ve raporlarda “yüzde” iki farklı şeyi anlatabilir: iki yüzde arasındaki doğrudan fark ya da bu farkın eski değere oranı. İkisini karıştırmak sayıları kolayca yanıltıcı yapar.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'Yüzde puan, iki yüzde arasındaki doğrudan farktır. Yüzde değişim ise bu farkın eski değere oranıdır. Bir oran %20’den %25’e çıkarsa artış 5 yüzde puandır ve aynı zamanda %25 oranında bir artıştır.',
        ],
      },
      {
        h: 'İki ölçü nasıl hesaplanır?',
        list: [
          'Yüzde puan farkı = yeni yüzde − eski yüzde (örnek: 25 − 20 = 5 puan)',
          'Yüzde değişim = (yeni − eski) ÷ eski × 100 (örnek: (25 − 20) ÷ 20 × 100 = %25)',
        ],
        p: [
          'Eurostat sözlüğü, yüzde puan teriminin iki farklı yüzdeyi karşılaştırırken kullanıldığını söyler: %10’dan %12’ye çıkış 2 yüzde puandır. Yüzde değişim formülü ise (sonraki değer ÷ önceki değer − 1) × 100’dür.',
        ],
      },
      {
        h: 'Aynı puan farkı, çok farklı oranlar verebilir',
        list: [
          '%4’ten %6’ya: 2 puan, %50 artış',
          '%20’den %25’e: 5 puan, %25 artış',
          '%60’tan %66’ya: 6 puan, %10 artış',
        ],
        p: [
          'Başlangıç yüzdesi küçükse küçük bir puan farkı bile büyük bir yüzde değişim gibi görünür. Bir haberde hangisinin kastedildiğini her zaman kontrol edin.',
        ],
      },
      {
        h: 'Ardışık yüzdeler neden birbirini götürmez?',
        list: [
          '100’e %10 ekleyip sonra %10 çıkarmak: 100 → 110 → 99 (başlangıçtan %1 düşük)',
          '100’den %20 indirip sonra %20 eklemek: 100 → 80 → 96',
        ],
        p: [
          'İkinci yüzde, yeni tutar üzerinden hesaplanır; bu yüzden artış ve azalış birbirini sıfırlamaz. Aşağıdaki araçla kendi sayılarınızı deneyebilirsiniz.',
        ],
      },
    ],
  },
  en: {
    title: 'Percent change vs percentage points',
    description: 'If a rate rises from 20% to 25%, is that 5 points or 25%? The difference between the two, the formulas and common mistakes, with sources.',
    slug: 'percent-change-vs-percentage-points',
    lang: 'en',
    category: 'guides',
    published: '2026-12-25',
    updated: '2026-12-25',
    sources: sources.en,
    tool: 'percent',
    lead: 'In news and reports, “percent” can describe two different things: the direct difference between two percentages, or that difference relative to the old value. Mixing them up makes numbers easy to misread.',
    sections: [
      {
        h: 'Short answer',
        p: [
          'A percentage point is the direct difference between two percentages. Percent change is that difference relative to the old value. If a rate rises from 20% to 25%, it has risen by 5 percentage points, and also by 25%.',
        ],
      },
      {
        h: 'How the two are calculated',
        list: [
          'Percentage-point difference = new percent − old percent (example: 25 − 20 = 5 points)',
          'Percent change = (new − old) ÷ old × 100 (example: (25 − 20) ÷ 20 × 100 = 25%)',
        ],
        p: [
          'The Eurostat glossary says the term percentage point is used when comparing two different percentages: a rise from 10% to 12% is 2 percentage points. Its percentage-change formula is (later value ÷ earlier value − 1) × 100.',
        ],
      },
      {
        h: 'The same point difference can mean very different percent changes',
        list: [
          'From 4% to 6%: 2 points, a 50% increase',
          'From 20% to 25%: 5 points, a 25% increase',
          'From 60% to 66%: 6 points, a 10% increase',
        ],
        p: [
          'When the starting percentage is small, even a small point difference looks like a large percent change. Always check which one a report means.',
        ],
      },
      {
        h: 'Why consecutive percentages do not cancel out',
        list: [
          'Adding 10% to 100 and then removing 10%: 100 → 110 → 99 (1% below the start)',
          'Taking 20% off 100 and then adding 20%: 100 → 80 → 96',
        ],
        p: [
          'The second percentage is taken from the new amount, so an increase and a decrease do not reset each other. You can try your own numbers with the tool below.',
        ],
      },
    ],
  },
};
