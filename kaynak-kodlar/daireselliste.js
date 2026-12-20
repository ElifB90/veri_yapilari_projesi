// 2c) BAĞLI LİSTELER - Dairesel Bağlı Liste ve Animasyon Adımları

class DaireselDugum {
  constructor(veri) {
    this.veri = veri;
    this.sonraki = null;
  }
}

class DaireselBagliListe {
  constructor() {
    this.bas = null;
    this.son = null;
  }

  listeGorunumuAl(vurgulananIndis = null, vurguTipi = "aktif") {
    const elemanlar = [];
    if (this.bas === null) return elemanlar;

    let suAnki = this.bas;
    let indis = 0;

    do {
      elemanlar.push({
        veri: suAnki.veri,
        indis: indis,
        vurgulu: indis === vurgulananIndis,
        vurguTipi: indis === vurgulananIndis ? vurguTipi : null
      });
      suAnki = suAnki.sonraki;
      indis++;
    } while (suAnki !== this.bas);

    return elemanlar;
  }

  uzunlukAl() {
    if (this.bas === null) return 0;
    let sayac = 0;
    let suAnki = this.bas;
    do {
      sayac++;
      suAnki = suAnki.sonraki;
    } while (suAnki !== this.bas);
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
      mesaj: `${sayi} değeri için dairesel yeni düğüm oluşturuluyor.`
    });

    const yeniDugum = new DaireselDugum(sayi);

    if (this.bas === null) {
      this.bas = yeniDugum;
      this.son = yeniDugum;
      yeniDugum.sonraki = yeniDugum;
      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `Liste boştu; ${sayi} eklendi ve kendi kendisine (HEAD'e) bağlandı.`
      });
      return adimlar;
    }

    yeniDugum.sonraki = this.bas;
    this.son.sonraki = yeniDugum;
    this.bas = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(0, "eklendi"),
      mesaj: `${sayi} başa eklendi; yeni HEAD oldu ve TAIL sonrakini yeni HEAD'e bağladı.`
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

    let onceki = this.bas;
    let suAnkiIndis = 0;

    while (suAnkiIndis < indis - 1) {
      adimlar.push({
        liste: this.listeGorunumuAl(suAnkiIndis, "aktif"),
        mesaj: `İndis ${suAnkiIndis} (${onceki.veri}) kontrol edildi, hedef konumun öncesine gidiliyor.`
      });
      onceki = onceki.sonraki;
      suAnkiIndis++;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(suAnkiIndis, "aktif"),
      mesaj: `İndis ${suAnkiIndis} (${onceki.veri}) düğümünün sonrasına ${sayi} bağlanıyor.`
    });

    const yeniDugum = new DaireselDugum(sayi);
    yeniDugum.sonraki = onceki.sonraki;
    onceki.sonraki = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(indis, "eklendi"),
      mesaj: `${sayi} düğümü indis ${indis} konumuna eklendi; dairesel zincir korundu.`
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

    const yeniDugum = new DaireselDugum(sayi);

    if (this.bas === null) {
      this.bas = yeniDugum;
      this.son = yeniDugum;
      yeniDugum.sonraki = yeniDugum;
      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `Liste boştu; ${sayi} eklendi ve kendi kendisine (HEAD'e) bağlandı.`
      });
      return adimlar;
    }

    const sonIndis = this.uzunlukAl() - 1;
    adimlar.push({
      liste: this.listeGorunumuAl(sonIndis, "aktif"),
      mesaj: `Mevcut TAIL (${this.son.veri}) bulundu; yeni düğüm TAIL'in sonrasına ve HEAD'e bağlanıyor.`
    });

    yeniDugum.sonraki = this.bas;
    this.son.sonraki = yeniDugum;
    this.son = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(sonIndis + 1, "eklendi"),
      mesaj: `${sayi} sona eklendi; yeni TAIL oldu ve tekrar HEAD'i gösteriyor.`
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

    let onceki = this.son;
    let suAnki = this.bas;
    let indis = 0;
    const toplam = this.uzunlukAl();

    while (indis < toplam) {
      adimlar.push({
        liste: this.listeGorunumuAl(indis, "aktif"),
        mesaj: `İndis ${indis} (${suAnki.veri}) kontrol ediliyor...`
      });

      if (suAnki.veri === hedef) {
        adimlar.push({
          liste: this.listeGorunumuAl(indis, "silinecek"),
          mesaj: `${hedef} bulundu! Dairesel halka kopmadan düğüm aradan çıkarılıyor.`
        });

        // Listede tek düğüm varsa
        if (suAnki === this.bas && suAnki === this.son) {
          this.bas = null;
          this.son = null;
        } else {
          if (suAnki === this.bas) {
            this.bas = suAnki.sonraki;
          }
          if (suAnki === this.son) {
            this.son = onceki;
          }
          onceki.sonraki = suAnki.sonraki;
        }

        adimlar.push({
          liste: this.listeGorunumuAl(),
          mesaj: `${hedef} değeri dairesel bağlı listeden silindi.`
        });
        return adimlar;
      }

      onceki = suAnki;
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