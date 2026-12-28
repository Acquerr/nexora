import { describe, expect, it } from 'vitest';
import { GUIDES } from '../content/guides';
import { TOOLS } from '../tools/registry';
import { searchEntries } from '../lib/search';
import { buildSearchIndex, TOOL_KEYWORDS } from './index';

describe('buildSearchIndex', () => {
  for (const lang of ['tr', 'en'] as const) {
    const idx = buildSearchIndex(lang);

    it(`${lang}: her araç ve rehber dizinde`, () => {
      expect(idx.filter((e) => e.type === 'tool').length).toBe(TOOLS.length);
      expect(idx.filter((e) => e.type === 'guide').length).toBe(GUIDES.length);
    });
    it(`${lang}: başlık, açıklama ve adres dolu`, () => {
      for (const e of idx) {
        expect(e.title.trim()).not.toBe('');
        expect(e.description.trim()).not.toBe('');
        expect(e.url.startsWith(`/${lang}/`)).toBe(true);
        expect(e.url.endsWith('/')).toBe(true);
      }
    });
    it(`${lang}: adresler benzersiz`, () => {
      const urls = idx.map((e) => e.url);
      expect(new Set(urls).size).toBe(urls.length);
    });
  }

  it('anahtar kelimeler yalnızca var olan araçlar için', () => {
    const ids = new Set(TOOLS.map((t) => t.id));
    for (const k of Object.keys(TOOL_KEYWORDS)) expect(ids.has(k as never)).toBe(true);
  });

  it('gerçek dizinde: "ppi" ekran PPI aracını ilk sırada bulur (tr ve en)', () => {
    for (const lang of ['tr', 'en'] as const) {
      const r = searchEntries(buildSearchIndex(lang), 'ppi', lang);
      expect(r[0].entry.type).toBe('tool');
      expect(r[0].entry.url).toContain('ppi');
    }
  });
  it('gerçek dizinde: "cevirici" Türkçe harf yazmadan veri birimi aracını bulur', () => {
    const r = searchEntries(buildSearchIndex('tr'), 'cevirici', 'tr');
    expect(r.some((x) => x.entry.url.includes('veri-birimi-donusturucu'))).toBe(true);
  });
  it('gerçek dizinde: "gizlilik" ve "privacy" politika sayfasını bulur', () => {
    expect(searchEntries(buildSearchIndex('tr'), 'gizlilik', 'tr')[0].entry.type).toBe('page');
    expect(searchEntries(buildSearchIndex('en'), 'privacy', 'en')[0].entry.type).toBe('page');
  });
  it('gerçek dizinde: "yaş" tarih hesaplayıcıyı Ohm yasasından önce getirir (tam sözcük önceliği)', () => {
    const r = searchEntries(buildSearchIndex('tr'), 'yaş', 'tr');
    const dateIdx = r.findIndex((x) => x.entry.url.includes('tarih-hesaplayici'));
    const ohmIdx = r.findIndex((x) => x.entry.url.includes('ohm-yasasi'));
    expect(dateIdx).toBeGreaterThanOrEqual(0);
    expect(ohmIdx === -1 || dateIdx < ohmIdx).toBe(true);
  });
  it('gerçek dizinde: her araç kendi adıyla bulunabilir', () => {
    for (const lang of ['tr', 'en'] as const) {
      const idx = buildSearchIndex(lang);
      for (const e of idx.filter((x) => x.type === 'tool')) {
        const r = searchEntries(idx, e.title, lang, 50);
        expect(r.some((x) => x.entry.url === e.url)).toBe(true);
      }
    }
  });
});
