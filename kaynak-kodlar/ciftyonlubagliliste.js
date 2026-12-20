// 2b) BAĞLI LİSTELER - Çift Yönlü Bağlı Liste ve Animasyon Adımları

class CiftDugum {
  constructor(veri) {
    this.veri = veri;
    this.onceki = null;
    this.sonraki = null;
  }
}

class CiftYonluBagliListe {
  constructor() {
    this.bas = null;
    this.son = null;
  }

  listeGorunumuAl(vurgulananIndis = null, vurguTipi = "aktif") {
    const elemanlar = [];
    let suAnki = this.bas;
    let indis = 0;

    while (suAnki !== null) {
      elemanlar.push({
        veri: suAnki.veri,
        indis: indis,
        vurgulu: indis === vurgulananIndis,
        vurguTipi: indis === vurgulananIndis ? vurguTipi : null
      });
      suAnki = suAnki.sonraki;
      indis++;
    }

    return elemanlar;
  }

  uzunlukAl() {
    let sayac = 0;
    let suAnki = this.bas;
    while (suAnki !== null) {
      sayac++;
      suAnki = suAnki.sonraki;
    }
    return sayac;
  }

  // BAŞA EKLEME
  basaEkleAdimlari(deger) {
    const adimlar = [];
    const sayi = Number(deger);

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        liste: this.listeGorunumuAl(),
        mesaj: "Lütfen başa eklenecek geçerli bir sayı girin."
      });
      return adimlar;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(),
      mesaj: `${sayi} değeri için çift yönlü yeni düğüm oluşturuluyor.`
    });

    const yeniDugum = new CiftDugum(sayi);

    if (this.bas === null) {
      this.bas = yeniDugum;
      this.son = yeniDugum;
      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `Liste boştu; ${sayi} hem HEAD hem TAIL oldu.`
      });
      return adimlar;
    }

    yeniDugum.sonraki = this.bas;
    this.bas.onceki = yeniDugum;
    this.bas = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(0, "eklendi"),
      mesaj: `${sayi} başa eklendi; eski HEAD'in onceki bağlantısı yeni düğüme bağlandı.`
    });

    return adimlar;
  }

  // ARAYA EKLEME (0 tabanlı indis)
  arayaEkleAdimlari(deger, hedefIndis) {
    const adimlar = [];
    const sayi = Number(deger);
    const indis = Number(hedefIndis);
    const mevcutUzunluk = this.uzunlukAl();

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        liste: this.listeGorunumuAl(),
        mesaj: "Lütfen eklenecek geçerli bir sayı girin."
      });
      return adimlar;
    }

    if (hedefIndis === "" || Number.isNaN(indis) || indis < 0 || indis > mevcutUzunluk) {
      adimlar.push({
        liste: this.listeGorunumuAl(),
        mesaj: `Geçersiz indis! 0 ile ${mevcutUzunluk} arasında bir indis girin.`
      });
      return adimlar;
    }

    if (indis === 0) {
      return this.basaEkleAdimlari(sayi);
    }

    if (indis === mevcutUzunluk) {
      return this.sonaEkleAdimlari(sayi);
    }

    let suAnki = this.bas;
    let suAnkiIndis = 0;

    while (suAnki !== null && suAnkiIndis < indis) {
      adimlar.push({
        liste: this.listeGorunumuAl(suAnkiIndis, "aktif"),
        mesaj: `İndis ${suAnkiIndis} (${suAnki.veri}) geçiliyor...`
      });
      suAnki = suAnki.sonraki;
      suAnkiIndis++;
    }

    const oncekiDugum = suAnki.onceki;
    const yeniDugum = new CiftDugum(sayi);

    yeniDugum.onceki = oncekiDugum;
    yeniDugum.sonraki = suAnki;
    oncekiDugum.sonraki = yeniDugum;
    suAnki.onceki = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(indis, "eklendi"),
      mesaj: `${sayi}, ${oncekiDugum.veri} ile ${suAnki.veri} arasına (indis ${indis}) çift yönlü bağlandı.`
    });

    return adimlar;
  }

  // SONA EKLEME
  sonaEkleAdimlari(deger) {
    const adimlar = [];
    const sayi = Number(deger);

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        liste: this.listeGorunumuAl(),
        mesaj: "Lütfen sona eklenecek geçerli bir sayı girin."
      });
      return adimlar;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(),
      mesaj: `${sayi} değeri sona eklenmek için hazırlanıyor.`
    });

    const yeniDugum = new CiftDugum(sayi);

    if (this.son === null) {
      this.bas = yeniDugum;
      this.son = yeniDugum;
      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `Liste boştu; ${sayi} hem HEAD hem TAIL oldu.`
      });
      return adimlar;
    }

    const sonIndis = this.uzunlukAl() - 1;
    adimlar.push({
      liste: this.listeGorunumuAl(sonIndis, "aktif"),
      mesaj: `Mevcut TAIL (${this.son.veri}) bulundu; yeni düğüm sonrakine ve onceki bağı TAIL'e kuruluyor.`
    });

    this.son.sonraki = yeniDugum;
    yeniDugum.onceki = this.son;
    this.son = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(sonIndis + 1, "eklendi"),
      mesaj: `${sayi} sona eklendi ve yeni TAIL olarak güncellendi.`
    });

    return adimlar;
  }

  // DEĞER SİLME
  degerSilAdimlari(hedefDeger) {
    const adimlar = [];
    const hedef = Number(hedefDeger);

    if (hedefDeger === "" || Number.isNaN(hedef)) {
      adimlar.push({
        liste: this.listeGorunumuAl(),
        mesaj: "Silmek için geçerli bir sayı girin."
      });
      return adimlar;
    }

    if (this.bas === null) {
      adimlar.push({
        liste: [],
        mesaj: "Liste boş, silinecek eleman yok."
      });
      return adimlar;
    }

    let suAnki = this.bas;
    let indis = 0;

    while (suAnki !== null) {
      adimlar.push({
        liste: this.listeGorunumuAl(indis, "aktif"),
        mesaj: `İndis ${indis} (${suAnki.veri}) kontrol ediliyor...`
      });

      if (suAnki.veri === hedef) {
        adimlar.push({
          liste: this.listeGorunumuAl(indis, "silinecek"),
          mesaj: `${hedef} bulundu! Önceki ve sonraki düğüm bağlantıları birbirine bağlanıyor.`
        });

        if (suAnki.onceki !== null) {
          suAnki.onceki.sonraki = suAnki.sonraki;
        } else {
          this.bas = suAnki.sonraki;
        }

        if (suAnki.sonraki !== null) {
          suAnki.sonraki.onceki = suAnki.onceki;
        } else {
          this.son = suAnki.onceki;
        }

        adimlar.push({
          liste: this.listeGorunumuAl(),
          mesaj: `${hedef} değeri çift yönlü listeden çıkarıldı.`
        });
        return adimlar;
      }

      suAnki = suAnki.sonraki;
      indis++;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(),
      mesaj: `${hedef} değeri listede bulunamadı.`
    });

    return adimlar;
  }
}