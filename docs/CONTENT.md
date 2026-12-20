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

## Henüz yapılmadı
İçeriğin okunduğu koleksiyon, liste ve ayrıntı sayfaları, ana sayfadaki "rehberler" ve "son güncellenenler" bölümlerinin bu kaynaktan beslenmesi. Bunlar ilk gerçek, kaynaklı içerikle birlikte eklenecek.
