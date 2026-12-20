import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'OpenStax – Fizik, 19.4 Elektrik gücü', url: 'https://openstax.org/books/physics/pages/19-4-electric-power', note: 'P = IV, ve Ohm yasası (V = IR) yerine konarak P = V²/R ile P = I²R. Güç watt (J/sn) ile ölçülür. 12 V ve 100 Ω için 0,12 A ve yaklaşık 1,4 W; 120 V’ta 60 W’lık ampul için 0,50 A.' },
  ],
  en: [
    { label: 'OpenStax – Physics, 19.4 Electric power', url: 'https://openstax.org/books/physics/pages/19-4-electric-power', note: 'P = IV, and substituting Ohm’s law (V = IR) gives P = V²/R and P = I²R. Power is measured in watts (J/s). 12 V across 100 Ω gives 0.12 A and about 1.4 W; a 60 W bulb on 120 V draws 0.50 A.' },
  ],
} as const;

export const ohmsGuide: Guide = {
  id: 'ohms-law',
  tr: {
    title: 'Ohm yasası ve güç formülleri: V, I, R ve P arasındaki bağıntı',
    description: 'V = I·R ve P = V·I. İkisinden P = V²/R ile P = I²R çıkar. İkisini bilince diğerlerini bulma ve sayısal örnekler, kaynağıyla.',
    slug: 'ohm-yasasi-ve-guc-formulleri',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.tr,
    tool: 'ohmsLaw',
    lead: 'Gerilim (V), akım (I), direnç (R) ve güç (P) birbirine iki bağıntıyla bağlıdır. Bunlardan ikisini bilirseniz diğer ikisini bulabilirsiniz.',
    sections: [
      {
        h: 'İki temel bağıntı',
        p: [
          'Ohm yasası: V = I × R. Güç: P = I × V (watt = amper × volt).',
          'OpenStax’ın gösterdiği gibi, Ohm yasasını güç formülüne yerleştirince iki biçim daha çıkar: I = V/R yerine konunca P = V²/R, V = IR yerine konunca P = I²R.',
        ],
      },
      {
        h: 'Hangi ikiliden ne bulunur?',
        list: [
          'V ve I biliniyorsa: R = V/I, P = V·I',
          'V ve R biliniyorsa: I = V/R, P = V²/R',
          'V ve P biliniyorsa: I = P/V, R = V²/P',
          'I ve R biliniyorsa: V = I·R, P = I²·R',
          'I ve P biliniyorsa: V = P/I, R = P/I²',
          'R ve P biliniyorsa: V = √(P·R), I = √(P/R)',
        ],
        p: ['Altı çiftin hepsi için formüller aşağıdaki araçta kullanılır.'],
      },
      {
        h: 'Sayısal örnekler',
        list: [
          '12 V, 100 Ω: akım 12 ÷ 100 = 0,12 A, güç 12² ÷ 100 = 1,44 W (OpenStax’ta yaklaşık 1,4 W)',
          '120 V’ta 60 W’lık ampul: akım 60 ÷ 120 = 0,5 A, direnç 120² ÷ 60 = 240 Ω',
          '12 V ve 2 A: direnç 6 Ω, güç 24 W',
        ],
        p: [],
      },
      {
        h: 'Kapsam ve sınırlar',
        p: [
          'Bu rehber ve araç doğru akım ile dirençsel devreleri kapsar. Bir değer sıfır olduğunda bölme gereken bazı çiftler (örneğin V ve I bilinirken I = 0) belirsizdir; araç bu durumlarda hesap yapmak yerine uyarı verir. Negatif değer kabul edilmez.',
        ],
      },
    ],
  },
  en: {
    title: 'Ohm’s law and the power formulas: how V, I, R and P relate',
    description: 'V = I·R and P = V·I. From these come P = V²/R and P = I²R. Finding the other two from any pair, with worked examples and a source.',
    slug: 'ohms-law-and-power-formulas',
    lang: 'en',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.en,
    tool: 'ohmsLaw',
    lead: 'Voltage (V), current (I), resistance (R) and power (P) are tied together by two relations. Know any two and you can find the other two.',
    sections: [
      {
        h: 'Two basic relations',
        p: [
          'Ohm’s law: V = I × R. Power: P = I × V (watts = amperes × volts).',
          'As OpenStax shows, putting Ohm’s law into the power formula gives two more forms: substituting I = V/R gives P = V²/R, and substituting V = IR gives P = I²R.',
        ],
      },
      {
        h: 'What you can find from each pair',
        list: [
          'Given V and I: R = V/I, P = V·I',
          'Given V and R: I = V/R, P = V²/R',
          'Given V and P: I = P/V, R = V²/P',
          'Given I and R: V = I·R, P = I²·R',
          'Given I and P: V = P/I, R = P/I²',
          'Given R and P: V = √(P·R), I = √(P/R)',
        ],
        p: ['The tool below uses the formulas for all six pairs.'],
      },
      {
        h: 'Worked examples',
        list: [
          '12 V across 100 Ω: current 12 ÷ 100 = 0.12 A, power 12² ÷ 100 = 1.44 W (about 1.4 W in OpenStax)',
          'A 60 W bulb on 120 V: current 60 ÷ 120 = 0.5 A, resistance 120² ÷ 60 = 240 Ω',
          '12 V and 2 A: resistance 6 Ω, power 24 W',
        ],
        p: [],
      },
      {
        h: 'Scope and limits',
        p: [
          'This guide and the tool cover direct current and resistive circuits. When a value is zero, some pairs that require division (for example V and I given with I = 0) are undefined; the tool shows a warning instead of calculating. Negative values are not accepted.',
        ],
      },
    ],
  },
};
