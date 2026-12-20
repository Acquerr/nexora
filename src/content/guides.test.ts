import { describe, expect, it } from 'vitest';
import { GUIDES, guideAlt, guideHref } from './guides';
import { duplicateSlugs, validateContent } from './model';
import { TOOLS } from '../tools/registry';
import { advertisedCapacity } from '../lib/calc/storageCapacity';
import { convertSpeed } from '../lib/calc/internetSpeed';
import { downloadSeconds } from '../lib/calc/downloadTime';

const text = (g: (typeof GUIDES)[number], lang: 'tr' | 'en') =>
  [g[lang].lead, ...g[lang].sections.flatMap((s) => [...s.p, ...(s.list ?? [])])].join('\n');
const byId = (id: string) => GUIDES.find((g) => g.id === id)!;

describe('rehberler', () => {
  it('en az bir rehber var', () => expect(GUIDES.length > 0).toBe(true));
  it('her rehber iki dilde geçerli', () => {
    for (const g of GUIDES) {
      expect(validateContent(g.tr)).toEqual([]);
      expect(validateContent(g.en)).toEqual([]);
      expect(g.tr.lang).toBe('tr');
      expect(g.en.lang).toBe('en');
    }
  });
  it('adresler benzersiz', () => expect(duplicateSlugs(GUIDES.flatMap((g) => [g.tr, g.en]))).toEqual([]));
  it('bağlı araç kayıtlı', () => {
    for (const g of GUIDES) {
      expect(TOOLS.some((t) => t.id === g.tr.tool)).toBe(true);
      expect(g.tr.tool).toBe(g.en.tool);
    }
  });
  it('her bölümde başlık ve metin var', () => {
    for (const g of GUIDES) for (const l of ['tr', 'en'] as const)
      for (const s of g[l].sections) { expect(s.h.length > 0).toBe(true); expect(s.p.length > 0).toBe(true); }
  });
  it('adres ve alternatifler dil önekli', () => {
    for (const g of GUIDES) {
      expect(guideHref('tr', g).startsWith('/tr/rehberler/')).toBe(true);
      expect(guideHref('en', g).startsWith('/en/guides/')).toBe(true);
      expect(guideAlt(g).tr.startsWith('rehberler/')).toBe(true);
    }
  });
});

describe('rehberlerdeki sayılar hesaplayıcıyla tutarlı', () => {
  it('1 TB = 931,32 GiB, 0,9095 TiB', () => {
    const r = advertisedCapacity(1, 'TB');
    expect(r.ok && r.value.gib.toFixed(2)).toBe('931.32');
    expect(r.ok && r.value.tib.toFixed(4)).toBe('0.9095');
    expect(text(byId('storage-gib'), 'tr')).toContain('931,32 GiB');
    expect(text(byId('storage-gib'), 'en')).toContain('931.32 GiB');
  });
  it('liste değerleri', () => {
    const cases: [number, 'GB' | 'TB', string, string][] = [
      [256, 'GB', '238,42', '238.42'], [500, 'GB', '465,66', '465.66'],
      [2, 'TB', '1.862,65', '1,862.65'], [4, 'TB', '3.725,29', '3,725.29'],
    ];
    for (const [n, u, tr, en] of cases) {
      const r = advertisedCapacity(n, u);
      const gib = r.ok ? r.value.gib : NaN;
      expect(gib.toFixed(2)).toBe(tr.replace(/\./g, '').replace(',', '.'));
      expect(text(byId('storage-gib'), 'tr')).toContain(`${tr} GiB`);
      expect(text(byId('storage-gib'), 'en')).toContain(`${en} GiB`);
    }
  });
  it('onluk/ikili fark yüzdeleri', () => {
    const pct = (dec: number, bin: number) => ((1 - dec / bin) * 100).toFixed(2);
    expect(pct(1e3, 1024)).toBe('2.34');
    expect(pct(1e6, 1024 ** 2)).toBe('4.63');
    expect(pct(1e9, 1024 ** 3)).toBe('6.87');
    expect(pct(1e12, 1024 ** 4)).toBe('9.05');
    const tr = text(byId('storage-gib'), 'tr');
    for (const s of ['%2,34', '%4,63', '%6,87', '%9,05']) expect(tr).toContain(s);
    const en = text(byId('storage-gib'), 'en');
    for (const s of ['2.34%', '4.63%', '6.87%', '9.05%']) expect(en).toContain(s);
  });
  it('Mbps ↔ MB/sn tablosu', () => {
    for (const [mbps, mb] of [[50, 6.25], [100, 12.5], [500, 62.5], [1000, 125]] as const) {
      const r = convertSpeed(mbps, 'Mbps', 'MBps');
      expect(r.ok && r.value).toBe(mb);
    }
    expect(text(byId('mbps-vs-mbytes'), 'tr')).toContain('100 Mbps = 12,5 MB/sn');
    expect(text(byId('mbps-vs-mbytes'), 'en')).toContain('100 Mbps = 12.5 MB/s');
  });
  it('indirme süresi örnekleri', () => {
    const a = downloadSeconds({ size: 1, sizeUnit: 'GB', speed: 100, speedUnit: 'Mbps' });
    const b = downloadSeconds({ size: 1, sizeUnit: 'GiB', speed: 100, speedUnit: 'Mbps' });
    expect(a.ok && a.value).toBe(80);
    expect(b.ok && b.value.toFixed(1)).toBe('85.9');
    expect(text(byId('mbps-vs-mbytes'), 'tr')).toContain('80 saniyede');
    expect(text(byId('mbps-vs-mbytes'), 'tr')).toContain('85,9 saniye');
    expect(text(byId('mbps-vs-mbytes'), 'en')).toContain('80 seconds');
    expect(text(byId('mbps-vs-mbytes'), 'en')).toContain('85.9 seconds');
  });
});
