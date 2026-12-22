import { describe, expect, it } from 'vitest';
import { LEGAL_PATHS, legalHref, type LegalId } from '../../i18n/legal.paths';
import { legalTr } from '../../i18n/legal.tr';
import { legalEn } from '../../i18n/legal.en';
import { LIMITS } from '../../../scripts/check-seo.mjs';

const ids = Object.keys(LEGAL_PATHS) as LegalId[];

describe('yasal ve kurumsal sayfalar', () => {
  it('her sayfa iki dilde var ve adresler dil önekli', () => {
    for (const id of ids) {
      expect(legalHref('tr', id).startsWith('/tr/')).toBe(true);
      expect(legalHref('en', id).startsWith('/en/')).toBe(true);
      expect(legalTr[id].sections.length > 0).toBe(true);
      expect(legalEn[id].sections.length > 0).toBe(true);
    }
  });
  it('başlık ve açıklama uzunlukları SEO sınırında', () => {
    for (const dict of [legalTr, legalEn]) for (const id of ids) {
      const p = dict[id];
      expect(p.metaTitle.length >= LIMITS.titleMin && p.metaTitle.length <= LIMITS.titleMax).toBe(true);
      expect(p.metaDescription.length >= LIMITS.descMin && p.metaDescription.length <= LIMITS.descMax).toBe(true);
    }
  });
  it('adresler benzersiz', () => {
    const all = ids.flatMap((id) => [LEGAL_PATHS[id].tr, LEGAL_PATHS[id].en]);
    expect(new Set(all).size).toBe(all.length);
  });
});
