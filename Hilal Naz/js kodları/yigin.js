// 3) YIĞIN (STACK - LIFO) - top değişkeni, isEmpty, isFull, Push, Pop, Peek

class Yigin {
  constructor(kapasite = 8) {
    this.elemanlar = new Array(kapasite).fill(null);
    this.kapasite = kapasite;
    this.top = -1; // Yığın boşken top = -1
  }

  isEmpty() {
    return this.top === -1;
  }

  isFull() {
    return this.top === this.kapasite - 1;
  }

  yiginGorunumuAl(vurgulananIndis = null, vurguTipi = "aktif") {
    const aktifElemanlar = [];
    for (let i = 0; i <= this.top; i++) {
      aktifElemanlar.push({
        veri: this.elemanlar[i],
        indis: i,
        isTop: i === this.top,
        vurgulu: i === vurgulananIndis,
        vurguTipi: i === vurgulananIndis ? vurguTipi : null
      });
    }
    return aktifElemanlar;
  }

  // PUSH (top'ı 1 artırıp eleman ekleme)
  pushAdimlari(deger) {
    const adimlar = [];
    const sayi = Number(deger);

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        yigin: this.yiginGorunumuAl(),
        topDegeri: this.top,
        mesaj: "Lütfen yığına eklenecek (PUSH) geçerli bir sayı girin."
      });
      return adimlar;
    }

    if (this.isFull()) {
      adimlar.push({
        yigin: this.yiginGorunumuAl(this.top, "silinecek"),
        topDegeri: this.top,
        mesaj: `isFull() TRUE (top = ${this.top}, kapasite = ${this.kapasite})! Stack Overflow: ${sayi} eklenemedi.`
      });
      return adimlar;
    }

    adimlar.push({
      yigin: this.yiginGorunumuAl(),
      topDegeri: this.top,
      mesaj: `isFull() FALSE. Mevcut top = ${this.top}; top 1 artırılıp ${this.top + 1}. indise ${sayi} yazılacak.`
    });

    this.top++;
    this.elemanlar[this.top] = sayi;

    adimlar.push({
      yigin: this.yiginGorunumuAl(this.top, "eklendi"),
      topDegeri: this.top,
      mesaj: `${sayi} eklendi! Yeni top = ${this.top} (elemanlar[${this.top}] = ${this.elemanlar[this.top]}).`
    });

    return adimlar;
  }

  // POP (top'taki elemanı alıp top'ı 1 azaltma)
  popAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        yigin: [],
        topDegeri: this.top,
        mesaj: `isEmpty() TRUE (top = ${this.top})! Stack Underflow: çıkarılacak (POP) eleman yok.`
      });
      return adimlar;
    }

    const cikarilacak = this.elemanlar[this.top];
    const eskiTop = this.top;

    adimlar.push({
      yigin: this.yiginGorunumuAl(eskiTop, "silinecek"),
      topDegeri: this.top,
      mesaj: `isEmpty() FALSE. top = ${eskiTop} konumundaki ${cikarilacak} çıkarılıyor...`
    });

    this.elemanlar[eskiTop] = null;
    this.top--;

    if (this.isEmpty()) {
      adimlar.push({
        yigin: [],
        topDegeri: this.top,
        mesaj: `${cikarilacak} çıkarıldı; top = ${this.top} oldu ve isEmpty() artık TRUE.`
      });
    } else {
      adimlar.push({
        yigin: this.yiginGorunumuAl(this.top, "aktif"),
        topDegeri: this.top,
        mesaj: `${cikarilacak} çıkarıldı; top 1 azaldı, yeni top = ${this.top} (${this.elemanlar[this.top]}).`
      });
    }

    return adimlar;
  }

  // PEEK (top'taki elemanı silmeden görüntüleme)
  peekAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        yigin: [],
        topDegeri: this.top,
        mesaj: `isEmpty() TRUE (top = ${this.top})! PEEK ile görüntülenecek eleman yok.`
      });
      return adimlar;
    }

    adimlar.push({
      yigin: this.yiginGorunumuAl(this.top, "aktif"),
      topDegeri: this.top,
      mesaj: `PEEK: top = ${this.top} konumundaki eleman ${this.elemanlar[this.top]} (top değişmedi).`
    });

    return adimlar;
  }
}