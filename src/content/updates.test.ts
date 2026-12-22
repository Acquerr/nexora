import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { TOOLS } from '../tools/registry';
import { isIsoDate } from './model';
import { formatUpdateDate, recentUpdates, TOOL_ADDED } from './updates';

describe('TOOL_ADDED', () => {
  it('tüm tarihler gerçek takvim tarihi', () => {
    for (const d of Object.values(TOOL_ADDED)) expect(isIsoDate(d!)).toBe(true);
  });
  it('yalnızca kayıtlı araçlar için', () => {
    const ids = new Set(TOOLS.map((t) => t.id));
    for (const k of Object.keys(TOOL_ADDED)) expect(ids.has(k as never)).toBe(true);
  });
});

describe('recentUpdates', () => {
  for (const lang of ['tr', 'en'] as const) {
    it(`${lang}: yeniden eskiye sıralı`, () => {
      const r = recentUpdates(lang, 100);
      for (let i = 1; i < r.length; i++) expect(r[i - 1].date >= r[i].date).toBe(true);
    });
    it(`${lang}: adresler dil önekli ve benzersiz`, () => {
      const r = recentUpdates(lang, 100);
      for (const x of r) expect(x.href.startsWith(`/${lang}/`)).toBe(true);
      expect(new Set(r.map((x) => x.href)).size).toBe(r.length);
    });
    it(`${lang}: tarihi olan her araç ve her rehber listede`, () => {
      const r = recentUpdates(lang, 100);
      expect(r.filter((x) => x.kind === 'tool').length).toBe(Object.keys(TOOL_ADDED).length);
      expect(r.filter((x) => x.kind === 'guide').length).toBe(GUIDES.length);
    });
    it(`${lang}: limit uygulanır`, () => expect(recentUpdates(lang, 3).length).toBe(3));
  }
  it('en üstteki öğe tüm kaynaklardaki en yeni tarihli olandır', () => {
    const newest = [...Object.values(TOOL_ADDED), ...GUIDES.map((g) => g.tr.updated)].sort().at(-1);
    expect(recentUpdates('tr', 1)[0].date).toBe(newest);
  });
});

describe('formatUpdateDate', () => {
  it('tr', () => expect(formatUpdateDate('2026-12-20', 'tr')).toBe('20 Aralık 2026'));
  it('en', () => expect(formatUpdateDate('2026-12-20', 'en')).toBe('December 20, 2026'));
  it('geçersiz tarih olduğu gibi döner', () => expect(formatUpdateDate('2026-02-30', 'tr')).toBe('2026-02-30'));
});
