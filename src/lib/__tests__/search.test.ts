import { describe, expect, it } from 'vitest';
import { normalizeText, searchEntries, tokenize, type SearchEntry } from '../search';

const E: SearchEntry[] = [
  { type: 'tool', title: 'Ekran PPI hesaplayıcı', description: 'Çözünürlük ve köşegenden piksel yoğunluğu.', url: '/tr/araclar/ppi/', keywords: 'monitör piksel' },
  { type: 'tool', title: 'Veri birimi dönüştürücü', description: 'Bit, bayt, GB ile GiB arasında çevirin.', url: '/tr/araclar/veri/', keywords: 'çevirici gib mib' },
  { type: 'tool', title: 'Depolama kapasitesi hesaplayıcı', description: 'Etiket kapasitesinin GiB karşılığı.', url: '/tr/araclar/depo/', keywords: 'disk gib' },
  { type: 'guide', title: 'Ekran PPI nasıl hesaplanır?', description: 'Piksel yoğunluğu formülü.', url: '/tr/rehberler/ppi/' },
  { type: 'page', title: 'Gizlilik politikası', description: 'Hangi verileri işleriz, hangilerini işlemeyiz.', url: '/tr/gizlilik/' },
];
const titles = (q: string) => searchEntries(E, q, 'tr').map((r) => r.entry.title);

describe('normalizeText', () => {
  it('Türkçe büyük harfler', () => {
    expect(normalizeText('IŞIK', 'tr')).toBe('isik');
    expect(normalizeText('İNDİRME', 'tr')).toBe('indirme');
  });
  it('Türkçe harfler sadeleşir', () => expect(normalizeText('Çevirici ğüşöçı', 'tr')).toBe('cevirici gusoci'));
  it('noktalama boşluğa dönüşür', () => expect(normalizeText('Ohm’s law, 2x!', 'en')).toBe('ohm s law 2x'));
  it('en: İ bozulmaz', () => expect(normalizeText('İstanbul', 'en')).toBe('istanbul'));
  it('boş', () => expect(normalizeText('   ', 'tr')).toBe(''));
});

describe('tokenize', () => {
  it('sözcüklere böler', () => expect(tokenize('  Ekran   PPI ', 'tr')).toEqual(['ekran', 'ppi']));
  it('boş sorgu', () => expect(tokenize('', 'tr')).toEqual([]));
});

describe('searchEntries', () => {
  it('boş sorgu sonuç vermez', () => expect(titles('')).toEqual([]));
  it('eşleşme yoksa boş', () => expect(titles('zzzzqq')).toEqual([]));
  it('başlıkta eşleşme', () => expect(titles('ppi')[0]).toBe('Ekran PPI hesaplayıcı'));
  it('aracı rehberden önce sıralar (puan eşitliğinde)', () => {
    const t = titles('ppi');
    expect(t.indexOf('Ekran PPI hesaplayıcı')).toBeLessThan(t.indexOf('Ekran PPI nasıl hesaplanır?'));
  });
  it('Türkçe harf yazmadan bulur', () => expect(titles('cevirici')).toContain('Veri birimi dönüştürücü'));
  it('anahtar kelimeyle bulur', () => expect(titles('disk')).toEqual(['Depolama kapasitesi hesaplayıcı']));
  it('açıklamada bulur', () => expect(titles('formulu')).toEqual(['Ekran PPI nasıl hesaplanır?']));
  it('VE mantığı: tüm sözcükler gerekli', () => {
    expect(titles('ekran ppi')).toEqual(['Ekran PPI hesaplayıcı', 'Ekran PPI nasıl hesaplanır?']);
    expect(titles('ppi gizlilik')).toEqual([]);
  });
  it('başlık eşleşmesi açıklama eşleşmesinden önce gelir', () => {
    const r = titles('gib');
    expect(r.length).toBe(2);
    expect(titles('piksel')[0]).toBe('Ekran PPI hesaplayıcı'); // anahtar kelime (7) > açıklama (2)
  });
  it('tek harfli sözcük yalnızca sözcük başında eşleşir', () => {
    // "g" sözcük başlarında eşleşir (Gizlilik; anahtar sözcüklerdeki gib), ama "köşegenden" gibi sözcük ortasında eşleşmez.
    const r = titles('g');
    expect(r.sort()).toEqual(['Depolama kapasitesi hesaplayıcı', 'Gizlilik politikası', 'Veri birimi dönüştürücü']);
    expect(r).not.toContain('Ekran PPI hesaplayıcı');
  });
  it('tam sözcük eşleşmesi, yalnızca sözcük başı eşleşmesinden önce gelir', () => {
    const entries: SearchEntry[] = [
      { type: 'tool', title: 'Ohm yasası hesaplayıcı', description: 'Gerilim ve akım.', url: '/a/' },
      { type: 'tool', title: 'Tarih hesaplayıcı', description: 'Gün farkı.', url: '/b/', keywords: 'yaş hesaplama' },
    ];
    expect(searchEntries(entries, 'yaş', 'tr').map((r) => r.entry.url)).toEqual(['/b/', '/a/']);
  });
  it('limit uygulanır', () => expect(searchEntries(E, 'e', 'tr', 1).length).toBe(1));
  it('sayfa türü bulunur', () => expect(titles('gizlilik')).toEqual(['Gizlilik politikası']));
});
