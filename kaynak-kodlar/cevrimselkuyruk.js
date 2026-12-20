// 4b) ÇEVRİMSEL KUYRUK (CIRCULAR QUEUE) - Dizi + Modüler Aritmetik (% kapasite)

class CevrimselKuyruk {
  constructor(kapasite = 6) {
    this.elemanlar = new Array(kapasite).fill(null);
    this.kapasite = kapasite;
    this.front = -1;
    this.rear = -1;
    this.elemanSayisi = 0;
  }

  isEmpty() {
    return this.elemanSayisi === 0;
  }

  isFull() {
    return this.elemanSayisi === this.kapasite;
  }

  // Tüm dizi hücrelerini (boş/dolu, FRONT, REAR, indis) dışa aktarır
  diziGorunumuAl(vurgulananIndis = null, vurguTipi = "aktif") {
    const hucreler = [];
    for (let i = 0; i < this.kapasite; i++) {
      hucreler.push({
        veri: this.elemanlar[i],
        indis: i,
        dolu: this.elemanlar[i] !== null,
        isFront: !this.isEmpty() && i === this.front,
        isRear: !this.isEmpty() && i === this.rear,
        vurgulu: i === vurgulananIndis,
        vurguTipi: i === vurgulananIndis ? vurguTipi : null
      });
    }
    return hucreler;
  }

  // ENQUEUE: rear = (rear + 1) % kapasite
  enqueueAdimlari(deger) {
    const adimlar = [];
    const sayi = Number(deger);

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        dizi: this.diziGorunumuAl(),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: "Lütfen çevrimsel kuyruğa eklenecek (ENQUEUE) geçerli bir sayı girin."
      });
      return adimlar;
    }

    if (this.isFull()) {
      adimlar.push({
        dizi: this.diziGorunumuAl(this.rear, "silinecek"),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: `isFull() TRUE (elemanSayisi = ${this.elemanSayisi}/${this.kapasite})! Circular Queue Overflow: ${sayi} eklenemedi.`
      });
      return adimlar;
    }

    if (this.isEmpty()) {
      this.front = 0;
      this.rear = 0;
      this.elemanlar[this.rear] = sayi;
      this.elemanSayisi = 1;

      adimlar.push({
        dizi: this.diziGorunumuAl(this.rear, "eklendi"),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: `Kuyruk boştu; front = 0, rear = 0 yapıldı ve ${sayi} indis 0'a eklendi (elemanSayisi = 1).`
      });
      return adimlar;
    }

    const eskiRear = this.rear;
    const yeniRear = (this.rear + 1) % this.kapasite;
    const basaDonduMu = yeniRear < eskiRear;

    adimlar.push({
      dizi: this.diziGorunumuAl(yeniRear, "aktif"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      sayiDegeri: this.elemanSayisi,
      mesaj: basaDonduMu
        ? `rear = (${eskiRear} + 1) % ${this.kapasite} = ${yeniRear} (Dizi sonundan BAŞA SARILDI! ${sayi} indis ${yeniRear}'e yazılacak).`
        : `rear = (${eskiRear} + 1) % ${this.kapasite} = ${yeniRear} (${sayi} indis ${yeniRear}'e yazılacak).`
    });

    this.rear = yeniRear;
    this.elemanlar[this.rear] = sayi;
    this.elemanSayisi++;

    adimlar.push({
      dizi: this.diziGorunumuAl(this.rear, "eklendi"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      sayiDegeri: this.elemanSayisi,
      mesaj: `${sayi} indis ${this.rear}'e eklendi! front = ${this.front}, rear = ${this.rear}, elemanSayisi = ${this.elemanSayisi}.`
    });

    return adimlar;
  }

  // DEQUEUE: front = (front + 1) % kapasite (kaydırma yok!)
  dequeueAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        dizi: this.diziGorunumuAl(),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: `isEmpty() TRUE (elemanSayisi = 0)! Circular Queue Underflow: çıkarılacak eleman yok.`
      });
      return adimlar;
    }

    const eskiFront = this.front;
    const cikarilacak = this.elemanlar[eskiFront];

    adimlar.push({
      dizi: this.diziGorunumuAl(eskiFront, "silinecek"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      sayiDegeri: this.elemanSayisi,
      mesaj: `front = ${eskiFront} konumundaki ${cikarilacak} çıkarılıyor (diğer elemanlar kaydırılmayacak)...`
    });

    this.elemanlar[eskiFront] = null;
    this.elemanSayisi--;

    if (this.elemanSayisi === 0) {
      this.front = -1;
      this.rear = -1;

      adimlar.push({
        dizi: this.diziGorunumuAl(),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: `${cikarilacak} çıkarıldı; kuyruk boşaldı, front = -1, rear = -1, isEmpty() = true.`
      });
      return adimlar;
    }

    const yeniFront = (eskiFront + 1) % this.kapasite;
    const basaDonduMu = yeniFront < eskiFront;
    this.front = yeniFront;

    adimlar.push({
      dizi: this.diziGorunumuAl(this.front, "aktif"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      sayiDegeri: this.elemanSayisi,
      mesaj: basaDonduMu
        ? `${cikarilacak} çıkarıldı; front = (${eskiFront} + 1) % ${this.kapasite} = ${this.front} (BAŞA SARILDI!), rear = ${this.rear}.`
        : `${cikarilacak} çıkarıldı; front = (${eskiFront} + 1) % ${this.kapasite} = ${this.front} (${this.elemanlar[this.front]}), rear = ${this.rear}.`
    });

    return adimlar;
  }

  // FRONT: front indisindeki elemanı silmeden görüntüleme
  frontAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        dizi: this.diziGorunumuAl(),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        sayiDegeri: this.elemanSayisi,
        mesaj: `isEmpty() TRUE! FRONT ile görüntülenecek eleman yok.`
      });
      return adimlar;
    }

    adimlar.push({
      dizi: this.diziGorunumuAl(this.front, "aktif"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      sayiDegeri: this.elemanSayisi,
      mesaj: `FRONT: indis ${this.front} üzerindeki eleman ${this.elemanlar[this.front]} (front ve rear değişmedi).`
    });

    return adimlar;
  }
}