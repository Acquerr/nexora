import { describe, expect, it } from 'vitest';
import { GUIDES, guideAlt, guideHref } from './guides';
import { duplicateSlugs, validateContent } from './model';
import { TOOLS } from '../tools/registry';
import { advertisedCapacity } from '../lib/calc/storageCapacity';
import { convertSpeed } from '../lib/calc/internetSpeed';
import { downloadSeconds } from '../lib/calc/downloadTime';
import { batteryRuntime } from '../lib/calc/batteryRuntime';
import { screenPpi } from '../lib/calc/screenPpi';
import { electricityCost } from '../lib/calc/electricityCost';
import { solvePower } from '../lib/calc/power';
import { guidesForTool } from './guides';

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
  it('her bölümde başlık ve metin ya da liste var', () => {
    for (const g of GUIDES) for (const l of ['tr', 'en'] as const)
      for (const s of g[l].sections) { expect(s.h.length > 0).toBe(true); expect(s.p.length + (s.list?.length ?? 0) > 0).toBe(true); }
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

describe('PPI rehberi', () => {
  const g = byId('screen-ppi');
  it('örnek ppi değerleri', () => {
    const cases: [number, number, number, string, string][] = [
      [1920, 1080, 24, '91.79', '91,79'], [2560, 1440, 27, '108.79', '108,79'],
      [3840, 2160, 27, '163.18', '163,18'], [3840, 2160, 55, '80.11', '80,11'],
    ];
    for (const [w, h, d, en, tr] of cases) {
      const r = screenPpi({ widthPx: w, heightPx: h, diagonalInch: d });
      expect(r.ok && r.value.ppi.toFixed(2)).toBe(en);
      expect(text(g, 'tr')).toContain(`${tr} ppi`);
      expect(text(g, 'en')).toContain(`${en} ppi`);
    }
  });
  it('piksel aralığı', () => {
    const a = screenPpi({ widthPx: 3840, heightPx: 2160, diagonalInch: 27 });
    const b = screenPpi({ widthPx: 1920, heightPx: 1080, diagonalInch: 24 });
    expect(a.ok && a.value.pixelPitchMm.toFixed(3)).toBe('0.156');
    expect(b.ok && b.value.pixelPitchMm.toFixed(3)).toBe('0.277');
    expect(text(g, 'tr')).toContain('0,156 mm');
    expect(text(g, 'tr')).toContain('0,277 mm');
    expect(text(g, 'en')).toContain('0.156 mm');
    expect(text(g, 'en')).toContain('0.277 mm');
  });
});

describe('kWh rehberi', () => {
  const g = byId('kwh-cost');
  it('100 W, günde 5 saat, 4 birim/kWh', () => {
    const r = electricityCost({ powerW: 100, hoursPerDay: 5, pricePerKwh: 4 });
    expect(r.ok && r.value.kwhPerDay).toBe(0.5);
    expect(r.ok && r.value.kwhPerMonth).toBe(15);
    expect(r.ok && r.value.kwhPerYear).toBe(182.5);
    expect(r.ok && r.value.costPerMonth).toBe(60);
    expect(text(g, 'tr')).toContain('0,5 kWh');
    expect(text(g, 'tr')).toContain('182,5 kWh');
    expect(text(g, 'en')).toContain('182.5 kWh');
    expect(text(g, 'en')).toContain('= 60 currency units');
  });
  it('1,5 kW × 2 saat = 3 kWh', () => {
    const r = electricityCost({ powerW: 1500, hoursPerDay: 2, pricePerKwh: 1 });
    expect(r.ok && r.value.kwhPerDay).toBe(3);
    expect(text(g, 'tr')).toContain('1,5 kW');
    expect(text(g, 'en')).toContain('1.5 kW');
  });
});

describe('Ohm yasası rehberi', () => {
  const g = byId('ohms-law');
  const v = (r: ReturnType<typeof solvePower>) => (r.ok ? r.value : { V: NaN, I: NaN, R: NaN, P: NaN });
  it('12 V, 100 Ω', () => {
    const r = v(solvePower({ V: 12, R: 100 }));
    expect(r.I.toFixed(2)).toBe('0.12');
    expect(r.P.toFixed(2)).toBe('1.44');
  });
  it('120 V, 60 W', () => {
    const r = v(solvePower({ V: 120, P: 60 }));
    expect(r.I).toBe(0.5);
    expect(r.R).toBe(240);
  });
  it('12 V, 2 A', () => {
    const r = v(solvePower({ V: 12, I: 2 }));
    expect(r.R).toBe(6);
    expect(r.P).toBe(24);
  });
  it('metinde örnekler var', () => {
    expect(text(g, 'tr')).toContain('1,44 W');
    expect(text(g, 'en')).toContain('1.44 W');
    expect(text(g, 'en')).toContain('240 Ω');
  });
});

describe('araç–rehber bağlantısı', () => {
  it('her rehberin aracından rehbere ulaşılır', () => {
    for (const g of GUIDES) expect(guidesForTool(g.tr.tool).some((x) => x.id === g.id)).toBe(true);
  });
});

describe('mAh–Wh rehberi', () => {
  const g = byId('mah-vs-wh');
  it('10000 mAh: 3,7 V = 37 Wh, 7,4 V = 74 Wh', () => {
    const a = batteryRuntime({ capacity: 10000, unit: 'mAh', voltage: 3.7, loadW: 10 });
    const b = batteryRuntime({ capacity: 10000, unit: 'mAh', voltage: 7.4, loadW: 10 });
    expect(a.ok && a.value.energyWh).toBe(37);
    expect(b.ok && b.value.energyWh).toBe(74);
    expect(text(g, 'tr')).toContain('= 37 Wh');
    expect(text(g, 'en')).toContain('= 74 Wh');
  });
  it('37 Wh, 10 W: 3,7 saat = 3 sa 42 dk', () => {
    const r = batteryRuntime({ capacity: 37, unit: 'Wh', loadW: 10 });
    expect(r.ok && r.value.hours).toBeCloseTo(3.7, 10);
    expect(Math.round(3.7 * 60)).toBe(222);
    expect(text(g, 'tr')).toContain('3 saat 42 dakika');
    expect(text(g, 'en')).toContain('3 hours 42 minutes');
  });
  it('%80 verimlilik: 2,96 saat = 2 sa 57 dk 36 sn', () => {
    const r = batteryRuntime({ capacity: 37, unit: 'Wh', loadW: 10, efficiencyPercent: 80 });
    expect(r.ok && r.value.hours).toBeCloseTo(2.96, 10);
    expect(Math.round(2.96 * 3600)).toBe(10656);
    expect(10656).toBe(2 * 3600 + 57 * 60 + 36);
    expect(text(g, 'tr')).toContain('2,96 saat (2 saat 57 dakika 36 saniye)');
    expect(text(g, 'en')).toContain('2.96 hours (2 hours 57 minutes 36 seconds)');
  });
});
