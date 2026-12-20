import type { Guide } from '../guides';

const sources = {
  tr: [
    { label: 'NIST – Metrik (SI) ön ekleri', url: 'https://www.nist.gov/pml/owm/metric-si-prefixes', note: 'kilo, mega, giga ve tera ön ekleri 10³, 10⁶, 10⁹ ve 10¹² anlamındadır.' },
    { label: 'NIST – İkili katlar için ön ekler', url: 'https://physics.nist.gov/cuu/Units/binary.html', note: 'kibi, mebi, gibi ve tebi ön ekleri (IEC, 1998) ve neden oluşturuldukları.' },
  ],
  en: [
    { label: 'NIST – Metric (SI) prefixes', url: 'https://www.nist.gov/pml/owm/metric-si-prefixes', note: 'The prefixes kilo, mega, giga and tera mean 10³, 10⁶, 10⁹ and 10¹².' },
    { label: 'NIST – Prefixes for binary multiples', url: 'https://physics.nist.gov/cuu/Units/binary.html', note: 'The prefixes kibi, mebi, gibi and tebi (IEC, 1998) and why they were created.' },
  ],
} as const;

export const storageGuide: Guide = {
  id: 'storage-gib',
  tr: {
    title: '1 TB’lık diskin kapasitesi GiB cinsinden kaç eder?',
    description: '1 TB = 10¹² bayt, 1 GiB = 2³⁰ bayt. İki birim ailesinin farkı ve etiket kapasitesinin GiB karşılığı, kaynaklarıyla.',
    slug: 'bir-tb-disk-kac-gib-eder',
    lang: 'tr',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.tr,
    tool: 'storageCapacity',
    lead: 'Bir diskin etiketindeki 1 TB, 931,32 GiB’e eşittir. Fark eksik bir alan değil, iki ayrı birim tanımından gelir.',
    sections: [
      {
        h: 'Kısa cevap',
        p: [
          'Tera (T) ön eki 10¹² anlamına gelir, yani 1 TB = 1.000.000.000.000 bayttır. Gibi (Gi) ön eki ise 2³⁰ = 1.073.741.824 anlamına gelir. 10¹² ÷ 2³⁰ işleminin sonucu 931,32 GiB’dir.',
        ],
      },
      {
        h: 'İki ayrı ön ek ailesi',
        p: [
          'Uluslararası Birimler Sistemi’nde (SI) kilo, mega, giga ve tera ön ekleri 10’un kuvvetlerini ifade eder: 10³, 10⁶, 10⁹ ve 10¹².',
          'Bilgisayarlarda uzun süre bu adlar 1024’ün kuvvetleri için de kullanıldı. Karışıklığı gidermek için IEC, Aralık 1998’de kibi (Ki), mebi (Mi), gibi (Gi) ve tebi (Ti) adlarını onayladı. Bunlar 2¹⁰ = 1024, 2²⁰, 2³⁰ ve 2⁴⁰ anlamına gelir.',
        ],
      },
      {
        h: 'Karışıklık nereden geliyor?',
        p: [
          'NIST’in anlattığına göre üreticiler “megabayt” sözcüğünü bellek için 1.048.576 bayt, depolama aygıtları için ise 1.000.000 bayt anlamında kullanmıştır. Aynı ad iki farklı değeri gösterdiği için, etiketteki ve ekranda görünen sayı farklı çıkabilir.',
        ],
      },
      {
        h: 'Etiket kapasitesinin GiB karşılığı',
        p: ['Aşağıdaki değerler 1 GB = 10⁹ bayt ve 1 GiB = 2³⁰ bayt tanımlarıyla hesaplanmıştır.'],
        list: [
          '256 GB = 238,42 GiB',
          '500 GB = 465,66 GiB',
          '1 TB = 931,32 GiB (0,9095 TiB)',
          '2 TB = 1.862,65 GiB',
          '4 TB = 3.725,29 GiB',
        ],
      },
      {
        h: 'Fark neden büyüdükçe artıyor?',
        p: [
          'Her adımda onluk ve ikili değer arasındaki oran biraz daha açılır. Aynı ön ek için onluk değer ikili değerden şu kadar küçüktür: kilo %2,34, mega %4,63, giga %6,87, tera %9,05. Bu yüzden fark küçük dosyalarda fark edilmez, terabaytlık disklerde belirgin olur.',
        ],
      },
      {
        h: 'Kendi değerinizi hesaplayın',
        p: [
          'Bir aygıtın kapasitesinin onluk mu ikili mi gösterildiğini birimin yazılışından anlayabilirsiniz: GB ve TB onluk, GiB ve TiB ikili tanımdır. Aşağıdaki aracı kullanarak herhangi bir etiket kapasitesini GiB ve TiB’ye çevirebilirsiniz. Bu rehber ve araç, dosya sisteminin ayırdığı alanı hesaba katmaz.',
        ],
      },
    ],
  },
  en: {
    title: 'How many GiB is a 1 TB drive?',
    description: '1 TB = 10¹² bytes and 1 GiB = 2³⁰ bytes. The two prefix families, and the GiB equivalent of a labelled capacity, with sources.',
    slug: 'how-many-gib-in-a-1-tb-drive',
    lang: 'en',
    category: 'guides',
    published: '2026-12-20',
    updated: '2026-12-20',
    sources: sources.en,
    tool: 'storageCapacity',
    lead: 'The 1 TB on a drive label equals 931.32 GiB. The gap is not missing space, it comes from two different unit definitions.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'The prefix tera (T) means 10¹², so 1 TB is 1,000,000,000,000 bytes. The prefix gibi (Gi) means 2³⁰ = 1,073,741,824. Dividing 10¹² by 2³⁰ gives 931.32 GiB.',
        ],
      },
      {
        h: 'Two families of prefixes',
        p: [
          'In the International System of Units (SI), the prefixes kilo, mega, giga and tera stand for powers of ten: 10³, 10⁶, 10⁹ and 10¹².',
          'In computing, those same names were long used for powers of 1024 as well. To remove the ambiguity, the IEC approved the names kibi (Ki), mebi (Mi), gibi (Gi) and tebi (Ti) in December 1998. They mean 2¹⁰ = 1024, 2²⁰, 2³⁰ and 2⁴⁰.',
        ],
      },
      {
        h: 'Where the confusion comes from',
        p: [
          'According to NIST, manufacturers used “megabyte” to mean 1,048,576 bytes for memory but 1,000,000 bytes for storage devices. When one name carries two values, the number on a label and the number on a screen can differ.',
        ],
      },
      {
        h: 'Labelled capacity in GiB',
        p: ['These values use 1 GB = 10⁹ bytes and 1 GiB = 2³⁰ bytes.'],
        list: [
          '256 GB = 238.42 GiB',
          '500 GB = 465.66 GiB',
          '1 TB = 931.32 GiB (0.9095 TiB)',
          '2 TB = 1,862.65 GiB',
          '4 TB = 3,725.29 GiB',
        ],
      },
      {
        h: 'Why the gap grows with size',
        p: [
          'With each step the ratio between the decimal and binary value widens. For the same prefix, the decimal value is smaller than the binary one by: kilo 2.34%, mega 4.63%, giga 6.87%, tera 9.05%. That is why the difference goes unnoticed on small files and stands out on terabyte drives.',
        ],
      },
      {
        h: 'Work out your own value',
        p: [
          'You can tell which definition a capacity uses from how the unit is written: GB and TB are decimal, GiB and TiB are binary. Use the tool below to convert any labelled capacity to GiB and TiB. This guide and the tool do not account for space reserved by the file system.',
        ],
      },
    ],
  },
};
