# İçerik yapısı

İçerik (rehber, karşılaştırma, bilgi bankası) bileşenlerden ayrı tutulur. Şu an yayımlanmış içerik yoktur; yer tutucu yazı eklenmez.

## Üst veri (`src/content/model.ts`)
Her içerik şu alanları taşır: `title`, `description`, `slug`, `lang`, `category`, `published`, `updated`, `sources`.

- Kategoriler: `calculators`, `guides`, `comparisons`, `knowledge-base`.
- Tarihler `YYYY-MM-DD` ve gerçek takvim tarihi olmalıdır; `updated`, `published` tarihinden önce olamaz.
- `slug` küçük harf, rakam ve tireden oluşur; aynı dilde benzersizdir. Diller arasında farklı olabilir (örn. `gizlilik` / `privacy`).
- `sources` boş olamaz; her kaynak `https` adresi ve etiket taşır. Doğrulanamayan kaynak yazılmaz.

## Doğrulama
`validateContent(meta)` sorun listesi döndürür (boş = geçerli); `duplicateSlugs(list)` aynı dilde yinelenen slug'ları bulur.
Testleri: `src/content/model.test.ts` (`npm test`).

## Rehberler (Faz 5)
- Kayıt: `src/content/guides.ts` (`GUIDES`, adres ve arayüz metinleri). Her rehber `src/content/guides/<kimlik>.ts` dosyasındadır ve iki dili ayrı yazılmış metinle taşır (`tr`, `en`); doğrudan çeviri varsayılmaz.
- Adresler: `/tr/rehberler/<slug>/`, `/en/guides/<slug>/`. Liste: `/tr/rehberler/`, `/en/guides/`. Ana sayfada ve üst menüde bağlantı vardır.
- Her rehber bir araca bağlanır (`tool`), kaynaklarını sayfada listeler ve `Article` + `BreadcrumbList` yapılandırılmış verisi üretir.
- Derleme, geçersiz üst veriyi (kaynaksız, bozuk tarih, yinelenen adres) reddeder.
- `src/content/guides.test.ts`: rehberlerdeki sayıların hesaplayıcı koduyla tutarlı olduğunu denetler.

### Yeni rehber eklemek
1. Kaynakları önce okuyup doğrulayın; okunamayan kaynak yazılmaz.
2. `src/content/guides/<kimlik>.ts` oluşturun (mevcutları örnek alın), `guides.ts` içindeki `GUIDES` listesine ekleyin.
3. Metindeki her sayıyı `guides.test.ts` içinde hesaplayıcı koduyla sınayın.
4. `npm run check`, `npm test`, `npm run build`.

## Henüz yapılmadı
İletişim sayfası (e-posta adresi bekleniyor), reklam ve çerez onayı (açık onay gerekir). Kalite denetimleri için `docs/QUALITY.md`.
