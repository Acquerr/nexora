import { describe, expect, it } from 'vitest';
import { duplicateSlugs, isIsoDate, validateContent, type ContentMeta } from './model';

const ok: ContentMeta = {
  title: 'Başlık', description: 'Açıklama', slug: 'ornek-yazi', lang: 'tr', category: 'guides',
  published: '2026-12-01', updated: '2026-12-20',
  sources: [{ label: 'NIST', url: 'https://www.nist.gov/' }],
};
const withMeta = (o: Partial<ContentMeta>): ContentMeta => ({ ...ok, ...o });

describe('isIsoDate', () => {
  it('geçerli tarih', () => expect(isIsoDate('2026-12-20')).toBe(true));
  it('artık yıl 29 Şubat', () => expect(isIsoDate('2028-02-29')).toBe(true));
  it('artık yıl olmayan 29 Şubat', () => expect(isIsoDate('2026-02-29')).toBe(false));
  it('30 Şubat', () => expect(isIsoDate('2026-02-30')).toBe(false));
  it('ay 13', () => expect(isIsoDate('2026-13-01')).toBe(false));
  it('biçim hatalı', () => expect(isIsoDate('20.12.2026')).toBe(false));
});

describe('validateContent', () => {
  it('geçerli içerik', () => expect(validateContent(ok)).toEqual([]));
  it('boş başlık ve açıklama', () => expect(validateContent(withMeta({ title: ' ', description: '' }))).toEqual(['title', 'description']));
  it('büyük harfli slug', () => expect(validateContent(withMeta({ slug: 'Ornek' }))).toEqual(['slug']));
  it('boşluklu slug', () => expect(validateContent(withMeta({ slug: 'ornek yazi' }))).toEqual(['slug']));
  it('tire ile biten slug', () => expect(validateContent(withMeta({ slug: 'ornek-' }))).toEqual(['slug']));
  it('geçersiz dil', () => expect(validateContent(withMeta({ lang: 'de' as never }))).toEqual(['lang']));
  it('geçersiz kategori', () => expect(validateContent(withMeta({ category: 'blog' as never }))).toEqual(['category']));
  it('güncelleme yayından önce', () => expect(validateContent(withMeta({ updated: '2026-11-30' }))).toEqual(['updatedBeforePublished']));
  it('aynı gün yayın ve güncelleme geçerli', () => expect(validateContent(withMeta({ updated: '2026-12-01' }))).toEqual([]));
  it('geçersiz tarih', () => expect(validateContent(withMeta({ published: '2026-02-30' }))).toEqual(['published']));
  it('kaynak yok', () => expect(validateContent(withMeta({ sources: [] }))).toEqual(['sources']));
  it('http kaynak reddedilir', () => expect(validateContent(withMeta({ sources: [{ label: 'x', url: 'http://a.com' }] }))).toEqual(['sourceUrl']));
  it('bozuk kaynak adresi', () => expect(validateContent(withMeta({ sources: [{ label: 'x', url: 'nist' }] }))).toEqual(['sourceUrl']));
  it('boş kaynak etiketi', () => expect(validateContent(withMeta({ sources: [{ label: ' ', url: 'https://a.com' }] }))).toEqual(['sourceLabel']));
});

describe('duplicateSlugs', () => {
  it('aynı dilde yinelenen', () => expect(duplicateSlugs([{ lang: 'tr', slug: 'a' }, { lang: 'tr', slug: 'a' }])).toEqual(['tr/a']));
  it('farklı dilde aynı slug sorun değil', () => expect(duplicateSlugs([{ lang: 'tr', slug: 'a' }, { lang: 'en', slug: 'a' }])).toEqual([]));
});
