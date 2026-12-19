// 2) BAĞLI LİSTELER - Tek Yönlü Başa / Araya / Sona Ekleme, Silme ve Animasyon

class Dugum {
  constructor(veri) {
    this.veri = veri;
    this.sonraki = null;
  }
}

class TekYonluBagliListe {
  constructor() {
    this.bas = null;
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
      mesaj: `${sayi} değeri için yeni düğüm oluşturuluyor.`
    });

    const yeniDugum = new Dugum(sayi);
    yeniDugum.sonraki = this.bas;
    this.bas = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(0, "eklendi"),
      mesaj: `${sayi} düğümü listenin başına eklendi ve yeni HEAD oldu.`
    });

    return adimlar;
  }

  // ARAYA EKLEME (0 tabanlı indis: 0 = başa, uzunluk = sona)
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

    adimlar.push({
      liste: this.listeGorunumuAl(),
      mesaj: `${sayi} değeri için yeni düğüm hazırlanıyor; indis ${indis} konumuna ilerleniyor.`
    });

    let onceki = this.bas;
    let suAnkiIndis = 0;

    while (onceki !== null && suAnkiIndis < indis - 1) {
      adimlar.push({
        liste: this.listeGorunumuAl(suAnkiIndis, "aktif"),
        mesaj: `İndis ${suAnkiIndis} (${onceki.veri}) geçildi, hedef konumun öncesine gidiliyor.`
      });
      onceki = onceki.sonraki;
      suAnkiIndis++;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(suAnkiIndis, "aktif"),
      mesaj: `İndis ${suAnkiIndis} (${onceki.veri}) düğümünün sonrasına ${sayi} bağlanıyor.`
    });

    const yeniDugum = new Dugum(sayi);
    yeniDugum.sonraki = onceki.sonraki;
    onceki.sonraki = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(indis, "eklendi"),
      mesaj: `${sayi} düğümü indis ${indis} konumuna eklendi; bağlantılar güncellendi.`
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
        mesaj: "Lütfen geçerli bir sayı girin."
      });
      return adimlar;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(),
      mesaj: `${sayi} değeri için yeni düğüm oluşturuluyor.`
    });

    const yeniDugum = new Dugum(sayi);

    if (this.bas === null) {
      this.bas = yeniDugum;
      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `Liste boştu; ${sayi} ilk düğüm (HEAD) olarak eklendi.`
      });
      return adimlar;
    }

    let suAnki = this.bas;
    let indis = 0;

    while (suAnki.sonraki !== null) {
      adimlar.push({
        liste: this.listeGorunumuAl(indis, "aktif"),
        mesaj: `İndis ${indis} (${suAnki.veri}) kontrol edildi; son düğüm değil, sonrakine geçiliyor.`
      });
      suAnki = suAnki.sonraki;
      indis++;
    }

    adimlar.push({
      liste: this.listeGorunumuAl(indis, "aktif"),
      mesaj: `Son düğüm bulundu (${suAnki.veri}). Yeni düğüm sona bağlanıyor.`
    });

    suAnki.sonraki = yeniDugum;

    adimlar.push({
      liste: this.listeGorunumuAl(indis + 1, "eklendi"),
      mesaj: `${sayi} düğümü listenin sonuna bağlandı.`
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

    if (this.bas.veri === hedef) {
      adimlar.push({
        liste: this.listeGorunumuAl(0, "silinecek"),
        mesaj: `HEAD düğümü (${this.bas.veri}) aranan ${hedef} değerine eşit, siliniyor.`
      });

      this.bas = this.bas.sonraki;

      adimlar.push({
        liste: this.listeGorunumuAl(0, "eklendi"),
        mesaj: `${hedef} listeden silindi; yeni HEAD güncellendi.`
      });
      return adimlar;
    }

    let onceki = this.bas;
    let suAnki = this.bas.sonraki;
    let indis = 1;

    adimlar.push({
      liste: this.listeGorunumuAl(0, "aktif"),
      mesaj: `HEAD (${onceki.veri}) eşleşmedi, sonraki düğümlere bakılıyor.`
    });

    while (suAnki !== null) {
      adimlar.push({
        liste: this.listeGorunumuAl(indis, "aktif"),
        mesaj: `İndis ${indis} (${suAnki.veri}) kontrol ediliyor...`
      });

      if (suAnki.veri === hedef) {
        adimlar.push({
          liste: this.listeGorunumuAl(indis, "silinecek"),
          mesaj: `${hedef} bulundu! Bağlantı atlanarak düğüm siliniyor.`
        });

        onceki.sonraki = suAnki.sonraki;

        adimlar.push({
          liste: this.listeGorunumuAl(),
          mesaj: `${hedef} değeri bağlı listeden çıkarıldı.`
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