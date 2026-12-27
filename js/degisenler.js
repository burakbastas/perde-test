// =====================================================
// YALNIZ TEST SÜRÜMÜ: "Değişenler" sayfası (0.40 → 0.54)
// Değişen her şeyi listeler, kilide bakmadan açar. Buradan oynanan turlar yıldız, ilerleme ve Tekrar listesini etkilemez.
// =====================================================
const DEG_ANAHTAR = 'perdeTestDegisenler053';
let DEG_BAKILAN = {}, DEG_DON = false, DEG_ACIK = null, DEG_KAYDIR = 0;
try { DEG_BAKILAN = JSON.parse(localStorage.getItem(DEG_ANAHTAR)) || {}; } catch (e) { DEG_BAKILAN = {}; }
function degBak(k) { DEG_BAKILAN[k] = 1; try { localStorage.setItem(DEG_ANAHTAR, JSON.stringify(DEG_BAKILAN)); } catch (e) { /* kayıt yoksa işaretler oturumluk */ } }

// y(id, ne): yeni seviye · s(id, önce, şimdi, süzgeç): sorusu değişen seviye · k(ünite, kart, önce, şimdi): metni değişen kart
// Süzgeç sorunun yazılarında (alt + soru) aranır; verilirse turda yalnız o sorular gelir
function degY(id, ne) { return { tur: 'yeni', id: id, ne: ne }; }
function degS(id, once, simdi, suz) { return { tur: 'soru', id: id, once: once, ne: simdi, suz: suz || null }; }
function degH(id, once, simdi, suz) { return { tur: 'hata', id: id, once: once, ne: simdi, suz: suz || null }; }
function degK(unite, kart, once, simdi) { return { tur: 'kart', unite: unite, kart: kart, once: once, ne: simdi }; }

// Bir ünitenin bütün seviyeleri "yeni" satırı olur
function degU(unite) { const u = UNITE[unite]; return u.seviyeler.map(function (s) { return degY(s.id, u.ad); }); }
const DEG_LISTE = [
  { ad: 'İlk makamın: Rast', ikon: '🌹', acik: true, ogeler: [degY('db2-rast', 'Rast dörtlüsünden ilk makamını kur. Sorular sabit sırayla gelir.')] },
  { ad: 'Koma: cetvelin üstünde göster', dal: 'koma', acik: true, ogeler: [
    degS('km1', 'Koma sayısı yazıyla soruluyordu.', 'Aralığı ve simge harfini cetvelde sen gösteriyorsun.', /cetvelde göster|Simge harfi hangisi/),
    degS('km7', 'İşaretin değeri yazıyla soruluyordu.', 'İşaretin notayı tize mi peste mi, kaç koma götürdüğünü gösteriyorsun.', /notayı nereye/),
    degS('km-dy', 'Hatalı satır yalnız yazıyla.', 'Yanlış boyanmış cetveli bulma eklendi.', /Hangi cetvel/)] },
  { ad: 'Ahenk: doğru neye dokun', dal: 'ahenk', acik: true, ogeler: [
    degS('a1-a', 'Şıklarda dört küçük ney resmi vardı.', 'Neyler büyük ve dizili, doğru olana dokunuyorsun.', /neyine dokun|neye dokun/),
    degS('a1-2', 'Rast’ın sesi yazıyla soruluyordu.', 'Rast’ı o sesten veren neye dokunuyorsun.', /nısfiyeye dokun/),
    degS('a2-1', 'Şıklarda on küçük ney resmi vardı.', 'On ney birden dizili, doğru olana dokunuyorsun.', /neyine dokun|neye dokun/)] },
  { ad: 'Geçki', dal: 'makam', ogeler: degU('mk11') },
  { ad: 'Yeni makamlar', dal: 'makam', ogeler: [].concat(degU('mk7'), degU('mk8'), degU('mk9'), degU('mk10')) },
  { ad: 'Asma karar', dal: 'makam', ogeler: degU('mka') },
  { ad: 'Yeni usuller ve büyük usuller', dal: 'usul', ogeler: degU('u8').concat(degU('u9')) },
  { ad: 'Batı akorları', dal: 'bati', ogeler: [].concat(degU('b22'), degU('b23'), degU('b24'), degU('b25'), degU('b26')) }
];

// ---------- Listeden açma ----------
function degAnahtar(o) { return o.ortak || (o.unite ? 'kart/' + o.unite : o.ozel || o.id); }
function degAd(o) { return o.ad || (o.unite ? 'Konu kartı: ' + o.kart : SEVIYE[o.id].ad); }
function degUnite(o) { return o.unite ? UNITE[o.unite] : o.id ? SEVIYE[o.id].unite : null; }
function degSorular(o) {
  if (o.ortak) {
    const L = [];
    o.parca.forEach(function (p) { const H = p.u.test && p.u.test.length ? p.u.test : p.u.sorular; p.sira.forEach(function (i) { const s = H[i], q = ortakSecimSorusu(p.u, s); if (s[3]) q.aciklama = s[3]; L.push(q); }); });
    return karistir(L).slice(0, 10);
  }
  const s = SEVIYE[o.id];
  if (!o.suz) return seviyeSorulari(s);
  // Yalnız değişen sorular: aynı soru iki kez gelmesin; havuz küçükse tur kısa kalır
  const L = [], gor = {};
  for (let d = 0; d < 40 && L.length < 8; d++) {
    seviyeSorulari(s).forEach(function (q) {
      const yazi = (q.alt || '') + ' ' + ((q.soru && q.soru.metin) || '');
      const k = yazi + '|' + (q.dogruMetin || '') + '|' + (q.dogru || '');
      if (L.length < 8 && o.suz.test(yazi) && !gor[k]) { gor[k] = 1; L.push(q); }
    });
  }
  return L;
}
function degAc(o) {
  if (modalAcikMi()) { DEG_KAYDIR = $('kutu').scrollTop; modalKapat(); }
  degBak(degAnahtar(o));
  if (o.ozel === 'sonsuz') { YOL_FILTRE = 'bati'; HEDEF_UNITE = 'b5'; sekmeAc('yol'); return; }
  DEG_DON = true;
  if (o.unite) {
    const u = UNITE[o.unite];
    dersGoster('Değişen kart', u.ders().filter(function (k) { return String(k.baslik).replace(/<[^>]+>/g, '').trim() === o.kart; }), anaEkranaDon, 'Listeye dön', u.dal === 'bati');
    return;
  }
  const s = o.id ? SEVIYE[o.id] : null, kartlar = s && s.kartlar ? s.kartlar() : [];
  const basla = function () { degTur(o); };
  if (kartlar.length) dersGoster(degAd(o), kartlar, basla, 'Sorulara geç →', s.dal === 'bati'); else basla();
}
function degTur(o) {
  turBaslat({
    tip: 'deneme', sorular: degSorular(o), kalp: 0, joker: false, kayit: false, sure: 0, etiket: '🔎 ' + degAd(o),
    bitince: function (r) {
      const H = []; DEG_LISTE.forEach(function (b) { b.ogeler.forEach(function (x) { H.push(x); }); });
      const sonraki = H[H.indexOf(o) + 1];
      modalAc(h('div', { class: 'sonuc' },
        h('h2', null, degAd(o)),
        h('p', null, r.dogru + ' / ' + r.toplam + ' doğru. Bu tur yıldızını ve ilerlemeni değiştirmedi.'),
        dugme('Listeye dön', function () { modalKapat(); turdanCik(false); }),
        dugme('Yeni sorularla tekrar', function () { modalKapat(); degTur(o); }, 'gri'),
        sonraki ? dugme('Sıradaki: ' + degAd(sonraki), function () { modalKapat(); degAc(sonraki); }, 'gri') : null), { kapatilamaz: true });
    }
  });
}

// ---------- Sayfa ----------
const DEG_TUR = { yeni: 'Yeni', soru: 'Soruları değişti', hata: 'Düzeltildi', kart: 'Kart değişti' };
function degSayi(L) { return L.filter(function (o) { return DEG_BAKILAN[degAnahtar(o)]; }).length; }
function degSatir(o) {
  const u = degUnite(o), bakildi = !!DEG_BAKILAN[degAnahtar(o)];
  return h('button', { class: 'modul degSatir' + (bakildi ? ' bitti' : ''), type: 'button', onclick: function () { degAc(o); } },
    h('span', { class: 'modulNo' }, bakildi ? '✓' : u ? String(u.no) : '•'),
    h('span', { class: 'modulAd' },
      h('span', { class: 'degTur ' + o.tur }, DEG_TUR[o.tur]), h('span', { class: 'degAd' }, degAd(o)),
      o.once ? h('small', null, h('b', null, 'Önce: '), o.once) : null,
      o.ne ? h('small', null, o.once ? h('b', null, 'Şimdi: ') : null, o.ne) : null),
    h('span', { class: 'modulOk' }, '›'));
}
function degisenler() {
  if (!DEG_ACIK) { DEG_ACIK = {}; DEG_LISTE.forEach(function (b, i) { if (b.acik) DEG_ACIK[i] = true; }); }
  const ic = h('div', { class: 'degSayfa' },
    h('p', { class: 'kucukNot' }, 'Bir satıra dokun, kilitli olsa da hemen açılır. Buradaki turlarda kalp yoktur; yıldızın ve ilerlemen değişmez. Dairenin içindeki sayı ünite numarasıdır.'));
  DEG_LISTE.forEach(function (b, i) {
    const det = h('details', { class: 'degBolum' },
      h('summary', null, h('span', null, (b.ikon || (DALLAR[b.dal] && DALLAR[b.dal].ikon) || '') + ' ' + b.ad), h('span', { class: 'degSayi' }, degSayi(b.ogeler) + ' / ' + b.ogeler.length)),
      h('div', { class: 'modulListe' }, b.ogeler.map(degSatir)));
    det.open = !!DEG_ACIK[i];
    det.addEventListener('toggle', function () { DEG_ACIK[i] = det.open; });
    ic.appendChild(det);
  });
  sayfa('🔎 Değişenler (0.40 → 0.54)', ic);
  $('kutu').scrollTop = DEG_KAYDIR;
}
function degBant() {
  let bakilan = 0, hepsi = 0;
  DEG_LISTE.forEach(function (b) { bakilan += degSayi(b.ogeler); hepsi += b.ogeler.length; });
  return h('button', { class: 'modul degBant', type: 'button', onclick: function () { DEG_KAYDIR = 0; degisenler(); } },
    h('span', { class: 'modulNo' }, '🔎'),
    h('span', { class: 'modulAd' }, 'Değişenleri dene', h('small', null, '0.40’tan sonra değişen ' + hepsi + ' yer · ' + bakilan + ' tanesine baktın')),
    h('span', { class: 'modulOk' }, '›'));
}

// Ana sayfanın ve Profil'in üstüne giriş; listeden açılan tur bitince ya da çıkılınca listeye dönüş
yolCiz = (function (eski) { return function (g, kaydir) { g.appendChild(degBant()); return eski(g, kaydir); }; })(yolCiz);
profilCiz = (function (eski) { return function (g) { g.appendChild(degBant()); return eski(g); }; })(profilCiz);
anaEkranaDon = (function (eski) { return function () { eski(); if (DEG_DON) { DEG_DON = false; degisenler(); } }; })(anaEkranaDon);

document.head.appendChild(h('style', null,
  '.degBant{margin:0 0 12px;border-color:var(--kobalt)}' +
  '.degSayfa small,.degBant small{display:block;font-weight:500;font-size:13px;line-height:1.4;color:var(--soluk);margin-top:3px}' +
  '.degSatir{align-items:flex-start}.degSatir .modulOk{align-self:center}.degSatir .modulAd{min-width:0;overflow-wrap:anywhere}' +
  '.degAd{display:block}.degTur{display:inline-block;font-size:11.5px;font-weight:800;border-radius:8px;padding:1px 7px;margin-bottom:3px;border:1px solid currentColor;color:var(--soluk)}' +
  '.degTur.yeni{color:var(--zumrut)}.degTur.soru{color:var(--kobalt)}' +
  '.degBolum{margin:10px 0}.degBolum summary{cursor:pointer;font-weight:800;display:flex;justify-content:space-between;gap:10px;padding:10px 2px;border-bottom:1.5px solid var(--cizgi);margin-bottom:8px}' +
  '.degSayi{color:var(--soluk);font-weight:600;white-space:nowrap}'));
