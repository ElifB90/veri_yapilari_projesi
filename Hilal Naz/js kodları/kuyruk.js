// 4) KUYRUK (QUEUE - FIFO) - front, rear, isEmpty, isFull, Enqueue, Dequeue, Front

class Kuyruk {
  constructor(kapasite = 8) {
    this.elemanlar = new Array(kapasite).fill(null);
    this.kapasite = kapasite;
    this.front = -1; // Kuyruk boşken -1
    this.rear = -1;  // Kuyruk boşken -1
  }

  isEmpty() {
    return this.front === -1 || this.front > this.rear;
  }

  isFull() {
    return this.rear === this.kapasite - 1;
  }

  kuyrukGorunumuAl(vurgulananIndis = null, vurguTipi = "aktif") {
    if (this.isEmpty()) return [];

    const aktifler = [];
    for (let i = this.front; i <= this.rear; i++) {
      aktifler.push({
        veri: this.elemanlar[i],
        indis: i,
        isFront: i === this.front,
        isRear: i === this.rear,
        vurgulu: i === vurgulananIndis,
        vurguTipi: i === vurgulananIndis ? vurguTipi : null
      });
    }
    return aktifler;
  }

  // ENQUEUE (Kuyruğun arkasına / rear eleman ekleme)
  enqueueAdimlari(deger) {
    const adimlar = [];
    const sayi = Number(deger);

    if (deger === "" || Number.isNaN(sayi)) {
      adimlar.push({
        kuyruk: this.kuyrukGorunumuAl(),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        mesaj: "Lütfen kuyruğa eklenecek (ENQUEUE) geçerli bir sayı girin."
      });
      return adimlar;
    }

    if (this.isFull()) {
      adimlar.push({
        kuyruk: this.kuyrukGorunumuAl(this.rear, "silinecek"),
        frontDegeri: this.front,
        rearDegeri: this.rear,
        mesaj: `isFull() TRUE (rear = ${this.rear}, kapasite = ${this.kapasite})! Queue Overflow: ${sayi} eklenemedi.`
      });
      return adimlar;
    }

    const bosMuydi = this.isEmpty();

    adimlar.push({
      kuyruk: this.kuyrukGorunumuAl(),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      mesaj: bosMuydi
        ? `isEmpty() TRUE; ${sayi} ilk eleman olarak eklenecek (front = 0, rear = 0 olacak).`
        : `isFull() FALSE; rear 1 artırılıp (${this.rear} → ${this.rear + 1}) ${sayi} eklenecek.`
    });

    if (bosMuydi) {
      this.front = 0;
      this.rear = 0;
    } else {
      this.rear++;
    }
    this.elemanlar[this.rear] = sayi;

    adimlar.push({
      kuyruk: this.kuyrukGorunumuAl(this.rear, "eklendi"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      mesaj: `${sayi} eklendi! front = ${this.front}, rear = ${this.rear}.`
    });

    return adimlar;
  }

  // DEQUEUE (Kuyruğun önünden / front eleman çıkarma)
  dequeueAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        kuyruk: [],
        frontDegeri: this.front,
        rearDegeri: this.rear,
        mesaj: `isEmpty() TRUE (front = ${this.front}, rear = ${this.rear})! Queue Underflow: çıkarılacak eleman yok.`
      });
      return adimlar;
    }

    const cikarilacak = this.elemanlar[this.front];

    adimlar.push({
      kuyruk: this.kuyrukGorunumuAl(this.front, "silinecek"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      mesaj: `isEmpty() FALSE. Öndeki (front = ${this.front}) ilk giren eleman ${cikarilacak} çıkarılıyor...`
    });

    // Tek eleman varsa kuyruğu sıfırla
    if (this.front === this.rear) {
      this.elemanlar[this.front] = null;
      this.front = -1;
      this.rear = -1;

      adimlar.push({
        kuyruk: [],
        frontDegeri: this.front,
        rearDegeri: this.rear,
        mesaj: `${cikarilacak} çıkarıldı; son eleman da gittiği için front = -1, rear = -1 ve isEmpty() = true.`
      });
      return adimlar;
    }

    // Kalan elemanları 0'dan başlayacak şekilde öne kaydır ve rear'ı güncelle
    for (let i = this.front; i < this.rear; i++) {
      this.elemanlar[i] = this.elemanlar[i + 1];
    }
    this.elemanlar[this.rear] = null;
    this.rear--;
    this.front = 0;

    adimlar.push({
      kuyruk: this.kuyrukGorunumuAl(0, "aktif"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      mesaj: `${cikarilacak} çıkarıldı; arkadaki elemanlar öne kaydı, yeni front = ${this.front} (${this.elemanlar[0]}), rear = ${this.rear}.`
    });

    return adimlar;
  }

  // FRONT (Öndeki elemanı silmeden görüntüleme)
  frontAdimlari() {
    const adimlar = [];

    if (this.isEmpty()) {
      adimlar.push({
        kuyruk: [],
        frontDegeri: this.front,
        rearDegeri: this.rear,
        mesaj: `isEmpty() TRUE! FRONT ile görüntülenecek eleman yok.`
      });
      return adimlar;
    }

    adimlar.push({
      kuyruk: this.kuyrukGorunumuAl(this.front, "aktif"),
      frontDegeri: this.front,
      rearDegeri: this.rear,
      mesaj: `FRONT: Kuyruğun önünde sıradaki eleman ${this.elemanlar[this.front]} (front = ${this.front}, rear = ${this.rear}).`
    });

    return adimlar;
  }
}