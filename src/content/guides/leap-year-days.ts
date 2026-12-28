import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'U.S. Naval Observatory – Leap Years', url: 'https://aa.usno.navy.mil/faq/leap_years', note: '4’e bölünen yıllar artıktır; 400’e bölünmeyen yüzyıl yılları hariç. Ortalama Gregoryen yılı 365,2425 gündür.' },
    { label: 'Hong Kong Observatory – Leap Year', url: 'https://www.hko.gov.hk/en/gts/time/basicterms-leapyear.htm', note: '2000 artık yıldır; 1700, 1800 ve 1900 artık yıl değildir.' },
    { label: 'Wikipedia – Gregorian calendar', url: 'https://www.wikipedia.com/wiki/Gregorian_year', note: '400 yıllık döngü: 97 artık yıl, 146 097 gün.' },
  ],
  en: [
    { label: 'U.S. Naval Observatory – Leap Years', url: 'https://aa.usno.navy.mil/faq/leap_years', note: 'Years divisible by 4 are leap years, except century years not divisible by 400. The average Gregorian year is 365.2425 days.' },
    { label: 'Hong Kong Observatory – Leap Year', url: 'https://www.hko.gov.hk/en/gts/time/basicterms-leapyear.htm', note: '2000 is a leap year; 1700, 1800 and 1900 are not.' },
    { label: 'Wikipedia – Gregorian calendar', url: 'https://www.wikipedia.com/wiki/Gregorian_year', note: 'The 400-year cycle: 97 leap years and 146,097 days.' },
  ],
} as const;

export const leapGuide: Guide = {
  id: 'leap-year-days',
  tr: {
    title: 'Artık yıl kuralı ve iki tarih arası gün sayımı',
    description: 'Hangi yıllar artıktır, neden 1900 değil de 2000 artıktır ve iki tarih arasındaki günler nasıl sayılır? Örnekler ve kaynaklarıyla.',
    slug: 'artik-yil-kurali-ve-gun-sayimi',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-27',
    updated: '2026-12-27',
    sources: sources.tr,
    tool: 'dateCalc',
    lead: 'Bir yılın 365 mi 366 gün olduğu ve iki tarih arasında kaç gün geçtiği, takvim hesaplarının temelidir. Kurallar basit ama yüzyıl yıllarında kolayca karıştırılır.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'Bir yıl 4’e bölünüyorsa artıktır; ancak 100’e bölünen yıllar yalnızca 400’e de bölünüyorsa artıktır. Artık yıl 366, diğer yıllar 365 gündür; fazladan gün 29 Şubat’tır.',
        ],
      },
      {
        h: 'Örnekler',
        list: [
          '2024: artık yıl (4’e bölünür)',
          '2023: artık yıl değil (4’e bölünmez)',
          '1900: artık yıl değil (100’e bölünür, 400’e bölünmez)',
          '2000: artık yıl (400’e bölünür)',
          '2100: artık yıl değil (100’e bölünür, 400’e bölünmez)',
        ],
        p: [],
      },
      {
        h: 'Kural neden böyle?',
        p: [
          'Gregoryen takvimde 400 yıllık bir döngüde 97 artık yıl bulunur. Bu, döngüyü 146 097 gün yapar ve ortalama yılı 365,2425 güne getirir; böylece takvim mevsimlerle uyumlu kalır.',
        ],
      },
      {
        h: 'İki tarih arasındaki gün nasıl sayılır?',
        list: [
          '1 Ocak 2024 → 1 Ocak 2025: 366 gün',
          '1 Ocak 2023 → 1 Ocak 2024: 365 gün',
          '1 Ocak → 2 Ocak: 1 gün',
        ],
        p: [
          'Fark, bitiş günü eksi başlangıç günüdür; başlangıç günü sayılmaz. İki günü de saymak isterseniz sonuca 1 ekleyin.',
        ],
      },
      {
        h: 'Ay eklerken ay sonu sorunu',
        list: [
          '31 Ocak 2023 + 1 ay = 28 Şubat 2023',
          '31 Ocak 2024 + 1 ay = 29 Şubat 2024',
          '29 Şubat 2024 + 1 yıl = 28 Şubat 2025',
        ],
        p: [
          'Hedef ayda o gün yoksa gün, ayın son gününe indirilir. Bu, Nexora’daki tarih hesaplayıcının kuralıdır; başka yazılımlar farklı davranabilir. Aşağıdaki araçla kendi tarihlerinizi deneyebilirsiniz.',
        ],
      },
    ],
  },
  en: {
    title: 'Leap years and counting days between dates',
    description: 'Which years are leap years, why 2000 is one and 1900 is not, and how to count the days between two dates. Examples and sources.',
    slug: 'leap-years-and-counting-days',
    lang: 'en',
    category: 'guides',
    published: '2026-12-27',
    updated: '2026-12-27',
    sources: sources.en,
    tool: 'dateCalc',
    lead: 'Whether a year has 365 or 366 days, and how many days pass between two dates, underpins every calendar calculation. The rules are simple but easy to mix up for century years.',
    sections: [
      {
        h: 'Short answer',
        p: [
          'A year divisible by 4 is a leap year, but a year divisible by 100 is a leap year only if it is also divisible by 400. A leap year has 366 days, other years 365; the extra day is 29 February.',
        ],
      },
      {
        h: 'Examples',
        list: [
          '2024: leap year (divisible by 4)',
          '2023: not a leap year (not divisible by 4)',
          '1900: not a leap year (divisible by 100, not by 400)',
          '2000: leap year (divisible by 400)',
          '2100: not a leap year (divisible by 100, not by 400)',
        ],
        p: [],
      },
      {
        h: 'Why this rule?',
        p: [
          'In the Gregorian calendar, a 400-year cycle contains 97 leap years. That makes the cycle 146,097 days and the average year 365.2425 days, which keeps the calendar aligned with the seasons.',
        ],
      },
      {
        h: 'How are the days between two dates counted?',
        list: [
          '1 January 2024 → 1 January 2025: 366 days',
          '1 January 2023 → 1 January 2024: 365 days',
          '1 January → 2 January: 1 day',
        ],
        p: [
          'The difference is the end day minus the start day; the start day is not counted. If you want to count both days, add 1.',
        ],
      },
      {
        h: 'The month-end problem when adding months',
        list: [
          '31 January 2023 + 1 month = 28 February 2023',
          '31 January 2024 + 1 month = 29 February 2024',
          '29 February 2024 + 1 year = 28 February 2025',
        ],
        p: [
          'If the day does not exist in the target month, it falls back to the last day of that month. This is the rule used by Nexora’s date calculator; other software may behave differently. You can try your own dates with the tool below.',
        ],
      },
    ],
  },
};
