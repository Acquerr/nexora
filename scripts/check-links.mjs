// Derlenmiş sitedeki (dist/) DIŞ bağlantıların açılıp açılmadığını denetler.
// Kullanım: npm run build && npm run check:links
// Çıkış kodu 1 yalnızca kesin kırık bağlantıda (404, 410, DNS/sertifika hatası); bot engelleyen siteler uyarı olarak raporlanır.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}

/** HTML içindeki http(s) bağlantılarını döndürür; kendi alan adı hariç. */
export function extractExternalLinks(html, ownHosts = []) {
  const out = new Set();
  for (const m of html.matchAll(/href="(https?:\/\/[^"#]+)/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    try {
      if (!ownHosts.includes(new URL(url).host)) out.add(url);
    } catch { /* geçersiz adres: yok say */ }
  }
  return out;
}

/** 'ok' | 'uncertain' (engellendi, geçici hata) | 'broken' */
export function classify(status, error) {
  if (error) return error === 'timeout' ? 'uncertain' : 'broken';
  if (status >= 200 && status < 400) return 'ok';
  if (status === 404 || status === 410) return 'broken';
  return 'uncertain'; // 401, 403, 405, 429, 5xx ...: çoğu zaman bot engeli veya geçici sorun
}

export async function checkUrl(url, fetchImpl = fetch, timeoutMs = 20000) {
  const headers = { 'user-agent': 'Mozilla/5.0 (compatible; NexoraLinkCheck/1.0)', accept: 'text/html,*/*' };
  for (const method of ['HEAD', 'GET']) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const res = await fetchImpl(url, { method, headers, redirect: 'follow', signal: ctl.signal });
      if (method === 'HEAD' && !(res.status >= 200 && res.status < 400)) continue; // bazı siteler HEAD'i reddeder: GET dene
      return { status: res.status, verdict: classify(res.status) };
    } catch (e) {
      if (method === 'GET') return { status: 0, verdict: classify(0, e?.name === 'AbortError' ? 'timeout' : 'network'), error: String(e?.cause?.code ?? e?.name ?? e) };
    } finally {
      clearTimeout(timer);
    }
  }
  return { status: 0, verdict: 'uncertain' };
}

export async function checkAll(distDir, { ownHosts = [], fetchImpl = fetch, concurrency = 6 } = {}) {
  const where = new Map(); // url -> sayfalar
  for (const file of walk(distDir)) {
    for (const url of extractExternalLinks(readFileSync(file, 'utf8'), ownHosts)) {
      const page = file.replace(distDir, '').replace(/index\.html$/, '');
      where.set(url, [...(where.get(url) ?? []), page]);
    }
  }
  const urls = [...where.keys()];
  const results = [];
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, async () => {
    while (i < urls.length) {
      const url = urls[i++];
      results.push({ url, pages: where.get(url), ...(await checkUrl(url, fetchImpl)) });
    }
  }));
  return results.sort((a, b) => a.url.localeCompare(b.url));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dist = process.argv[2] ?? 'dist';
  const ownHosts = ['nexora.example.com', process.env.SITE_URL ? new URL(process.env.SITE_URL).host : ''].filter(Boolean);
  const results = await checkAll(dist, { ownHosts });
  const broken = results.filter((r) => r.verdict === 'broken');
  const unsure = results.filter((r) => r.verdict === 'uncertain');
  console.log(`${results.length} dış bağlantı denetlendi: ${results.length - broken.length - unsure.length} açık, ${unsure.length} belirsiz, ${broken.length} kırık.`);
  for (const r of unsure) console.log(`  ? ${r.status || r.error}  ${r.url}  (${r.pages.length} sayfa)`);
  for (const r of broken) console.error(`  ✗ ${r.status || r.error}  ${r.url}\n      kullanıldığı sayfalar: ${r.pages.join(', ')}`);
  process.exit(broken.length ? 1 : 0);
}
