// Derlenmiş sitenin (dist/) arama motoru etiketlerini denetler. Kullanım: npm run build && npm run check:seo
// Kurallar yalnızca dizine açık (noindex olmayan) sayfalara uygulanır.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const LIMITS = { titleMin: 10, titleMax: 60, descMin: 70, descMax: 160 };

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pick = (html, re) => { const m = re.exec(html); return m ? decode(m[1]).trim() : ''; };

/** Tek bir sayfanın HTML'ini denetler; sorun listesi döndürür. */
export function auditPage(html, limits = LIMITS, adsAllowed = false) {
  // Reklam kapalıyken sayfada reklam kodu bulunmamalıdır (onay alınmadan yayına çıkmayı önler).
  const adIssues = !adsAllowed && /adsbygoogle|googlesyndication/.test(html) ? ['reklam kodu var ama reklam kapalı (PUBLIC_ADS_ENABLED)'] : [];
  if (/<meta name="robots" content="noindex"/.test(html)) return { skipped: adIssues.length === 0, issues: adIssues };
  const issues = [...adIssues];
  const title = pick(html, /<title>(.*?)<\/title>/s);
  const desc = pick(html, /<meta name="description" content="(.*?)"/s);
  const len = (s) => [...s].length;
  if (len(title) < limits.titleMin || len(title) > limits.titleMax) issues.push(`başlık ${len(title)} karakter (${limits.titleMin}–${limits.titleMax} olmalı): ${title}`);
  if (len(desc) < limits.descMin || len(desc) > limits.descMax) issues.push(`açıklama ${len(desc)} karakter (${limits.descMin}–${limits.descMax} olmalı)`);
  const h1 = (html.match(/<h1[ >]/g) ?? []).length;
  if (h1 !== 1) issues.push(`h1 sayısı ${h1} (1 olmalı)`);
  if (!/<link rel="canonical" href="https?:\/\//.test(html)) issues.push('canonical yok');
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) issues.push('og:image yok');
  if (!/<meta name="twitter:image" content="https?:\/\//.test(html)) issues.push('twitter:image yok');
  return { skipped: false, title, desc, issues };
}

export function auditSite(distDir, adsAllowed = process.env.PUBLIC_ADS_ENABLED === 'true') {
  const problems = [];
  const titles = new Map();
  const descs = new Map();
  let checked = 0;
  for (const file of walk(distDir)) {
    const r = auditPage(readFileSync(file, 'utf8'), LIMITS, adsAllowed);
    if (r.skipped) continue;
    checked++;
    const page = file.replace(distDir, '').replace(/index\.html$/, '');
    for (const i of r.issues) problems.push(`${page}  ${i}`);
    if (!r.title) continue; // dizine kapalı sayfa: yalnızca reklam denetimi uygulanır
    if (titles.has(r.title)) problems.push(`${page}  yinelenen başlık (${titles.get(r.title)} ile aynı)`);
    if (descs.has(r.desc)) problems.push(`${page}  yinelenen açıklama (${descs.get(r.desc)} ile aynı)`);
    titles.set(r.title, page);
    descs.set(r.desc, page);
  }
  return { checked, problems };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { checked, problems } = auditSite(process.argv[2] ?? 'dist');
  if (problems.length) {
    console.error(`SEO denetimi başarısız: ${problems.length} sorun (${checked} sayfa tarandı)`);
    for (const p of problems) console.error(' - ' + p);
    process.exit(1);
  }
  console.log(`SEO denetimi geçti: ${checked} sayfa tarandı, sorun yok.`);
}
