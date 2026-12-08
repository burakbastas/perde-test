// =====================================================
// RAKİP ÖĞRETİM MODELLERİ: Seyir'in soru ekranında canlandırma (yalnız tanıtım sayfası)
// Her rakibin kendi uygulaması değil; öğretim modelinin Seyir arayüzüyle bir benzetimi.
// =====================================================
'use strict';
const RK_HZ = function (y) { return 261.63 * Math.pow(2, y / 12); };
function rkBatiOlay(ys, adim, armonik) {
  adim = adim || 0.5;
  if (armonik) return ys.map(function (y) { return { hz: RK_HZ(y), t: 0, d: 1.6, v: 0.7 }; });
  return ys.map(function (y, i) { return { hz: RK_HZ(y), t: i * adim, d: i === ys.length - 1 ? 1.1 : adim + 0.04 }; });
}
function rkDinle(parcalar, o) {
  o = o || {};
  return { kulak: true, parcalar: parcalar, karar: null, kaydir: 0, ahenk: null, ara: 0.9, kararOlay: o.kararOlay || null, kararAd: o.kararAd || null };
}
function rkSecim(metin, siklar, dogru, ek) {
  const d = siklar.filter(function (s) { return s.key === dogru; })[0];
  return Object.assign({ oge: null, tip: 'secim', soru: { metin: metin, kucuk: true }, siklar: siklar, dogru: dogru, dogruMetin: d ? d.metin : '' }, ek || {});
}
function rkOzel(metin, ciz, ek) { return Object.assign({ oge: null, tip: 'ozel', soru: { metin: metin, kucuk: true }, ozel: { ciz: ciz }, dogruMetin: '', otoYok: true }, ek || {}); }
function rkKoma(ad) { return komaOf(notaOku(ad)); }
function rkSeyirParca(id, hangi) {
  const L = SEYIR_PARCALARI[id] || [];
  const p = rastgele(L);
  return { olaylar: kulakSeyirOlay(p[hangi || 'son'], 1), yavas: kulakSeyirOlay(p[hangi || 'son'], 0.7), kim: p.kim };
}
// Basit tuş sırası: her tuş çalar ve dizilir
function rkTusSirasi(alan, tuslar, hedefUz, bitti) {
  const dizilen = [];
  const satir = h('div', { class: 'rkSira' });
  const yaz = function () { satir.textContent = dizilen.length ? dizilen.map(function (t) { return t.ad; }).join(' · ') : 'Tuşlara sırayla dokun'; };
  const kap = h('div', { class: 'rkTuslar' });
  tuslar.forEach(function (t) {
    const b = h('button', { class: 'rkTus', type: 'button' }, t.ad);
    b.onclick = function () {
      if (dizilen.length >= hedefUz) return;
      kulakCal([t.hz ? { hz: t.hz, t: 0, d: 0.6 } : { k: t.k, t: 0, d: 0.6 }], {});
      dizilen.push(t); yaz();
      if (dizilen.length === hedefUz) setTimeout(function () { bitti(dizilen); }, 450);
    };
    kap.appendChild(b);
  });
  const sil = h('button', { class: 'dugme ince', type: 'button' }, '⌫ Sil');
  sil.onclick = function () { dizilen.pop(); yaz(); };
  yaz();
  alan.appendChild(kap); alan.appendChild(satir); alan.appendChild(h('div', { class: 'rkSatir' }, sil));
}
function rkModal(baslik, govde, yeniden) {
  modalAc(h('div', { class: 'sonuc' }, h('h2', null, baslik), govde,
    h('p', { class: 'kucukNot' }, 'Benzetim: rakibin kendi uygulaması değil, öğretim modelinin Seyir arayüzüyle canlandırılması.'),
    dugme('↻ Baştan oynat', function () { modalKapat(); yeniden(); })), { kapatilamaz: true });
}
function rkCubuk(ad, yuzde) {
  return h('div', { class: 'rkCubuk' }, h('span', null, ad), h('i', { style: '--w:' + Math.round(yuzde) + '%' }), h('b', null, '%' + Math.round(yuzde)));
}
const RK_MAKAM5 = ['rast', 'ussak', 'hicaz', 'huseyni', 'kurdi'];
function rkMakamSecenek(ids) { return ids.map(function (i) { return { key: i, metin: MAKAM[i].ad }; }); }

const RAKIP_MODEL = {
  // 1. Miras-ı Saz: eser üzerinden dijital meşk + sanal çalgı
  mirasisaz: function (bitti) {
    const id = rastgele(RK_MAKAM5), p = rkSeyirParca(id);
    const q1 = rkSecim('🎼 Arşivden bir eser cümlesi. Hangi makamda?', rkMakamSecenek(karistir(RK_MAKAM5).slice(0, 4).filter(function (x) { return x !== id; }).slice(0, 3).concat([id])), id,
      { dinle: kulakDinle([{ olaylar: p.olaylar }], { karar: komaOf(MAKAM[id].dizi[0]) }), alt: 'Eser: ' + p.kim + ' · gerçek bir eserden kısa cümle', aciklama: 'Doğrusu gösterilir; neden öyle olduğu anlatılmaz.' });
    const perdeler = [['Rast', 'Sol4'], ['Dügâh', 'La4'], ['Segâh', 'Si4-k'], ['Çargâh', 'Do5'], ['Neva', 'Re5'], ['Hüseyni', 'Mi5']].map(function (x) { return { ad: x[0], k: rkKoma(x[1]) }; });
    const q2 = rkOzel('🪕 Sanal çalgı: Uşşak dörtlüsünü Dügâh\'tan çıkarak çal', function (alan) {
      rkTusSirasi(alan, perdeler, 4, function (L) {
        const dogru = L.map(function (t) { return t.ad; }).join() === 'Dügâh,Segâh,Çargâh,Neva';
        cevapla(dogru, dogru ? 'Puan +40' : 'Doğrusu: Dügâh · Segâh · Çargâh · Neva');
      });
    }, { alt: 'Çalgıda çalarak puan alırsın' });
    const q3 = rkSecim('⚡ 2 dakikalık hızlı kulak testi: duyduğun dörtlü hangisi?', [{ key: 'u', metin: 'Uşşak' }, { key: 'h', metin: 'Hicaz' }, { key: 'r', metin: 'Rast' }], 'h',
      { dinle: kulakDinle([{ olaylar: kulakDiziOlay(kCesniKomalar(CESNI['d-hicaz']), 'ci') }], {}), aciklama: 'Doğrusu: Hicaz.' });
    return { sorular: [q1, q2, q3], etiket: '🏛️ Miras-ı Saz modeli', son: function (r) {
      rkModal('Puan ' + (r.dogru * 40) + ' · Rütbe: ' + (r.dogru >= 3 ? 'Kalfa' : 'Çırak'), h('p', null, 'Bu modelde öğrenme yolu kısa; ağırlık arşivdeki eserlerde ve araçlarda.'), bitti);
    } };
  },
  // 2. Âhenk: önce oku, sonra dinle, sonra sına; başarıya göre kişisel program
  ahenk: function (bitti) {
    const rast = MAKAM.rast;
    return { ders: { baslik: '📖 Rast makamı', kartlar: [
      { baslik: '1. Oku: dizi ve durak', metin: 'Rast makamı <b>Rast</b> perdesinde Rast beşlisi ile <b>Neva</b> perdesinde Rast dörtlüsünden oluşur. Güçlüsü Neva, kararı Rast perdesidir.', cizim: function () { return porteSVG(makamDiziPorte(rast)); } },
      { baslik: '2. Dinle: seyir', metin: 'Rast çıkıcı bir seyir izler: Rast perdesinden başlar, Neva\'da asma karar yapar, sonra Rast\'ta karar verir. Aşağıdaki düğmeyle diziyi dinle.', cizim: function () { return kulakDugmeler(kulakDinle([{ olaylar: kulakDiziOlay(kMakamKomalar(rast), 'ci', 0.38) }], { karar: komaOf(rast.dizi[0]) }), false); } },
      { baslik: '3. Sına', metin: 'Şimdi üç işitme sorusuyla kendini sına. Sonuçlarına göre bir çalışma programı çıkacak.' }] },
      sorular: [
        rkSecim('🎧 İşitme testi: duyduğun dizi hangi makamın?', rkMakamSecenek(['rast', 'ussak', 'hicaz']), 'rast', { dinle: kulakDinle([{ olaylar: kulakDiziOlay(kMakamKomalar(rast), 'ci', 0.38) }], { karar: komaOf(rast.dizi[0]) }), konu: 'Makam dizisi' }),
        rkSecim('🎧 İşitme testi: bu ezgi nerede karar verdi?', [{ key: 'r', metin: 'Rast' }, { key: 'd', metin: 'Dügâh' }, { key: 'n', metin: 'Neva' }], 'r', { dinle: kulakDinle([{ olaylar: rkSeyirParca('rast').olaylar }], {}), konu: 'Karar' }),
        rkSecim('📝 Rast makamının güçlüsü hangi perdedir?', [{ key: 'n', metin: 'Neva' }, { key: 'c', metin: 'Çargâh' }, { key: 'h', metin: 'Hüseyni' }], 'n', { konu: 'Nazariyat' })],
      etiket: '📱 Âhenk modeli', son: function (r) {
        const L = r.tur.sorular.map(function (q, i) { return { konu: q.konu, ok: (r.tur.yanlislar || []).indexOf(q) < 0 }; });
        rkModal('Kişisel çalışma programın', h('div', null,
          L.map(function (x) { return rkCubuk(x.konu, x.ok ? 100 : 0); }),
          h('p', null, L.some(function (x) { return !x.ok; }) ? 'Önerilen: ' + L.filter(function (x) { return !x.ok; }).map(function (x) { return x.konu; }).join(', ') + ' konusunu yarın tekrar et.' : 'Hepsi tamam: sıradaki makam Uşşak.')), bitti);
      } };
  },
  // 3. Müzik Teorisi (arel10): soru, cevap, açıklama; Çırak'tan Maestro'ya
  arel10: function (bitti) {
    const gam = [0, 2, 4, 5, 7, 9, 11, 12];
    const adlar = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do\''];
    const q1 = rkOzel('🎹 Do majör gamını dinle, sonra ekran piyanosunda çal', function (alan) {
      alan.appendChild(kulakDugmeler(rkDinle([{ olaylar: rkBatiOlay(gam, 0.38) }]), false));
      rkTusSirasi(alan, gam.map(function (y, i) { return { ad: adlar[i], hz: RK_HZ(y) }; }), 8, function (L) {
        const ok = L.map(function (t) { return t.ad; }).join() === adlar.join();
        cevapla(ok, ok ? '+20 XP' : 'Sırayı kaçırdın', null, 'Majör gam: <b>T T Y T T T Y</b>. Mi–Fa ve Si–Do arası yarım ses, diğerleri tam ses.');
      });
    });
    const ar = [[4, 'Büyük üçlü', '4 yarım ses: Do–Re–Mi. Majör akorun alt üçlüsü.'], [3, 'Küçük üçlü', '3 yarım ses: Do–Re–Mi♭. Minör akorun alt üçlüsü.'], [7, 'Tam beşli', '7 yarım ses. En kararlı aralıklardan biri; kuvvetli ve boş duyulur.'], [5, 'Tam dörtlü', '5 yarım ses. Çevrilince tam beşli olur.']];
    const soru = function (armonik) {
      const a = rastgele(ar);
      return rkSecim('👂 ' + (armonik ? 'Armonik' : 'Melodik') + ' aralık hangisi?', ar.map(function (x) { return { key: x[1], metin: x[1] }; }), a[1],
        { dinle: rkDinle([{ olaylar: rkBatiOlay([0, a[0]], 0.6, armonik) }]), aciklama: '<b>Açıklama:</b> ' + a[1] + ' = ' + a[2] });
    };
    return { sorular: [q1, soru(false), soru(true)], etiket: '🎓 arel10 modeli · Çırak', son: function (r) {
      const xp = r.dogru * 20, U = ['Çırak', 'Kalfa', 'Usta', 'Virtüöz', 'Maestro'];
      rkModal('+' + xp + ' XP', h('div', null, U.map(function (u, i) { return rkCubuk(u, i === 0 ? Math.min(100, xp / 60 * 100) : 0); }), h('p', null, 'Her sorudan sonra kural açıklanır; ünvan XP ile yükselir.')), bitti);
    } };
  },
  // 4. Bonjour Maqami: kulak önce; cins, geçki ve ses sistemleri
  bonjour: function (bitti) {
    const q1 = kUretici(['tani'], { havuz: D_TEMEL, sik: 4, minUzak: 4, gocur: 'yok', yon: 'ci' })(1)[0];
    q1.soru.metin = '☀️ Günün sorusu: hangi cins (dörtlü)?';
    const rast = kCesniKomalar(CESNI['d-rast'], rkKoma('Sol4'));
    const hedef = rastgele(['d-hicaz', 'd-ussak', 'd-kurdi', 'd-buselik']);
    const ust = kCesniKomalar(CESNI[hedef], rkKoma('Re5'));
    const ol = [];
    let t = 0;
    rast.concat([rkKoma('Re5')]).forEach(function (k) { ol.push({ k: k, t: t, d: 0.42 }); t += 0.38; });
    t += 0.3;
    ust.concat(ust.slice(0, -1).reverse()).forEach(function (k, i, A) { ol.push({ k: k, t: t, d: i === A.length - 1 ? 1.2 : 0.42 }); t += 0.38; });
    const q2 = rkSecim('🔀 Geçki: ezgi Rast\'ta başladı, Neva\'da hangi cinse geçti?', ['d-hicaz', 'd-ussak', 'd-kurdi', 'd-buselik'].map(function (c) { return { key: c, metin: CESNI[c].ad }; }), hedef,
      { dinle: kulakDinle([{ olaylar: ol }], {}), alt: 'Önce Rast dörtlüsü, sonra Neva perdesinden yeni bir cins' });
    const la = kulakHz(rkKoma('La4'), 0);
    const sist = { a: { ad: '53 koma (AEU)', c: [0, 5, 13, 22].map(function (k) { return 1200 * k / 53; }) }, b: { ad: '24 çeyrek ton', c: [0, 150, 300, 500] }, c: { ad: '12 eşit yarım ses', c: [0, 100, 300, 500] } };
    const sira = karistir(['a', 'b', 'c']);
    const q3 = rkSecim('🎚️ Aynı Uşşak üç ses sisteminde çalıyor. Hangi çalım 53 komalı?', sira.map(function (k, i) { return { key: k, metin: (i + 1) + '. çalım' }; }), 'a',
      { sirali: true, dinle: rkDinle(sira.map(function (k, i) { return { etiket: (i + 1) + '.', olaylar: sist[k].c.map(function (c, j) { return { hz: la * Math.pow(2, c / 1200), t: j * 0.45, d: j === 3 ? 1 : 0.5 }; }) }; })),
        aciklama: sira.map(function (k, i) { return (i + 1) + '. ' + sist[k].ad; }).join('<br>') });
    return { sorular: [q1, q2, q3], etiket: '🌍 Bonjour Maqami modeli', son: function (r) { rkModal(r.dogru + ' / 3 · seri: 1 gün', h('p', null, 'Bu modelde önce duyarsın, adı ve nazariyatı sonra gelir.'), bitti); } };
  },
  // 5. Türk Müziği Usûlleri: usul çalar ile serbest çalışma + dinle-tanı drili
  usulleri: function (bitti) {
    const Q = KATALOG.uret('usul-dinle');
    const cal = rkOzel('🥁 Usul çalar: bir usul seç, tempoyu ayarla, birlikte vur', function (alan) {
      let hiz = 1, secili = Q[0];
      const ad = h('div', { class: 'rkSira' }, '');
      const cipler = h('div', { class: 'rkTuslar' });
      Q.forEach(function (q) {
        const b = h('button', { class: 'rkTus', type: 'button' }, q.dogruMetin);
        b.onclick = function () { secili = q; ad.textContent = q.dogruMetin + ' seçildi'; };
        cipler.appendChild(b);
      });
      const tempo = h('input', { type: 'range', min: '0.6', max: '1.6', step: '0.1', value: '1', class: 'rkTempo', 'aria-label': 'Tempo' });
      tempo.oninput = function () { hiz = +tempo.value; };
      const calB = dugme('▶ Çal', function () { ritimCal({ olaylar: secili.dinle.olaylar, onaltilikSn: function () { return secili.dinle.onaltilikSn / hiz; }, devir: 3 }); }, '');
      const durB = dugme('■ Dur', function () { ritimDur(); }, 'gri');
      const gec = dugme('Alıştırmaya geç →', function () { ritimDur(); cevapla(true, 'Serbest çalışma bitti'); }, 'ikincil');
      alan.appendChild(cipler); alan.appendChild(ad);
      alan.appendChild(h('label', { class: 'rkSatir' }, 'Tempo ', tempo));
      alan.appendChild(h('div', { class: 'rkSatir' }, calB, durB, gec));
    });
    return { sorular: [cal].concat(Q.slice(0, 3)), etiket: '🥁 Usûlleri modeli', son: function (r) { bitti(r); } };
  },
  // 6. Herkes İçin Müzik: kilitli müfredat; ezgi tekrarı, ses ayırt etme, derece duyma
  herkes: function (bitti) {
    const ez = rastgele([[0, 2, 4], [4, 2, 0], [0, 4, 7], [7, 4, 2], [0, 2, 0]]);
    const ad = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], Y = [0, 2, 4, 5, 7, 9, 11];
    const q1 = rkOzel('🎤 Ezgi tekrarı: dinle, sonra aynı ezgiyi çal', function (alan) {
      alan.appendChild(kulakDugmeler(rkDinle([{ olaylar: rkBatiOlay(ez, 0.55) }]), true));
      alan.appendChild(h('p', { class: 'kucukNot' }, 'Asıl uygulamada mikrofonla söylersin. Paylaşılan sayfada mikrofon açılamadığı için burada tuşlarla cevap verilir.'));
      rkTusSirasi(alan, Y.map(function (y, i) { return { ad: ad[i], y: y, hz: RK_HZ(y) }; }), ez.length, function (L) {
        const ok = L.map(function (t) { return t.y; }).join() === ez.join();
        cevapla(ok, ok ? 'Ezgiyi doğru tekrarladın' : 'Doğrusu: ' + ez.map(function (y) { return ad[Y.indexOf(y)]; }).join(' · '));
      });
    });
    const a = rastgele([[0, 4], [7, 4], [2, 9], [5, 0]]);
    const q2 = rkSecim('🔊 Ses ayırt etme: hangisi daha tiz?', [{ key: 0, metin: '1. ses' }, { key: 1, metin: '2. ses' }], a[0] > a[1] ? 0 : 1,
      { sirali: true, dinle: rkDinle([{ etiket: '1.', olaylar: rkBatiOlay([a[0]]) }, { etiket: '2.', olaylar: rkBatiOlay([a[1]]) }]) });
    const d = rastgele([2, 3, 4, 5, 6]);
    const q3 = rkSecim('🎼 Derece duyma: kadanstan sonra çalan ses kaçıncı derece?', [1, 2, 3, 4, 5, 6, 7].map(function (x) { return { key: x, metin: x + '.' }; }), d,
      { dinle: rkDinle([{ olaylar: rkBatiOlay([0, 4, 7, 12], 0.3).concat([{ hz: RK_HZ(Y[d - 1]), t: 1.9, d: 1.2 }]) }]), aciklama: d + '. derece = ' + ad[d - 1] });
    return { sorular: [q1, q2, q3], etiket: '🔒 Ders 12 / 950', son: function (r) {
      rkModal('Veli paneli: bu hafta', h('div', null, rkCubuk('Ezgi tekrarı', 72), rkCubuk('Ses ayırt etme', 90), rkCubuk('Derece duyma', 55), h('p', null, 'Bu dersi bitirince Ders 13 açılır. Öğretmen ve veli ilerlemeyi panelden izler.')), bitti);
    } };
  },
  // 7. Konservatuvara Hazırlık: sınav simülasyonu, karar ve dizi ipucu
  konservatuvar: function (bitti) {
    const L = [];
    karistir(RK_MAKAM5).slice(0, 3).forEach(function (id) {
      const p = rkSeyirParca(id), m = MAKAM[id];
      L.push(rkSecim('🏛️ Yetenek sınavı: seyri dinle, makamı seç', rkMakamSecenek(RK_MAKAM5), id, {
        dinle: kulakDinle([{ etiket: 'Seyir', olaylar: p.olaylar }, { etiket: 'Yavaş', olaylar: p.yavas }, { etiket: 'Diziyi çal', olaylar: kulakDiziOlay(kMakamKomalar(m), 'ci', 0.38) }], { karar: komaOf(m.dizi[0]), kararAd: 'Karar sesi' }),
        alt: 'Zorluk: orta · 5 makam', aciklama: m.ad + ' · ' + (MAKAM_SEYIR[id] || '') + ' seyir' }));
    });
    return { sorular: L, etiket: '🏛️ Sınav simülasyonu', son: function (r) { rkModal('Sınav puanı: ' + Math.round(r.dogru / 3 * 100), h('p', null, 'Gerçek sınavdaki gibi: seyir çalınır, aday makamı söyler.'), bitti); } };
  },
  // 8. muzikogretmeni.net: notaların yerini bul, 60 saniye
  muzikogretmeni: function (bitti) {
    const q = rkOzel('⏱️ Notaların yerini bul: 60 saniyede kaç nota?', function (alan) {
      const tum = ['Do4', 'Re4', 'Mi4', 'Fa4', 'Sol4', 'La4', 'Si4', 'Do5'];
      let acik = 3, skor = 0, seri = 0, enSeri = 0, kalan = 60, hedef = null, zaman = null;
      const ust = h('div', { class: 'rkSkor' });
      const porte = h('div', { class: 'rkPorte' });
      const tuslar = h('div', { class: 'rkTuslar' });
      const yaz = function () { ust.textContent = '⏱ ' + kalan + ' sn · Skor ' + skor + ' · Seri ' + seri + ' · ' + acik + ' nota açık'; };
      const yeni = function () {
        hedef = rastgele(tum.slice(0, acik));
        bosalt(porte).appendChild(porteSVG({ notalar: [notaOku(hedef)], enAz: 200 }));
      };
      ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].forEach(function (a) {
        const b = h('button', { class: 'rkTus', type: 'button' }, a);
        b.onclick = function () {
          if (!zaman) return;
          if (hedef.replace(/\d/, '') === a) { skor++; seri++; enSeri = Math.max(enSeri, seri); if (skor % 4 === 0 && acik < tum.length) acik++; b.classList.add('dogru'); }
          else { seri = 0; b.classList.add('yanlis'); }
          setTimeout(function () { b.classList.remove('dogru', 'yanlis'); }, 250);
          yeni(); yaz();
        };
        tuslar.appendChild(b);
      });
      const basla = dugme('▶ Başla', function () {
        basla.remove(); yeni(); yaz();
        zaman = setInterval(function () { kalan--; yaz(); if (kalan <= 0) { clearInterval(zaman); zaman = null; cevapla(true, 'Süre bitti · Skor ' + skor + ' · En uzun seri ' + enSeri); } }, 1000);
      });
      const bitir = dugme('Bitir', function () { if (zaman) { clearInterval(zaman); zaman = null; } cevapla(true, 'Skor ' + skor + ' · En uzun seri ' + enSeri); }, 'gri');
      yaz();
      alan.appendChild(ust); alan.appendChild(porte); alan.appendChild(tuslar); alan.appendChild(h('div', { class: 'rkSatir' }, basla, bitir));
    });
    return { sorular: [q], etiket: '🏫 Sınıf yarışması', son: function (r) { bitti(r); } };
  },
  // 9. musictheory.net: adım adım animasyonlu ders, ardından alıştırma
  musictheory: function (bitti) {
    const N = ['Do4', 'Re4', 'Mi4', 'Fa4', 'Sol4', 'La4', 'Si4', 'Do5'], E = ['', 'T', 'T', 'Y', 'T', 'T', 'T', 'Y'];
    const kart = function (n, metin) { return { baslik: 'Majör dizi · adım ' + n, metin: metin, cizim: function () { return porteSVG({ notalar: N.slice(0, n + 1).map(function (x) { return notaOku(x); }), etiketler: E.slice(0, n + 1), aralik: 34 }); } }; };
    return { ders: { baslik: '📘 Majör dizi', kartlar: [
      kart(0, 'Her adımda ekranda yalnız bir şey değişir. Do ile başlıyoruz.'), kart(2, 'Do\'dan Re\'ye, Re\'den Mi\'ye: iki <b>tam</b> ses (T).'), kart(3, 'Mi\'den Fa\'ya: <b>yarım</b> ses (Y). Klavyede aralarında siyah tuş yok.'),
      kart(7, 'Sonra üç tam ses ve bir yarım ses: <b>T T Y T T T Y</b>. Her majör dizi bu kalıpla kurulur.')] },
      sorular: [
        rkSecim('Majör dizinin kalıbı hangisi?', [{ key: 'a', metin: 'T T Y T T T Y' }, { key: 'b', metin: 'T Y T T Y T T' }, { key: 'c', metin: 'T T T Y T T Y' }], 'a'),
        rkSecim('Do majörde 7. ile 8. ses arası?', [{ key: 'y', metin: 'Yarım ses' }, { key: 't', metin: 'Tam ses' }], 'y', { soru: { metin: 'Do majörde 7. ile 8. ses arası?', porte: { notalar: [notaOku('Si4'), notaOku('Do5')] } } }),
        rkSecim('Porte üzerindeki 3. ses hangisi?', [{ key: 'mi', metin: 'Mi' }, { key: 'fa', metin: 'Fa' }, { key: 're', metin: 'Re' }], 'mi', { soru: { metin: 'Porte üzerindeki 3. ses hangisi?', porte: { notalar: N.slice(0, 5).map(function (x) { return notaOku(x); }) } } })],
      etiket: '🖥️ musictheory.net modeli', son: function (r) { bitti(r); } };
  },
  // 10. Musicca: kısa ders + ayarlanabilir, sınırsız alıştırma
  musicca: function (bitti) {
    const A = [[2, 'Büyük ikili'], [3, 'Küçük üçlü'], [4, 'Büyük üçlü'], [5, 'Tam dörtlü'], [7, 'Tam beşli'], [12, 'Oktav']];
    const secili = { 3: true, 4: true, 7: true };
    const ayar = rkOzel('⚙️ Alıştırmayı ayarla: hangi aralıklar gelsin?', function (alan) {
      const kap = h('div', { class: 'rkTuslar' });
      A.forEach(function (a) {
        const b = h('button', { class: 'rkTus' + (secili[a[0]] ? ' secili' : ''), type: 'button' }, a[1]);
        b.onclick = function () { secili[a[0]] = !secili[a[0]]; b.classList.toggle('secili'); };
        kap.appendChild(b);
      });
      alan.appendChild(kap);
      alan.appendChild(h('div', { class: 'rkSatir' }, dugme('Alıştırmayı başlat →', function () {
        const S = A.filter(function (a) { return secili[a[0]]; });
        if (S.length < 2) { toast('En az iki aralık seç'); return; }
        for (let i = 0; i < 5; i++) {
          const a = rastgele(S), bas = rastgele([0, 2, 5, 7]);
          TUR.sorular.push(rkSecim('🎹 Klavyede işaretli aralık hangisi?', S.map(function (x) { return { key: x[1], metin: x[1] }; }), a[1],
            { soru: { metin: '🎹 Klavyede işaretli aralık hangisi?', svg: (function (b0, aa) { return function () { return klavye({ bas: 0, son: 24, sabit: true, verilen: [{ y: b0, sinif: 'dogru' }, { y: b0 + aa, sinif: 'dogru' }] }).el; }; })(bas, a[0]) },
              dinle: rkDinle([{ olaylar: rkBatiOlay([bas, bas + a[0]], 0.6) }]) }));
        }
        cevapla(true, 'Ayar kaydedildi · ' + S.length + ' aralık');
      })));
    });
    return { sorular: [ayar], etiket: '∞ Musicca modeli', son: function (r) { rkModal(r.dogru - 1 + ' / ' + (r.toplam - 1) + ' doğru', h('p', null, 'Musicca\'da alıştırma bitmez: istediğin kadar devam edersin.'), bitti); } };
  },
  // 11. Duolingo Music: ekrandaki tuşlarla ritimle çal
  duolingo: function (bitti) {
    const ad = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La'], Y = [0, 2, 4, 5, 7, 9];
    const q1 = rkSecim('🟩 Eşleştir: bu nota hangi tuş?', ad.slice(0, 4).map(function (a) { return { key: a, metin: a }; }), 'Mi', { soru: { metin: '🟩 Eşleştir: bu nota hangi tuş?', porte: { notalar: [notaOku('Mi4')] } } });
    const melodi = [0, 0, 4, 4, 5, 5, 4];   // Do Do Sol Sol La La Sol (indeks: ad dizisi)
    const q2 = rkOzel('🎵 Zamanında çal: notalar çizgiye gelince tuşa bas', function (alan) {
      const ARA = 650, W = 300;
      const pist = h('div', { class: 'rkPist' }, h('div', { class: 'rkCizgi' }));
      const notaEl = melodi.map(function (n) { const e = h('div', { class: 'rkNota', style: 'left:' + (n * 16 + 2) + '%' }, ad[n]); pist.appendChild(e); return e; });
      const bilgi = h('div', { class: 'rkSira' }, 'Başla\'ya bas: 4 tık sayılır, sonra notalar akar');
      const tuslar = h('div', { class: 'rkTuslar' });
      let t0 = null, vurulan = [], sonuc = [], raf = null;
      ad.forEach(function (a, i) {
        const b = h('button', { class: 'rkTus', type: 'button' }, a);
        b.onclick = function () {
          kulakCal([{ hz: RK_HZ(Y[i]), t: 0, d: 0.5 }], {});
          if (t0 === null) return;
          const now = performance.now() - t0;
          let en = -1, fark = 1e9;
          melodi.forEach(function (n, j) { if (n === i && !vurulan[j]) { const f = now - j * ARA; if (Math.abs(f) < Math.abs(fark)) { fark = f; en = j; } } });
          if (en >= 0 && Math.abs(fark) < 330) { vurulan[en] = true; sonuc[en] = fark; notaEl[en].classList.add(Math.abs(fark) < 120 ? 'tam' : 'yakin'); bilgi.textContent = Math.abs(fark) < 120 ? 'Tam zamanında!' : (fark < 0 ? 'Biraz erken' : 'Biraz geç') + ' (' + Math.round(Math.abs(fark)) + ' ms)'; }
          else bilgi.textContent = 'Kaçtı';
        };
        tuslar.appendChild(b);
      });
      const ciz = function () {
        const now = performance.now() - t0;
        notaEl.forEach(function (e, j) { const y = 85 - (j * ARA - now) / ARA * 22; e.style.top = y + '%'; e.style.opacity = y < -10 || y > 110 ? 0 : 1; });
        if (now < melodi.length * ARA + 500) raf = requestAnimationFrame(ciz);
        else {
          const tam = sonuc.filter(function (f) { return f != null; }).length;
          cevapla(tam >= 5, tam + ' / ' + melodi.length + ' nota zamanında', null, 'Ortalama sapma: ' + (tam ? Math.round(sonuc.filter(function (f) { return f != null; }).reduce(function (s, f) { return s + Math.abs(f); }, 0) / tam) : '-') + ' ms');
        }
      };
      const basla = dugme('▶ Başla', function () {
        basla.remove();
        kulakCal([0, 1, 2, 3].map(function (i) { return { tik: true, t: i * ARA / 1000, d: 0.1 }; }), {});
        t0 = performance.now() + 4 * ARA;
        raf = requestAnimationFrame(ciz);
      });
      alan.appendChild(pist); alan.appendChild(bilgi); alan.appendChild(tuslar); alan.appendChild(h('div', { class: 'rkSatir' }, basla));
    });
    return { sorular: [q1, q2], etiket: '🦉 Duolingo Music modeli', son: function (r) { rkModal('🔥 Seri: 1 gün · +' + (r.dogru * 10) + ' XP', h('p', null, 'Ders 5 dakika sürer; her derste bir şarkıyı çalarak bitirirsin.'), bitti); } };
  },
  // 12. Earonman: aralık kulağı + eşzamansız düello + haftalık lig
  earonman: function (bitti) {
    const A = [[3, 'Küçük üçlü'], [4, 'Büyük üçlü'], [5, 'Tam dörtlü'], [7, 'Tam beşli'], [12, 'Oktav']];
    const D = { sen: 0, rakip: 0 };
    const L = [];
    for (let i = 0; i < 5; i++) {
      const a = rastgele(A), bas = rastgele([0, 2, 5]);
      const q = rkSecim('⚔️ Düello ' + (i + 1) + '/5 · bu aralık hangisi?', A.map(function (x) { return { key: x[1], metin: x[1] }; }), a[1], { dinle: rkDinle([{ olaylar: rkBatiOlay([bas, bas + a[0]], 0.6) }]) });
      q.geriEk = function (qq, dogru) {
        if (dogru && dogru !== 'yarim') D.sen++;
        const bildi = Math.random() < 0.7;
        if (bildi) D.rakip++;
        TUR.etiket = '⚔️ Sen ' + D.sen + ' – ' + D.rakip + ' Ece';
        kalpYaz();
        return h('p', { class: 'kucukNot' }, 'Ece bu soruyu ' + (bildi ? 'bildi' : 'bilemedi') + ' (dün çözdü; eşzamansız düello)');
      };
      L.push(q);
    }
    return { sorular: L, etiket: '⚔️ Sen 0 – 0 Ece', son: function (r) {
      const tablo = [['Deniz', 41], ['Sen', D.sen * 8 + 18], ['Ece', D.rakip * 8 + 18], ['Mert', 30], ['Ada', 22]].sort(function (a, b) { return b[1] - a[1]; });
      rkModal(D.sen > D.rakip ? 'Düelloyu kazandın' : D.sen === D.rakip ? 'Berabere' : 'Ece kazandı', h('div', null,
        h('p', null, 'Haftalık lig (ilk 2 üst lige çıkar):'),
        tablo.map(function (x, i) { return h('div', { class: 'rkLig' + (x[0] === 'Sen' ? ' sen' : '') }, (i + 1) + '. ' + x[0], h('b', null, x[1] + ' puan')); })), bitti);
    } };
  }
};

function RAKIP_BASLAT(kod, bittiModali) {
  const f = RAKIP_MODEL[kod];
  if (!f) { toast('Bu model bulunamadı'); return; }
  if (typeof kulakHazirla === 'function') kulakHazirla();
  const yeniden = function () { RAKIP_BASLAT(kod, bittiModali); };
  const M = f(yeniden);
  const tur = function () {
    turBaslat({ tip: 'deneme', sorular: M.sorular, kalp: 0, joker: false, kayit: false, ipucuAcik: true, etiket: M.etiket, yanlislar: [],
      bitince: function (r) { if (M.son) M.son(r); else bittiModali(r, yeniden); } });
  };
  if (M.ders) dersGoster(M.ders.baslik, M.ders.kartlar, tur, 'Sınava geç →', true);
  else tur();
}
