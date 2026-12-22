import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'OpenStax – Fizik, 19.4 Elektrik gücü', url: 'https://openstax.org/books/physics/pages/19-4-electric-power', note: 'Güç = gerilim × akım (P = IV); güç watt (J/sn) ile ölçülür. Sayfadaki pil örneği, mA·h değerinden ve akımdan çalışma süresini bulur.' },
    { label: 'IEEE Technology Navigator – kWh', url: 'https://technav.ieee.org/topic/kwh/', note: 'Enerji birimi, gücün süreyle çarpımıdır (kilovat saat).' },
  ],
  en: [
    { label: 'OpenStax – Physics, 19.4 Electric power', url: 'https://openstax.org/books/physics/pages/19-4-electric-power', note: 'Power = voltage × current (P = IV); power is measured in watts (J/s). The battery example on the page finds a runtime from an mA·h rating and a current.' },
    { label: 'IEEE Technology Navigator – kWh', url: 'https://technav.ieee.org/topic/kwh/', note: 'The energy unit is power multiplied by time (kilowatt hour).' },
  ],
} as const;

export const mahGuide: Guide = {
  id: 'mah-vs-wh',
  tr: {
    title: 'mAh ile Wh farkı: powerbank ne kadar dayanır?',
    description: 'mAh enerji değil, elektrik yüküdür. Wh = mAh × V ÷ 1000. Farklı gerilimli pilleri karşılaştırma ve çalışma süresi hesabı, kaynaklarıyla.',
    slug: 'mah-ile-wh-farki',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-22',
    updated: '2026-12-22',
    sources: sources.tr,
    tool: 'batteryRuntime',
    lead: 'Pil ve powerbank etiketlerindeki mAh değeri, tek başına pilin ne kadar enerji taşıdığını söylemez. Enerji için gerilim de gerekir.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'mAh (miliamper saat) bir pilin verebileceği elektrik yükünü gösterir. Enerji (Wh) ise bu değerin gerilimle çarpımıdır: Wh = mAh × V ÷ 1000.',
        ],
      },
      {
        h: 'Neden gerilim gerekli?',
        p: [
          'Güç, gerilim ile akımın çarpımıdır (P = V × I) ve watt ile ölçülür. Enerji ise gücün süreyle çarpımıdır; IEEE bu yüzden kilovat saati bir saat boyunca sürdürülen bir kilovatlık güç olarak tanımlar. Aynı akım ve süre, gerilim yüksekse daha çok enerji demektir.',
        ],
      },
      {
        h: 'Aynı mAh, farklı enerji',
        p: ['İki pilin etiketinde de 10000 mAh yazsın:'],
        list: [
          '3,7 V’luk pil: 10000 × 3,7 ÷ 1000 = 37 Wh',
          '7,4 V’luk pil: 10000 × 7,4 ÷ 1000 = 74 Wh',
        ],
      },
      {
        h: 'Çalışma süresi nasıl bulunur?',
        p: [
          'Süre (saat) = enerji (Wh) ÷ cihazın gücü (W). 37 Wh’lik bir pil, 10 W çeken bir cihazı kuramsal olarak 37 ÷ 10 = 3,7 saat, yani 3 saat 42 dakika çalıştırır.',
          'Gerçek süre bundan kısa olabilir; gerilim dönüştürme gibi kayıplar enerjinin tamamının cihaza ulaşmasını engelleyebilir. Hesaplayıcıdaki verimlilik alanı bunu yaklaşık olarak hesaba katmanızı sağlar. Örneğin %80 verimlilikte aynı pil 2,96 saat (2 saat 57 dakika 36 saniye) dayanır.',
        ],
      },
      {
        h: 'Kendi pilinizi hesaplayın',
        p: ['Aşağıdaki araca kapasiteyi, etikette yazan gerilimi ve cihazın gücünü girerek Wh karşılığını ve süreyi görebilirsiniz.'],
      },
    ],
  },
  en: {
    title: 'mAh vs Wh: how long will a power bank last?',
    description: 'mAh is electric charge, not energy. Wh = mAh × V ÷ 1000. Comparing batteries of different voltage and working out a runtime, with sources.',
    slug: 'mah-vs-wh-explained',
    lang: 'en',
    category: 'guides',
    published: '2026-12-22',
    updated: '2026-12-22',
    sources: sources.en,
    tool: 'batteryRuntime',
    lead: 'The mAh figure on a battery or power bank label does not tell you, by itself, how much energy it holds. For energy you also need the voltage.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'mAh (milliamp hours) shows the electric charge a battery can deliver. Energy (Wh) is that value multiplied by the voltage: Wh = mAh × V ÷ 1000.',
        ],
      },
      {
        h: 'Why voltage matters',
        p: [
          'Power is voltage times current (P = V × I) and is measured in watts. Energy is power times time, which is why IEEE defines the kilowatt hour as one kilowatt sustained for one hour. For the same current and time, a higher voltage means more energy.',
        ],
      },
      {
        h: 'Same mAh, different energy',
        p: ['Say two batteries are both labelled 10000 mAh:'],
        list: [
          'A 3.7 V battery: 10000 × 3.7 ÷ 1000 = 37 Wh',
          'A 7.4 V battery: 10000 × 7.4 ÷ 1000 = 74 Wh',
        ],
      },
      {
        h: 'How to find the runtime',
        p: [
          'Runtime (hours) = energy (Wh) ÷ device power (W). A 37 Wh battery running a device that draws 10 W lasts 37 ÷ 10 = 3.7 hours in theory, which is 3 hours 42 minutes.',
          'The real runtime can be shorter; losses such as voltage conversion can keep some of the energy from reaching the device. The efficiency field in the calculator lets you allow for that roughly. At 80% efficiency, for example, the same battery lasts 2.96 hours (2 hours 57 minutes 36 seconds).',
        ],
      },
      {
        h: 'Work out your own battery',
        p: ['Enter the capacity, the voltage printed on the label and the device’s power in the tool below to see the Wh equivalent and the runtime.'],
      },
    ],
  },
};
