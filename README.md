# Nexora

Türkçe/İngilizce, SEO öncelikli, kaynaklı hesaplayıcı ve bilgi platformu.
Yığın: Astro · TypeScript · Tailwind CSS v4 · Cloudflare (statik çıktı).

## Durum

**Faz 1 tamamlandı:** temel yapı, tasarım sistemi, dil yönlendirme, ana sayfa, header/footer, temel SEO, dokümantasyon.
**Faz 2 tamamlandı:** hesaplayıcı altyapısı ve ilk üç araç (veri birimi dönüştürücü, indirme süresi, elektrik maliyeti).
**Faz 3 tamamlandı:** beş yeni araç (hız hesaplayıcı, depolama kapasitesi, ekran PPI, Ohm yasası ve güç, süre hesaplayıcı); ardından pil ve powerbank süresi hesaplayıcı.
**Faz 4 tamamlandı:** gizlilik ve çerez politikası sayfaları (TR/EN), footer bağlantıları.
**Faz 5:** içerik üst veri modeli ve doğrulayıcı; sistem ayarını izleyen karanlık tema; rehber altyapısı ve altı kaynaklı rehber (TR/EN: depolama, hız, PPI, kWh, Ohm yasası, mAh–Wh); araç sayfalarında ilgili rehber bağlantıları.
Henüz reklam veya analiz kodu yoktur (bkz. `docs/ARCHITECTURE.md`, `docs/TOOLS.md`).

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm install` | Bağımlılıkları kurar |
| `npm run dev` | Yerel geliştirme sunucusu |
| `npm run check` | Tip ve Astro denetimi |
| `npm test` | Hesaplama ve yardımcı fonksiyon testleri |
| `npm run build` | `dist/` klasörüne statik site üretir |
| `npm run preview` | Üretilen siteyi yerelde gösterir |

## Alan adı

Gerçek alan adı belli olunca `SITE_URL` ortam değişkenini ayarlayın ve `public/robots.txt` içindeki Sitemap satırını güncelleyin.
Şu an yer tutucu `https://nexora.example.com` kullanılıyor.

## Cloudflare'e dağıtım

Cloudflare panelinde depo bağlanırken:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Ortam değişkeni: `SITE_URL` (gizli değil)

Gizli anahtarlar kaynak koda ve depoya yazılmaz; Cloudflare "Variables and Secrets" bölümüne girilir.

## Belgeler

- `docs/ARCHITECTURE.md` – mimari kararlar ve yeni dil/sayfa ekleme
- `docs/DESIGN-SYSTEM.md` – renkler, yazı tipi, bileşenler
- `docs/TOOLS.md` – araç altyapısı ve yeni araç ekleme
- `docs/ADS.md` – reklam altyapısı (kapalı) ve açmadan önceki adımlar
- `docs/CONTENT.md` – içerik üst verisi ve doğrulama kuralları
