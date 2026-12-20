/**
 * Veri Yapıları sitesi: e-posta kaydı ve düzenli hatırlatma servisi.
 * Google Apps Script olarak çalışır, tamamen ücretsizdir.
 * Kurulum için KURULUM.md dosyasına bak.
 */

// Sitenin yayınlandığı adres. Sonunda / olsun. Örnek: 'https://kullanici.github.io/veri-yapilari/'
var SITE_URL = 'BURAYA_SITE_ADRESINI_YAZ/';
var SAYFA = 'Aboneler';
var GUNLUK_ESIK = 5; // Günlük mail kotasından bu kadarı hep boş bırakılır

// Sitedeki konu sırasıyla aynı olmalı
var KONULAR = [
  ['notasyon', 'Notasyon'],
  ['bagli-liste', 'Bağlı Liste'],
  ['yigin', 'Yığın'],
  ['kuyruk', 'Kuyruk'],
  ['agac-turleri', 'Ağaç Türleri'],
  ['bagli-agac-yapisi', 'Bağlı Ağaç Yapısı'],
  ['agac-gecisleri', 'Ağaç Geçişleri'],
  ['bst-islemleri', 'BST İşlemleri'],
  ['dengeli-agaclar', 'Dengeli Ağaçlar'],
  ['avl-agaclari', 'AVL Ağaçları'],
  ['red-black-agaclari', 'Kırmızı-Siyah Ağaçlar'],
  ['b-agaclari', 'B-Ağaçları'],
  ['max-min-heap', 'Max / Min Heap'],
  ['ifade-agaci', 'İfade Ağacı'],
  ['siralama', 'Sıralama Algoritmaları'],
  ['hash', 'Hash Tablosu']
];
var ARALIK = { gunluk: 1, haftada3: 2, haftalik: 7 }; // gün
var S = { EMAIL: 0, SIK: 1, TOKEN: 2, KAYIT: 3, SON: 4, AKTIF: 5, BITEN: 6 };

function sayfa_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SAYFA);
  if (!sh) {
    sh = ss.insertSheet(SAYFA);
    sh.appendRow(['email', 'sik', 'token', 'kayit', 'son_mail', 'aktif', 'biten']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function sayfaHtml_(baslik, metin) {
  return HtmlService.createHtmlOutput(
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:60px auto;padding:0 20px;text-align:center">' +
    '<h2>' + baslik + '</h2><p>' + metin + '</p>' +
    '<p><a href="' + SITE_URL + '">Siteye dön</a></p></div>'
  ).setTitle(baslik);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    if (p.islem === 'onay') return onay_(p.t);
    if (p.islem === 'cik') return cik_(p.t);
    if (p.islem === 'kayit') return json_(kayit_(p));
    if (p.islem === 'guncelle') return json_(guncelle_(p));
    if (p.islem === 'giris') return json_(giris_(p));
    return json_({ ok: false, mesaj: 'Geçersiz istek.' });
  } catch (err) {
    return json_({ ok: false, mesaj: 'Şu an işlem yapılamadı, biraz sonra tekrar dene.' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function emailGecerli_(m) {
  return typeof m === 'string' && m.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
}
function satirBul_(sh, email) {
  var v = sh.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) if (String(v[i][S.EMAIL]).toLowerCase() === email) return i + 1;
  return 0;
}
function bitenTemizle_(s) {
  var ids = KONULAR.map(function (k) { return k[0]; });
  return String(s || '').split(',').filter(function (x) { return ids.indexOf(x) > -1; }).join(',');
}

function kayit_(p) {
  var email = String(p.email || '').trim().toLowerCase();
  if (!emailGecerli_(email)) return { ok: false, mesaj: 'Geçerli bir e-posta adresi gir.' };
  var sik = ARALIK[p.sik] ? p.sik : 'haftalik';
  var biten = bitenTemizle_(p.done);
  var sh = sayfa_();
  var r = satirBul_(sh, email);
  var simdi = new Date();
  if (r) {
    var satir = sh.getRange(r, 1, 1, 7).getValues()[0];
    sh.getRange(r, S.SIK + 1).setValue(sik);
    sh.getRange(r, S.BITEN + 1).setValue(biten);
    if (satir[S.AKTIF] === 'evet') return { ok: true, mesaj: 'Zaten kayıtlısın, sıklık ayarın güncellendi.' };
    // onay bekliyorsa ya da ayrılmışsa onay postasını (saatte en fazla bir kez) yeniden gönder
    if (simdi - new Date(satir[S.KAYIT]) < 3600000 && satir[S.AKTIF] === 'bekliyor')
      return { ok: true, mesaj: 'Onay postası zaten gönderildi. Gelen kutunu ve spam klasörünü kontrol et.' };
    sh.getRange(r, S.KAYIT + 1).setValue(simdi);
    sh.getRange(r, S.AKTIF + 1).setValue('bekliyor');
    onayMaili_(email, satir[S.TOKEN]);
  } else {
    var token = Utilities.getUuid();
    sh.appendRow([email, sik, token, simdi, '', 'bekliyor', biten]);
    onayMaili_(email, token);
  }
  return { ok: true, mesaj: 'Onay postası gönderildi. Gelen kutundaki bağlantıya tıklayınca kaydın tamamlanacak.' };
}

function guncelle_(p) {
  var email = String(p.email || '').trim().toLowerCase();
  if (!emailGecerli_(email)) return { ok: false };
  var sh = sayfa_();
  var r = satirBul_(sh, email);
  if (r) sh.getRange(r, S.BITEN + 1).setValue(bitenTemizle_(p.done));
  return { ok: true };
}

function giris_(p) {
  var email = String(p.email || '').trim().toLowerCase();
  if (!emailGecerli_(email)) return { ok: false, mesaj: 'Geçerli bir e-posta adresi gir.' };
  var sh = sayfa_(), r = satirBul_(sh, email);
  if (!r) return { ok: false, mesaj: 'Bu adres kayıtlı değil. Önce kaydol.' };
  var satir = sh.getRange(r, 1, 1, 7).getValues()[0];
  if (satir[S.AKTIF] !== 'evet') return { ok: false, mesaj: 'Kaydın henüz onaylanmamış. Gelen kutundaki onay postasına tıkla.' };
  return { ok: true, done: String(satir[S.BITEN] || '') };
}

function tokenSatir_(sh, t) {
  var v = sh.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) if (t && String(v[i][S.TOKEN]) === String(t)) return i + 1;
  return 0;
}
function onay_(t) {
  var sh = sayfa_(), r = tokenSatir_(sh, t);
  if (!r) return sayfaHtml_('Bağlantı geçersiz', 'Bu onay bağlantısı bulunamadı.');
  sh.getRange(r, S.AKTIF + 1).setValue('evet');
  sh.getRange(r, S.SON + 1).setValue(new Date());
  return sayfaHtml_('Kaydın tamamlandı', 'Seçtiğin sıklıkta sana kısa hatırlatma postaları göndereceğiz.');
}
function cik_(t) {
  var sh = sayfa_(), r = tokenSatir_(sh, t);
  if (!r) return sayfaHtml_('Bağlantı geçersiz', 'Bu bağlantı bulunamadı.');
  sh.getRange(r, S.AKTIF + 1).setValue('hayir');
  return sayfaHtml_('Abonelikten ayrıldın', 'Artık hatırlatma postası almayacaksın. İstersen sitedeki formdan tekrar kaydolabilirsin.');
}

function link_(islem, token) {
  return ScriptApp.getService().getUrl() + '?islem=' + islem + '&t=' + encodeURIComponent(token);
}
function gonder_(to, konu, html) {
  MailApp.sendEmail({ to: to, subject: konu, htmlBody: html, name: 'Veri Yapıları' });
}
function onayMaili_(email, token) {
  gonder_(email, 'Veri Yapıları: kaydını onayla',
    '<p>Merhaba,</p><p>Veri Yapıları sitesinden düzenli hatırlatma almak için bu adresle kayıt yapıldı. ' +
    'Kaydı sen yaptıysan onaylamak için tıkla:</p>' +
    '<p><a href="' + link_('onay', token) + '">Kaydımı onayla</a></p>' +
    '<p>Bu işlemi sen yapmadıysan postayı yok sayabilirsin, başka bir şey olmaz.</p>');
}

/** Her gün çalışır. Sırası gelen abonelere hatırlatma gönderir. */
function hatirlat() {
  var sh = sayfa_();
  var v = sh.getDataRange().getValues();
  var simdi = new Date();
  for (var i = 1; i < v.length; i++) {
    if (MailApp.getRemainingDailyQuota() <= GUNLUK_ESIK) break;
    var s = v[i];
    if (s[S.AKTIF] !== 'evet') continue;
    var aralik = ARALIK[s[S.SIK]] || 7;
    var son = s[S.SON] ? new Date(s[S.SON]) : new Date(s[S.KAYIT]);
    if ((simdi - son) / 86400000 < aralik - 0.2) continue;
    var biten = String(s[S.BITEN] || '').split(',');
    var siradaki = null;
    for (var k = 0; k < KONULAR.length; k++) if (biten.indexOf(KONULAR[k][0]) < 0) { siradaki = KONULAR[k]; break; }
    var tamam = KONULAR.filter(function (x) { return biten.indexOf(x[0]) > -1; }).length;
    var govde;
    if (siradaki) {
      govde = '<p>Merhaba,</p><p>Şu ana kadar <b>' + tamam + '/' + KONULAR.length + '</b> konuyu tamamladın. ' +
        'Sıradaki konu: <b>' + siradaki[1] + '</b>.</p>' +
        '<p><a href="' + SITE_URL + '#konu-' + siradaki[0] + '">Kaldığın yerden devam et</a></p>';
    } else {
      govde = '<p>Merhaba,</p><p>Tüm konuları tamamladın, tebrikler! Testleri tekrar çözerek bilgilerini pekiştirebilirsin.</p>' +
        '<p><a href="' + SITE_URL + '#testler">Testlere git</a></p>';
    }
    govde += '<hr><p style="font-size:12px;color:#777">Bu postaları almak istemiyorsan ' +
      '<a href="' + link_('cik', s[S.TOKEN]) + '">abonelikten ayrıl</a>.</p>';
    try {
      gonder_(s[S.EMAIL], 'Veri Yapıları: bugün küçük bir adım', govde);
      sh.getRange(i + 1, S.SON + 1).setValue(simdi);
    } catch (err) {}
  }
}

/** Bir kez elle çalıştır: her sabah 09:00 civarı hatirlat() fonksiyonunu çalıştıran zamanlayıcıyı kurar. */
function kurulum() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'hatirlat') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('hatirlat').timeBased().everyDays(1).atHour(9).create();
  sayfa_();
}
