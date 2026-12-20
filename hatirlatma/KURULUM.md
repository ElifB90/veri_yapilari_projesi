# Hatırlatma servisi kurulumu (ücretsiz)

Toplam 10 dakika. Kredi kartı gerekmez.

1. **Tablo aç:** sheets.google.com adresinde yeni bir boş tablo oluştur (adı "Veri Yapıları Aboneler" olabilir).
2. **Betiği ekle:** Tabloda üst menüden **Uzantılar > Apps Script**'i aç. Soldaki `Kod.gs` içindeki her şeyi sil, `Code.gs` dosyasının tamamını yapıştır.
3. **Site adresini yaz:** Betiğin en üstündeki `SITE_URL` satırına sitenin yayın adresini yaz (aşağıdaki "Siteyi yayınlama" bölümüne bak). Sonunda `/` kalsın.
4. **Zamanlayıcıyı kur:** Üstte fonksiyon listesinden `kurulum` seç, **Çalıştır**'a bas, istenen izinleri onayla ("Gelişmiş > devam et" çıkabilir, kendi betiğin olduğu için güvenli). Saat dilimi için **Proje Ayarları** bölümünde saat dilimini `Europe/Istanbul` yap.
5. **Web uygulaması olarak yayınla:** Sağ üstte **Dağıt > Yeni dağıtım > Tür: Web uygulaması**. "Şu kullanıcı olarak yürüt: Ben", "Erişimi olan: Herkes" seç, **Dağıt**'a bas. Çıkan `https://script.google.com/macros/s/.../exec` adresini kopyala.
6. **Siteye bağla:** Sitenin klasöründeki `ayarlar.js` dosyasını aç, `HATIRLATMA_URL: ''` yerine kopyaladığın adresi yaz. Kaydet.

Bunu yaptığında ana sayfada "Düzenli takip için hatırlatma al" formu görünür.

## Nasıl çalışır
- Kullanıcı e-postasını ve sıklığı girer, onay kutusunu işaretler. Kayıtlı biri aynı kutudan "Giriş yap"a basarak ilerlemesini başka cihazda da yükleyebilir (şifre yok, yalnızca onaylı e-posta).
- Adresine onay postası gider. Bağlantıya tıklarsa kayıt tamamlanır (başkası adına kayıt yapılmasını önler).
- Her sabah betik, sırası gelen kullanıcılara sıradaki konuyu hatırlatan bir posta gönderir. Postadaki bağlantıdan abonelikten ayrılabilirler.
- Aboneler ve ilerlemeleri tablodaki `Aboneler` sayfasında görünür.

## Sınırlar
- Ücretsiz Gmail hesabı günde 100 posta gönderebilir. Daha fazla abone olursa betik kotayı aşmadan durur, kalanlara ertesi gün gönderir.
- Betiği değiştirirsen **Dağıt > Dağıtımları yönet** üzerinden yeni sürümü yayınlaman gerekir. Adres aynı kalır.

## Siteyi yayınlama (GitHub Pages)
1. github.com'da ücretsiz hesap aç, yeni bir depo (repository) oluştur.
2. Site klasöründeki dosyaları depoya yükle ("Add file > Upload files").
3. **Settings > Pages** bölümünde "Branch: main" seçip kaydet. Birkaç dakika sonra adresin `https://kullaniciadi.github.io/depo-adi/` olur.
