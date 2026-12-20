import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'NIST – Metrik (SI) ön ekleri', url: 'https://www.nist.gov/pml/owm/metric-si-prefixes', note: 'mega ön eki 10⁶ anlamındadır.' },
    { label: 'NIST – İkili katlar için ön ekler', url: 'https://physics.nist.gov/cuu/Units/binary.html', note: 'Telekomünikasyonda megabit/sn’nin 10⁶ bit/sn anlamında kullanıldığı.' },
    { label: 'AWS – Ağ bant genişliği nedir?', url: 'https://aws.amazon.com/what-is/network-bandwidth/', note: 'Bant genişliği kuramsal üst sınırdır; gerçek hız (throughput) genellikle daha düşüktür.' },
  ],
  en: [
    { label: 'NIST – Metric (SI) prefixes', url: 'https://www.nist.gov/pml/owm/metric-si-prefixes', note: 'The prefix mega means 10⁶.' },
    { label: 'NIST – Prefixes for binary multiples', url: 'https://physics.nist.gov/cuu/Units/binary.html', note: 'Telecom use of megabit per second for 10⁶ bit/s.' },
    { label: 'AWS – What is network bandwidth?', url: 'https://aws.amazon.com/what-is/network-bandwidth/', note: 'Bandwidth is the theoretical maximum; actual throughput is usually lower.' },
  ],
} as const;

export const speedGuide: Guide = {
  id: 'mbps-vs-mbytes',
  tr: {
    title: 'Mbps ile MB/sn farkı: internet hızı nasıl okunur?',
    description: '1 bayt 8 bittir; 100 Mbps yaklaşık 12,5 MB/sn eder. Hız birimleri, kuramsal ve gerçek hız farkı ve indirme süresi hesabı, kaynaklarıyla.',
    slug: 'mbps-ile-mb-sn-farki',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.tr,
    tool: 'downloadTime',
    lead: 'İnternet hızı megabit (Mbps) ile, indirme ekranları ise çoğu zaman megabayt (MB/sn) ile gösterilir. İkisi arasında 8 kat fark vardır.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'Bir bayt 8 bittir. Mbps megabit/sn, MB/sn ise megabayt/sn demektir. Mbps değerini 8’e bölerseniz MB/sn bulursunuz. 100 Mbps = 12,5 MB/sn’dir.',
        ],
      },
      {
        h: '“Mega” kaç demek?',
        p: [
          'SI’da mega ön eki 10⁶ anlamına gelir. NIST’e göre telekomünikasyon mühendisleri megabit/sn’yi 10⁶ bit/sn anlamında kullanır. Bu yüzden ağ hızlarında mega, 1.048.576 değil 1.000.000’dur.',
        ],
      },
      {
        h: 'Yaygın hızların karşılığı',
        p: ['Tüm değerler Mbps ÷ 8 işlemiyle bulunmuştur.'],
        list: [
          '50 Mbps = 6,25 MB/sn',
          '100 Mbps = 12,5 MB/sn',
          '500 Mbps = 62,5 MB/sn',
          '1.000 Mbps (1 Gbps) = 125 MB/sn',
        ],
      },
      {
        h: 'Paket hızı ile gerçek hız aynı değildir',
        p: [
          'AWS’nin tanımına göre bant genişliği, bir bağlantıdaki en yüksek kuramsal veri aktarım hızıdır. Gerçek hızlar paylaşılan bant genişliği ve ağ trafiği gibi etkenlerle bu değere ulaşmaz. AWS’nin verdiği örnekte 1 Gbps’lik bir fiber hatta ölçülen hız 700 Mbps’de kalabilir.',
          'Bu nedenle indirme süresi hesapları kuramsal en iyi durumu gösterir; gerçek süre daha uzun olabilir.',
        ],
      },
      {
        h: 'İndirme süresi örneği',
        p: [
          '1 GB (10⁹ bayt = 8×10⁹ bit) bir dosya, 100 Mbps’de kuramsal olarak 8×10⁹ ÷ 10⁸ = 80 saniyede iner. Aynı hızda 1 GiB (2³⁰ bayt) dosya yaklaşık 85,9 saniye sürer. Kendi dosya boyutunuzu ve hızınızı aşağıdaki araca girerek hesaplayabilirsiniz.',
        ],
      },
    ],
  },
  en: {
    title: 'Mbps vs MB/s: how to read internet speed',
    description: 'A byte is 8 bits, so 100 Mbps is about 12.5 MB/s. Speed units, theoretical versus real speed, and a download-time example, with sources.',
    slug: 'megabits-vs-megabytes-per-second',
    lang: 'en',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.en,
    tool: 'downloadTime',
    lead: 'Internet plans are quoted in megabits per second (Mbps), while download screens often show megabytes per second (MB/s). The two differ by a factor of 8.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'A byte is 8 bits. Mbps means megabits per second and MB/s means megabytes per second. Divide a Mbps value by 8 to get MB/s: 100 Mbps = 12.5 MB/s.',
        ],
      },
      {
        h: 'How big is a “mega”?',
        p: [
          'In the SI, the prefix mega means 10⁶. NIST notes that telecom engineers use megabit per second to mean 10⁶ bit/s. So for network speeds, mega is 1,000,000, not 1,048,576.',
        ],
      },
      {
        h: 'Common speeds converted',
        p: ['All values are Mbps ÷ 8.'],
        list: [
          '50 Mbps = 6.25 MB/s',
          '100 Mbps = 12.5 MB/s',
          '500 Mbps = 62.5 MB/s',
          '1,000 Mbps (1 Gbps) = 125 MB/s',
        ],
      },
      {
        h: 'Plan speed is not real speed',
        p: [
          'AWS defines bandwidth as the maximum theoretical data transfer rate of a connection. Actual speeds fall short of it because of factors such as shared bandwidth and network traffic. In AWS’s example, a 1 Gbps fiber line might reach only 700 Mbps.',
          'That is why a download-time calculation shows the best case; the real time can be longer.',
        ],
      },
      {
        h: 'A download-time example',
        p: [
          'A 1 GB file (10⁹ bytes = 8×10⁹ bits) takes 8×10⁹ ÷ 10⁸ = 80 seconds at 100 Mbps in theory. A 1 GiB file (2³⁰ bytes) takes about 85.9 seconds at the same speed. Enter your own file size and speed in the tool below.',
        ],
      },
    ],
  },
};
