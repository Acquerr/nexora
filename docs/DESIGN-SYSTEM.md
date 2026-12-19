# Tasarım sistemi

Fikir: ölçüm. Milimetrik kâğıt ızgarası ve cetvel şeridi yalnızca ana sayfa hero alanında bulunur; geri kalan sayfa sakin tutulur.

## Renkler (`src/styles/global.css` → `@theme`)
| Ad | Değer | Kullanım |
|---|---|---|
| paper | #f2f5f3 | Sayfa zemini |
| surface | #ffffff | Kart/vurgu zemini |
| ink | #12201e | Metin, çizgiler, footer |
| muted | #475855 | İkincil metin |
| rule | #cfd9d4 | İnce ayraçlar, ızgara |
| gauge | #1f45e8 | Tek vurgu rengi (odak halkası, işaretler) |
| gauge-deep | #1634b8 | Buton üzerine gelince |

## Yazı tipi
Schibsted Grotesk (değişken, kendi sunucumuzdan; Google Fonts'a istek yok). Latin ve Latin-ext (Türkçe karakterler) alt kümeleri yüklenir.

## Bileşen sınıfları
`.page-wrap`, `.prose-measure`, `.btn` + `.btn-solid` / `.btn-line`, `.graph-paper`, `.ruler`.

## Erişilebilirlik
Görünür klavye odağı, "içeriğe geç" bağlantısı, `prefers-reduced-motion` desteği, en az 44 px dokunma hedefi, süs öğeler `aria-hidden`.
