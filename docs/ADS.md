# Reklam (AdSense) altyapısı

**Durum: kapalı.** Sitede reklam kodu yoktur; derleme çıktısında da bulunmaz (`npm run check:seo` bunu denetler).

## Nasıl çalışır
- `src/ads/config.ts`: reklamın açılma koşulları. Dört değer birlikte geçerli olmalıdır, aksi hâlde reklam kapalı kalır:
  - `PUBLIC_ADS_ENABLED=true`
  - `PUBLIC_ADSENSE_CLIENT` (`ca-pub-` + 16 rakam)
  - `PUBLIC_ADSENSE_SLOT` (reklam birimi kimliği, rakamlardan oluşur)
  - `PUBLIC_ADS_CMP_READY=true` (onay yönetimi kurulduktan sonra)
- `AdsScript.astro`: reklam açıksa AdSense betiğini yalnızca dizine açık sayfalarda yükler (arama sayfaları `noindex`).
- `AdSlot.astro`: reklam birimi; kapalıyken **hiçbir şey çizmez** (boş kutu bırakmaz). Açıkken "Reklam" etiketi taşır ve sayfa kaymasın diye yüksekliği önceden ayrılır.
- Yerleşim: araç sayfalarında formül ve örnekten sonra, hesaplama denetimlerinden uzakta; rehberlerde kaynaklardan sonra. Yeni yerleşim eklerken reklamı düğme, alan ve sonuçların yanına koymayın.

## Açmadan önce yapılması gerekenler (sırayla)
1. **AdSense onayı** ve gerçek alan adı (`SITE_URL`).
2. **Onay yönetimi (CMP):** Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'den gelen ziyaretçiler için Google sertifikalı bir CMP kurulmalıdır. Kendi onay kutumuzu yazmıyoruz. CMP kurulduktan sonra `PUBLIC_ADS_CMP_READY=true` yapılır.
3. **Gizlilik ve çerez politikası** (`src/i18n/legal.tr.ts`, `legal.en.ts`) güncellenir: reklam çerezleri, onay, üçüncü taraflar. Şu anki metinler "reklam ve çerez yok" der; reklam açılırken doğru olmaktan çıkar. `tr.ts` / `en.ts` içindeki `footer.legalNote` da güncellenir.
4. **ads.txt:** AdSense'in verdiği satır `public/ads.txt` olarak eklenir (onaydan önce eklenmez).
5. Ortam değişkenlerini Cloudflare'de (herkese açık değişken olarak) girin; yeniden derleyin.
6. `npm run check:seo`'yu `PUBLIC_ADS_ENABLED=true` ile çalıştırın, aksi hâlde reklam kodunu hata sayar.

## Yapılmayanlar
Sahte reklam, boş reklam kutusu, otomatik reklamlar, onaysız yükleme.
