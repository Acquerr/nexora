# Araçlarda paylaşım: bağlantı, kopyalama, sıfırlama

Her araç sayfasının altında bir paylaşım çubuğu bulunur (`src/components/ShareBar.astro`, `ToolLayout.astro` içinde).

## Düğmeler
- **Bağlantıyı kopyala:** girdileri içeren bağlantıyı panoya alır.
- **Sonucu kopyala:** araç adı, sonuç tabloları/değerleri ve bağlantıyı düz metin olarak kopyalar (`aria-live` bölgelerinden derlenir).
- **Paylaş:** yalnızca tarayıcı destekliyorsa görünür (ör. iPhone paylaşım menüsü).
- **Sıfırla:** alanları HTML'deki varsayılan değerlere döndürür ve bağlantıdaki `#` kısmını temizler.
- JavaScript kapalıyken çubuk görünmez (işlevsiz düğme göstermemek için).

## Bağlantıda durum nasıl tutulur
- Girdiler bağlantının **`#` kısmına** yazılır, örn. `/tr/araclar/hiz-hesaplayici/#sp-size=500&sp-size-unit=MB`. Tarayıcılar `#` sonrasını **sunucuya göndermez**; girdiler Nexora'ya iletilmez ve gizlilik politikasıyla uyumludur.
- Anahtar, alanın `id`'sidir. Aracın kök öğesi (`[data-tool]`) içindeki tüm `input[id]` ve `select[id]` otomatik kapsanır; **yeni araçlarda ek kod gerekmez**, yeter ki girdiler `bindInputs` (src/tools/ui.ts) ile bağlansın ve `id` taşısın.
- Açılışta adres temiz kalır; `#` yalnızca kullanıcı bir değeri değiştirince yazılır.
- Adresten gelen değerler **doğrulanmadan alana yazılmaz** (`src/tools/shareState.ts`): sayı alanları yalnızca sayısal karakterleri (en çok 30), saat alanları `SS:DD(:SS)`, seçim alanları yalnızca var olan seçenekleri kabul eder. Geçersiz değer yok sayılır, alan varsayılanında kalır. Değerler asla HTML olarak yazılmaz.
- Metinler: `src/tools/shareUi.ts` (TR/EN).

## Testler
- `src/tools/__tests__/shareState.test.ts`: kodlama/çözme gidiş-dönüşü, zararlı değerler, sınırlar, sonuç metni.
- Tarayıcıda (elle çalıştırılan denetim): her araçta değiştir → bağlantıyı yeniden aç → aynı sonuç; bozuk bağlantı; kopyala; sıfırla.
