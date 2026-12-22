import { describe, expect, it } from 'vitest';
import { toolsTr } from '../../i18n/tools.tr';
import { toolsEn } from '../../i18n/tools.en';
import { TOOLS } from '../../tools/registry';
import { LIMITS } from '../../../scripts/check-seo.mjs';

describe('araç başlık ve açıklama uzunlukları SEO sınırında', () => {
  for (const [lang, dict] of [['tr', toolsTr], ['en', toolsEn]] as const) {
    for (const tool of TOOLS) {
      it(`${lang}/${tool.id}`, () => {
        const t = (dict as unknown as Record<string, { metaTitle: string; metaDescription: string }>)[tool.id];
        expect(t.metaTitle.length >= LIMITS.titleMin && t.metaTitle.length <= LIMITS.titleMax).toBe(true);
        expect(t.metaDescription.length >= LIMITS.descMin && t.metaDescription.length <= LIMITS.descMax).toBe(true);
      });
    }
  }
});
