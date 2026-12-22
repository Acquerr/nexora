# Mimari

## Genel
Tamamen statik çıktı (`output: 'static'`). Sunucu kodu, veritabanı ve ücretli API yoktur.
Cloudflare Workers "static assets" ile yayımlanır (`wrangler.jsonc`).

## Dil yönlendirme
- Adresler her zaman dil önekiyle başlar: `/tr/…`, `/en/…`. Varsayılan dil `tr`.
- Kök adres (`/`) yalnızca yönlendirir: tarayıcı diline göre `/tr/` veya `/en/`. Script çalışmazsa `meta refresh` ile `/tr/`. Sayfa `noindex` ve sitemap dışındadır.
- Metinler `src/i18n/tr.ts` ve `en.ts` dosyalarındadır. `en.ts`, `tr.ts` ile aynı şekle uymak zorundadır; eksik anahtar derleme/tip hatası verir.
- Yardımcılar: `src/i18n/utils.ts` (`useTranslations`, `localePath`, `otherLang`).

## SEO
- `src/components/Seo.astro`: title, description, canonical, hreflang (tr, en, x-default), Open Graph.
- `@astrojs/sitemap`: dil alternatifleriyle sitemap; kök yönlendirme ve 404 hariç.
- `public/robots.txt`.

## Yeni sayfa eklemek
1. İki dil için `src/pages/tr/<yol>/index.astro` ve `src/pages/en/<yol>/index.astro` oluşturun.
2. `BaseLayout`'a `path="<yol>"` verin; dil değiştirme ve hreflang bu sayede doğru çalışır.
   Dillere göre farklı adres (slug) kullanılacaksa ayrıca `alt={{ tr: '...', en: '...' }}` verin (araç sayfaları böyle çalışır).
3. Metinleri `tr.ts` ve `en.ts` içine ekleyin.

## Yasal sayfalar (Faz 4)
`/tr/gizlilik/`, `/tr/cerez-politikasi/`, `/tr/hakkinda/`, `/en/privacy/`, `/en/cookie-policy/`, `/en/about/` (hakkında ve yayın ilkeleri). Metinler `src/i18n/legal.tr.ts` ve `legal.en.ts`, adresler `legal.paths.ts`, ortak bileşen `LegalPage.astro`. Metinler sitenin gerçek durumunu anlatır: çerez, yerel depolama, analiz ve reklam yoktur; hesaplayıcı girdileri tarayıcıda kalır. **Bu doğru olmaktan çıkarsa (reklam, analiz, depolama eklenirse) sayfalar aynı değişiklikte güncellenmelidir.** İletişim bilgisi henüz yayımlanmadı.

## Bilinçli olarak yapılmayanlar
Reklam/AdSense, analiz, çerez onayı altyapısı, kullanıcının seçebileceği tema düğmesi (tercih saklamak gizlilik sayfalarını etkiler).

## Bilinen notlar
- `npm audit` svgo kaynaklı 4 orta düzey uyarı gösteriyor (Astro bağımlılığı). Üretilen site statiktir ve svgo çalışma zamanında kullanılmaz. `npm audit fix --force` çalıştırılmamalı; Astro güncellemesiyle çözülmesi beklenir.
