import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'IEEE Technology Navigator – kWh', url: 'https://technav.ieee.org/topic/kwh/', note: 'kWh, bir saat boyunca sürdürülen bir kilovatlık gücün enerjisidir; konut faturaları kWh ile gösterilir; 2 kW’lık ısıtıcı 3 saatte 6 kWh harcar.' },
  ],
  en: [
    { label: 'IEEE Technology Navigator – kWh', url: 'https://technav.ieee.org/topic/kwh/', note: 'A kWh is the energy of one kilowatt sustained for one hour; residential bills are expressed in kWh; a 2 kW heater running three hours uses 6 kWh.' },
  ],
} as const;

export const kwhGuide: Guide = {
  id: 'kwh-cost',
  tr: {
    title: 'kWh nedir, bir cihazın elektrik maliyeti nasıl hesaplanır?',
    description: 'kWh = watt × saat ÷ 1000; maliyet = kWh × birim fiyat. Formül ve adım adım örnek, kaynağıyla.',
    slug: 'kwh-nedir-elektrik-maliyeti-hesabi',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.tr,
    tool: 'electricityCost',
    lead: 'Elektrik faturası kilovatsaat (kWh) üzerinden hesaplanır. Bir cihazın kaç kWh harcadığını, gücünden ve kullanım süresinden bulabilirsiniz.',
    sections: [
      {
        h: 'kWh nedir?',
        p: [
          'IEEE’nin tanımıyla kWh, bir saat boyunca sürdürülen bir kilovatlık gücün enerjisine eşit bir enerji birimidir. Konut faturaları kWh cinsinden ifade edilir.',
          'IEEE’nin örneği: 2 kW’lık bir ısıtıcı üç saat çalışırsa 6 kWh harcar.',
        ],
      },
      {
        h: 'Formül',
        p: [
          'Güç watt (W) ile verilir, 1 kW = 1000 W’tır. Bu yüzden:',
          'kWh = watt × saat ÷ 1000',
          'Maliyet = kWh × 1 kWh’nin birim fiyatı',
        ],
      },
      {
        h: 'Adım adım örnek',
        p: ['Gücü 100 W olan bir cihaz günde 5 saat çalışsın. Birim fiyat için varsayımsal bir değer olan 4 para birimi/kWh kullanıyoruz; gerçek tarifeniz farklı olabilir.'],
        list: [
          'Günlük: 100 × 5 ÷ 1000 = 0,5 kWh',
          'Aylık (30 gün): 0,5 × 30 = 15 kWh',
          'Yıllık (365 gün): 0,5 × 365 = 182,5 kWh',
          'Aylık maliyet: 15 × 4 = 60 para birimi',
        ],
      },
      {
        h: 'Birim fiyatı nereden bulursunuz?',
        p: [
          'Tarifeler zamanla değiştiği için bu sitede sabit bir fiyat yazmıyoruz. Güncel birim fiyatı kendi faturanızdan ya da elektrik dağıtım şirketinizden öğrenip araca girin.',
        ],
      },
      {
        h: 'Kendi cihazınızı hesaplayın',
        p: ['Aşağıdaki araca gücü, günlük kullanım süresini ve birim fiyatı girerek günlük, aylık ve yıllık tüketim ile maliyeti görebilirsiniz.'],
      },
    ],
  },
  en: {
    title: 'What is a kWh, and how to work out what a device costs to run',
    description: 'kWh = watts × hours ÷ 1000; cost = kWh × unit price. The formula and a step-by-step example, with a source.',
    slug: 'what-is-a-kwh-electricity-cost',
    lang: 'en',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.en,
    tool: 'electricityCost',
    lead: 'Electricity bills are based on kilowatt hours (kWh). You can find how many kWh a device uses from its power and how long it runs.',
    sections: [
      {
        h: 'What is a kWh?',
        p: [
          'IEEE defines a kWh as a unit of energy equal to one kilowatt of power sustained for one hour. Residential bills are expressed in kWh.',
          'IEEE’s example: a 2 kW space heater running for three hours uses 6 kWh.',
        ],
      },
      {
        h: 'The formula',
        p: [
          'Power is given in watts (W), and 1 kW = 1000 W. So:',
          'kWh = watts × hours ÷ 1000',
          'Cost = kWh × the price per kWh',
        ],
      },
      {
        h: 'A step-by-step example',
        p: ['Say a device rated at 100 W runs 5 hours a day. For the unit price we use an assumed value of 4 currency units per kWh; your actual tariff may differ.'],
        list: [
          'Daily: 100 × 5 ÷ 1000 = 0.5 kWh',
          'Monthly (30 days): 0.5 × 30 = 15 kWh',
          'Yearly (365 days): 0.5 × 365 = 182.5 kWh',
          'Monthly cost: 15 × 4 = 60 currency units',
        ],
      },
      {
        h: 'Where to find the unit price',
        p: [
          'Tariffs change over time, so this site does not hard-code a price. Take the current unit price from your own bill or your electricity supplier and enter it in the tool.',
        ],
      },
      {
        h: 'Work out your own device',
        p: ['Enter the power, daily hours and unit price in the tool below to see daily, monthly and yearly consumption and cost.'],
      },
    ],
  },
};
