import { describe, expect, it } from 'vitest';
import { auditPage, LIMITS } from '../../../scripts/check-seo.mjs';
import { checkUrl, classify, extractExternalLinks } from '../../../scripts/check-links.mjs';

const page = (o: { title?: string; desc?: string; h1?: number; og?: boolean; noindex?: boolean } = {}) => {
  const { title = 'Ekran PPI hesaplayıcı: piksel yoğunluğu – Nexora', desc = 'a'.repeat(100), h1 = 1, og = true, noindex = false } = o;
  return `<html><head><title>${title}</title><meta name="description" content="${desc}">
    <link rel="canonical" href="https://x.org/a/">${noindex ? '<meta name="robots" content="noindex">' : ''}
    ${og ? '<meta property="og:image" content="https://x.org/og.png"><meta name="twitter:image" content="https://x.org/og.png">' : ''}</head>
    <body>${'<h1>x</h1>'.repeat(h1)}</body></html>`;
};

describe('check-seo: auditPage', () => {
  it('temiz sayfa sorunsuz', () => expect(auditPage(page()).issues).toEqual([]));
  it('uzun başlık yakalanır', () => expect(auditPage(page({ title: 'x'.repeat(LIMITS.titleMax + 1) })).issues.join()).toContain('başlık'));
  it('kısa açıklama yakalanır', () => expect(auditPage(page({ desc: 'kısa' })).issues.join()).toContain('açıklama'));
  it('uzun açıklama yakalanır', () => expect(auditPage(page({ desc: 'a'.repeat(161) })).issues.join()).toContain('açıklama'));
  it('h1 yok / iki tane yakalanır', () => {
    expect(auditPage(page({ h1: 0 })).issues.join()).toContain('h1');
    expect(auditPage(page({ h1: 2 })).issues.join()).toContain('h1');
  });
  it('og:image eksikliği yakalanır', () => expect(auditPage(page({ og: false })).issues.join()).toContain('og:image'));
  it('noindex sayfa atlanır', () => expect(auditPage(page({ noindex: true, title: '', og: false })).skipped).toBe(true));
  it('HTML kaçışları çözülür (başlıkta &amp; tek karakter sayılır)', () => {
    expect(auditPage(page({ title: 'A &amp; B hesaplayıcı araçları – Nexora' })).issues).toEqual([]);
  });
});

describe('check-links', () => {
  it('dış bağlantıları çıkarır, kendi alan adını ve çapaları dışlar', () => {
    const html = '<a href="https://a.org/x#k">1</a><a href="https://nexora.example.com/tr/">2</a><a href="/tr/">3</a><a href="https://b.org/?q=1&amp;z=2">4</a>';
    expect([...extractExternalLinks(html, ['nexora.example.com'])].sort()).toEqual(['https://a.org/x', 'https://b.org/?q=1&z=2']);
  });
  it('sınıflandırma', () => {
    expect(classify(200)).toBe('ok');
    expect(classify(301)).toBe('ok');
    expect(classify(404)).toBe('broken');
    expect(classify(410)).toBe('broken');
    expect(classify(403)).toBe('uncertain');
    expect(classify(429)).toBe('uncertain');
    expect(classify(503)).toBe('uncertain');
    expect(classify(0, 'network')).toBe('broken');
    expect(classify(0, 'timeout')).toBe('uncertain');
  });
  const fakeFetch = (table: Record<string, number | Error>) =>
    (async (url: string, init: { method: string }) => {
      const v = table[`${init.method} ${url}`] ?? table[url];
      if (v instanceof Error) throw v;
      return { status: v as number };
    }) as unknown as typeof fetch;
  it('HEAD reddedilirse GET dener', async () => {
    const r = await checkUrl('https://s.org/', fakeFetch({ 'HEAD https://s.org/': 405, 'GET https://s.org/': 200 }));
    expect(r).toMatchObject({ status: 200, verdict: 'ok' });
  });
  it('404 kırık sayılır', async () => {
    expect((await checkUrl('https://s.org/x', fakeFetch({ 'https://s.org/x': 404 }))).verdict).toBe('broken');
  });
  it('bot engeli (403) belirsiz sayılır', async () => {
    expect((await checkUrl('https://s.org/y', fakeFetch({ 'https://s.org/y': 403 }))).verdict).toBe('uncertain');
  });
  it('ağ hatası kırık sayılır', async () => {
    expect((await checkUrl('https://yok.invalid/', fakeFetch({ 'https://yok.invalid/': new Error('boom') }))).verdict).toBe('broken');
  });
});

describe('check-seo: reklam kapalıyken reklam kodu', () => {
  const ad = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1"></script>';
  it('reklam kapalıyken reklam kodu yakalanır', () => expect(auditPage(page().replace('</head>', `${ad}</head>`)).issues.join()).toContain('reklam'));
  it('reklam açıkken sorun sayılmaz', () => expect(auditPage(page().replace('</head>', `${ad}</head>`), LIMITS, true).issues).toEqual([]));
  it('temiz sayfada reklam sorunu yok', () => expect(auditPage(page()).issues.join()).not.toContain('reklam'));
  it('noindex sayfada da reklam kodu yakalanır', () => {
    const r = auditPage(page({ noindex: true }).replace('</head>', `${ad}</head>`));
    expect(r.skipped).toBe(false);
    expect(r.issues.join()).toContain('reklam');
  });
  it('noindex temiz sayfa atlanır', () => expect(auditPage(page({ noindex: true })).skipped).toBe(true));
});
