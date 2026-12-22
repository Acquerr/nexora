# Kalite denetimi

## Otomatik denetimler
| Denetim | Komut | Ne zaman çalışır |
|---|---|---|
| Tip ve Astro denetimi | `npm run check` | Her push ve pull request (CI) |
| Birim testleri | `npm test` | Her push ve pull request (CI) |
| SEO etiketleri | `npm run build && npm run check:seo` | Her push ve pull request (CI) |
| Dış kaynak bağlantıları | `npm run build && npm run check:links` | Her pazartesi ve elle (`.github/workflows/links.yml`) |

## SEO kuralları (`scripts/check-seo.mjs`)
Yalnızca dizine açık (noindex olmayan) sayfalara uygulanır:
- Başlık 10–60 karakter (arama sonuçlarında kesilmesin diye), açıklama 70–160 karakter.
- Her sayfada tek `h1`, `canonical`, `og:image` ve `twitter:image`.
- Başlıklar ve açıklamalar sayfalar arasında benzersiz.

Yeni araç veya rehber eklerken başlığı kısa tutun (sonuna " – Nexora" eklendiğini unutmayın). CI, sınırı aşan metni yakalar.

## Dış bağlantı denetimi (`scripts/check-links.mjs`)
- Kaynak listelerindeki dış bağlantıları açar; 404, 410 ve bağlantı hatasını **kırık** sayar, workflow kırmızı olur ve GitHub e-posta ile haber verir.
- 401, 403, 405, 429, 5xx ve zaman aşımı **belirsiz** sayılır (çoğu site bot isteklerini engeller); raporda `?` ile görünür, workflow'u kırmızı yapmaz.
- Bir kaynak kırıksa: yeni bir doğrulanmış kaynakla değiştirin ya da bağlantıyı kaldırıp o iddiayı da metinden çıkarın.

## Paylaşım görselleri
`public/og-tr.png` ve `public/og-en.png` (1200×630). Dile göre `Seo.astro` seçer. Görseli değiştirirken aynı boyutu ve dosya adlarını koruyun.

## `robots.txt`
`src/pages/robots.txt.ts` üretir; Sitemap adresi `SITE_URL`'den gelir. `public/robots.txt` dosyası olmamalıdır (çakışır).

## Faz 7 ölçüm sonuçları (yerel derleme, mobil görünüm)
- **Erişilebilirlik (axe-core, WCAG 2.0/2.1 A ve AA + en iyi uygulamalar):** 41 sayfa × açık ve koyu tema = 82 tarama, **ihlal yok**.
- **Lighthouse (mobil):** ana sayfa, bir araç sayfası ve rehber listesi için performans, erişilebilirlik, en iyi uygulamalar ve SEO: hepsi 100. Ölçüm yerel sunucudan yapıldı; Cloudflare üzerindeki gerçek değerler farklı çıkabilir.
- **Henüz yapılmadı:** iletişim sayfası (e-posta adresi bekleniyor), reklam ve çerez onayı (açık onay gerekir).
