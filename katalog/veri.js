// Katalog verisi. g: Gardner [sözel, mantıksal, görsel, bedensel, müziksel, kişilerarası, içsel, doğacı] 0–3
// s: Sternberg [analitik, yaratıcı, pratik] 0–3. y: karşılanan yöntem ilkeleri ("D1" tam, "D1." yarım)
var ILKE = {
  D: { ad: 'Dalcroze', i: { D1: 'Müziği bedenle, hareketle yaşamak', D2: 'Önce dinlemek, sonra adlandırmak', D3: 'Doğaçlama', D4: 'İç işitme ve solfej' } },
  K: { ad: 'Kodály', i: { K1: 'Söyleyerek öğrenmek', K2: 'Sembol araçları (hece, el işareti, göreli ad) ve okur-yazarlık', K3: 'Kendi kültürünün müziğiyle başlamak', K4: 'Hazırla, bilinçlendir, pekiştir sırası' } },
  O: { ad: 'Orff', i: { O1: 'Çalarak, beden perküsyonuyla üretmek', O2: 'Taklit (yankı)', O3: 'Keşfetmek ve yaratmak', O4: 'Topluluk içinde öğrenmek' } },
  S: { ad: 'Suzuki', i: { S1: 'Örnek dinleyerek öğrenmek', S2: 'Taklit edip tekrar etmek', S3: 'Bildiğini koruyarak sürekli tekrar', S4: 'Okumadan önce duymak ve çalmak' } },
  G: { ad: 'Gordon', i: { G1: 'İç işitme (odiyasyon)', G2: 'Kalıplarla öğrenmek', G3: 'Önce kulakla ayırt etmek, sonra sembol', G4: 'Tonal bağlam (karar, güçlü)' } },
  M: { ad: 'Meşk', i: { M1: 'Gerçek icradan, eserden öğrenmek', M2: 'Usulle birlikte çalışmak', M3: 'Tekrar ve ezber', M4: 'Hatanın anında düzeltilmesi' } },
  C: { ad: 'Konservatuvar', i: { C1: 'Nota okuma ve yazma', C2: 'Kural ve hesap (nazariyat)', C3: 'Terim ve bilgi', C4: 'Sınav ve puanla ölçme' } }
};
var ZEKA = ['Sözel', 'Mantıksal', 'Görsel', 'Bedensel', 'Müziksel', 'Kişilerarası', 'İçsel', 'Doğacı'];
var STERN = ['Analitik', 'Yaratıcı', 'Pratik'];
var GRUP = ['Görsel tanıma', 'Bilgi ve akıl yürütme', 'Kurma ve yazma', 'Kulak', 'Ritim ve usul', 'Dikte', 'Öğretim modelleri', 'Araçlar'];
// [kod, grup, ad, nerede, yoldaki soru sayısı, öğrenci ne yapar, kısa özet, g, s, y]
var TIPLER = [
 ['porte-ad', 0, 'Porteden ada', 'Perde, Batı, Dörtlü-Beşli, Makam', 450, 'Portedeki notaya bakar, perde adını seçer.', 'Temel okuma sorusu. Yanlış cevapta o perdenin merdiven kartı açılır.', '11301001', '201', 'C1 K2. M4.'],
 ['ad-porte', 0, 'Addan porteye', 'Perde, Batı, Göçürme, Makam', 204, 'Perde adını okur, doğru yazılmış porteyi seçer.', 'Okumanın ters yönü: addan yazıma. Benzer yazımlar çeldirici olarak gelir.', '21301001', '201', 'C1 K2. M4.'],
 ['oktav', 0, 'Porteden porteye', 'Perde, Batı', 69, 'Bir perdenin oktav kardeşini ya da komşusunu porteden seçer.', 'Porte üzerinde yer ve yön ilişkisini çalıştırır.', '02301001', '200', 'C1 C2.'],
 ['isaret', 0, 'İşaret ve aralık', 'Koma', 59, 'Değiştirme işaretini görüp aralığın adını, ya da adı görüp işareti seçer.', 'AEU işaretleriyle aralık adlarını eşleyen sembol okur-yazarlığı.', '21300001', '200', 'C1. C2 C3 K2.'],
 ['sema', 0, 'Şemadan oku', 'Koma, Usul, Makam, Ahenk, Batı', 198, 'Aralık şemasını, usul kalıbını ya da tartım çizimini okuyup adlandırır.', 'Bilgiyi görsel bir modelden okutur; mantık ve görsellik birlikte çalışır.', '13300001', '201', 'C2 C3. K2.'],
 ['kimlik', 0, 'Kimlik kartı', 'Makam', 71, 'Makamın parçalarını (beşli, dörtlü, durak) görüp makamı bulur.', 'Parçadan bütüne çözümleme: makamı ezberden çok yapısıyla tanıtır.', '13200002', '300', 'C2 C3.'],
 ['seyir-cizgi', 0, 'Seyir çizgisi', 'Makam', 17, 'Ezginin çizgisine bakar; seyir türünü, güçlünün ve kararın yerini bulur.', 'Seyri gözle izletir: ezgi karardan mı çıkar, tizden mi iner?', '12301000', '300', 'C2 G4. C3.'],
 ['bilgi', 1, 'Kavram ve değer', 'Bütün dallar', 349, 'Bir kavramın değerini, adını ya da harfini seçer.', 'En yaygın bilgi sorusu. Terimler sözlükteki açıklamalara bağlı.', '31000000', '200', 'C3 C2.'],
 ['dogru-yanlis', 1, 'Doğru mu, yanlış mı?', 'Koma, Usul, Makam', 6, 'Bir cümlenin doğru olup olmadığına karar verir.', 'Hızlı yargı sorusu; yaygın yanılgıları açığa çıkarır.', '32000010', '200', 'C3'],
 ['ben-kimim', 1, 'Ben kimim?', 'Makam, Göçürme', 23, 'İpuçlarını tek tek açarak makamı bulur.', 'Az ipucuyla bulmak daha değerli. Çıkarım yapmayı öğretir.', '33100011', '310', 'C3 C2.'],
 ['sinif', 1, 'Sınıflandır ve eşleştir', 'Koma, Perde, Usul, Dörtlü-Beşli, Makam, Batı', 57, 'Öğeleri kutulara ayırır ya da birbiriyle eşleştirir.', 'Benzerlik ve farkı aynı anda gösterir. Doğacı zekânın sınıflama yanına en çok bu dokunur.', '22200003', '300', 'C2 C3.'],
 ['hata-bul', 1, 'Hatayı bul, farkı bul', 'Koma, Perde, Usul, Dörtlü-Beşli, Makam', 57, 'Yanlış yazımı, yanlış heceyi, tablodaki hatalı satırı ya da iki makamın farkını bulur.', 'Kuralı tersinden sınar: öğrenci "neden yanlış?" diye düşünür.', '23200002', '300', 'C2 C1.'],
 ['ayirt', 1, 'Karıştırılan çiftler', 'Perde', 10, 'Sık karıştırılan iki perdeyi birbirinden ayırır.', 'Zor çiftleri bilerek yan yana koyan hedefli ayrım çalışması.', '11300002', '200', 'C1'],
 ['seyir-sirala', 1, 'Seyri sırala', 'Makam', 46, 'Makamın seyir adımlarını doğru sıraya dizer.', 'Seyrin mantığını (başlangıç, asma karar, karar) sıralatarak öğretir.', '22201000', '300', 'C2 C3 G4.'],
 ['hesapla', 1, 'Hesapla', 'Ahenk', 8, 'Bir ahenkte perdenin hangi sesten duyulacağını hesaplar; şıklardan seçer ya da klavyede dokunur.', 'Nısfiye ve ahenk ilişkisini hesapla kurar.', '13100000', '201', 'C2'],
 ['porteye-yaz', 2, 'Porteye yaz', 'Perde, Batı', 26, 'Perdeyi porte üzerinde doğru çizgiye ya da araya koyar.', 'Seçmek yerine üretmek: tanımaktan hatırlamaya geçer.', '11310000', '201', 'C1 K2.'],
 ['porteye-kur', 2, 'İşaretiyle porteye kur', 'Perde, Koma, Dörtlü-Beşli, Makam, Batı', 240, 'Notayı ve değiştirme işaretini paletten seçip porteye kurar.', 'Perdenin yazımını parça parça kurdurur.', '12310000', '201', 'C1 C2. K2.'],
 ['gocur-kur', 2, 'Göçür ve porteye kur', 'Göçürme, Makam', 85, 'Aralık formülüyle dörtlüyü başka perdeye taşır ve porteye yazar.', 'Seyir\'e özgü soru: kuralı yeni duruma uygulatır. Rakiplerde karşılığı yok.', '13200000', '312', 'C2 C1'],
 ['dogru-yazim', 2, 'Doğru yazım hangisi?', 'Göçürme', 30, 'Göçürülmüş dörtlünün doğru yazıldığı porteyi seçer.', 'Göçürme hesabının seçmeli biçimi.', '13200000', '300', 'C2 C1.'],
 ['dizi-kur', 2, 'Diz ve kur', 'Makam, Dörtlü-Beşli, Ahenk', 82, 'Makam dizisini ya da dörtlünün aralıklarını sırayla dizer; bazı sorularda çeşnilerin yerini de seçer.', 'Yapıyı adım adım kurdurur. İstenirse sesine bakılabilir.', '12201000', '301', 'C2 K4.'],
 ['porte-dokun', 2, 'Porteye dokun', 'Makam, Dörtlü-Beşli, Göçürme, Batı', 73, 'Porte üzerinde karara, güçlüye, yedene, akorun köküne ya da geçkiyi haber veren notaya dokunur.', 'Durakları dizinin içinde, yerinde gösterir.', '02301000', '200', 'C1 G4.'],
 ['klavye', 2, 'Klavyede bul', 'Batı, Ahenk', 40, 'Bir tonun ya da ahengin sesini klavyede bulur.', 'Çalgı yüzeyinde yer bulmak: görsel-uzamsal, biraz da bedensel.', '02310000', '201', 'C1. C2.'],
 ['donanim', 2, 'Donanımı porteye yaz', 'Batı', 16, 'Tonun diyez ya da bemollerini sırasıyla porteye yazar.', 'Kuralı (işaretlerin sırası) ve yazımı birlikte ister.', '12300000', '200', 'C1 C2'],
 ['cember', 2, 'Beşliler çemberi', 'Batı', 10, 'Çember üzerinde dominant ve alt dominant tonlara dokunur.', 'Tonlar arası ilişkiyi bir harita gibi gösterir.', '02300000', '300', 'C2'],
 ['cetvel-goster', 2, 'Cetvelde göster', 'Koma', 27, 'Aralığın bittiği kutuya dokunur; işaret sorusunda notanın tize mi peste mi, kaç koma gittiğini gösterir.', 'Koma sayısını yazıyla değil yer ve uzunlukla öğretir. Yanlışta iki aralığın kartı yan yana açılır.', '12310000', '200', 'C2 K2. M4.'],
 ['ney-dokun', 2, 'Doğru neye dokun', 'Ahenk', 22, 'Kısadan uzuna dizili neylerden adı ya da Rast sesi verilene dokunur.', 'Ahengin adını ney boyuna ve pestliğe bağlar. Cevaptan sonra bütün neylerin adı görünür.', '11310000', '200', 'C2 C3 K3.'],
 ['secenekli-dinle', 3, 'Görsel soru, isteğe bağlı dinleme', 'Dörtlü-Beşli, Göçürme, Makam', 350, 'Görsel bir soruyu çözer; isterse seçeneklerin sesini dinler.', 'Görmeyi duymaya bağlar. Dikte sayılmasın diye ses zorunlu değil.', '11302000', '200', 'C1 C2. S1. G3.'],
 ['dinle-tanis', 3, 'Dinleyerek tanış', 'Dörtlü-Beşli', 30, 'Sesi dinler; portesini ya da adını seçer, yönünü söyler.', 'Kulak önce: yeni çeşniyle önce sesiyle tanıştırır, adını sonra verir.', '00203001', '201', 'G3 G4. S1 D2.'],
 ['kulak-tani', 3, 'Kulaktan tanı', 'Dörtlü-Beşli, Göçürme', 23, 'Çalan dörtlüyü ya da beşliyi adından tanır.', 'Aralık kalıbını kulakla tanımak; göçürülmüş hali de sorulur.', '01003001', '200', 'G1. G2 G3 G4. S1'],
 ['ayni-farkli', 3, 'Aynı mı, farklı olan hangisi?', 'Dörtlü-Beşli, Göçürme', 23, 'İki ya da üç çalımı karşılaştırır.', 'Ad vermeden önce ayırt etme: Gordon\'un ilk basamağı.', '01003002', '200', 'G2 G3 S1 D2.'],
 ['iste', 3, 'İsteneni bul', 'Dörtlü-Beşli', 12, 'Sırayla çalan çalımlardan istenen dörtlüyü bulur.', 'Adı verilen kalıbı içten duyup aramak iç işitme ister.', '01003001', '200', 'G1 G2 G3. S1'],
 ['hangi-ses', 3, 'Değişen ya da eksik ses', 'Dörtlü-Beşli', 22, 'Hangi sesin değiştiğini, eksik perdeyi ya da porte hatasını bulur.', 'Tek bir sesin farkına odaklanır; perde adını sesle bağlar.', '02103000', '300', 'G1 G3 G4. C1.'],
 ['ince', 3, 'İnce ayrım: 1 koma', 'Dörtlü-Beşli', 8, 'Yalnız 1 koma farklı iki dörtlüyü ayırır.', 'En zor kulak sorusu; yolda yalnız bir seviyede gelir.', '00003001', '200', 'G3 G4. S1'],
 ['makam-kulak', 3, 'Diziden ve seyirden makam', 'Makam, Göçürme', 56, 'Makam dizisini ya da gerçek bir eserden alınmış cümleyi dinleyip makamı bulur.', 'SymbTr derlemindeki eserlerden cümlelerle gerçek repertuvarı dinletir.', '01003002', '211', 'G2 G4 M1. S1'],
 ['usul-vur', 4, 'Usulü vur', 'Usul, Batı', 87, 'Usulü ya da tartımı ekrandaki tuşlarla zamanında vurur.', 'Seyir\'de bedeni kullanan tek soru tipi; zamanlama ölçülür.', '00133000', '102', 'D1 O1 M2 S2.'],
 ['usul-dinle', 4, 'Dinle, usulü bul', 'Usul, Dikte', 74, 'Çalan usulü dinleyip adını, hecelerini ya da notasını seçer.', 'Düm-tek kalıbını kulakla tanımak.', '00003001', '200', 'G2 G3 M2.'],
 ['usul-gor', 4, 'Gör, dinle, say', 'Usul', 144, 'Usul kalıbını görüp adını, zamanını, mertebesini ya da hecelerini bulur.', 'Görsel kalıp, ses ve sayıyı bir araya getirir.', '22202000', '200', 'C2 C3 M2. K2.'],
 ['tartim-dinle', 4, 'Dinle, tartımı seç', 'Batı', 116, 'Duyduğu ritmi yazılı seçenekler arasından bulur.', 'Duyulanı yazıya bağlayan ilk dikte adımı.', '01203000', '200', 'G3 C1. K2.'],
 ['ritim-hata', 4, 'Hatayı bul (ritim)', 'Batı', 30, 'Yazılı ritimle çalınan ritim arasındaki farkı bulur.', 'Okuduğunu duyduğuyla karşılaştırtır.', '02203000', '300', 'G3 C1'],
 ['sure-say', 4, 'Süreleri say', 'Batı', 40, 'Ölçüyü tamamlayan kalıbı dinlemeden, süreleri sayarak seçer.', 'Dikteden önce ölçü hesabını sağlamlaştırır; ses yok, yalnız yazı var.', '03201000', '200', 'C2 C1. K2.'],
 ['ezgi-dikte', 5, 'Ezgi diktesi', 'Dikte, Batı', 104, 'Duyduğu 2–4 notalık ezgiyi porteye yazar.', 'Duymak, akılda tutmak, yazmak: solfej-dikte geleneği.', '01203000', '201', 'G1 G3 G4 C1 K2.'],
 ['eksik-dikte', 5, 'Eksik notayı yaz', 'Dikte, Batı', 65, 'Ezgide boş bırakılan notayı duyup yazar.', 'Yükü azaltılmış dikte: tek notaya odaklanır.', '01203000', '200', 'G1. G3 G4 C1'],
 ['hangisi-dikte', 5, 'Hangisini duydun?', 'Dikte, Batı', 115, 'Duyduğu ezgiyi seçenek porteler arasından seçer.', 'Diktenin seçmeli ön basamağı.', '00203000', '200', 'G3 G4. C1.'],
 ['tartim-dikte', 5, 'Tartım ve usul diktesi', 'Dikte, Batı', 96, 'Duyduğu ritmin sürelerini yazar ya da kalıpları dizer.', 'Ritmi yazıya geçirir; Türk müziğinde usul bağlamıyla verilir.', '01203000', '201', 'G3 C1 M2.'],
 ['m-ders', 6, 'Öğren kartları', 'Öğren sekmesi', null, 'Kart kart ilerleyen kısa bir ders okur; araya puansız mini sorular girer.', 'Anlatım ve hemen deneme: oku, sonra sına.', '21200010', '200', 'C3 C2. K4.'],
 ['m-hata-karti', 6, 'Yanlışta öğretici kart', 'Perde ve Koma soruları', null, 'Yanlış cevaptan sonra ilgili perde merdiveni ya da aralık kartı açılır.', 'Hatayı açıklamaya çeviren anında geri bildirim.', '12200010', '200', 'M4 C2.'],
 ['m-tekrar', 6, 'Tekrar', 'Tekrar sekmesi', null, 'Yanlış yapılan ya da unutulmaya yakın öğeler kutularına göre geri gelir.', 'Aralıklı tekrar (Leitner): yanlışlar aynı gün döner.', '11101020', '102', 'S3 M3.'],
 ['m-sonsuz', 6, 'Sonsuz Meşk', 'Her dalın sonu', null, 'Bitmeyen karışık sorular çözer; doğru bildikçe zorlaşır, üç kalp bitince biter.', 'Zorluğu uyarlanan tekrar ve rekor: meydan okuma modu.', '11202020', '202', 'S3 M3 C4.'],
 ['m-kulak-araci', 7, 'Kulak eğitimi', 'Öğren → Araçlar', null, 'Aralık, dörtlü-beşli, makam, göçürme ve Batı diktesini kademeli ya da serbest çalışır.', 'Öğrencinin seçtiği alanda kademeli kulak çalışması; 8/10 ile sonraki kademe açılır.', '01103020', '202', 'G1 G2 G3 G4. S1 D2.'],
 ['m-yol', 6, 'Meşk Yolu, yıldız ve ünvan', 'Yol', null, 'Dallar ve ünitelerden oluşan kilitli bir yolda ilerler; yıldız, kalp, joker ve seri toplar.', 'Oyunlaştırılmış sıralı müfredat; kazanılan ünvan hiç kaybedilmez.', '00000020', '001', 'K4 C4'],
 ['m-bati-dikte', 7, 'Batı dikte', 'Öğren → Araçlar', null, 'Duyduğu ezgiyi porteye yazar; Do–Re ile başlayıp oktava, yarım seslere ve iki sesli dikteye uzanan kademelerde ilerler ya da ayarları kendisi seçer.', 'Konservatuvar solfej-dikte dersinin kademeli, kendi hızında çalışılan karşılığı.', '01203010', '201', 'D4 G1 G3 C1 K2. K4.'],
 ['m-perde-ezber', 7, 'Perde ezber', 'Öğren → Araçlar', null, 'Günün 5 perdesini kartlarla görür, kısa bir hız turu yapar; adı yazımla eşleştirir, perdeye kendi çağrışımını yazar, adların kökenini okur.', 'Ezberi tekrar, eşleştirme ve kişisel çağrışımla destekler.', '21200021', '120', 'M3 C3 S3. C1.'],
 ['m-bendir', 7, 'Bendir', 'Öğren → Araçlar', null, 'Bir usul seçer; bendir onu istenen hızda ve mertebede çalar, sayım ve hızlanma seçilebilir. Öğrenci dinler ya da eşlik eder.', 'Usulü kulakta ve bedende oturtmak için bir çalışma eşi.', '01113010', '012', 'M2 S1. O1. D1.'],
 ['m-perde-bul', 7, 'Perde bul', 'Öğren → Araçlar', null, 'Bir perdeye dokunur; perdenin merdiven kartını, yazımını ve kuralını görür.', 'Başvuru aracı: soru sormaz, bilgiyi hızla gösterir.', '12200000', '100', 'C1. C3.'],
 ['m-koma-dairesi', 7, 'Koma dairesi', 'Öğren → Araçlar', null, 'Makam dizilerini çember üzerinde koma aralıklarıyla görür.', 'Başvuru aracı: dizileri tek bir görsel modelde karşılaştırmaya yarar.', '02300001', '200', 'C2. G2.'],
 ['m-makam-karsilastir', 7, 'Makam karşılaştır', 'Öğren → Araçlar', null, 'İki makam seçer; dizileri yan yana görür, farklarını okur.', 'Başvuru aracı: karıştırılan makamları yapısıyla ayırmaya yardım eder.', '13200002', '300', 'C2 C3. G4.'],
 ['m-hizli-bakis', 7, 'Hızlı bakış', 'Öğren → Araçlar', null, 'Koma, perde, makam ve usul tablolarına göz atar.', 'Başvuru aracı: bütün bilgiyi tablolarla bir arada sunar.', '22200001', '100', 'C3 C2.'],
 ['m-sozluk', 7, 'Sözlük', 'Öğren → Araçlar', null, 'Terimleri ve anlamlarını okur; derslerde altı noktalı terime dokununca da açılır.', 'Başvuru aracı: terim bilgisini destekler.', '31000000', '100', 'C3'],
 ['m-formlar', 7, 'Formlar', 'Öğren → Araçlar', null, 'Peşrev, saz semaisi, şarkı ve fasıl gibi formları kart kart okur.', 'Genel kültür dersi; soru sormaz.', '31001000', '101', 'C3 M1.'],
];
// [kod, ad, bağlantı, öğretim modeli, benzetimde ne var, kısa özet, g, s, y]
var RAKIPLER = [
 ['mirasisaz', 'Miras-ı Saz', 'https://mirasisaz.com', 'Dijital meşk ve araç kutusu', 'Gerçek bir eserden cümle dinleyip makamı bulma, sanal çalgıda dörtlü çalma, hızlı kulak testi; doğru cevap açıklamasız gösterilir.', 'Eser arşivi ve çalgı etkileşimiyle müziksel zekâda en güçlü Türk kaynağı; öğrenme yolu kısa.', '22223022', '113', 'M1 M2. M3. S1 S2 O1. G3.'],
 ['ahenk', 'Âhenk', '', 'Önce oku, sonra dinle, sonra sına', 'Rast makamı ders kartları, işitme testi ve başarıya göre çıkan kişisel çalışma programı.', 'Konservatuvar dersi düzeni; başarı yüzdesine göre kişisel program içsel zekâya dokunur.', '30203020', '201', 'C3 C2 C1. S1. G3. K4.'],
 ['arel10', 'Müzik Teorisi (arel10)', 'https://play.google.com/store/search?q=arel10%20m%C3%BCzik%20teorisi&c=apps', 'Soru, cevap, açıklama', 'Gamı dinleyip ekran piyanosunda çalma, melodik ve armonik aralık; her sorudan sonra kural açıklaması ve XP ile ünvan.', 'Batı teorisini klasik giriş sınavı tarzında öğretir; açıklamalı geri bildirimi güçlü.', '23322020', '301', 'C1 C2 C3 C4 O1. M4.'],
 ['bonjour', 'Bonjour Maqami', '', 'Kulak önce', 'Günün cins sorusu, Rast\'tan başka cinse geçki, aynı Uşşak\'ı üç ses sisteminde karşılaştırma.', 'Gordon\'a en yakın rakip: önce kalıbı duy, sonra adlandır.', '00203002', '200', 'G1 G2 G3 G4 S1.'],
 ['usulleri', 'Türk Müziği Usûlleri', 'https://play.google.com/store/apps/details?id=com.atolye.usul_metronom', 'Usul çalar ile meşk tipi çalışma ve dril', 'Usul seç, tempoyu ayarla, birlikte vur; ardından dinleyip usulü bulma.', 'Meşkteki usul çalışmasının dijital hali; kapsamı 75 usul.', '20222020', '102', 'M2 M3 S2 D1.'],
 ['herkes', 'Herkes İçin Müzik', 'https://www.herkesicinmuzik.com/tr', 'Kilitli, sıralı müfredat', 'Ezgi tekrarı (asıl uygulamada mikrofonla), ses ayırt etme, derece duyma ve veli paneli.', 'ABRSM ve MEB düzeninde geniş Batı müfredatı; öğretmen ve veli paneli.', '32303220', '201', 'K1 K2 K4 C1 C4 G3.'],
 ['konservatuvar', 'Konservatuvara Hazırlık', 'https://www.konservatuvarahazirlik.net/p/makam-tanma.html', 'Sınav simülasyonu', 'Seyir dinleyip 5 makamdan birini seçme; karar sesi, yavaş çalma ve diziyi çal ipuçları.', 'Yetenek sınavının birebir provası; oyun ve yol yok.', '00003002', '202', 'C4 G3 G4 M1.'],
 ['muzikogretmeni', 'muzikogretmeni.net', 'https://muzikogretmeni.net/porte-uzerinde-notalarin-yerlerini-bul/', 'Bilgi yarışması', '60 saniyede porteden nota bulma; skor, seri ve 3 notadan oktava açılan seviye.', 'Sınıfta hemen açılabilen yarışma biçimi.', '30202200', '201', 'C3 C1 C4 O4.'],
 ['musictheory', 'musictheory.net', 'https://www.musictheory.net', 'Anlatım ve alıştırma', 'Her adımda tek değişikliğin gösterildiği ders kartları, ardından alıştırma.', 'Sade, adım adım anlatım; oyunlaştırma yok.', '23302000', '300', 'C1 C2 C3 K4.'],
 ['musicca', 'Musicca', 'https://www.musicca.com', 'Kısa ders ve sınırsız alıştırma', 'Alıştırmayı ayarlama (hangi aralıklar), sonra klavyede aralık soruları; alıştırma bitmez.', 'Seyir\'in hedef aldığı model; araç zenginliği ve çok dil desteği.', '22322000', '202', 'C1 C2 O1. G3.'],
 ['duolingo', 'Duolingo Music', 'https://blog.duolingo.com/music-course/', 'Oyunla, çalarak öğrenme', 'Notayı tuşla eşleştirme, notalar çizgiye gelince zamanında çalma; seri ve XP.', 'Bilmek yerine yapmak: her derste müzik üretilir, zamanlama ölçülür.', '00333220', '102', 'S1 S2 S4 O1 D1.'],
 ['earonman', 'Earonman', 'https://www.earonman.com', 'Kulak önce ve rekabet', 'Aralık kulak soruları, eşzamansız düello ve haftalık lig.', 'Sosyal motivasyon ve bol kulak sorusuyla kişilerarası zekâya en çok dokunan kaynak.', '02023330', '202', 'G1 G2 G3 O4 C4.']
];

// Katmanlı model (Cattell-Horn-Carroll) geniş yetenekleri, 0–3. Sıra CHC_AD ile aynı.
var CHC_AD = [
  ['Gf', 'Akışkan akıl yürütme', 'Daha önce görmediği bir problemde kural bulmak, çıkarım yapmak.'],
  ['Gc', 'Kristalize bilgi', 'Öğrenerek biriktirilmiş bilgi, terimler ve kavramlar.'],
  ['Gv', 'Görsel-uzamsal işleme', 'Şekil, konum ve yönü görüp zihinde kullanmak.'],
  ['Ga', 'İşitsel işleme', 'Sesleri ayırt etmek, gruplamak, akılda çözümlemek.'],
  ['Gwm', 'Çalışma belleği', 'Bilgiyi kısa süre akılda tutup üzerinde işlem yapmak.'],
  ['Gl', 'Öğrenip saklama', 'Yeni bilgiyi uzun süreli belleğe yerleştirip geri çağırmak.'],
  ['Gs', 'İşlem hızı', 'Basit işleri hızlı ve hatasız yapmak.'],
  ['Gq', 'Sayısal bilgi', 'Sayılarla ve oranlarla akıl yürütmek.'],
  ['Gp', 'Psikomotor beceri', 'El ve parmakları denetimli, zamanında kullanmak.']
];
var CHC = {
  'porte-ad': '022002100', 'ad-porte': '022002000', 'oktav': '113011000', 'isaret': '022002000', 'sema': '223011010', 'kimlik': '222022000', 'seyir-cizgi': '222001000', 'sure-say': '212021030',
  'bilgi': '030003010', 'dogru-yanlis': '130012000', 'ben-kimim': '320022000', 'sinif': '221012000', 'hata-bul': '222011000', 'ayirt': '122002000',
  'seyir-sirala': '121022000', 'hesapla': '210021030',
  'porteye-yaz': '013002001', 'porteye-kur': '123012001', 'gocur-kur': '322021011', 'dogru-yazim': '223011000', 'dizi-kur': '121022000',
  'cetvel-goster': '123002001', 'ney-dokun': '122012001',
  'porte-dokun': '123002001', 'klavye': '113011001', 'donanim': '122013001', 'cember': '123002000',
  'secenekli-dinle': '022102000', 'dinle-tanis': '011311000', 'kulak-tani': '010312000', 'ayni-farkli': '000320000', 'iste': '010331000',
  'hangi-ses': '111320000', 'ince': '000320000', 'makam-kulak': '120322000',
  'usul-vur': '011311103', 'usul-dinle': '010322000', 'usul-gor': '122112010', 'tartim-dinle': '012321000', 'ritim-hata': '112320000',
  'ezgi-dikte': '112331001', 'eksik-dikte': '012321001', 'hangisi-dikte': '012320000', 'tartim-dikte': '112331011',
  'm-ders': '031002000', 'm-hata-karti': '021002000', 'm-tekrar': '010003000', 'm-sonsuz': '122113200', 'm-kulak-araci': '110322000', 'm-yol': '000001000',
  'm-bati-dikte': '112331001', 'm-perde-ezber': '022013200', 'm-bendir': '011311001', 'm-perde-bul': '022001000', 'm-koma-dairesi': '113000010',
  'm-makam-karsilastir': '222010000', 'm-hizli-bakis': '022001000', 'm-sozluk': '030001000', 'm-formlar': '031001000'
};
var ZEKA_TANIM = ['Dili kullanmak, okuyup anlamak, kelimelerle düşünmek.', 'Kural bulmak, sıralamak, hesap ve neden-sonuç kurmak.', 'Şekli, çizimi ve konumu zihinde görüp kullanmak.', 'Bedeni ve eli bilgiyle, zamanında kullanmak.', 'Ses yüksekliğini, ritmi ve tınıyı algılamak ve üretmek.', 'Başkalarıyla birlikte öğrenmek, iletişim kurmak.', 'Kendini tanımak, kendi öğrenmesini izlemek.', 'Sınıflandırmak, örüntü ve tür ayırt etmek.'];
var STERN_TANIM = ['Çözümlemek, karşılaştırmak, kuralı uygulamak.', 'Yeni bir şey üretmek ya da az ipucuyla bulmak.', 'Bilgiyi gerçek bir müzik durumunda kullanmak.'];
