[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=tr)

# Hızlı başlangıç

Form “Kaydedildi” diyor ama sunucu hata döndürüyor. Hatalı başarı mesajlarını, yinelenen istekleri ve mobil ekran taşmalarını yayına çıkmadan yakala.

**[İnteraktif demoyu aç ↗](https://zeusgromx.github.io/break-your-own-app/?lang=tr)** · [English](../README.md)

Yerel test için Node.js 22.15 veya üzeri ve Chrome, Chromium ya da Edge gerekir. Ek paket kurulumu gerekmez.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang tr
```

İlk komut üç hatayı bilerek gösterir ve 1 koduyla çıkar. Düzeltilmiş sürümde sekiz kontrolün de geçmesi gerekir.

```sh
node src/cli.js --demo --fixed --lang tr
```

## Kendi uygulamanı test et

İlk komut beş sayfa kontrolü yapar. Formun CSS seçicilerini ve istek yolunu [example.json](../example.json) içinde düzenleyerek sunucu hatası, bağlantı kopması ve çift tıklama testlerini de ekleyebilirsin.

```sh
node src/cli.js http://localhost:3000 --lang tr
node src/cli.js http://localhost:3000 --flow example.json --lang tr
```

Yalnızca yerel test ortamı ve yapay veriler kullan. HTML raporu, JSON ve ekran görüntüleri `byoa-reports` klasöründedir. Ekran görüntülerinde kişisel veriler bulunabilir.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
