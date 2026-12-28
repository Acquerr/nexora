# Araçlar

## Mevcut araçlar (Faz 2 ve Faz 3)
| Araç | TR adres | EN adres |
|---|---|---|
| Veri birimi dönüştürücü | `/tr/araclar/veri-birimi-donusturucu/` | `/en/tools/data-unit-converter/` |
| İndirme süresi hesaplayıcı | `/tr/araclar/indirme-suresi-hesaplayici/` | `/en/tools/download-time-calculator/` |
| Elektrik maliyeti hesaplayıcı | `/tr/araclar/elektrik-maliyeti-hesaplayici/` | `/en/tools/electricity-cost-calculator/` |
| Pil ve powerbank süresi hesaplayıcı | `/tr/araclar/pil-powerbank-suresi-hesaplayici/` | `/en/tools/battery-runtime-calculator/` |
| Video dosya boyutu ve bit hızı hesaplayıcı | `/tr/araclar/video-dosya-boyutu-hesaplayici/` | `/en/tools/video-file-size-calculator/` |
| Hız hesaplayıcı | `/tr/araclar/hiz-hesaplayici/` | `/en/tools/speed-calculator/` |
| Depolama kapasitesi hesaplayıcı | `/tr/araclar/depolama-kapasitesi-hesaplayici/` | `/en/tools/storage-capacity-calculator/` |
| Ekran PPI hesaplayıcı | `/tr/araclar/ekran-ppi-hesaplayici/` | `/en/tools/screen-ppi-calculator/` |
| Ohm yasası ve güç hesaplayıcı | `/tr/araclar/ohm-yasasi-guc-hesaplayici/` | `/en/tools/ohms-law-power-calculator/` |
| Süre hesaplayıcı | `/tr/araclar/sure-hesaplayici/` | `/en/tools/time-calculator/` |
| Yüzde hesaplayıcı | `/tr/araclar/yuzde-hesaplayici/` | `/en/tools/percentage-calculator/` |
| Birim çevirici (uzunluk, kütle, sıcaklık, alan, hacim, hız) | `/tr/araclar/birim-cevirici/` | `/en/tools/unit-converter/` |
| Tarih hesaplayıcı (iki tarih arası, ekle/çıkar, yaş) | `/tr/araclar/tarih-hesaplayici/` | `/en/tools/date-calculator/` |
| Yakıt tüketimi çevirici | `/tr/araclar/yakit-tuketimi-cevirici/` | `/en/tools/fuel-economy-converter/` |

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
- Hız hesaplayıcı bir **hız ölçümü değildir**: kullanıcı boyut ve süreyi girer. Gerçek bağlantı hızı ölçümü henüz yoktur.
- Ohm yasası aracı doğru akım ve dirençsel yükler içindir; alternatif akımda güç çarpanı gerekir. Değerler temel birimlerle girilir.
- Süre hesaplayıcı her günü 24 saat sayar; yaz saati uygulaması gibi takvim değişikliklerini hesaba katmaz.
- Depolama aracı yalnızca birim farkını gösterir; dosya sistemi payını hesaba katmaz.
- IEC 80000-13:2008 standardı yeni bir sürümle değiştirilmiştir; kaynak listesinde bu belirtilir. Ön ek tanımları için NIST sayfaları esas alınır.
- Sayı girişinde tek bir ayırıcı her zaman ondalık sayılır ("1.500" → 1,5). Binlik ayırıcı için birden fazla ayırıcı kullanılır ("1.500.000").
- Yüzde hesaplayıcı negatif değer kabul etmez; yüzde değişimde eski değer ve "yüzde kaçı"da bütün sıfır olamaz. Yüzde çıkarmada yüzde en çok 100 olabilir.
- Birim çeviricide uzunluk ve kütle negatif olamaz; sıcaklık mutlak sıfırın (0 K) altına inemez. Çarpanlar tam tanımlardır (NIST); `oz` kütle ounce'ıdır (avoirdupois), sıvı ounce değildir.
- Yakıt çeviricide ABD galonu (3,785411784 L) ile İngiliz galonu (4,54609 L) ayrı mpg birimleridir; tüketim sıfır olamaz.
- Yeni araç bileşenlerinde renk için tema anahtarlarını kullanın (`bg-surface`, `text-danger`, `data-[source=true]:bg-highlight`); sabit renk koyu temada erişilebilirlik hatası verir (axe bunu yakalar).
- Birim çeviricide alan, hacim ve hız da negatif olamaz. Acre uluslararası acre'dir (ABD "survey" acre'ı farklıdır); knot = 1852/3600 m/sn. Hesaplanan kategori eklenirken `unitConvert.ts` ve metinlerdeki `unitNames`/`symbols` birlikte güncellenir.
- Tarih hesaplayıcı yalnızca takvim günlerini sayar (saat dilimi ve yaz saati yok), Gregoryen takvimi 1–9999 yılları arasında geriye ve ileriye uygular. Ay sonu kuralı: gün hedef ayda yoksa ayın son gününe iner; 29 Şubat doğumlular için artık olmayan yılda doğum günü 28 Şubat sayılır. "Bugünü kullan" düğmesi tarayıcının yerel tarihini kullanır; varsayılan tarihler sabittir (sonuçlar tekrarlanabilir ve paylaşılabilir).
- Tarih alanları (`type="date"`) paylaşım bağlantısında `YYYY-AA-GG` olarak taşınır; `shareState.ts` bu biçimi doğrular.
