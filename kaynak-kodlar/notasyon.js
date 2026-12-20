
// 1) NOTASYON - Büyüme Hızları, Adım Sayacı ve Animasyon Adımları

function karmasiklikTablosu(n) {
  const deger = Number(n);
  if (deger <= 0 || Number.isNaN(deger)) {
    return { hata: "Lütfen 0'dan büyük bir n sayısı girin." };
  }

  return {
    n: deger,
    "O(1) - Sabit": 1,
    "O(log n) - Logaritmik": Math.ceil(Math.log2(deger)),
    "O(n) - Doğrusal": deger,
    "O(n log n) - Lineer Logaritmik": Math.ceil(deger * Math.log2(deger)),
    "O(n^2) - Karesel": deger * deger
  };
}

function kareselAdimSay(n) {
  let adim = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      adim++;
    }
  }

  return {
    girisBoyutu: n,
    toplamAdim: adim,
    notasyon: "O(n^2)"
  };
}

// Animasyon için adım listesi üreten fonksiyon
function kareselAnimasyonAdimlari(n) {
  const adimlar = [];
  let sayac = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      sayac++;
      adimlar.push({
        i: i,
        j: j,
        toplamAdim: sayac,
        mesaj: `i = ${i}, j = ${j} -> Toplam adım: ${sayac}`
      });
    }
  }

  return adimlar;
}

// Adımları sırayla oynatan fonksiyon (her 400 ms'de bir adım)
function animasyonuBaslat(n, ekranaYazdirFn, hizMs = 400) {
  const adimlar = kareselAnimasyonAdimlari(n);
  let index = 0;

  const zamanlayici = setInterval(() => {
    if (index >= adimlar.length) {
      clearInterval(zamanlayici);
      return;
    }

    ekranaYazdirFn(adimlar[index]);
    index++;
  }, hizMs);
}