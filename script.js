var I={
queue:'<svg viewBox="0 0 24 24"><rect x="2" y="8" width="5" height="8" rx="1"/><rect x="9.5" y="8" width="5" height="8" rx="1"/><rect x="17" y="8" width="5" height="8" rx="1"/></svg>',
link:'<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
stack:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',
tree:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M11 7.3L6 16.7M13 7.3l5 9.4M7.5 19h9"/></svg>',
graph:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><circle cx="4.5" cy="5" r="2"/><circle cx="19.5" cy="5" r="2"/><circle cx="4.5" cy="19" r="2"/><circle cx="19.5" cy="19" r="2"/><path d="M6 6.5l4.2 4M18 6.5l-4.2 4M6 17.5l4.2-4M18 17.5l-4.2-4"/></svg>',
sort:'<svg viewBox="0 0 24 24"><rect x="3" y="14" width="5" height="7" rx="1"/><rect x="9.5" y="8" width="5" height="13" rx="1"/><rect x="16" y="3" width="5" height="18" rx="1"/></svg>',
hash:'<svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/></svg>',
note:'<svg viewBox="0 0 24 24"><path d="M8 4c-2 0-3 1-3 3v2c0 1-1 3-2 3 1 0 2 2 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1 1 3 2 3-1 0-2 2-2 3v2c0 2-1 3-3 3"/></svg>',
arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
var BK='<svg viewBox="0 0 24 24"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12M9 8h6"/></svg>',CK='<svg viewBox="0 0 24 24"><path d="M9 11l2 2 4-4M5 4h14v16H5z"/></svg>';
var KD='konular/',TD='testler/';
var D=[
{id:'notasyon',n:'Notasyon',d:'Notasyon gösterimlerini öğrenin.',i:'note',c:'p',m:1,
 k:[['Notasyon','notasyon.html']],
 t:[['Notasyon','notasyon.html']]},
{id:'bagli-liste',n:'Bağlı Liste (Linked List)',d:'Düğümler ve bağlantılarla veri yapısını inceleyin.',i:'link',c:'c',m:1,
 k:[['Bağlı Liste','bagli-liste.html'],['Tek Yönlü','tek-yonlu-liste.html'],['Çift Yönlü','cift-yonlu-liste.html'],['Dairesel','dairesel-liste.html']],
 t:[['Bağlı Liste','bagli-liste.html']]},
{id:'yigin',n:'Yığın (Stack)',d:'LIFO prensibiyle çalışan yapıyı öğrenin.',i:'stack',c:'p',m:1,
 k:[['Yığın İşlemleri','yigin-islemleri.html'],['Yığın Dönüşümleri','yigin-donusumleri.html']],
 t:[['Yığın','yigin.html']]},
{id:'kuyruk',n:'Kuyruk (Queue)',d:'FIFO prensibiyle çalışan veri yapısını inceleyin.',i:'queue',c:'c',m:1,
 k:[['Kuyruk','kuyruk.html'],['Çevrimsel Kuyruk','cevrimsel-kuyruk.html']],
 t:[['Kuyruk','kuyruk.html']]},
{id:'agac',n:'Ağaç (Tree)',d:'Hiyerarşik verileri keşfedin.',i:'tree',c:'p',
 s:[['agac-turleri','Ağaç Türleri'],['bagli-agac-yapisi','Bağlı Ağaç Yapısı'],['agac-gecisleri','Ağaç Geçişleri'],['bst-islemleri','BST İşlemleri'],['dengeli-agaclar','Dengeli Ağaçlar'],['avl-agaclari','AVL Ağaçları'],['red-black-agaclari','Kırmızı-Siyah Ağaçlar'],['b-agaclari','B-Ağaçları (B-Trees)'],['max-min-heap','Max / Min Heap'],['ifade-agaci','İfade Ağacı']]},
{id:'siralama',n:'Sıralama Algoritmaları',d:'Verileri sıralama yöntemlerini öğrenin.',i:'sort',c:'c',m:1,
 k:[['Sıralama Algoritmaları','siralama-algoritmalari.html']],
 t:[['Sıralama Algoritmaları','siralama-algoritmalari.html']]},
{id:'hash',n:'Hash Tablosu (Hashing)',d:'Anahtarları indekslere dönüştürerek hızlı erişimi öğrenin.',i:'hash',c:'p',m:1,
 k:[['Hash Fonksiyonları','hash-fonksiyonlari.html'],['Çakışma Giderilmesi','cakisma-giderilmesi.html']],
 t:[['Hash Tablosu','hash.html']]}];
function pg(a,dir){return a.map(function(x){return [x[0],dir+x[1]]})}
var L=[];
D.forEach(function(g){
 g.u=[];
 if(g.m)g.u.push({id:g.id,n:g.n,g:g,k:pg(g.k,KD),t:pg(g.t,TD)});
 else g.s.forEach(function(s){g.u.push({id:s[0],n:s[1],g:g,k:[[s[1],KD+s[0]+'.html']],t:[[s[1],TD+s[0]+'.html']]})});
 g.u.forEach(function(u){L.push(u)});
});
function sn(x){return x.n.replace(/ \(.*\)/,'')}
function T(id){return D.filter(function(g){return g.id===id})[0]}
function SB(id){return L.filter(function(x){return x.id===id})[0]}
function norm(s){return s.toLocaleLowerCase('tr').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ç/g,'c')}
var nav=document.getElementById('nav');
nav.innerHTML='<button type="button" aria-label="Menüyü aç veya kapat"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'+
'<a href="#anasayfa"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg><span class="l">Ana sayfa</span></a>'+
'<a href="#konular">'+BK+'<span class="l">Konular</span></a><a href="#testler">'+CK+'<span class="l">Testler</span></a><div class="sep"></div>'+
D.map(function(g){return '<a href="#'+g.id+'" title="'+g.n+'">'+I[g.i]+'<span class="l">'+sn(g)+'</span></a>'}).join('')+
'<div class="sp"></div><div class="sep"></div><a href="#ilerleme"><svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 4 8-9M15 7h5v5"/></svg><span class="l">İlerlemem</span></a>';
nav.querySelector('button').onclick=function(){nav.classList.toggle('open')};
function head(g,t,d){return '<span class="ic">'+I[g.i]+'</span><span class="t"><b>'+t+'</b><small>'+d+'</small></span>'}
function list(test){var p=test?'test-':'konu-';return D.map(function(g){
 var d=test?'Sorularla kendini sına.':g.d;
 if(g.m){var u=g.u[0],pages=test?u.t:u.k;
  return '<a class="item '+g.c+'" data-gid="'+g.id+'" data-g="'+norm(g.n+' '+u.k.map(function(x){return x[0]}).join(' '))+'" href="#'+p+u.id+'">'+head(g,test?sn(g)+' Testi':g.n,d)+'<span class="go">'+I.arrow+'</span></a>'}
 return '<details class="grp '+g.c+'" data-g="'+norm(g.n)+'"><summary class="item '+g.c+'" data-gid="'+g.id+'">'+head(g,test?sn(g)+' Testleri':g.n,d)+'<span class="go">'+I.arrow+'</span></summary><div class="subs">'+
 g.u.map(function(u){return '<a class="sl" data-sid="'+u.id+'" data-n="'+norm(u.n)+'" href="#'+p+u.id+'"><span class="nm">'+u.n+(test?' Testi':'')+'</span><span class="go">'+I.arrow+'</span></a>'}).join('')+'</div></details>'}).join('')}
document.getElementById('topics').innerHTML=list(0);
document.getElementById('tests').innerHTML=list(1);
document.getElementById('q').addEventListener('input',function(e){
 var v=norm(e.target.value.trim()),k=0;
 document.querySelectorAll('#topics > *').forEach(function(el){
  var gm=!v||el.dataset.g.indexOf(v)>-1,any=gm;
  el.querySelectorAll('.sl').forEach(function(a){var m=gm||a.dataset.n.indexOf(v)>-1;a.style.display=m?'':'none';if(m)any=true});
  el.style.display=any?'':'none';if(any)k++;
  if(el.tagName==='DETAILS')el.open=!!v&&any;
 });
 document.getElementById('none').style.display=k?'none':'block';
});
var r=document.documentElement,b=document.getElementById('theme'),TK='vyg-tema';
function dark(){var t=r.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function lab(){b.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String((x.dataset.t==='dark')===dark()))})}
function sendTheme(){var f=document.getElementById('fr');if(f&&f.contentWindow)f.contentWindow.postMessage({tip:'vyg-tema',tema:dark()?'dark':'light'},'*')}
b.querySelectorAll('button').forEach(function(x){x.onclick=function(){r.setAttribute('data-theme',x.dataset.t);try{localStorage.setItem(TK,x.dataset.t)}catch(e){}lab();sendTheme()}});
document.getElementById('mbtn').onclick=function(){nav.classList.toggle('open')};
lab();
addEventListener('message',function(e){
 var v=e.data,f=document.getElementById('fr');
 if(!v||!f||e.source!==f.contentWindow)return;
 if(v.tip==='vyg-yukseklik')f.style.height=Math.max(360,v.h)+'px';
 if(v.tip==='vyg-hazir')sendTheme();
 if(v.tip==='vyg-geri')goBack();
});
var K='vyg-ilerleme',S={};
try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
S.done=S.done||{};S.days=S.days||[];S.log=S.log||{};S.goal=Math.min(Math.max(1,S.goal||1),L.length);
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function ds(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
var td=ds(new Date());if(S.days.indexOf(td)<0){S.days.push(td);S.days=S.days.slice(-400);save()}
function setDone(id,v){S.done[id]=v;var l=S.log[td]=S.log[td]||[],i=l.indexOf(id);if(v&&i<0)l.push(id);if(!v&&i>-1)l.splice(i,1);S.last=id;save();render();syncAbone()}
function markDone(id,v){setDone(id,v!==false)}
window.markDone=markDone;
var HU=(window.VYG&&window.VYG.HATIRLATMA_URL)||'',AK='vyg-abone';
function doneList(){return L.filter(function(x){return S.done[x.id]}).map(function(x){return x.id}).join(',')}
function hcall(q){return fetch(HU+'?'+Object.keys(q).map(function(k){return k+'='+encodeURIComponent(q[k])}).join('&')).then(function(r){return r.json()})}
function abone(){try{return localStorage.getItem(AK)||''}catch(e){return ''}}
var syncT;
function syncAbone(){if(!HU||!abone())return;clearTimeout(syncT);syncT=setTimeout(function(){hcall({islem:'guncelle',email:abone(),done:doneList()}).catch(function(){})},1500)}
function setAbone(m){try{if(m)localStorage.setItem(AK,m);else localStorage.removeItem(AK)}catch(e){}}
function mailUI(){var gb=document.getElementById('giris'),f=document.getElementById('hat');if(!HU||!gb)return;
 var m=abone();gb.hidden=false;gb.textContent=m?'Çıkış yap':'Giriş yap';gb.title=m?m+' hesabından çık':'';
 var hb=document.getElementById('hbas'),ha=document.getElementById('haciklama'),fl=f.querySelector('.hfields'),rz=f.querySelector('.hrz');
 if(m){hb.textContent='Giriş yaptın';ha.textContent=m+' adresiyle giriş yaptın. İlerlemen bu adrese kaydediliyor, hatırlatmalar seçtiğin sıklıkta gelir.';fl.hidden=true;rz.hidden=true}
 else{hb.textContent='Giriş yap veya hatırlatma al';ha.textContent='Giriş için yalnızca e-posta adresin yeterli, şifre yok. Kayıtlıysan ilerlemen her cihazda yüklenir. İlk kez geliyorsan kaydol, seçtiğin sıklıkta sıradaki konuyu hatırlatan kısa bir posta gönderelim.';fl.hidden=false;rz.hidden=false}}
(function(){var f=document.getElementById('hat');if(!HU||!f)return;f.hidden=false;
 var mail=document.getElementById('hmail'),sik=document.getElementById('hsik'),rz=document.getElementById('hrz'),msg=document.getElementById('hmsg'),btn=f.querySelector('button[type=submit]'),gbtn=document.getElementById('hgiris'),gb=document.getElementById('giris');
 var MAILRE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 function temiz(){return mail.value.trim().toLowerCase()}
 f.onsubmit=function(e){e.preventDefault();var m=temiz();
  if(!MAILRE.test(m)){msg.textContent='Geçerli bir e-posta adresi gir.';mail.focus();return}
  if(!rz.checked){msg.textContent='Kaydolmak için onay kutusunu işaretlemelisin.';rz.focus();return}
  btn.disabled=true;msg.textContent='Gönderiliyor…';
  hcall({islem:'kayit',email:m,sik:sik.value,done:doneList()}).then(function(r){msg.textContent=r.mesaj||'Tamam.'})
   .catch(function(){msg.textContent='Şu an bağlanılamadı, biraz sonra tekrar dene.'}).then(function(){btn.disabled=false});
 };
 gbtn.onclick=function(){var m=temiz();
  if(!MAILRE.test(m)){msg.textContent='Giriş için e-posta adresini yaz.';mail.focus();return}
  gbtn.disabled=true;msg.textContent='Giriş yapılıyor…';
  hcall({islem:'giris',email:m}).then(function(r){
   if(!r.ok){msg.textContent=r.mesaj||'Giriş yapılamadı.';return}
   (r.done||'').split(',').forEach(function(id){if(id&&SB(id))S.done[id]=true});
   save();setAbone(m);render();mailUI();syncAbone();msg.textContent='';
  }).catch(function(){msg.textContent='Şu an bağlanılamadı, biraz sonra tekrar dene.'}).then(function(){gbtn.disabled=false});
 };
 gb.onclick=function(){
  if(abone()){setAbone('');mailUI();mail.value=''}
  else{location.hash='anasayfa';setTimeout(function(){f.scrollIntoView({behavior:'smooth',block:'center'});mail.focus()},60)}
 };
 mailUI();
})();
var sel=document.getElementById('goal');
for(var i=1;i<=L.length;i++){var o=document.createElement('option');o.textContent=i;sel.appendChild(o)}
function render(){
 var n=L.filter(function(x){return S.done[x.id]}).length,p=Math.round(n/L.length*100),$=function(i){return document.getElementById(i)};
 ['pbar','pbar2'].forEach(function(i){$(i).style.width=p+'%'});
 ['ppct','ppct2'].forEach(function(i){$(i).textContent='%'+p});
 $('cnt').textContent=n+'/'+L.length;
 var tl=(S.log[td]||[]).filter(SB),gl=S.goal;
 $('gbar').style.width=Math.min(100,tl.length/gl*100)+'%';$('gtxt').textContent=tl.length+'/'+gl;
 $('today').textContent=tl.length?'Bugün tamamladığın: '+tl.map(function(id){return SB(id).n}).join(', '):'Bugün henüz bir konu tamamlamadın.';
 sel.value=gl;
 var l=SB(S.last);
 $('cont').textContent=l?'Kaldığın yerden devam et: '+l.n:'Henüz başlamadın, bir konu seç';
 $('cont').href=l?'#konu-'+l.id:'#konular';
 document.querySelectorAll('[data-gid]').forEach(function(a){a.classList.toggle('done',T(a.dataset.gid).u.every(function(u){return S.done[u.id]}))});
 document.querySelectorAll('[data-sid]').forEach(function(a){a.classList.toggle('done',!!S.done[a.dataset.sid])});
 var pl=$('plist');
 pl.innerHTML=D.map(function(g){return '<h3 class="gh">'+sn(g)+'</h3>'+g.u.map(function(u){return '<label class="prow"><input type="checkbox" data-id="'+u.id+'"'+(S.done[u.id]?' checked':'')+'>'+u.n+'</label>'}).join('')}).join('');
 pl.querySelectorAll('input').forEach(function(c){c.onchange=function(){setDone(c.dataset.id,c.checked)}});
}
sel.onchange=function(){S.goal=+this.value;save();render()};
document.getElementById('q').addEventListener('focus',function(){if(location.hash.slice(1)!=='konular')location.hash='konular'});
function show(v){document.querySelectorAll('.view').forEach(function(s){s.hidden=s.id!==v});window.scrollTo(0,0)}
function src(f){return encodeURI(f)+'?t='+(dark()?'dark':'light')}
function names(a){return a.map(function(x){return x[0]}).join(', ')}
var cur='',prev='',LBL={anasayfa:'Ana sayfa',konular:'Konular',testler:'Testler',ilerleme:'İlerlemem'};
function goBack(){location.hash=prev||'konular'}
function route(){var h=decodeURIComponent(location.hash.slice(1))||'anasayfa';
 if(h!==cur){prev=cur;cur=h}
 var m=h.match(/^(konu|test)-(.+)$/),g=T(h),x=m&&SB(m[2]),key=h;
 nav.classList.remove('open');
 if(g){var hbk=LBL[prev]?prev:'konular';var hb='<a class="back" href="#'+hbk+'">‹ '+LBL[hbk]+'</a><h2 class="hh">'+I[g.i]+g.n+'</h2><p class="sub">'+g.d+'</p>';
  if(g.m){var u=g.u[0];hb+='<div class="big"><a class="bigc p" href="#konu-'+u.id+'">'+BK+'<b>Konu Anlatımı</b><small>'+(u.k.length>1?names(u.k):'Adım adım öğren')+'</small></a><a class="bigc c" href="#test-'+u.id+'">'+CK+'<b>Test</b><small>'+(u.t.length>1?names(u.t):'Sorularla kendini sına')+'</small></a></div>'}
  else hb+='<div class="list">'+g.u.map(function(u){return '<div class="hrow" data-sid="'+u.id+'"><span class="nm">'+u.n+'</span><span class="acts"><a class="bt p" href="#konu-'+u.id+'">Konu Anlatımı</a><a class="bt c" href="#test-'+u.id+'">Test</a></span></div>'}).join('')+'</div>';
  document.getElementById('hub').innerHTML=hb;render();show('hub')}
 else if(x){var k=m[1]==='konu',pgs=k?x.k:x.t;key=x.g.id;S.last=x.id;save();
  var tabs=pgs.length>1?'<div class="tabs" role="tablist" aria-label="'+(k?'Konu başlıkları':'Testler')+'">'+pgs.map(function(q,i){return '<button type="button" role="tab" class="tab'+(i?'':' on')+'" aria-selected="'+(i?'false':'true')+'" data-i="'+i+'">'+q[0]+'</button>'}).join('')+'</div>':'';
  var pair=(k?'test-':'konu-')+x.id,own=k?'konular':'testler',bk=own,bl=LBL[own];
  if(prev===x.g.id){bk=prev;bl=sn(x.g)}else if(prev===pair){bk=pair;bl=k?'Test':'Konu anlatımı'}else if(LBL[prev]&&(prev==='konular'||prev==='testler')){bk=prev;bl=LBL[prev]}
  document.getElementById('icerik').innerHTML='<a class="back" href="#'+bk+'">‹ '+bl+'</a><h2 class="hh">'+I[x.g.i]+x.n+(k?' Konu Anlatımı':' Testi')+'</h2>'+tabs+
  '<iframe id="fr" class="frame" src="'+src(pgs[0][1])+'" title="'+x.n+'"></iframe>'+
  '<div class="acts2"><a class="back" id="nw" href="'+encodeURI(pgs[0][1])+'" target="_blank" rel="noopener">Yeni sekmede aç</a>'+
  (k?'<button type="button" class="back" id="fin">Konuyu tamamladım</button><a class="back" href="#test-'+x.id+'">Bu konunun testi</a>':'<a class="back" href="#konu-'+x.id+'">Konu anlatımına dön</a>')+'</div>';
  var fr=document.getElementById('fr'),nw=document.getElementById('nw');
  document.querySelectorAll('#icerik .tab').forEach(function(t){t.onclick=function(){
   var q=pgs[+t.dataset.i];
   document.querySelectorAll('#icerik .tab').forEach(function(o){var on=o===t;o.classList.toggle('on',on);o.setAttribute('aria-selected',String(on))});
   fr.style.height='';fr.src=src(q[1]);nw.href=encodeURI(q[1])}});
  if(k)document.getElementById('fin').onclick=function(){markDone(x.id);location.hash='ilerleme'};
  render();show('icerik')}
 else if(['anasayfa','konular','testler','ilerleme'].indexOf(h)>-1){render();show(h)}
 else{location.hash='anasayfa';return}
 nav.querySelectorAll('a').forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+key)})}
addEventListener('hashchange',route);route();
