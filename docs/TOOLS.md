# Araçlar

## Mevcut araçlar (Faz 2)
| Araç | TR adres | EN adres |
|---|---|---|
| Veri birimi dönüştürücü | `/tr/araclar/veri-birimi-donusturucu/` | `/en/tools/data-unit-converter/` |
| İndirme süresi hesaplayıcı | `/tr/araclar/indirme-suresi-hesaplayici/` | `/en/tools/download-time-calculator/` |
| Elektrik maliyeti hesaplayıcı | `/tr/araclar/elektrik-maliyeti-hesaplayici/` | `/en/tools/electricity-cost-calculator/` |

## Katmanlar
1. **Hesaplama** – `src/lib/calc/*.ts`: saf fonksiyonlar, arayüzden bağımsız. Hata durumunda `{ ok: false, error }` döner (`invalid`, `negative`, `zero`, `range`). Testleri `src/lib/calc/__tests__/`.
2. **Yardımcılar** – `src/lib/parseNumber.ts` ("1,5" ve "1.5" kabul eder), `formatNumber.ts` (dile göre sayı/para biçimi), `formatDuration.ts`.
3. **Arayüz** – `src/components/tools/<Araç>Tool.astro`: form ve sonuç alanı; sayfaya özel küçük bir `<script>` (çerçeve yok). Ortak yardımcılar: `src/tools/ui.ts`.
4. **Sayfa** – `src/components/tools/<Araç>Page.astro` → `ToolLayout.astro`: başlık, araç, formül, örnek, SSS, kaynaklar, JSON-LD (WebApplication, FAQPage, BreadcrumbList).
5. **Kayıt** – `src/tools/registry.ts`: araç kimliği ve dil başına adres parçaları. Liste sayfası, sayfa üretimi ve dil geçişi buradan beslenir.
6. **Metinler** – `src/i18n/tools.tr.ts` ve `tools.en.ts`. `tools.en.ts`, `tools.tr.ts` ile aynı şekle uymak zorundadır.

## Yeni araç eklemek
1. `src/lib/calc/<arac>.ts` ve testlerini yazın; `npm test` geçmeli.
2. `tools.tr.ts` ve `tools.en.ts` içine aracın metinlerini, **doğrulanmış kaynaklarıyla** ekleyin.
3. `registry.ts` içindeki `ToolId` ve `TOOLS` listesine ekleyin.
4. `<Araç>Tool.astro` ve `<Araç>Page.astro` bileşenlerini yazın; iki `[slug].astro` dosyasına ekleyin.
5. `npm run check`, `npm test`, `npm run build` çalıştırın; sayfayı tarayıcıda deneyin.

## İçerik kuralları
- Her olgusal bilginin sayfada bir kaynağı olmalı. Doğrulanamayan kaynak yazılmaz.
- Örnek hesaplardaki sayılar koddan hesaplanır, elle yazılmaz.
- Tarife, fiyat gibi çabuk eskiyen veriler sabit yazılmaz; kullanıcıdan alınır.
- Gerçek işlevi olmayan araç yayımlanmaz.

## Bilinen notlar
- IEC 80000-13:2008 standardı yeni bir sürümle değiştirilmiştir; kaynak listesinde bu belirtilir. Ön ek tanımları için NIST sayfaları esas alınır.
- Sayı girişinde tek bir ayırıcı her zaman ondalık sayılır ("1.500" → 1,5). Binlik ayırıcı için birden fazla ayırıcı kullanılır ("1.500.000").
