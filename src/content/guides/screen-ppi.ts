import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'How-To Geek – Piksel yoğunluğu nedir?', url: 'https://www.howtogeek.com/747632/what-is-pixel-density-and-how-does-it-affect-image-quality/', note: 'PPI tanımı, köşegen üzerinden hesabı ve izleme mesafesinin önemi. 55 inç 4K televizyon için 80,11 ppi örneği.' },
    { label: 'NIST – SI birimleri: uzunluk', url: 'https://www.nist.gov/pml/owm/si-units-length', note: 'İnç, tam olarak 25,4 mm’ye eşittir.' },
  ],
  en: [
    { label: 'How-To Geek – What is pixel density?', url: 'https://www.howtogeek.com/747632/what-is-pixel-density-and-how-does-it-affect-image-quality/', note: 'Definition of PPI, how it is calculated from the diagonal, and why viewing distance matters. The 80.11 ppi example for a 55-inch 4K TV.' },
    { label: 'NIST – SI units: length', url: 'https://www.nist.gov/pml/owm/si-units-length', note: 'The inch is exactly equivalent to 25.4 mm.' },
  ],
} as const;

export const ppiGuide: Guide = {
  id: 'screen-ppi',
  tr: {
    title: 'Ekran PPI nasıl hesaplanır?',
    description: 'PPI = köşegen piksel sayısı ÷ köşegen inç. Formül, piksel aralığı ve 24, 27 ile 55 inç örnekleri, kaynaklarıyla.',
    slug: 'ekran-ppi-nasil-hesaplanir',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.tr,
    tool: 'screenPpi',
    lead: 'PPI, ekranın bir inçlik uzunluğuna kaç piksel sığdığını gösterir. İki değerden hesaplanır: çözünürlük ve ekran köşegeni.',
    sections: [
      {
        h: 'Formül',
        p: [
          'Önce köşegenin piksel cinsinden uzunluğu bulunur: genişlik ve yüksekliğin kareleri toplanır, kareköke alınır. Sonra bu değer ekran köşegenine (inç) bölünür.',
          'PPI = √(genişlik² + yükseklik²) ÷ köşegen (inç)',
        ],
      },
      {
        h: 'Örnekler',
        p: ['Aşağıdaki değerler formülle hesaplanmıştır.'],
        list: [
          '1920×1080, 24 inç: 91,79 ppi',
          '2560×1440, 27 inç: 108,79 ppi',
          '3840×2160 (4K), 27 inç: 163,18 ppi',
          '3840×2160 (4K), 55 inç: 80,11 ppi',
        ],
      },
      {
        h: 'Piksel aralığı',
        p: [
          'Bir inç tam olarak 25,4 mm’dir. Bu yüzden iki piksel merkezi arasındaki uzaklık (piksel aralığı), 25,4 ÷ PPI milimetredir. 27 inçlik 4K ekranda bu yaklaşık 0,156 mm, 24 inçlik Full HD ekranda yaklaşık 0,277 mm’dir.',
        ],
      },
      {
        h: 'Tek başına yeterli bir ölçü değildir',
        p: [
          'How-To Geek’in vurguladığı gibi izleme mesafesi çok önemlidir: 4K bir televizyonun piksel yoğunluğu bir akıllı telefondan çok düşüktür, ama tipik izleme mesafesinde algılanan etki benzerdir. PPI yalnızca benzer aygıtlar arasında karşılaştırılmalıdır, ayrıca panel türü, karşıtlık ve parlaklık da görüntü kalitesini belirler.',
        ],
      },
      {
        h: 'Kendi ekranınızı hesaplayın',
        p: ['Aşağıdaki araca çözünürlüğü ve köşegeni girerek PPI, piksel aralığı ve ekranın fiziksel genişlik ile yüksekliğini bulabilirsiniz.'],
      },
    ],
  },
  en: {
    title: 'How to calculate screen PPI',
    description: 'PPI = diagonal pixels ÷ diagonal inches. The formula, pixel pitch, and 24, 27 and 55 inch examples, with sources.',
    slug: 'how-to-calculate-screen-ppi',
    lang: 'en',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.en,
    tool: 'screenPpi',
    lead: 'PPI tells you how many pixels fit into one inch of a screen. It comes from two values: the resolution and the screen diagonal.',
    sections: [
      {
        h: 'The formula',
        p: [
          'First find the diagonal in pixels: square the width and the height, add them, and take the square root. Then divide that by the screen diagonal in inches.',
          'PPI = √(width² + height²) ÷ diagonal (inches)',
        ],
      },
      {
        h: 'Examples',
        p: ['These values were calculated with the formula.'],
        list: [
          '1920×1080, 24 inch: 91.79 ppi',
          '2560×1440, 27 inch: 108.79 ppi',
          '3840×2160 (4K), 27 inch: 163.18 ppi',
          '3840×2160 (4K), 55 inch: 80.11 ppi',
        ],
      },
      {
        h: 'Pixel pitch',
        p: [
          'One inch is exactly 25.4 mm, so the distance between pixel centres, the pixel pitch, is 25.4 ÷ PPI millimetres. That is about 0.156 mm on a 27-inch 4K screen and about 0.277 mm on a 24-inch Full HD screen.',
        ],
      },
      {
        h: 'It is not enough on its own',
        p: [
          'As How-To Geek stresses, viewing distance matters a great deal: a 4K TV has far lower pixel density than a smartphone, yet at typical viewing distance the perceived effect is similar. Compare PPI only between similar devices, and remember that panel type, contrast and brightness also shape image quality.',
        ],
      },
      {
        h: 'Work out your own screen',
        p: ['Enter the resolution and diagonal in the tool below to get the PPI, the pixel pitch and the physical width and height of the screen.'],
      },
    ],
  },
};
