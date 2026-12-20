/* Ortak tema betiği: konu ve test sayfaları ana sitenin temasını izler,
   ana sayfaya içeriğinin yüksekliğini bildirir, ana menü bağlantılarını gizler. */
(function () {
  var d = document.documentElement;
  var gomulu = window.parent !== window;
  var KEY = 'vyg-tema';

  function ayarla(t) {
    if (t === 'dark' || t === 'light') d.setAttribute('data-theme', t);
  }
  function ilk() {
    var m = location.search.match(/[?&]t=(dark|light)/);
    if (m) return m[1];
    try { var s = localStorage.getItem(KEY); if (s === 'dark' || s === 'light') return s; } catch (e) {}
    return matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  }
  ayarla(ilk());
  if (gomulu) d.classList.add('gomulu');

  addEventListener('message', function (e) {
    var v = e.data;
    if (v && v.tip === 'vyg-tema') ayarla(v.tema);
  });

  if (!gomulu) return;

  /* Gömülüyken ana sayfaya dönen bağlantılar iç çerçevede site açmasın */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (/(^|\/)index\.html(#.*)?$/.test(a.getAttribute('href'))) {
      e.preventDefault();
      parent.postMessage({ tip: 'vyg-geri' }, '*');
    }
  }, true);

  var son = 0;
  function bildir() {
    if (!document.body) return;
    var r = document.body.getBoundingClientRect();
    var h = Math.ceil(r.height + parseFloat(getComputedStyle(document.body).marginBottom || 0)) + 4;
    if (Math.abs(h - son) < 2) return;
    son = h;
    parent.postMessage({ tip: 'vyg-yukseklik', h: h }, '*');
  }
  function basla() {
    document.querySelectorAll('a.btn-home,a.geri-link').forEach(function (a) { a.style.display = 'none'; });
    bildir();
    if (window.ResizeObserver) new ResizeObserver(bildir).observe(document.body);
    else setInterval(bildir, 400);
    parent.postMessage({ tip: 'vyg-hazir' }, '*');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
  addEventListener('load', bildir);
})();
