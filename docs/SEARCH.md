# Site içi arama ve son güncellenenler

## Arama
- **Nerede çalışır:** tamamen tarayıcıda. Sunucu, API, çerez ve `localStorage` yok; yazılanlar hiçbir yere gönderilmez ve saklanmaz (gizlilik politikasıyla uyumlu). Sorgu bağlantının `#q=...` kısmına yazılır (paylaşılabilir bağlantı); tarayıcı `#` sonrasını sunucuya göndermez. Eski `?q=` bağlantıları yine okunur. JavaScript kapalıyken ana sayfadaki form `?q=` ile gider (arama sayfası yine de çalışmaz, yalnızca içerik listesi görünür).
- **Sayfalar:** `/tr/ara/` ve `/en/search/`. İkisi de `noindex` ve sitemap dışındadır.
- **Dizin:** derleme sırasında `src/search/index.ts` ile üretilir ve sayfaya gömülür. Kaynaklar: `TOOLS` kaydı, `GUIDES`, politika sayfaları. Yeni araç veya rehber eklendiğinde dizine **otomatik** girer; ek işlem gerekmez.
- **Eş anlamlılar:** `TOOL_KEYWORDS` (src/search/index.ts) yalnızca aramayı kolaylaştırır, sayfada gösterilmez. Olmayan araç da başlığı ve özetiyle bulunur.
- **Eşleşme (`src/lib/search.ts`):** küçük/büyük harf ve Türkçe harf (ç ğ ı ö ş ü) fark etmez ("cevirici" → "çevirici"); tüm sözcükler bulunmalıdır (VE); puan sırası: başlıkta sözcük başı (10), anahtar kelimede sözcük başı (7), başlıkta geçen (6), anahtar kelimede geçen (5), açıklamada geçen (2). Puan eşitse araç, rehber, sayfa; sonra başlığa göre.
- **JavaScript kapalıyken:** sayfa tüm içeriğin bağlantı listesini gösterir.
- **Üst menü:** arama bağlantısı `sm` ve üstü ekranlarda görünür; mobilde yer olmadığı için arama kutusu ana sayfadadır.

## Son güncellenenler (ana sayfa)
- `src/content/updates.ts`: araçlar için `TOOL_ADDED` (yayın günü, kaynak: depo commit geçmişi) ve rehberlerin `updated` alanı.
- **Yeni araç eklerken** `TOOL_ADDED` içine gerçek tarihini yazın. Tarihi olmayan araç bu listeye girmez ama arama ve araç listesinde görünür.
- Tarihler derlemede doğrulanır; geçersiz tarih derlemeyi durdurur.

## Testler
`src/lib/__tests__/search.test.ts`, `src/search/index.test.ts`, `src/content/updates.test.ts`. Gerçek dizin üzerinde de doğrulama yapar (her araç kendi adıyla bulunur, adresler benzersizdir).
