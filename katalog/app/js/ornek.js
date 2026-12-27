// =====================================================
// KATALOG ÖRNEK MODU (yalnız tanıtım sayfası için; oyunun kendisinde yok)
// index.html#s-<tip> : o soru tipinden en fazla 3 örnek (mümkünse farklı alt türlerden), puansız, kayıtsız
// index.html#r-<rakip> : rakip öğretim modelinin Seyir içinde canlandırması (rakip.js)
// index.html#m-<model> : uygulama içi öğretim modelleri (ders, araçlar)
// =====================================================
'use strict';
(function () {
  const H = (location.hash || '').replace('#', '');
  window.KATALOG = { kod: H };
  window.KATALOG.test = H === 'test';
  if (!H || H === 'test') { if (H !== 'test') return; }
  // Örnek modunda ilk açılış, rehber ve taşıma bildirimi atlanır; hiçbir şey kaydedilmez
  window.ilkAcilis = function () {};
  window.rehberBaslat = function () {};
  window.tasimaBildir = function () {};
  window.kaydet = function () {};
  window.kaliciDepolamaIste = function () {};
  document.documentElement.classList.add('katalogModu');

  function kind(o) { if (!o) return '-'; const k = []; ['metin', 'porte', 'glif', 'svg'].forEach(function (f) { if (o[f]) k.push(f); }); return k.join('+') || '-'; }
  function imza(q) {
    const s = q.soru || {}; const p = [q.tip, 'soru:' + kind(s)];
    if (q.dinle) p.push('dinle:' + (q.dinle.kulak ? 'kulak' : 'ritim'));
    if (q.dinleSecenek) p.push('dinleSec');
    if (q.ipuclari) p.push('ipuclari');
    if (q.formul) p.push('formul');
    if (q.tip === 'secim') { const ks = {}; (q.siklar || []).forEach(function (x) { ks[kind(x)] = 1; }); p.push('sik:' + Object.keys(ks).sort().join(',')); }
    if (q.tip === 'melodi') p.push(q.melodi && q.melodi.bos ? 'melodi:bos' : q.melodi && q.melodi.M ? 'melodi:nota' : 'melodi:sure');
    if (q.tip === 'ozel') p.push('ozel');
    return p.join(' ');
  }
  // Soru tipleri: hangi seviyelerden, hangi imzayla
  const F = {
    'porte-ad':     { ad: 'Porteden ada', sev: ['p1-1', 'p2-1', 'b1-1'], re: /^secim soru:porte sik:metin/ },
    'ad-porte':     { ad: 'Addan porteye', sev: ['p1-2', 'p2-2'], re: /^secim soru:metin sik:porte/ },
    'oktav':        { ad: 'Porteden porteye', sev: ['p6-1', 'p6-2', 'p7-1'], re: /^secim soru:porte sik:porte/ },
    'isaret':       { ad: 'İşaret ve aralık', sev: ['km6', 'km7'], re: /^secim soru:(glif sik:metin|metin sik:glif)/ },
    'sema':         { ad: 'Şemadan oku', sev: ['km1', 'km3', 'u2-1'], re: /^secim soru:(svg sik:metin|metin sik:svg)$/ },
    'seyir-cizgi':  { ad: 'Seyir çizgisi', sev: ['mks-1', 'mks-2', 'mks-3'], re: /svg/ },
    'kimlik':       { ad: 'Kimlik kartı', sev: ['mk1-1', 'mk2-1'], re: /^secim soru:metin\+porte sik:metin/ },
    'bilgi':        { ad: 'Kavram ve değer', sev: ['km1', 'km3', 'u4-1', 'a1-1'], re: /^secim soru:metin sik:metin$/ },
    'dogru-yanlis': { ad: 'Doğru mu, yanlış mı?', sev: ['km-dy', 'mk2-dy'], re: /./ },
    'ben-kimim':    { ad: 'Ben kimim?', sev: ['mk1-2', 'mk2-2'], re: /ipuclari/ },
    'sinif':        { ad: 'Sınıflandır ve eşleştir', sev: ['km-esle', 'p2-sinif', 'u4-sinif', 'db2-sinif'], re: /^sinif/ },
    'hata-bul':     { ad: 'Hatayı bul, farkı bul', sev: ['p5-hata', 'u7-hata', 'db4-fark', 'km-tablo', 'mk4-fark'], re: /./ },
    'ayirt':        { ad: 'Karıştırılan çiftler', sev: ['p2-ayirt'], re: /./ },
    'seyir-sirala': { ad: 'Seyri sırala', sev: ['mk6-3', 'mk5-seyir'], re: /./ },
    'hesapla':      { ad: 'Hesapla', sev: ['a2-hesap'], re: /./ },
    'porteye-yaz':  { ad: 'Porteye yaz', sev: ['p1-yer', 'p6-yer'], re: /^yer soru:metin$/ },
    'porteye-kur':  { ad: 'İşaretiyle porteye kur', sev: ['p2-yer', 'km-yer', 'b5-2'], re: /^yer soru:(metin|porte)$/, palet: true },
    'gocur-kur':    { ad: 'Göçür ve porteye kur', sev: ['gc1-adim', 'gc1-eksik', 'gc1-yer'], re: /^yer soru:metin formul/ },
    'dogru-yazim':  { ad: 'Doğru yazım hangisi?', sev: ['gc1-1', 'gc2-1'], re: /formul sik:porte/ },
    'dizi-kur':     { ad: 'Diz ve kur', sev: ['mk1-yer', 'db1-yer-kopru', 'mk2-yer'], re: /^dizi soru:metin( dinleSec)?$/ },
    'cetvel-goster': { ad: 'Cetvelde göster', sev: ['km1', 'km7'], re: /^ozel/, ozel: 'gosterCetvelCiz' },
    'ney-dokun':    { ad: 'Doğru neye dokun', sev: ['a1-a', 'a1-2', 'a2-1'], re: /^ozel/, ozel: 'neyDokunCiz' },
    'porte-dokun':  { ad: 'Porteye dokun', sev: ['gc5-2', 'b9-1', 'mk1-1'], re: /^ozel soru:metin( dinleSec)? ozel$/, ozel: 'porteDokunCiz' },
    'klavye':       { ad: 'Klavyede bul', sev: ['b6-1', 'a1-2', 'b7-1'], re: /^ozel/, ozel: 'klavyeSoruCiz' },
    'donanim':      { ad: 'Donanımı porteye yaz', sev: ['b6-yer', 'b7-yer'], re: /^ozel/, ozel: 'donanimYazCiz' },
    'cember':       { ad: 'Beşliler çemberi', sev: ['b10-1'], re: /^ozel/, ozel: 'cemberDokunCiz' },
    'secenekli-dinle': { ad: 'Görsel soru, isteğe bağlı dinleme', sev: ['db1-1', 'db1-2', 'db2-1', 'gc4-1'], re: /dinleSec/ },
    'dinle-tanis':  { ad: 'Dinleyerek tanış', sev: ['db1-dinle', 'db2-dinle'], re: /dinle:kulak/ },
    'kulak-tani':   { ad: 'Kulaktan tanı', kq: ['tani', 'tani'], havuz: 'D_TEMEL' },
    'ayni-farkli':  { ad: 'Aynı mı, farklı olan hangisi?', kq: ['ayni', 'farkli'], havuz: 'D_TEMEL' },
    'iste':         { ad: 'İsteneni bul', kq: ['iste'], havuz: 'D_TEMEL' },
    'hangi-ses':    { ad: 'Değişen ya da eksik ses', kq: ['hangiSes', 'eksik', 'hata'], havuz: 'D_TEMEL' },
    'ince':         { ad: 'İnce ayrım: 1 koma', kq: ['inceCift', 'tekPerde'], havuz: 'BOS', o: { sik: 2, minUzak: 1 } },
    'makam-kulak':  { ad: 'Diziden ve seyirden makam', kq: ['makamDizi', 'seyir'], havuz: 'MK_ILK10' },
    'usul-vur':     { ad: 'Usulü vur', sev: ['u1-yer', 'u2-yer'], re: /^vur/ },
    'usul-dinle':   { ad: 'Dinle, usulü bul', sev: ['u2-3', 'u3-3'], re: /^secim soru:- dinle:ritim sik:metin/ },
    'usul-gor':     { ad: 'Gör, dinle, say', sev: ['u1-1', 'u1-2', 'u2-m'], re: /^(secim soru:(metin\+svg|svg dinle:ritim sik:(metin|svg))|dizi soru:metin\+svg)/ },
    'tartim-dinle': { ad: 'Dinle, tartımı seç', sev: ['b11-1', 'b11-2', 'b12-1'], re: /^secim soru:- dinle:ritim sik:svg/ },
    'sure-say':     { ad: 'Süreleri say', sev: ['b13-say', 'b14-say', 'b15-say'], re: /./ },
    'ritim-hata':   { ad: 'Hatayı bul (ritim)', sev: ['b12-3', 'b13-3'], re: /^secim soru:svg dinle:ritim/ },
    'ezgi-dikte':   { ad: 'Ezgi diktesi', sev: ['dk1-1', 'dk1-2', 'dk2-1'], re: /melodi:nota/ },
    'eksik-dikte':  { ad: 'Eksik notayı yaz', sev: ['dk1-1', 'dk1-2'], re: /melodi:bos/ },
    'hangisi-dikte': { ad: 'Hangisini duydun?', sev: ['dk1-1', 'dk1-2'], re: /^secim .*dinle:kulak sik:svg/ },
    'tartim-dikte': { ad: 'Tartım ve usul diktesi', sev: ['dk3-3', 'dk3-2', 'b11-3'], re: /^(melodi .*melodi:sure|dizi soru:metin dinle:ritim)/ }
  };
  window.KATALOG.tipler = F;
  window.KATALOG.uret = function (k) { return uretTip(F[k]); };
  window.KATALOG.imza = imza;

  const ADET = 3;
  function uretTip(f) {
    if (f.kq) {
      const havuz = f.havuz === 'BOS' ? [] : window[f.havuz] || eval(f.havuz);
      return kUretici(f.kq, Object.assign({ havuz: havuz, sik: 4, minUzak: 4, gocur: 'yok', yon: 'ci' }, f.o || {}))(ADET).slice(0, ADET);
    }
    const L = [], gorulen = {}, turler = {};
    for (let tur = 0; tur < 8 && L.length < ADET; tur++) {
      f.sev.forEach(function (id) {
        const s = SEVIYE[id]; if (!s || L.length >= ADET) return;
        let A = [];
        try { A = s.uret(s.soruSay || 8) || []; } catch (e) { console.warn(e); }
        A.forEach(function (q) {
          if (!q || L.length >= ADET) return;
          const im = imza(q);
          if (!f.re.test(im)) return;
          if (f.ozel && !(q.ozel && q.ozel.ciz && q.ozel.ciz.name === f.ozel)) return;
          if (f.palet === true && !(q.yer && q.yer.palet)) return;
          const k = JSON.stringify(q.soru && q.soru.metin) + im + JSON.stringify(q.dogru);
          if (gorulen[k] && tur < 6) return;
          const alt = id + '|' + im.replace(/\d+/g, '#');
          if (turler[alt] && tur < 3) return;   // önce farklı alt türlerden birer soru
          turler[alt] = 1; gorulen[k] = 1; L.push(q);
        });
      });
    }
    return L;
  }

  function bittiModali(r, yeniden, baslik) {
    modalAc(h('div', { class: 'sonuc' },
      h('div', { class: 'sonucMaskot', html: bulbulSVG(r && r.hata === 0 ? 'mutlu' : 'normal') }),
      h('h2', null, baslik || 'Örnek bitti'),
      r ? h('p', null, r.dogru + ' / ' + r.toplam + ' doğru') : null,
      h('p', { class: 'kucukNot' }, 'Bu bir tanıtım örneği: puan ve ilerleme kaydedilmez.'),
      dugme('↻ Yeni sorularla tekrar', function () { modalKapat(); yeniden(); }),
    ), { kapatilamaz: true });
  }

  function tipBaslat(kod, turTip) {
    const f = F[kod];
    if (!f) { toast('Bu örnek bulunamadı'); return; }
    const L = uretTip(f);
    if (!L.length) { toast('Bu tipten örnek üretilemedi'); return; }
    turBaslat({ tip: turTip || 'deneme', sorular: L, kalp: 0, joker: false, kayit: false, ipucuAcik: true, etiket: f.ad,
      bitince: function (r) { bittiModali(r, function () { tipBaslat(kod, turTip); }); } });
  }

  const M = {
    'ders': function () {
      const m = (typeof OGREN_MODULLERI !== 'undefined' && OGREN_MODULLERI[0]) || null;
      if (m) dersGoster(m.ad || m.baslik || 'Ders', modulKartlari(m), function () { bittiModali(null, function () { M.ders(); }, 'Ders bitti'); }, 'Bitir');
      else sekmeAc('ogren');
    },
    'ogren': function () { sekmeAc('ogren'); },
    'kulak-araci': function () { if (typeof kaDurum === 'function') kaDurum().alan = 'tm'; kulakAraci(); },
    // Öğren → Araçlar
    'bati-dikte': function () { batiDikteAraci(); },
    'perde-ezber': function () { perdeEzberAraci(); },
    'bendir': function () { bendirSayfasi(); },
    'perde-bul': function () { perdeBulAraci(); },
    'koma-dairesi': function () { komaDairesiAraci(); },
    'makam-karsilastir': function () { makamKarsilastirAraci(); },
    'hizli-bakis': function () { hizliBakis(); },
    'sozluk': function () { sozlukAc(); },
    'formlar': function () { formlarAc(); },
    'yol': function () { sekmeAc('yol'); },
    'tekrar': function () { sekmeAc('tekrar'); },
    'hata-karti': function () { tipBaslat('porte-ad', 'antrenman'); toast('Bilerek yanlış cevap ver: öğretici kart açılır', 3500); },
    'sonsuz': function () {
      const L = sonsuzSorulari('cesni', 0, 5);
      turBaslat({ tip: 'deneme', sonsuz: 'cesni', sorular: L, kalp: 3, joker: false, kayit: false, puan: 0, etiket: 'Sonsuz Meşk',
        bitince: function (r) { bittiModali(r, function () { M.sonsuz(); }, 'Kalpler bitti'); } });
    }
  };

  function basla() {
    try {
      if (H.indexOf('s-') === 0) tipBaslat(H.slice(2));
      else if (H.indexOf('r-') === 0 && typeof RAKIP_BASLAT === 'function') RAKIP_BASLAT(H.slice(2), bittiModali);
      else if (H.indexOf('m-') === 0 && M[H.slice(2)]) M[H.slice(2)]();
    } catch (e) { console.error(e); toast('Örnek açılamadı: ' + e.message, 5000); }
  }
  // baslat.js yazı tiplerini bekleyip ana ekranı açar; ondan sonra örneği başlat
  function bekle(n) {
    if (document.body && !document.body.classList.contains('yukleniyor') && typeof turBaslat === 'function') { setTimeout(basla, 60); return; }
    if (n > 120) { basla(); return; }
    setTimeout(function () { bekle(n + 1); }, 50);
  }
  window.addEventListener('DOMContentLoaded', function () { bekle(0); });
  window.addEventListener('hashchange', function () { location.reload(); });
})();
