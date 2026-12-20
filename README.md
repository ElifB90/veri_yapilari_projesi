# Veri Yapıları Görselleştirme

Konu anlatımı, animasyon ve testlerden oluşan Türkçe veri yapıları sitesi.

## Çalıştırma
`index.html` dosyasını tarayıcıda açmak yeterli. Sunucu gerekmez.

## Klasörler
- `index.html`, `style.css`, `script.js`: ana sayfa, menü, ilerleme takibi
- `ayarlar.js`: hatırlatma servisinin adresi
- `hatirlatma/`: e-posta kaydı ve hatırlatma servisi (Google Apps Script, kurulum için `KURULUM.md`)
- `tema.css`, `tema.js`: konu ve test sayfalarını ana sayfanın renk ve yazı tipine uyumlar, koyu/açık temayı senkronlar
- `konular/`: animasyonlu konu anlatımı sayfaları
- `testler/`: test sayfaları
- `kaynak-kodlar/`: Java kodlarının JavaScript karşılıkları (siteye bağlı değil, referans)

## Yeni konu veya test eklemek
1. HTML dosyasını `konular/` ya da `testler/` içine koy.
2. `<head>` içine şu iki satırı ekle:
   `<link rel="stylesheet" href="../tema.css">` ve `<script src="../tema.js"></script>`
3. `script.js` içindeki `D` listesine dosya adını ekle.
