// Bağlantılı Liste ile Kuyruk (Linked Queue - FIFO)

class ListeDugumu {
  constructor(veri) {
    this.veri = veri;
    this.sonraki = null;
  }
}

class BaglantiliKuyruk {
  constructor() {
    this.front = null;
    this.rear = null;
    this.boyut = 0;
  }

  isEmpty() {
    return this.front === null;
  }

  gorunumAl(vurguluIndis = null, vurguTipi = "aktif") {
    const liste = [];
    let gecici = this.front;
    let indis = 0;

    while (gecici !== null) {
      liste.push({
        veri: gecici.veri,
        indis: indis,
        isFront: gecici === this.front,
        isRear: gecici === this.rear,
        vurgulu: indis === vurgululuIndis,
        vurguTipi: indis === vurgululuIndis ? vurguTipi : null
      });
      gecici = gecici.sonraki;
      indis++;
    }

    return liste;
  }

  enqueueAdimlari(deger) {
    const adimlar = [];
    const metin = String(deger ?? "").trim();
    const sayi = Number(metin);

    if (metin === "" || Number.isNaN(sayi)) {
      adimlar.push({
        liste: this.gorunumAl(),
        front: this.front ? this.front.veri : "null",
        rear: this.rear ? this.rear.veri : "null",
        boyut: this.boyut,
        mesaj: "Lütfen geçerli bir sayı girin."
      });
      return adimlar;
    }

    const yeniDugum = new ListeDugumu(sayi);

    if (this.isEmpty()) {
      this.front = yeniDugum;
      this.rear = yeniDugum;
      this.boyut = 1;

      adimlar.push({
        liste: this.gorunumAl(0, "eklendi"),
        front: this.front.veri,
        rear: this.rear.veri,
        boyut: this.boyut,
        mesaj: `Kuyruk boştu; ${sayi} eklendi. front = ${this.front.veri}, rear = ${this.rear.veri}.`
      });
      return adimlar;
    }

    adimlar.push({
      liste: this.gorunumAl(this.boyut - 1, "aktif"),
      front: this.front.veri,
      rear: this.rear.veri,
      boyut: this.boyut,
      mesaj: `rear (${this.rear.veri}) düğümünün sonuna ${sayi} bağlanıyor...`
    });

    this.rear.sonraki = yeniDugum;
    this.rear = yeniDugum;
    this.boyut++;

    adimlar.push({
      liste: this.gorunumAl(this.boyut - 1, "eklendi"),
      front: this.front.veri,
      rear: this.rear.veri,
      boyut: this.boyut,
      mesaj: `${sayi} eklendi! Yeni rear = ${this.rear.veri}, front = ${this.front.veri}.`
    });

    return adimlar;
  }

  dequeueAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        liste: [],
        front: "null",
        rear: "null",
        boyut: this.boyut,
        mesaj: "isEmpty() TRUE! Kuyruk boş, çıkarılacak düğüm yok."
      });
      return adimlar;
    }

    const silinen = this.front.veri;

    adimlar.push({
      liste: this.gorunumAl(0, "silinecek"),
      front: this.front.veri,
      rear: this.rear.veri,
      boyut: this.boyut,
      mesaj: `front düğümündeki ${silinen} çıkarılıyor...`
    });

    if (this.front === this.rear) {
      this.front = null;
      this.rear = null;
      this.boyut = 0;

      adimlar.push({
        liste: [],
        front: "null",
        rear: "null",
        boyut: this.boyut,
        mesaj: `${silinen} çıkarıldı; kuyruk boşaldı (front = null, rear = null).`
      });
      return adimlar;
    }

    this.front = this.front.sonraki;
    this.boyut--;

    adimlar.push({
      liste: this.gorunumAl(0, "aktif"),
      front: this.front.veri,
      rear: this.rear.veri,
      boyut: this.boyut,
      mesaj: `${silinen} çıkarıldı; yeni front = ${this.front.veri}, rear = ${this.rear.veri}.`
    });

    return adimlar;
  }

  frontAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        liste: [],
        front: "null",
        rear: "null",
        boyut: this.boyut,
        mesaj: "isEmpty() TRUE! Ön düğüm yok."
      });
      return adimlar;
    }

    adimlar.push({
      liste: this.gorunumAl(0, "aktif"),
      front: this.front.veri,
      rear: this.rear.veri,
      boyut: this.boyut,
      mesaj: `FRONT: Kuyruğun önündeki düğüm ${this.front.veri} (rear = ${this.rear.veri}).`
    });

    return adimlar;
  }
}