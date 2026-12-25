// =====================================================
// YALNIZ TEST SÜRÜMÜ: "Değişenler" sayfası (0.39 → 0.40)
// Değişen her şeyi listeler, kilide bakmadan açar. Buradan oynanan turlar yıldız, ilerleme ve Tekrar listesini etkilemez.
// =====================================================
const DEG_ANAHTAR = 'perdeTestDegisenler040';
let DEG_BAKILAN = {}, DEG_DON = false, DEG_ACIK = null, DEG_KAYDIR = 0;
try { DEG_BAKILAN = JSON.parse(localStorage.getItem(DEG_ANAHTAR)) || {}; } catch (e) { DEG_BAKILAN = {}; }
function degBak(k) { DEG_BAKILAN[k] = 1; try { localStorage.setItem(DEG_ANAHTAR, JSON.stringify(DEG_BAKILAN)); } catch (e) { /* kayıt yoksa işaretler oturumluk */ } }

// y(id, ne): yeni seviye · s(id, önce, şimdi, süzgeç): sorusu değişen seviye · k(ünite, kart, önce, şimdi): metni değişen kart
// Süzgeç sorunun yazılarında (alt + soru) aranır; verilirse turda yalnız o sorular gelir
function degY(id, ne) { return { tur: 'yeni', id: id, ne: ne }; }
function degS(id, once, simdi, suz) { return { tur: 'soru', id: id, once: once, ne: simdi, suz: suz || null }; }
function degH(id, once, simdi, suz) { return { tur: 'hata', id: id, once: once, ne: simdi, suz: suz || null }; }
function degK(unite, kart, once, simdi) { return { tur: 'kart', unite: unite, kart: kart, once: once, ne: simdi }; }

const DEG_USUL_DINLE = /heceleri hangisi|notası hangisi/;
const DEG_USUL_BILGI = /Doğru cevap hangisi/;
const DEG_LISTE = [
  { ad: 'Yeni üniteler', ikon: '✨', acik: true, ogeler: [
    degY('mks-1', 'Seyir: ezginin yolu · çıkıcı, inici, inici-çıkıcı'),
    degY('mks-2', 'Seyir: ezginin yolu · makamların seyir türü'),
    degY('mks-3', 'Seyir: ezginin yolu · ezginin durakları'),
    degY('mks-yer', 'Seyir: ezginin yolu · seyri sıraya koyma'),
    degY('mks-boss', 'Seyir: ezginin yolu · ünite finali'),
    degY('bys-1', 'Yarım ses ve tam ses · klavyede adımlar'),
    degY('bys-2', 'Yarım ses ve tam ses · işaretler ne yapar'),
    degY('bys-3', 'Yarım ses ve tam ses · majör dizinin adımları'),
    degY('bys-yer', 'Yarım ses ve tam ses · diziyi kendin kur'),
    degY('bys-boss', 'Yarım ses ve tam ses · ünite finali')] },
  { ad: 'Koma', dal: 'koma', ogeler: [
    degY('km-artik', 'Artık İkili eskiden doğrudan karışık seviyede geliyordu; şimdi önce tek başına.'),
    degH('km1', '“Her kutu bir koma. Boyalı aralık hangisi?” yazısı Koma sorusunun cevabını söylüyordu.', '“Boyalı kutuları say. Bu hangi aralık?” Koma dalının 3. ve 5. seviyesinde de öyle.', /Boyalı kutuları say/),
    degS('km-dy', 'Yalnız doğru mu, yanlış mı.', 'Boş hücreyi doldurma ve hatalı satırı bulma da var.', /Boş hücreye|Hangi satırda/)] },
  { ad: 'Perde', dal: 'perde', ogeler: [
    degY('p1-a', 'Dokuz perde birden yerine önce ilk beşi.'),
    degY('p1-b', 'Kalan dört ana perde.'),
    degY('p1-c', 'Portenin altı ve üstü ayrı bir adım.'),
    degY('p2-a', 'Ara perdeler ikişer üçer geliyor.'), degY('p2-b', 'Aynı ailenin devamı.'), degY('p2-c', 'Kürdi ve Segâh bölgesi.'), degY('p2-d', 'Tiz ara perdeler.'),
    degY('p5-a', 'Nadir perdeler: dik olanlar.'), degY('p5-b', 'Nadir perdeler: pest olanlar.'),
    degH('p4-boss', 'Tek yazımı olan perdede de “iki yazımdan biri yeterli” diyordu.', 'Tek yazımlı perdede yalnız “Porteye yaz” diyor.', /Porteye yaz/),
    degH('p7-1', 'Soruda adı geçen perde şıklarda da çıkabiliyordu, yani boşa bir şıktı.', 'Sorudaki perde artık şık olmuyor.'),
    degK('p5', 'Dik Bûselik', '“3 koma (3 koma)” diye iki kez yazıyordu.', 'Bir kez yazıyor.')] },
  { ad: 'Usul', dal: 'usul', ogeler: [
    degY('u3-a', 'Yedi zamanlılar ayrı bir adım.'), degY('u3-b', 'Dokuz zamanlıların ilk ikisi.'), degY('u3-c', 'Dokuz zamanlıların öteki ikisi.'),
    degY('u4-a', 'Altı ve sekiz zamanlıların tanışma adımı.'), degY('u4-b', 'Sekiz ve on zamanlıların tanışma adımı.'),
    degY('u7-a', 'Mürekkeb usuller ayrı bir adım.'), degY('u7-b', 'On zamanlılar ayrı bir adım.'),
    degS('u1-1', '8 soru; bilgi soruları henüz görülmeyen usulleri soruyordu.', '10 soru; bilgi soruları ünitenin konusundan, vuruş kalıbı şıkları eklendi.', /Doğru cevap hangisi|Doğru vuruş kalıbı/),
    degS('u1-2', '6 soru.', '8 soru; mertebe, hecelerin notası ve eksik vuruş soruları eklendi.', /mertebesindeki|hecelerin notası|Soru işaretli|Doğru cevap/),
    degS('u1-boss', '8 soru.', '10 soru; hecelerin notası ve vuruş kalıbı eklendi.', /hecelerin notası|vuruş kalıbı|Doğru cevap/),
    degS('u2-3', '6 soru, hepsi “hangi usul?”.', '8 soru; duyduğunun hecesini ve notasını da soruyor.', DEG_USUL_DINLE),
    degS('u3-3', '6 soru, hepsi “hangi usul?”.', '8 soru; duyduğunun hecesini ve notasını da soruyor.', DEG_USUL_DINLE),
    degS('u4-3', '6 soru, hepsi “hangi usul?”.', '8 soru; duyduğunun hecesini ve notasını da soruyor.', DEG_USUL_DINLE),
    degS('u5-2', 'Duyduğunun notası sorulmuyordu.', 'Duyduğun vuruşların notasını seçme eklendi.', /notası hangisi/),
    degS('u7-3', '6 soru, hepsi “hangi usul?”.', '8 soru; duyduğunun hecesini ve notasını da soruyor.', DEG_USUL_DINLE),
    degS('u4-boss', 'Bilgi soruları az sayıda ve hep aynıydı.', 'Usullerin birleşimi ve vuruşlarla ilgili yeni bilgi soruları.', DEG_USUL_BILGI),
    degH('u3-2', '“Kaç zamanlı?” sorusunda yanlış şıklar rastgeleydi, 9 zamanlı usulde 2 gibi uzak sayılar çıkabiliyordu.', 'Yanlış şıklar doğru sayıya yakın.', /Kaç zamanlı/)] },
  { ad: 'Çeşni', dal: 'cesni', ogeler: [
    degY('db3-fark', 'Altı dörtlünün farkını bulma.'),
    degY('db4-a', 'Altı beşli birden yerine önce üçü.'), degY('db4-b', 'Öteki üç beşli.'),
    degY('db5-a', 'İleri çeşniler ikişer ikişer.'), degY('db5-b', 'İkinci ikili.'), degY('db5-c', 'Üçüncü ikili.'), degY('db5-fark', 'İleri çeşnilerde fark ve hata bulma.'),
    degS('db4-1', '7 soru.', '8 soru.'), degS('db4-2', '7 soru; “yeri neresi?” sorusunun cevabı çoğunlukla Dügâh’tı.', '8 soru; cevaplar dengeli.'),
    degS('db5-1', '7 soru.', '10 soru.'), degS('db5-2', '7 soru.', '10 soru.'), degS('db5-yer', '6 soru.', '8 soru.'),
    degH('db4-fark', '“Farkı bul” sorusunun cevabı çok az değişiyordu.', 'Cevaplar çeşitlendi.', /Farkı bul/),
    degH('db6-3', '“Kaçıncı sesten başlıyor?” şıkları karışık sıradaydı.', 'Şıklar küçükten büyüğe sıralı, her soruda dört şık var.')] },
  { ad: 'Göçürme', dal: 'gocurme', ogeler: [
    degH('gc2-kulak', '“Aynı beşli mü?” yazıyordu.', '“Aynı beşli mi?”', /Aynı beşli/),
    degS('gc5-2', 'İkinci güçlüsü olan makamda “güçlü perdeye dokun” iki doğru cevap bırakıyordu.', '“Birinci güçlü perdeye dokun” diyor.', /birinci güçlü/),
    degS('gc5-4', '6 soru, tek biçim.', '8 soru; “Bu makamın dizisi hangisi?” eklendi.', /Bu makamın dizisi/)] },
  { ad: 'Makam', dal: 'makam', ogeler: [
    degY('mk1-a', 'İlk dört makam yerine önce ikisi.'), degY('mk1-b', 'Öteki ikisi.'), degY('mk3-a', 'Hicaz ailesinin ilk ikisi.'), degY('mk3-b', 'Öteki ikisi.'),
    degY('mk6-a', 'Yeni makamlar üç adıma bölündü.'), degY('mk6-b', 'İkinci adım.'), degY('mk6-c', 'Üçüncü adım.'),
    degS('mk1-yer', 'Yalnız iki parçayı seçiyordun.', 'Çeşnilerin yerini de sen seçiyorsun.', /alt çeşni, yeri/),
    degS('mk2-yer', 'Yalnız iki parçayı seçiyordun.', 'Çeşnilerin yerini de sen seçiyorsun.', /alt çeşni, yeri/),
    degS('mk3-yer', 'Yalnız iki parçayı seçiyordun.', 'Çeşnilerin yerini de sen seçiyorsun.', /alt çeşni, yeri/),
    degS('mk4-yer', 'Yalnız iki parçayı seçiyordun.', 'Çeşnilerin yerini de sen seçiyorsun.', /alt çeşni, yeri/),
    degS('mk1-kulak', 'Yalnız “hangi makamın dizisi?”.', 'Alt ve üst çeşniyi, birleşme perdesini de soruyor.', /çeşnisi hangisi|birleşiyor/),
    degS('mk2-dy', 'Yalnız doğru mu, yanlış mı.', 'Hatalı satırı bulma eklendi.', /Hangi satırda/),
    degS('mk6-1', '8 soru.', '10 soru; iki güçlüsü olan makamda “birinci güçlü” diyor.'),
    degS('mk6-boss', '10 soru, 3–4 soru biçimi.', '14 soru, 10 soru biçimi. En büyük değişiklik burada; finali olduğu gibi oyna.'),
    degH('mk1-1', 'Karar çoğunlukla Dügâh, güçlü çoğunlukla Neva çıkıyordu; ipucu da perdenin adını söylüyordu.', 'Cevaplar dengeli, ipucu yalnız yolu gösteriyor.', /karar perdesi|güçlü perde/),
    degH('mk4-fark', 'Aynı kalan bölüm hiç cevap olmuyordu.', '“İkisinde de” türünden şıklar da doğru cevap olabiliyor.')] },
  { ad: 'Ahenk', dal: 'ahenk', ogeler: [
    degY('a1-a', 'Yedi ahenk yerine önce en çok kullanılan dördü.'), degY('a1-b', 'Kalan üçü.'),
    degS('a2-2', '7 yazılı soru.', '10 soru; ney boyları ve klavye ile görsel sorular, yeni bilgi soruları.'),
    degS('a2-hesap', 'Yalnız şıklı sorular.', 'Duyulan sesi klavyede kendin buluyorsun.', /tuşa dokun/),
    degS('a2-boss', 'Az sayıda bilgi sorusu.', 'Beş yeni bilgi sorusu.', DEG_USUL_BILGI)] },
  { ad: 'Türk müziği dikte', dal: 'tmd', ogeler: [
    degY('dk8-dinle', 'Yazmadan önce aksak usulleri dinleyip tanıma.'),
    degK('dk2', 'Tam dörtlü', '“Artık dörtlünün…” diye başlıyordu, artık dörtlü aralığı sanılabilirdi.', '“Bundan sonra dörtlünün…”')] },
  { ad: 'Batı teorisi', dal: 'bati', ogeler: [
    degY('b13-say', 'Ölçüyü dinlemeden, sayarak tamamlama.'), degY('b14-say', 'Bağlı süreleri sayma.'), degY('b15-say', 'Üçlemeyi sayma.'), degY('b16-say', '6/8’de sayma.'), degY('b17-say', 'Aksak ölçüde sayma.'),
    degY('b5-a', 'Çevrimin iki kuralı ayrı ayrı.'), degY('b9-a', 'Melodik minörden önce yalnız armonik.'), degY('b10-2', 'Çember ile donanımı birleştirme.'),
    degH('b3-1', 'Aralığın adı şıkların görünüşünden kestirilebiliyordu.', 'Her sayı ve her nitelik şıklarda ikişer kez geçiyor.'),
    degH('b4-2', 'Aynı kusur artık ve eksik aralıklarda da vardı.', 'Şıklar aynı kuralla yeniden kuruldu.'),
    degS('b5-1', 'Portedeki aralığın çevrimini bazen adıyla, bazen porteyle istiyordu.', 'Soruların yarısı addan ada, yarısı porteden porteye.'),
    degH('b9-1', 'Armonik minör sorusunda gereksiz bir “(çıkarken)” vardı.', '“Çıkarken” yalnız melodik minörde yazıyor.', /yükselen seslere/),
    degH('b9-2', 'Yükseltilen ses sayısı doğru şıkkı ele veriyordu.', 'Şıkların ikisi tek ses, ikisi çift ses.', /yükseltilen ses/),
    degH('b10-1', 'Bazı sorularda dörtten az şık kalıyordu.', 'Her soruda dört şık var.', /tonu hangisi/),
    { tur: 'hata', ozel: 'sonsuz', ad: 'Batı yolunda b5–b10 kilidi', once: 'Batı dalındaki “Sonsuz dikte” bitirilmeden sonraki üniteler açılmıyordu.', ne: 'Sonsuz dikte isteğe bağlı. Yolda Aralık çevrimi ve sonrasına bak: önceki üniteyi bitirince açılır.' },
    degK('b17', 'Aksak ölçüler', '7/8 (2+2+3) için Devr-i Hindî yazıyordu.', 'Devr-i Turan yazıyor.')] },
  { ad: 'Ortak dersler: yeni sorular', ikon: '📚', ortak: 0, dersler: ['tmk', 'thm'] },
  { ad: 'Ortak dersler: şıkları ya da yazısı yenilenen sorular', ikon: '📚', ortak: 1, dersler: ['tmk', 'thm', 'ati', 'td', 'ing'] }
];
// ders/ünite: [yeni soruların sırası, değişen soruların sırası]
const DEG_ORTAK = {"ati/1":[[],[7,12,14]],"ati/2":[[],[9,15]],"ati/3":[[],[6,10,13,21,27]],"ati/4":[[],[25]],"ati/5":[[],[17]],"ati/6":[[],[11]],"ati/7":[[],[4,13,19]],"ati/8":[[],[0,2,4,6,7]],"ati/9":[[],[0,6,7,16,18]],"ati/10":[[],[0,10,14]],"ati/11":[[],[4,10,12,18,19]],"ati/12":[[],[3]],"ati/13":[[],[6,9]],"ati/14":[[],[20]],"td/1":[[],[0,10]],"td/2":[[],[6,11]],"td/3":[[],[4,7,13]],"td/5":[[],[0,16]],"td/6":[[],[3,10]],"td/8":[[],[13,14]],"td/9":[[],[5]],"td/10":[[],[6,13,14]],"td/11":[[],[2,3,11]],"td/12":[[],[6,7,9,10,12,16]],"td/13":[[],[0,2,3,4,5,12,16]],"td/14":[[],[1,2,8,10,12]],"ing/1":[[],[3]],"ing/4":[[],[11]],"ing/7":[[],[6,7]],"ing/8":[[],[11,14]],"ing/9":[[],[11]],"ing/10":[[],[13]],"ing/13":[[],[0,3,4,9]],"tmk/1":[[6,7,8,9,10,11],[0,1,2,3,4,5]],"tmk/2":[[6,7,8,9,10,11],[0,1,2,3,4,5]],"tmk/3":[[6,7,8,9,10,11],[0,1,2,3,4,5]],"tmk/4":[[7,8,9,10,11,12],[0,1,2,3,4,5,6]],"tmk/5":[[7,8,9,10,11,12],[0,2,3,4,5,6]],"thm/1":[[5,6,7,8,9],[0,1,2,3,4]],"thm/2":[[6,7,8,9,10],[0,1,2,3,4,5]],"thm/3":[[6,7,8,9,10],[0,1,2,3,4,5]],"thm/4":[[5,6,7,8,9],[2,3,4]],"thm/5":[[5,6,7,8,9],[0,1,2,3,4]],"thm/6":[[5,6,7,8,9],[0,1,2,3,4]],"thm/7":[[],[3,6,7,8]],"thm/8":[[],[3,4]],"thm/9":[[],[0,3,8]],"thm/10":[[],[5]],"thm/11":[[],[3,4]]};
DEG_LISTE.forEach(function (b) {
  if (b.ortak === undefined) return;
  b.ogeler = [];
  b.dersler.forEach(function (dk) {
    const d = ORTAK[dk] || ORTAK_DERSLER.find(function (x) { return x.id === dk; });
    const parca = [];
    d.uniteler.forEach(function (u) { const x = DEG_ORTAK[dk + '/' + u.no]; if (x && x[b.ortak].length) parca.push({ u: u, sira: x[b.ortak] }); });
    if (b.ortak === 0) parca.forEach(function (p) { b.ogeler.push({ tur: 'yeni', ortak: dk + '/' + p.u.no + '/y', parca: [p], ad: p.u.ad, ne: d.kisa + ' · Ünite ' + p.u.no + ' · ' + p.sira.length + ' yeni soru' }); });
    else {
      const n = parca.reduce(function (t, p) { return t + p.sira.length; }, 0);
      const test = dk === 'tmk' || dk === 'thm';
      b.ogeler.push({ tur: 'hata', ortak: dk + '/d', parca: parca, ad: d.ad, ne: n + ' soru. Her turda içlerinden en çok 10’u gelir.', once: test ? 'Doğru şık çoğu soruda en uzun şıktı.' : 'Bazı sorularda yazım, şık ya da açıklama sorunu vardı.' });
    }
  });
});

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
  sayfa('🔎 Değişenler (0.39 → 0.40)', ic);
  $('kutu').scrollTop = DEG_KAYDIR;
}
function degBant() {
  let bakilan = 0, hepsi = 0;
  DEG_LISTE.forEach(function (b) { bakilan += degSayi(b.ogeler); hepsi += b.ogeler.length; });
  return h('button', { class: 'modul degBant', type: 'button', onclick: function () { DEG_KAYDIR = 0; degisenler(); } },
    h('span', { class: 'modulNo' }, '🔎'),
    h('span', { class: 'modulAd' }, 'Değişenleri dene', h('small', null, '0.40’ta değişen ' + hepsi + ' yer · ' + bakilan + ' tanesine baktın')),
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
