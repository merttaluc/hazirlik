// Cansimidi — çevrimdışı içerik. Tüm metinler cihazda tutulur.
// Adım biçimi: [başlık, açıklama]; {g:'Grup başlığı'} bölüm açar.
// Kaynak notu her rehberin altında gösterilir.

var CATS = {
  ilk: { name: 'İlk yardım', color: '#FF7A7A' },
  afet: { name: 'Afet rehberi', color: '#FFD166' },
  yasam: { name: 'Hayatta kalma', color: '#F08A5D' },
  deniz: { name: 'Deniz', color: '#5FD3C6' }
};

var SRC_ILK = 'Avrupa Resüsitasyon Konseyi (ERC 2021) ve Kızılay ilk yardım eğitim içerikleri esas alınmıştır. Eğitimin yerini tutmaz.';
var SRC_AFET = 'AFAD afet farkındalık içerikleri ve uluslararası sivil savunma önerileri esas alınmıştır.';

var GUIDES = [
  // ---------- İLK YARDIM ----------
  { id: 'cpr', figs: ["", "", "", "", "", "ilk-cpr"], cat: 'ilk', tag: 'HAYATİ', title: 'Kalp masajı (yetişkin)', sum: 'Bilinci kapalı, normal nefes almıyor', metronome: true, steps: [
    ['Ortam güvenli mi?', 'Trafik, elektrik, gaz, yıkılma tehlikesine bak. Kendini tehlikeye atma.'],
    ['Bilinci kontrol et', 'Omuzlarından hafifçe sars, yüksek sesle "İyi misiniz?" diye sor.'],
    ['Yardım çağır: 112', 'Telefonu hoparlöre al. Yanında biri varsa OED (şok cihazı) getirmesini iste.'],
    ['Hava yolunu aç', 'Bir el alında, iki parmak çene ucunda: başı geriye, çeneyi yukarı kaldır.'],
    ['10 saniye nefese bak', 'Bak, dinle, hisset. Ara ara hırıltılı "nefes" normal nefes değildir.'],
    ['30 göğüs basısı', 'Göğsün ortasına el topuğu, kollar düz. 5–6 cm derinlik, dakikada 100–120 hız. Aşağıdaki ritmi kullan.'],
    ['2 kurtarıcı nefes', 'Eğitimliysen burnu kapat, 1’er saniyelik 2 nefes ver. İstemiyorsan ya da bilmiyorsan yalnız basıya devam et.'],
    ['Durma', 'Sağlık ekibi gelene, kişi uyanıp normal nefes alana ya da yorulup devam edemeyecek hale gelene kadar sürdür. OED gelirse sesli komutlarına uy.']
  ], dont: ['Bası sırasında elleri göğüsten kaldırıp sekme yapma.', 'Nabız aramak için zaman kaybetme.', 'Kırık kaburga korkusuyla yavaşlama: basmamak daha büyük risktir.'] },

  { id: 'cpr-cocuk', cat: 'ilk', tag: 'HAYATİ', title: 'Çocuk ve bebekte kalp masajı', sum: '1 yaş altı bebek ve çocuklar', metronome: true, steps: [
    ['Güvenlik, bilinç, 112', 'Bebekte ayak tabanına dokun, seslen. Yalnızsan önce 1 dakika uygula, sonra ara (telefon hoparlörde ise hemen ara).'],
    ['Hava yolu', 'Bebekte baş nötr pozisyonda (çok geriye değil), çocukta hafif geriye.'],
    ['5 kurtarıcı nefes', 'Bebekte ağız ve burnu birlikte kapat. Göğsün kalktığını gör.'],
    ['Göğüs basısı', 'Bebek: göğüs ortasına 2 parmak, ~4 cm. Çocuk: tek el topuğu, ~5 cm. Dakikada 100–120.'],
    ['30 bası : 2 nefes', 'Ekip gelene ya da çocuk uyanana dek döngüyü sürdür.']
  ], dont: ['Bebeği sallama.', 'Çocuğa yetişkin gücüyle bastırma.'] },

  { id: 'kanama', figs: ["", "", "", "ilk-turnike"], cat: 'ilk', tag: 'HAYATİ', title: 'Ciddi kanama', sum: 'Fışkıran ya da durmayan kanama', timer: 'Turnike', steps: [
    ['Kendini koru, 112’yi ara', 'Eldiven yoksa poşet ya da temiz bez kullan.'],
    ['Doğrudan bastır', 'Temiz bezle yaraya avucunla sıkıca ve kesintisiz bastır. En az 10 dakika bırakma.'],
    ['Kan geçerse üstüne ekle', 'İlk bezi kaldırma; üstüne yenisini koy, bastırmaya devam et.'],
    ['Kol/bacakta durmuyorsa turnike', 'Yaranın 5–7 cm üstüne, eklem üstüne değil. Kanama durana dek sık. Saati yaz (alına ya da turnikeye).'],
    ['Şoka karşı koru', 'Sırtüstü yatır, üstünü ört, sıcak tut. Yiyecek-içecek verme.']
  ], dont: ['Turnikeyi kendin gevşetme; sağlık ekibi açar.', 'Yaraya saplanan cismi çıkarma; etrafından bastır ve sabitle.', 'Yaraya toz, kahve, tütün gibi şeyler koyma.'] },

  { id: 'bogulma', figs: ["", "ilk-sirt", "ilk-heimlich"], cat: 'ilk', tag: 'HAYATİ', title: 'Boğulma (soluk yolu tıkanması)', sum: 'Yutulan cisim, konuşamıyor/nefes alamıyor', steps: [
    {g: 'Yetişkin ve 1 yaş üstü çocuk'},
    ['Öksürebiliyorsa öksürt', 'Etkili öksürüyorsa sırtına vurma, öksürmeye teşvik et.'],
    ['5 sırt vuruşu', 'Öne eğ, kürek kemiklerinin arasına el topuğuyla 5 sert vuruş.'],
    ['5 karın baskısı', 'Arkasına geç, yumruğunu göbek ile göğüs kemiği arasına koy, içeri-yukarı doğru çek.'],
    ['Döngüyü sürdür', '5 sırt + 5 karın, cisim çıkana dek. Bilinci kaybolursa yere yatır, 112, kalp masajına başla.'],
    {g: 'Bebek (1 yaş altı)'},
    ['5 sırt vuruşu', 'Bebeği yüzüstü, başı aşağıda olacak şekilde kolunun üstüne yatır; sırtına 5 vuruş.'],
    ['5 göğüs basısı', 'Sırtüstü çevir, göğüs ortasına 2 parmakla 5 bası. Karın baskısı YAPMA.']
  ], dont: ['Görmediğin cismi ağızdan parmakla çıkarmaya çalışma.', 'Bebekte karın baskısı uygulama.'] },

  { id: 'koma', figs: ["", "", "", "", "ilk-koma"], cat: 'ilk', title: 'Koma pozisyonu (derlenme)', sum: 'Bilinci kapalı ama normal nefes alıyor', steps: [
    ['Yakın kolu yukarı', 'Sana yakın kolu dirsekten bükerek başının yanına koy.'],
    ['Uzak eli yanağa', 'Uzak elin sırtını, sana yakın yanağına yasla ve tut.'],
    ['Uzak dizi kaldır', 'Uzak bacağı dizden bük, ayak yerde.'],
    ['Kendine doğru çevir', 'Dizden çekerek yan çevir. Üstteki bacak kalça ve diz dik açı yapsın.'],
    ['Başı geriye', 'Ağızdaki sıvının akması için baş hafif geride. Nefesi her dakika kontrol et.']
  ], dont: ['Omurga yaralanması şüphesi varsa (düşme, kaza) mecbur kalmadıkça çevirme.'] },

  { id: 'sok', cat: 'ilk', title: 'Şok', sum: 'Soluk, soğuk, terli; hızlı ve zayıf nabız', steps: [
    ['112’yi ara', 'Şok hayati bir durumdur.'],
    ['Nedeni durdur', 'Kanama varsa önce onu kontrol et.'],
    ['Yatır', 'Sırtüstü yatır. Yaralanma yoksa bacakları 30 cm kadar kaldırabilirsin.'],
    ['Sıcak tut', 'Altına ve üstüne örtü; yerden yalıt.'],
    ['Sürekli izle', 'Bilinç ve nefes takibi; gerekirse kalp masajına hazır ol.']
  ], dont: ['Yiyecek ya da içecek verme.', 'Yalnız bırakma.'] },

  { id: 'yanik', cat: 'ilk', title: 'Yanık', sum: 'Isı, kaynar su, kimyasal', steps: [
    ['Yanmayı durdur', 'Ateş varsa DUR – YAT – YUVARLAN. Kimyasalda bol suyla yıka.'],
    ['Serin akan suyla soğut', 'En az 10–20 dakika, çeşme suyu sıcaklığında. Buz kullanma.'],
    ['Takıları çıkar', 'Şişmeden önce yüzük, saat, kemer. Yapışmış giysiyi çekme.'],
    ['Gevşekçe ört', 'Streç film ya da temiz, tüy bırakmayan bez.'],
    ['Ne zaman 112?', 'Yüz, el, ayak, genital bölge, eklemler, geniş alan, elektrik/kimyasal yanığı, çocuk ve yaşlıda.']
  ], dont: ['Diş macunu, yoğurt, yağ, salça sürme.', 'Su kabarcıklarını patlatma.'] },

  { id: 'kirik', cat: 'ilk', title: 'Kırık, çıkık, burkulma', sum: 'Ağrı, şekil bozukluğu, hareket kaybı', steps: [
    ['Hareket ettirme', 'Bulduğun pozisyonda sabitle. Düzeltmeye çalışma.'],
    ['Atel uygula', 'Bir üst ve bir alt eklemi içine alacak şekilde (karton, dal, dergi) bağla; pamuk/bezle besle.'],
    ['Dolaşımı kontrol et', 'Parmak ucu rengi, ısısı, hissi. Morarma olursa bağı gevşet.'],
    ['Açık kırık', 'Kemiğe bastırmadan yara çevresinden kanamayı kontrol et, temiz bezle ört.'],
    ['Burkulmada', 'Dinlendir, bezle sarılı soğuk uygula (20 dk), bandajla, yukarı kaldır.']
  ], dont: ['Baş, boyun, sırt yaralanması şüphesinde kişiyi kaldırma.'] },

  { id: 'aski', figs: ["", "", "", "ilk-aski"], cat: 'ilk', title: 'Kol askısı (üçgen sargı)', sum: 'Kol, köprücük, omuz yaralanması', steps: [
    ['Kolu destekle', 'Yaralı kolunu sağlam eliyle göğsünün önünde, dirsek 90° bükülü tutsun.'],
    ['Sargıyı yerleştir', 'Üçgen sargıyı (yoksa eşarp, şal, büyük bez) kolun altından geçir; uzun kenar sağlam taraftaki vücut ekseni boyunca, sivri ucu dirseğin arkasında kalsın.'],
    ['Uçları boyunda bağla', 'Alt ucu kolun üstünden kaldırıp yaralı taraftaki omuza getir, iki ucu boynun yan tarafında (köprücük kemiğinin üstünde değil) düğümle.'],
    ['Kontrol et', 'El, dirsekten biraz yüksekte olsun; parmak uçları açıkta kalsın. Renk, ısı ve his için ara ara kontrol et.'],
    ['Sargı yoksa', 'Montun ya da kazağın alt kenarını yukarı katlayıp kolu içine al, çengelli iğneyle tuttur.']
  ], dont: ['Kırık şüphesinde kolu düzeltmeye çalışma.'] },

  { id: 'tasima', figs: ["", "", "ilk-rautek"], cat: 'ilk', title: 'Yaralıyı tehlikeden çekme', sum: 'Yangın, trafik, yıkılma riski varsa', steps: [
    ['Sadece gerçekten tehlike varsa taşı', 'Yangın, gaz, trafik, çökme gibi hemen bir tehlike yoksa yerinden oynatma; özellikle düşme ve kazalarda omurga zarar görebilir.'],
    ['Oturur pozisyona getir', 'Arkasına geç, başını ve boynunu mümkün olduğunca düz tutarak oturt.'],
    ['Koltuk altından kavra (Rautek)', 'Kollarını koltuk altlarından geçir, kişinin bir ön kolunu göğsünün önünde iki elinle kavra.'],
    ['Geriye doğru sürükle', 'Bacaklarınla güç alarak geri geri yürü. Kişinin kalçası yerde kayar; başı göğsüne yaslanır.'],
    ['Battaniyeyle sürükleme', 'Yaralıyı battaniye, mont ya da brandanın üzerine yuvarla; başın tarafındaki ucu tutarak düz bir çizgide çek.']
  ], dont: ['Tek başına kaldırmaya çalışma; belin sakatlanır, yaralı düşer.'] },

  { id: 'hipotermi', cat: 'ilk', title: 'Donma ve hipotermi', sum: 'Titreme, uyuşukluk, konuşma bozukluğu', steps: [
    ['Soğuktan çıkar', 'Rüzgârsız, kuru bir yere al; yerden yalıt.'],
    ['Islak giysiyi değiştir', 'Kuru giysi, battaniye, termal örtü. Başı da ört.'],
    ['Gövdeyi ısıt', 'Önce gövde: koltuk altı ve kasıklara ılık (sıcak değil) şişe. Ten tene ısıtma işe yarar.'],
    ['Bilinçliyse ılık şekerli içecek', 'Enerji verir. Alkol ve kafein yok.'],
    ['Nazik davran', 'Ağır hipotermide sert hareket kalbi durdurabilir. 112.']
  ], dont: ['Donmuş bölgeyi ovma ya da kar ile ovma.', 'Tekrar donma riski varsa donmuş bölgeyi çözdürme.', 'Alkol verme.'] },

  { id: 'sicak', cat: 'ilk', tag: 'HAYATİ', title: 'Sıcak çarpması', sum: 'Yüksek ateş, bilinç bulanıklığı, kızarık kuru deri', steps: [
    ['112’yi ara', 'Bilinç bulanıklığı varsa durum acildir.'],
    ['Serin yere al', 'Gölge, rüzgâr, klima. Fazla giysiyi çıkar.'],
    ['Hızla soğut', 'Islak bez, serin su, yelpaze. Boyun, koltuk altı, kasığa soğuk kompres.'],
    ['Bilinçliyse su ver', 'Yudum yudum. Bilinci kapalıysa koma pozisyonu.']
  ], dont: ['Ateş düşürücü ilaç verme (sıcak çarpmasında işe yaramaz).'] },

  { id: 'isirik', cat: 'ilk', title: 'Yılan, akrep, arı', sum: 'Isırık ve sokmalar, alerjik şok', steps: [
    {g: 'Yılan ve akrep'},
    ['Sakin ol, hareketsiz kal', 'Hareket zehrin yayılmasını hızlandırır. Isırılan uzvu sabitle.'],
    ['Takıları çıkar', 'Şişme başlamadan yüzük, saat, ayakkabı.'],
    ['Hastaneye ulaş', '112. Yılanın rengini ve şeklini hatırla ya da uzaktan fotoğraf çek.'],
    {g: 'Arı ve alerjik şok (anafilaksi)'},
    ['İğneyi kazıyarak çıkar', 'Kart kenarıyla; cımbızla sıkma.'],
    ['Anafilaksi belirtileri', 'Dudak/dil şişmesi, nefes darlığı, hırıltı, yaygın kızarıklık, baygınlık → 112.'],
    ['Adrenalin kalemi', 'Kişinin varsa uyluk dış yüzüne uygula. 5–15 dk sonra düzelmezse ikinciyi yap.']
  ], dont: ['Yarayı kesme, emme, yakma.', 'Turnike veya buz uygulama (yılan).'] },

  { id: 'ezilme', cat: 'ilk', tag: 'DEPREM', title: 'Enkaz altı ve ezilme', sum: 'Uzun süre sıkışmış kişi', steps: [
    ['Kendi güvenliğin önce', 'Artçı ve çökme riskine dikkat. Hasarlı yapıya girmek uzman işidir.'],
    ['Yeri bildir', 'Kişinin yerini, sesini duyduğun noktayı 112’ye ve arama-kurtarma ekiplerine ilet.'],
    ['Konuş, moral ver', 'Bilinci açık tut, sakin kalmasını söyle.'],
    ['Uzun süre ezilmiş uzuv', 'Saatlerce sıkışmış uzvu ekip olmadan kurtarmak ani kalp ritim bozukluğuna yol açabilir (ezilme sendromu). Mümkünse sağlık ekibini bekle.'],
    ['Çıkarıldıktan sonra', 'Kanama kontrolü, sıcak tutma, bilinçliyse su. Belirti olmasa da mutlaka hastaneye.']
  ], dont: ['Uzvu sıkı bağla tut ya da ovalama.'] },

  { id: 'nobet', cat: 'ilk', title: 'Sara nöbeti (havale)', sum: 'Kasılma, bilinç kaybı', steps: [
    ['Çevreyi güvenli yap', 'Sert ve keskin eşyaları uzaklaştır, başının altına yumuşak bir şey koy.'],
    ['Süreyi tut', 'Nöbetin başladığı saati not et.'],
    ['Tutma, engelleme', 'Kasılmaları durdurmaya çalışma.'],
    ['Nöbet bitince', 'Koma pozisyonuna getir, nefesi kontrol et, yanında kal.'],
    ['112 ne zaman?', '5 dakikadan uzun sürerse, arka arkaya gelirse, ilk nöbetse, yaralandıysa ya da suda olduysa.']
  ], dont: ['Ağzına bir şey sokma, dilini çekmeye çalışma.', 'Su ya da ilaç verme.'] },

  { id: 'kalp', cat: 'ilk', tag: 'HAYATİ', title: 'Kalp krizi ve inme', sum: 'Göğüs ağrısı · yüz-kol-konuşma', steps: [
    {g: 'Kalp krizi'},
    ['Belirtiler', 'Göğüste baskı/sıkışma; kola, çeneye, sırta yayılan ağrı; terleme, bulantı, nefes darlığı.'],
    ['112 ve dinlenme', 'Hemen ara. Yarı oturur pozisyonda dinlendir, giysileri gevşet.'],
    ['Aspirin', 'Alerjisi yoksa ve yetişkinse 300 mg aspirini çiğneterek ver (ilaç uyarılarına dikkat).'],
    {g: 'İnme: YÜZ – KOL – KONUŞMA – ZAMAN'},
    ['Yüz', 'Gülümsemesini iste: bir taraf sarkıyor mu?'],
    ['Kol', 'İki kolunu kaldırmasını iste: biri düşüyor mu?'],
    ['Konuşma', 'Basit bir cümle tekrarlatın: konuşma bozuk mu?'],
    ['Zaman', 'Biri bile varsa hemen 112. Belirtilerin başladığı saati not et.']
  ], dont: ['İnmeden şüpheleniliyorsa yiyecek, içecek, ilaç verme.'] },

  { id: 'zehir', cat: 'ilk', title: 'Zehirlenme', sum: 'Yutma, soluma, karbonmonoksit', steps: [
    ['Ulusal Zehir Danışma: 114', 'Ne, ne kadar, ne zaman alındı? Kutusunu yanında tut.'],
    ['Karbonmonoksit (soba, jeneratör)', 'Baş ağrısı, bulantı, baş dönmesi → hemen temiz havaya çık, pencereleri aç, 112.'],
    ['Kimyasal deriye/göze', 'En az 15–20 dakika bol akan suyla yıka.'],
    ['Bilinç kapalıysa', 'Koma pozisyonu, 112. Nefes yoksa kalp masajı.']
  ], dont: ['Kusturmaya çalışma.', 'Süt, yoğurt, tuzlu su gibi ev çareleri verme.', 'Jeneratörü kapalı alanda çalıştırma.'] },

  // ---------- AFET ----------
  { id: 'deprem', figs: ["", "", "", "afet-cok"], cat: 'afet', tag: 'TÜRKİYE', title: 'Deprem', sum: 'Önce · sırasında · sonra', steps: [
    {g: 'Önce'},
    ['Eşyaları sabitle', 'Dolap, kitaplık, kombi, televizyonu duvara sabitle. Ağır eşyalar alt raflara.'],
    ['Güvenli noktaları belirle', 'Her odada sağlam bir masa altı ya da iç duvar dibi seç. Pencere, ayna ve devrilebilecek eşyalardan uzak.'],
    ['Deprem çantası ve aile planı', '“Çantam” bölümündeki listeyi hazırla; buluşma noktasını belirle.'],
    {g: 'Sırasında'},
    ['ÇÖK – KAPAN – TUTUN', 'Yere çök, başını ve enseni kollarınla kapa, sağlam bir eşyaya tutun. Sarsıntı bitene dek kal.'],
    ['Koşma', 'Merdiven, asansör, balkon kullanma. Pencereden atlama.'],
    ['Dışarıdaysan', 'Bina, direk, ağaç ve tellerden uzak açık alana geç.'],
    ['Araçtaysan', 'Köprü, tünel, üst geçitten uzakta sağa çek, araçta kal.'],
    {g: 'Sonra'},
    ['Kendini ve çevreni kontrol et', 'Yaralılara ilk yardım. Ayakkabı giy (cam kırıkları).'],
    ['Gaz kokusu varsa', 'Ateş yakma, elektrik düğmelerine dokunma, vanayı kapat, dışarı çık.'],
    ['Hasarlı binaya girme', 'Artçı depremler olacaktır. Toplanma alanına git.'],
    ['Telefonu az kullan', 'Hatlar kilitlenir: SMS ve mesajlaşma daha çok geçer. Pili koru.']
  ], dont: ['Sarsıntı sırasında dışarı koşma.', 'Asansör kullanma.'] },

  { id: 'enkaz', cat: 'afet', tag: 'TÜRKİYE', title: 'Enkaz altında kaldıysan', sum: 'Sesini duyur, enerjini koru', steps: [
    ['Sakin kal, hareketi azalt', 'Toz kalkmasın; ağzını ve burnunu bezle kapat.'],
    ['Kibrit ve çakmak yakma', 'Gaz kaçağı olabilir.'],
    ['Ses ver: 3 vuruş', 'Boruya ya da duvara 3’erli vuruşlarla vur, düdük çal. Bağırmak enerjini tüketir; son çare.'],
    ['Sessizlik anlarını kolla', 'Ekipler dinleme yaparken ses ver.'],
    ['Telefon', 'Uygulamanın SOS modunu kullan; ekran parlaklığını kıs, gereksiz uygulamaları kapat.']
  ] },

  { id: 'deprem-72', cat: 'afet', tag: 'TÜRKİYE', title: 'Depremden sonraki ilk 72 saat', sum: 'Saat saat ne yapmalı', steps: [
    {g: 'İlk dakikalar'},
    ['Kendini ve yanındakileri kontrol et', 'Ciddi kanama ve nefes önce. Ayakkabı giy, el feneri al, gaz kokusu varsa ateş yakma.'],
    ['Binadan güvenle çık', 'Asansör değil merdiven. Çıkarken vanayı ve şalteri kapat. Deprem çantanı al.'],
    ['Toplanma alanına git', 'Ana ekrandaki “Toplanma alanım” kartı pusulayla yolu gösterir. Bina, duvar ve direklerden uzak yürü.'],
    {g: 'İlk 24 saat'},
    ['Haber ver, hattı meşgul etme', 'Aileye kısa SMS ya da mesaj at; aramaları acil durumlara bırak. Aile planındaki şehir dışı kişiye haber ver.'],
    ['Artçılara hazırlıklı ol', 'Hasarlı binaya girme. Artçı sırasında ÇÖK – KAPAN – TUTUN.'],
    ['Pili ve suyu koru', 'Telefonu pil tasarrufuna al, ekranı kıs. Suyu hijyen için değil içmek için kullan.'],
    {g: '24–72 saat'},
    ['Resmi duyuruları izle', 'Pilli radyo ya da güvenilir kaynaklar. Söylentilere göre hareket etme.'],
    ['Barınma ve sıcaklık', 'Çadır kentlere ve kayıt noktalarına kimlikle başvur. Kışın gece soğuğuna karşı katmanlı giyin.'],
    ['Sağlık ve hijyen', 'Kronik ilaçlarını aksatma, ellerini yıka, suyu arıt (Hayatta kalma › Su). Ezilme yaşayan herkes hastaneye.'],
    ['Komşularını kontrol et', 'Yaşlı, engelli ve yalnız yaşayanlara bak; enkaz altından ses duyarsan yerini ekiplere bildir.']
  ] },

  { id: 'sel', cat: 'afet', title: 'Sel ve su baskını', sum: 'Ani yükselen su', steps: [
    ['Yükseğe çık', 'Uyarı varsa beklemeden yüksek bir yere geç. Bodrum ve alt kattan uzaklaş.'],
    ['Akan suya girme', '15 cm akan su insanı düşürebilir, 60 cm su aracı sürükler.'],
    ['Elektriği ve gazı kes', 'Güvenliyse ana şalteri kapat.'],
    ['Su sonrası', 'Sel suyu kirlidir: temas eden gıdayı atma, içme suyunu arıt.']
  ], dont: ['Sel sularında araç kullanma.', 'Dere yatağında kamp kurma.'] },

  { id: 'yangin', cat: 'afet', title: 'Bina yangını', sum: 'Duman, kaçış', steps: [
    ['Alçal', 'Duman yukarıda birikir; eğilerek ya da emekleyerek ilerle.'],
    ['Kapıyı elinin tersiyle yokla', 'Sıcaksa açma, başka çıkış ara. Açtığın kapıları kapatarak ilerle.'],
    ['Mahsur kaldıysan', 'Kapı altlarını ıslak bezle tıka, pencereden işaret ver, 112.'],
    ['Giysi tutuşursa', 'DUR – YAT – YUVARLAN.']
  ], dont: ['Asansör kullanma.', 'Eşya için geri dönme.'] },

  { id: 'orman', cat: 'afet', title: 'Orman yangını', sum: 'Doğada yangına yakalanma', steps: [
    ['Hemen 112', 'Konumunu koordinatlarla bildir (Konum ekranı).'],
    ['Rüzgârı oku', 'Yangın rüzgârla ilerler; rüzgârın estiği yönün tersine ve yanlara kaç.'],
    ['Yokuş yukarı kaçma', 'Ateş yokuş yukarı çok hızlı çıkar. Yamaç yerine düzlük, yol, dere yatağı ara.'],
    ['Sığınak', 'Yanmış alan, kayalık, geniş toprak alan ya da su kenarı. Yüzüstü yat, ağzını ıslak bezle kapat.'],
    ['Araçtaysan', 'Camları kapat, havalandırmayı kapat, farları yak; çok yakınsa araçta kalıp yere eğil.']
  ], dont: ['Ormanda ateş yakma, cam ve izmarit bırakma.'] },

  { id: 'tsunami', cat: 'afet', title: 'Tsunami', sum: 'Kıyıda güçlü deprem sonrası', steps: [
    ['Doğal uyarıyı tanı', 'Kıyıda güçlü sarsıntı, denizin aniden çekilmesi ya da gürültü = hemen kaç.'],
    ['Yükseğe ya da içeri', 'Mümkünse 20–30 m yüksekliğe ya da kıyıdan 2–3 km içeri. Yaya git, trafik tıkanır.'],
    ['Bekle', 'Dalgalar saatlerce sürebilir; ilk dalga en büyüğü olmayabilir. Resmi duyuru gelmeden dönme.']
  ] },

  { id: 'firtina', cat: 'afet', title: 'Fırtına ve yıldırım', sum: 'Açık arazide yıldırım', steps: [
    ['30-30 kuralı', 'Şimşek ile gök gürültüsü arası 30 saniyeden kısaysa sığınağa gir; son gürültüden 30 dakika sonra çık.'],
    ['Sığınak yoksa', 'Tepelerden, tek ağaçlardan, metal çit ve sudan uzaklaş. Ayaklarını birleştirip çömel.'],
    ['Grup halindeysen', 'Aralarında birkaç metre olacak şekilde dağılın.'],
    ['Çadır korumaz', 'Araç (metal kasa) çadırdan güvenlidir.']
  ], dont: ['Ağaç altına sığınma.', 'Yere uzanma.'] },

  { id: 'kimyasal', cat: 'afet', title: 'Kimyasal sızıntı', sum: 'Tehlikeli madde bulutu', steps: [
    ['İçeri gir', 'Kapı ve pencereleri kapat, havalandırma ve klimayı kapat.'],
    ['Üst kata çık', 'Pek çok gaz havadan ağırdır.'],
    ['Dışarıdaysan', 'Rüzgârı yandan alacak şekilde uzaklaş; ağzını ıslak bezle kapat.'],
    ['Temas ettiysen', 'Giysileri çıkar (başın üstünden değil, keserek), bol suyla yıkan.']
  ] },

  // ---------- HAYATTA KALMA ----------
  { id: 'ucler', cat: 'yasam', title: '3’ler kuralı ve DUR', sum: 'Önceliklerini sırala', steps: [
    ['3 dakika hava', 'Nefes ve ciddi kanama her şeyden önce gelir.'],
    ['3 saat barınak', 'Soğuk, ıslak ve rüzgârlı havada vücut ısısı en hızlı tehlikedir.'],
    ['3 gün su', 'Sıcakta daha kısa.'],
    ['3 hafta yiyecek', 'Yiyecek arayışı son önceliktir.'],
    {g: 'Kaybolduysan: D-U-R'},
    ['Dur', 'Panikle yürümek durumu kötüleştirir. Otur, su iç.'],
    ['Usulca düşün', 'En son nerede emindin? Ne kadar ışık kaldı? Kimse nerede olduğunu biliyor mu?'],
    ['Rota belirle', 'Gün batımına 1 saatten az varsa olduğun yerde barınak kur. Biri seni arıyorsa yerinde kalmak çoğu zaman en iyisidir.']
  ] },

  { id: 'su', figs: ["", "", "su-klor"], cat: 'yasam', title: 'Su bulma ve arıtma', sum: 'Kaynatma, klor, süzme', calc: 'su', steps: [
    ['Önce süz', 'Bulanık suyu temiz bez ya da kahve filtresinden geçir, çökmeye bırak.'],
    ['Kaynat: en güvenli yöntem', 'Fokur fokur 1 dakika kaynat (2000 m üstünde 3 dakika). Soğumaya bırak.'],
    ['Çamaşır suyu ile', 'Kokusuz, katkısız %5–6 çamaşır suyu: litre başına 2 damla (bulanıksa 4). Karıştır, 30 dakika bekle. Hafif klor kokusu olmalı.'],
    ['Tablet', 'Ambalajdaki süre ve dozlara uy.'],
    ['Su kaynakları', 'Akan su durgun sudan iyidir. Yağmur suyunu temiz kapta topla. Sabah çiyini bezle topla.']
  ], dont: ['Deniz suyu ve idrar içme.', 'Kar yeme: önce erit (vücut ısısını düşürür).'] },

  { id: 'ates', cat: 'yasam', title: 'Ateş yakma', sum: 'Isınma, kaynatma, işaret', steps: [
    ['Güvenli yer', 'Rüzgârdan korunaklı, ağaç dallarından uzak, toprak zemin. Çevresini taşla çevir.'],
    ['Üç katman hazırla', 'Tutuşturucu (kuru ot, kâğıt, huş kabuğu), çıra (kalem kalınlığında dallar), yakıt (bilek kalınlığı).'],
    ['Küçük başla', 'Tutuşturucuyu yak, çırayı çadır şeklinde ekle, alev güçlenince yakıtı koy.'],
    ['Söndür', 'Bol suyla ıslat, karıştır, elinle sıcaklık kalmadığını kontrol et.']
  ], dont: ['Orman yangını riskli dönemde (Haziran–Ekim) ormanda ateş yakmak yasaktır.'] },

  { id: 'barinak', cat: 'yasam', title: 'Barınak ve sıcak kalma', sum: 'Rüzgâr, ıslaklık, zemin', steps: [
    ['Zeminden yalıt', 'Isı kaybının çoğu yerden olur: dal, yaprak, sırt çantası ile kalın bir yatak yap.'],
    ['Rüzgâra sırtını dön', 'Kaya, devrik ağaç gibi doğal bir korunağın rüzgâr almayan tarafını seç.'],
    ['Küçük tut', 'Barınak ne kadar küçükse vücut ısısıyla o kadar kolay ısınır.'],
    ['Kuru kal', 'Terlemeden önce bir kat çıkar, ıslak giysiyi değiştir. Termal örtünün parlak yüzü sana baksın.']
  ], dont: ['Dere yatağına ya da kuru vadi tabanına kurma (ani sel).'] },

  { id: 'yon', figs: ["", "yon-golge", "", "yon-kutup"], cat: 'yasam', title: 'Pusulasız yön bulma', sum: 'Güneş, gölge, yıldız', steps: [
    ['Güneş', 'Doğudan doğar, batıdan batar. Türkiye’de öğle vakti güney yönündedir.'],
    ['Gölge çubuğu', 'Yere bir çubuk dik, gölge ucunu işaretle. 15 dk sonra yeni ucu işaretle. İlk işaret batı, ikincisi doğu.'],
    ['Akrepli saat', 'Akrebi güneşe çevir. Akrep ile 12 arasındaki açının ortası güneydir (yaz saatinde 1 ile).'],
    ['Kutup Yıldızı', 'Büyük Ayı’nın kepçe ucundaki iki yıldızı birleştir, aralarındaki mesafenin ~5 katı uzat: Kutup Yıldızı kuzeydir.']
  ], dont: ['Ağaç yosununa güvenme; her yönde yetişebilir.'] },

  { id: 'dugum', cat: 'yasam', title: 'Temel düğümler', sum: 'Kazık bağı, sekiz, kroze, prusik, çadır gergisi · çizimli', figs: ['kazik', 'sekiz', 'kroze', 'prusik', 'gergi'], steps: [
    ['Kazık bağı (bowline)', 'Kaymayan sabit ilmek. İp üzerinde küçük bir halka yap, uçtan halkadan geçir, ağacın (ana ipin) arkasından dolan, aynı halkadan geri sok, sık.'],
    ['Sekiz düğümü', 'İpin ucunu ana ipin etrafında 8 rakamı çizecek şekilde dolayıp sık. Ucun kaymasını önler; tırmanışta bağlanma düğümü.'],
    ['Kroze (iki yarım bağ)', 'Direğe hızla bağlamak için: ipi iki kez sar, ikinci turu birinci turun altından geçir.'],
    ['Prusik', 'İnce halka ipi kalın ipin etrafına 3 tur sar; yükte kilitlenir, yüksüz kayar. Tırmanma ve gergi için.'],
    ['Çadır gergisi', 'Kazığın etrafında dolan, ana ip üzerine iki yarım bağ at; gerginlik ayarlanabilir kalır.']
  ] },

  { id: 'harita-okuma', cat: 'yasam', title: 'Harita nasıl okunur?', sum: 'Koordinat, ölçek, yön · çizimli', figs: ['hk-koord', 'hk-dms', 'hk-olcek', 'hk-yonlendir', 'hk-yon'], steps: [
    ['Koordinat çizgilerini oku', 'Yatay turuncu çizgiler enlemdir (K): yukarı gittikçe büyür. Dikey çizgiler boylamdır (D): sağa gittikçe büyür. Mavi nokta iki çizgi arasındaysa aradaki payı gözle böl. Kesin değer haritanın altında “Sen:” satırında yazar.'],
    ['İki yazım aynı yeri gösterir', '38.480° (ondalık) ile 38°28′48″ (derece-dakika-saniye) aynıdır. 1 derece = 60 dakika, 1 dakika = 60 saniye. Kurtarıcıya hangisini okuduğunu söyle; haritanın altındaki düğmeyle ızgarayı istediğin biçime çevirebilirsin.'],
    ['Ölçekle mesafe ölç', 'Sol alttaki çubuğun boyu üstünde yazan mesafedir. İki nokta arasına çubuğu kaç kez sığdırabiliyorsan mesafe o kadardır. Daha kolayı: haritada noktaya dokun, uygulama mesafeyi yazar.'],
    ['Haritayı araziye göre çevir', 'Bu harita her zaman kuzey yukarıdadır (sağdaki ▲ işareti). Kâğıt haritada haritanın kuzeyini pusulanın gösterdiği kuzeye çevir; sağındaki dağ, haritada da sağında olur.'],
    ['Yön (açı) okumayı öğren', 'Yön, kuzeyden saat yönünde ölçülen açıdır: 0° kuzey, 90° doğu, 180° güney, 270° batı. Uygulama hedefe yönü bu şekilde yazar (örn. 56° = kuzeydoğu); Konum ekranındaki pusulada yeşil ok aynı yönü gösterir.'],
    ['Simgeleri tanı', 'Haritanın altındaki “Gösterge” düğmesi tüm simgeleri gösterir: mavi nokta sen, mor işaret kayıtlı nokta, yeşil işaret hedef, turuncu çizgi iz kaydın, turuncu kalın çizgi ana yol, kesikli gri çizgi demiryolu, açık kahve alan şehir, üçgen dağ zirvesi.']
  ] },
  { id: 'yiyecek', cat: 'yasam', title: 'Doğada yiyecek', sum: 'Önce güvenlik', steps: [
    ['Kural 1', 'Yüzde yüz emin olmadığın hiçbir bitkiyi yeme. Pek çok zehirli bitki yenilebilir olanlara benzer.'],
    ['Mantar asla', 'Uzman olmadan mantar toplanmaz; bazı türler tek lokmada öldürür.'],
    ['Enerji yönetimi', 'Yetişkin birkaç hafta yemeksiz yaşar; su yoksa yeme (sindirim su harcar).'],
    ['Güvenli kaynaklar', 'Yanında taşıdığın kuru gıdalar, tanıdığın meyveler (böğürtlen, ahududu), iyi pişmiş balık.']
  ] },
  // ---------- EK İLK YARDIM ----------
  { id: 'suda', cat: 'ilk', tag: 'HAYATİ', title: 'Suda boğulma', sum: 'Sudan çıkarılan, nefes almayan kişi', metronome: true, steps: [
    ['Kendini riske atma', 'Önce kıyıdan uzat (dal, havlu), sonra at (yüzen bir şey), en son git. Panik halindeki kişi kurtarıcıyı da batırabilir.'],
    ['Sudan çıkar, 112', 'Mümkünse yatay taşı. Bir kişi 112’yi arasın.'],
    ['Nefesi kontrol et', 'Hava yolunu aç, 10 saniye bak-dinle-hisset.'],
    ['5 kurtarıcı nefesle başla', 'Boğulmada sorun oksijensizliktir; önce 5 nefes ver.'],
    ['30 bası : 2 nefes', 'Ekip gelene dek sürdür. Ağızdan su gelirse başı yana çevir, temizle, devam et.'],
    ['Kendine gelse de hastane', 'Saatler sonra akciğer sorunu gelişebilir. Islak giysileri çıkar, ısıt.']
  ], dont: ['Karnına bastırarak su çıkarmaya çalışma.', 'Yüzme bilmeden suya atlama.'] },

  { id: 'elektrik', cat: 'ilk', tag: 'HAYATİ', title: 'Elektrik çarpması', sum: 'Akıma kapılma, yıldırım', steps: [
    ['Önce akımı kes', 'Sigortayı/şalteri kapat. Kesemiyorsan kuru tahta, plastik gibi iletken olmayan bir şeyle kişiyi kaynaktan ayır.'],
    ['Yüksek gerilimde yaklaşma', 'Kopmuş hat ya da trafo kazasında en az 18 m uzak dur; yetkililer akımı kesene dek bekle.'],
    ['Nefes yoksa kalp masajı', 'Akım kesildikten sonra dokunmak güvenlidir. Yıldırım çarpan kişiye hemen dokunabilirsin.'],
    ['Yanıkları soğut', 'Giriş ve çıkış yaralarını serin suyla soğut, temiz bezle ört.'],
    ['Her zaman hastane', 'Dışarıdan iyi görünse de kalp ritmi bozulabilir.']
  ], dont: ['Akım kesilmeden çıplak elle dokunma.', 'Islak zeminde müdahale etme.'] },

  { id: 'kafa', cat: 'ilk', title: 'Kafa ve boyun yaralanması', sum: 'Düşme, darbe, trafik kazası', steps: [
    ['Hareket ettirme', 'Boyun yaralanması şüphesinde başı iki yandan elinle sabit tut; tehlike yoksa yerinden oynatma.'],
    ['112 belirtileri', 'Bilinç kaybı ya da bulanıklık, tekrarlayan kusma, şiddetlenen baş ağrısı, göz bebeklerinde eşitsizlik, kulak/burundan berrak sıvı, nöbet, kol/bacakta güçsüzlük.'],
    ['Kanamayı kontrol et', 'Kafa derisi çok kanar: temiz bezle hafifçe bastır (kırık şüphesinde sert bastırma).'],
    ['24 saat gözlem', 'Hafif darbede bile kişiyi yalnız bırakma; uyku halinde arada uyandırıp konuş.']
  ], dont: ['Kaskı, boyun sabitlenmeden ve gerekmedikçe çıkarma.', 'Kişiyi oturtmaya, yürütmeye zorlama.'] },

  { id: 'seker', cat: 'ilk', title: 'Şeker düşmesi (hipoglisemi)', sum: 'Diyabetli kişide titreme, terleme, bulanıklık', steps: [
    ['Belirtiler', 'Titreme, soğuk terleme, açlık, çarpıntı, sinirlilik, konuşma bozukluğu, bilinç bulanıklığı.'],
    ['Yutabiliyorsa hızlı şeker', '15–20 g şeker: 3–4 kesme şeker, glukoz tableti ya da 150–200 ml meyve suyu/şekerli içecek.'],
    ['15 dakika bekle', 'Düzelmezse aynı miktarı bir kez daha ver.'],
    ['Düzelince', 'Ekmek, bisküvi gibi bir öğün yedir.'],
    ['Bilinci kapalıysa', 'Ağızdan hiçbir şey verme. Koma pozisyonu, 112.']
  ], dont: ['Bilinci bulanık kişinin ağzına sıvı dökme.'] },

  { id: 'astim', cat: 'ilk', title: 'Astım krizi ve nefes darlığı', sum: 'Hırıltı, konuşamama', steps: [
    ['Oturt, sakinleştir', 'Dik otursun, hafif öne eğilsin. Sıkı giysileri gevşet.'],
    ['Rahatlatıcı inhaler', 'Kişinin kendi rahatlatıcı (genellikle mavi) spreyinden 30–60 saniyede bir 1 puf, en fazla 10 puf.'],
    ['Düzelmezse 112', '10 puftan sonra düzelmezse ya da konuşamıyor, dudakları morarıyorsa hemen ara. 15 dakikada bir tekrar edebilirsin.'],
    ['Tetikleyiciden uzaklaştır', 'Duman, toz, soğuk hava.']
  ] },

  { id: 'burun', cat: 'ilk', title: 'Burun kanaması', sum: 'Darbe ya da kendiliğinden', steps: [
    ['Otur ve öne eğil', 'Kan boğaza kaçmasın.'],
    ['Burnun yumuşak kısmını sık', 'Kemiğin altından, 10–15 dakika aralıksız. Ağızdan nefes al.'],
    ['Soğuk uygula', 'Burun köküne bezle sarılı soğuk.'],
    ['Hastane', '20 dakikada durmazsa, çok fazlaysa ya da kafa darbesinden sonraysa.']
  ], dont: ['Başı geriye yatırma.', 'Burna pamuk tıkıp bırakma.'] },

  { id: 'goz', cat: 'ilk', title: 'Göz yaralanması', sum: 'Toz, kimyasal, saplanan cisim', steps: [
    ['Ovma', 'Ovmak çizik yapar.'],
    ['Toz ve küçük cisim', 'Göz kapağını açık tutarak temiz suyla iç köşeden dışa doğru yıka.'],
    ['Kimyasal', 'Hemen en az 15–20 dakika bol akan suyla yıka, sonra hastane.'],
    ['Saplanan cisim', 'Çıkarma. Gözü bastırmadan (bardak gibi bir şeyle) koru, iki gözü de kapat (göz hareketi azalsın), hastane.']
  ] },

  { id: 'hayvan-isirik', cat: 'ilk', title: 'Köpek ve hayvan ısırığı', sum: 'Kuduz riski', steps: [
    ['Hemen yıka', 'Yarayı en az 15 dakika bol sabunlu suyla yıka. Bu, kuduz riskini çok azaltır.'],
    ['Kanamayı durdur, ört', 'Temiz bezle bastır, gevşekçe sar.'],
    ['Aynı gün sağlık kuruluşu', 'Kuduz ve tetanos aşısı gerekebilir. Türkiye’de sahipsiz hayvan ısırıklarının tümü kuduz riskli temas sayılır.'],
    ['Hayvanı bildir', 'Sahipliyse 10 gün gözlem için bilgilerini al; kaçtıysa yerini ve görünüşünü not et.']
  ], dont: ['Yarayı dikmeye, yakmaya çalışma.'] },

  // ---------- EK AFET ----------
  { id: 'heyelan', cat: 'afet', title: 'Heyelan', sum: 'Toprak kayması, çamur akıntısı', steps: [
    ['Belirtiler', 'Yamaçta yeni çatlaklar, eğilen ağaç ve direkler, kapı/pencere sıkışması, derenin aniden bulanması ya da kesilmesi, gürültü.'],
    ['Hareket yönünden çık', 'Yukarı ya da aşağı değil, kaymanın yanına doğru kaç.'],
    ['Yoğun yağışta dikkat', 'Dik yamaç altı ve dere yataklarında konaklama.'],
    ['Sonrası', 'Yeni kaymalar olabilir; bölgeye geri dönme. Kopan hatları bildir.']
  ] },

  { id: 'cig', cat: 'afet', title: 'Çığ', sum: 'Karlı dağda', steps: [
    ['Riskli koşullar', '30–45° eğimler, son 24 saatte yoğun kar, kuvvetli rüzgâr, ani ısınma. Vadi tabanında ve dik yamaç altında durma.'],
    ['Yakalanırsan', 'Çığın kenarına doğru kaç; tutunacak bir şey ara. Kar seni sürüklerken yüzme hareketi yap.'],
    ['Durmadan hemen önce', 'Bir elini yüzünün önüne koyup hava boşluğu aç, diğer kolunu yukarı uzat.'],
    ['Arkadaşın gömüldüyse', 'Son görüldüğü noktayı işaretle, hemen ara: ilk 15 dakika hayati. 112’yi ara ama yardım beklemeden aramaya başla.']
  ] },

  { id: 'soguk', cat: 'afet', title: 'Kar fırtınası ve aşırı soğuk', sum: 'Yolda mahsur kalma', steps: [
    ['Araçta kal', 'Kaybolma riski dışarıda çok daha büyük.'],
    ['Motoru saatte 10 dakika çalıştır', 'Isınmak için. Egzoz borusunun karla kapanmadığından emin ol (karbonmonoksit!). Camı bir parmak aralık bırak.'],
    ['Görünür ol', 'Antene renkli bez bağla, geceleri iç lambayı kısa süre yak.'],
    ['Hareket et', 'Kollarını, bacaklarını oynat; uyuyacaksan nöbetleşe uyuyun.']
  ], dont: ['Kapalı alanda mangal, soba, jeneratör yakma.'] },

  { id: 'sicak-dalga', cat: 'afet', title: 'Aşırı sıcak', sum: 'Sıcak hava dalgası', steps: [
    ['11:00–16:00 arası güneşten kaçın', 'Ağır iş ve spor yapma.'],
    ['Susamayı bekleme', 'Düzenli su iç; alkol ve çok şekerli içecekten kaçın.'],
    ['Riskli kişileri kontrol et', 'Yaşlılar, bebekler, kronik hastalar, yalnız yaşayanlar.'],
    ['Belirtileri tanı', 'Baş dönmesi, bulantı, kas krampı = sıcak bitkinliği: serin yere al. Bilinç bulanıklığı = sıcak çarpması: 112.']
  ], dont: ['Çocuk ya da hayvanı park halindeki araçta bırakma, birkaç dakika bile.'] },

  { id: 'elektrik-kesinti', cat: 'afet', title: 'Uzun elektrik kesintisi', sum: 'Gıda, ısınma, iletişim', steps: [
    ['Buzdolabını açma', 'Kapalı kalırsa buzdolabı ~4 saat, dolu derin dondurucu ~48 saat soğuk tutar.'],
    ['Şüpheli gıdayı at', '4 saatten uzun 5 °C üstünde kalan et, süt, pişmiş yemeği tüketme.'],
    ['Işık için fener', 'Mum yangın riskidir; kullanıyorsan gözetimsiz bırakma.'],
    ['Jeneratör', 'Yalnız açık havada, pencere ve kapılardan uzakta.'],
    ['İlaçlar', 'İnsülin gibi soğuk zincir ilaçlarını serin, karanlık yerde tut; eczacına danış.'],
    ['Haber al', 'Pilli/dinamolu radyo. Telefonu pil tasarrufunda tut.']
  ] },

  // ---------- EK HAYATTA KALMA ----------
  { id: 'yaban', cat: 'yasam', title: 'Yaban hayvanıyla karşılaşma', sum: 'Ayı, yaban domuzu, köpek sürüsü', steps: [
    {g: 'Boz ayı'},
    ['Koşma, sakin konuş', 'Kendini büyük göster, yüzünü ayıya dönük tutarak yavaşça geri çekil.'],
    ['Yiyecekleri koru', 'Kampta yiyeceği ve çöpü çadırdan uzakta, ağaca asılı ya da kapalı kapta sakla.'],
    ['Saldırırsa', 'Yüzüstü yat, ellerinle enseni koru, bacaklarını aç (çevrilmeyi zorlaştırır). Ayı uzaklaşana dek kıpırdama.'],
    {g: 'Yaban domuzu'},
    ['Yavrulu dişiden uzak dur', 'Yaklaşırsa ağaç, kaya gibi yüksek bir yere çık; kaçış yolunu kesme.'],
    {g: 'Sahipsiz köpek sürüsü'},
    ['Koşma, göz teması kurma', 'Yan dön, yavaşça uzaklaş. Çanta, mont ya da sopayı aranıza koy.'],
    ['Düşersen', 'Top gibi kıvrıl, ellerinle ense ve boynunu koru.']
  ] },

  { id: 'kamp', cat: 'yasam', title: 'Doğa yürüyüşü ve kamp hazırlığı', sum: 'Çıkmadan önce', steps: [
    ['Rotanı bildir', 'Nereye gittiğini, kiminle olduğunu ve ne zaman döneceğini birine yaz. Dönmezsen ne yapacağını söyle.'],
    ['Haritayı ve bölgeyi indir', 'İnternet varken uygulamayı aç; harita ve rehberler cihazda olsun. Telefonu ve powerbank’i tam doldur.'],
    ['10 temel malzeme', 'Harita/pusula (bu uygulama + yedek), kafa lambası, güneş koruması, ilk yardım çantası, çakı, ateş (çakmak), acil barınak (termal örtü), fazladan yiyecek, fazladan su, fazladan giysi.'],
    ['Hava ve gün ışığı', 'Gün batımını Gök & hava ekranından kontrol et; dönüşü gün batımından en az 1 saat önceye planla.'],
    ['Düdük taşı', 'Sesten çok daha uzağa ulaşır ve az enerji harcar: 3 düdük = imdat.']
  ] },

  { id: 'gece', cat: 'yasam', title: 'Karanlıkta ve siste yön', sum: 'Görüş kaybolduğunda', steps: [
    ['Dur ve konumunu kaydet', 'Konum ekranında “işaret noktası” kaydet; geri dönüş için hedef yap.'],
    ['Patikada kal', 'Kestirme yapma; sis ve karanlıkta uçurum ve dere kenarları görünmez.'],
    ['Gözlerini alıştır', 'Gece görüşü 20–30 dakikada gelişir; kırmızı ışık ya da gece modu kullan.'],
    ['Pusula ile yürü', 'Hedefe yönü al, görebildiğin bir nesneye yürü, tekrar yön al.'],
    ['Gerekirse bekle', 'Güvenli bir yerde sabaha kadar beklemek, karanlıkta yürümekten çoğu zaman daha güvenlidir.']
  ] },
  // ---------- DENİZ ----------
  { id: 'denize-dusme', cat: 'deniz', tag: 'HAYATİ', title: 'Denize adam düştü', sum: 'Tekneden biri suya düşerse', steps: [
    ['Bağır: “Denize adam düştü!”', 'Sancak mı iskele mi olduğunu söyle. Bir kişi gözünü düşen kişiden hiç ayırmasın ve kolla göstersin.'],
    ['Hemen yüzer bir şey at', 'Can simidi, yastık, boş bidon. Gece ışıklı şamandıra.'],
    ['Konumu kaydet', 'GPS’teki MOB düğmesine bas ya da bu uygulamada Konum › işaret noktası kaydet.'],
    ['Tekneyi döndür', 'Motorla: pervaneyi kişiden uzak tut, rüzgâr altından yavaşça yaklaş, kişi yanındayken motoru boşa al.'],
    ['Telsiz: Kanal 16', 'Hemen kurtaramıyorsan MAYDAY ya da PAN-PAN çağrısı yap, konumu bildir.'],
    ['Sudan çıkar, ısıt', 'Mümkünse yatay çıkar (soğuk suda dik çıkarmak tansiyonu düşürür). Islak giysileri değiştir; hipotermi rehberine bak.']
  ], dont: ['Can yeleği olmadan peşinden atlama.'] },

  { id: 'seyir-isik', cat: 'deniz', title: 'Seyir fenerleri ve ışıkları', sum: 'Gece başka tekneyi okumak', steps: [
    ['Kırmızı ışık = iskele (sol)', 'Bir teknenin yalnız kırmızısını görüyorsan onun sol tarafına bakıyorsun.'],
    ['Yeşil ışık = sancak (sağ)', 'Yalnız yeşil görüyorsan sağ tarafına bakıyorsun.'],
    ['Kırmızı + yeşil birlikte', 'Tekne doğrudan sana geliyor: ikiniz de sancağa (sağa) dönün.'],
    ['Beyaz ışık', 'Tek beyaz: teknenin arkası (pupa) ya da demirli tekne. Üstte beyaz + yanlarda renkli: motorlu tekne.'],
    ['Geçiş kuralı', 'Karşılaşmada iki tekne de sağa döner. Diğer teknenin yeşilini görüyorsan genellikle yol sende, kırmızısını görüyorsan yol onda.'],
    ['Deniz feneri', 'Her fenerin kendine özgü çakış düzeni vardır (ör. “Fl(2) 10s”: 10 saniyede 2 çakış). Sayıp haritadaki fenerle eşleştir.']
  ] },

  { id: 'deniz-harita', cat: 'deniz', title: 'Deniz haritası ve derinlik okuma', sum: 'Sığlık, kaya, batık', steps: [
    ['Rakamlar derinliktir', 'Haritadaki küçük sayılar metre cinsinden su derinliğidir (en düşük su seviyesine göre). Türkiye’de gelgit 10–40 cm olduğundan bu değer pratikte geçerlidir.'],
    ['Eş derinlik çizgileri', '2, 5, 10, 20 m çizgileri sığlığı gösterir. Koyu mavi alan sığdır; küçük tekne için 2 m çizgisinin içine girme.'],
    ['Yıldız ve artı işareti', 'Artı (+) ya da yıldız (*) su altı/yarı batık kaya demektir. Çevresindeki noktalı çizgi tehlike alanıdır.'],
    ['Batık', 'Gövde şeklinde sembol ya da “Wk”. Üstünden geçme, demir atma.'],
    ['Demirleme', 'Çapa simgesi uygun demir yeridir. Zemin harfleri: S kum, M çamur, R kaya, Wd yosun. Kum ve çamur iyi tutar.'],
    ['Resmi harita', 'Seyir için Seyir, Hidrografi ve Oşinografi Dairesi (SHODB) haritaları esastır; bu sayfa okuma yardımıdır.']
  ] }
];

// Mors — Türkçe harfler dahil
var MORSE = { A:'.-',B:'-...',C:'-.-.','Ç':'-.-..',D:'-..',E:'.',F:'..-.',G:'--.','Ğ':'--.-.',H:'....',I:'..','İ':'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---','Ö':'---.',P:'.--.',Q:'--.-',R:'.-.',S:'...','Ş':'.--..',T:'-',U:'..-','Ü':'..--',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',
  '0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.':'.-.-.-',',':'--..--','?':'..--..','/':'-..-.' };

var FREQS = [
  ['VHF Deniz Kanal 16', 'Denizde tehlike, emniyet ve çağrı', '156.800 MHz', 'acil'],
  ['VHF Kanal 70', 'DSC dijital tehlike çağrısı (yalnız veri)', '156.525 MHz', 'acil'],
  ['Havacılık acil', 'Uçak ve helikopterler dinler', '121.500 MHz', 'acil'],
  ['CB Kanal 9', 'CB telsiz acil kanalı', '27.065 MHz', 'acil'],
  ['CB Kanal 19', 'Yol / genel çağrı', '27.185 MHz', 'genel'],
  ['PMR446 Kanal 1', 'Lisanssız el telsizi (ilk kanal)', '446.00625 MHz', 'pmr'],
  ['PMR446 Kanal 8', 'Lisanssız el telsizi (son analog kanal 8 / 16)', '446.09375 MHz', 'pmr'],
  ['Amatör 2 m FM çağrı', 'IARU 1. Bölge çağrı frekansı', '145.500 MHz', 'amator'],
  ['Amatör 70 cm FM çağrı', 'IARU 1. Bölge çağrı frekansı', '433.500 MHz', 'amator']
];

var NATO = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');

var PROWORDS = [
  ['MAYDAY', 'Can tehlikesi: hayati ve acil yardım gerekiyor.'],
  ['PAN-PAN', 'Acil ama hayati olmayan durum (arıza, yaralı).'],
  ['SECURITE', 'Seyir ya da hava güvenliği duyurusu.'],
  ['TAMAM (Over)', 'Sözüm bitti, cevap bekliyorum.'],
  ['ANLAŞILDI (Roger)', 'Mesajını aldım.'],
  ['TEKRARLA (Say again)', 'Son mesajı yinele.'],
  ['BEKLE (Wait)', 'Kısa bir süre bekle.'],
  ['BİTTİ (Out)', 'Görüşme sona erdi, cevap beklemiyorum.']
];

var GROUND = [
  ['V', 'Yardım gerekli'],
  ['X', 'Tıbbi yardım gerekli'],
  ['N', 'Hayır'],
  ['Y', 'Evet'],
  ['→', 'Bu yöne gidiyoruz']
];

var BEAUFORT = [
  [0, '< 1', 'Sakin', 'Ayna gibi deniz. Duman dik yükselir.'],
  [1, '1–3', 'Esinti', 'Pulsu dalgacıklar, köpük yok.'],
  [2, '4–6', 'Hafif', 'Küçük dalgacıklar; yaprak hışırdar.'],
  [3, '7–10', 'Tatlı', 'Dalga tepeleri kırılmaya başlar; bayrak açılır.'],
  [4, '11–16', 'Orta', 'Sık beyaz köpük, ~1 m dalga. Toz kalkar.'],
  [5, '17–21', 'Sert', 'Orta dalga, serpinti. Küçük tekne için sınır.'],
  [6, '22–27', 'Kuvvetli', '~3 m dalga, beyaz köpük her yerde. Şemsiye zor tutulur.'],
  [7, '28–33', 'Fırtınamsı', 'Deniz kabarır, köpük şeritleri. Rüzgâra karşı yürümek zor.'],
  [8, '34–40', 'Fırtına', '~5,5 m dalga. Dallar kırılır.'],
  [9, '41–47', 'Kuvvetli fırtına', '~7 m dalga, görüş azalır. Çatı kiremitleri uçar.'],
  [10, '48–55', 'Tam fırtına', '~9 m dalga. Ağaçlar devrilir.']
];

var CLOUDS = [
  ['Pamuk bulutlar (kümülüs), yatay tabanlı', 'İyi hava. Öğleden sonra hızla dikleşiyorsa dikkat.'],
  ['Yüksek ince tüy bulutlar (sirrüs), çoğalıyor', '12–24 saat içinde hava bozabilir.'],
  ['Gökyüzü gri tabakayla kaplanıyor, güneş/ay çevresinde hale', 'Yağış yaklaşıyor (genellikle 12 saat içinde).'],
  ['Kule gibi yükselen, tepesi örs şeklinde (kümülonimbüs)', 'Sağanak, dolu, yıldırım: hemen sığınak.'],
  ['Akşam kızıllığı batıda', 'Ertesi gün genellikle güzel hava.'],
  ['Sabah kızıllığı doğuda, rüzgâr güneye dönüyor', 'Gün içinde bozulma olası.']
];

var BAG = [
  ['Su', 'Kişi başı günde 4 litre, en az 3 günlük'],
  ['Kolay açılır konserve ve kuru gıda', '3 günlük; çocuk ve özel diyet ihtiyaçları'],
  ['El feneri ve yedek pil', 'Kafa lambası eller serbest kalır'],
  ['Düdük', 'Enkaz altında sesini duyurmak için'],
  ['İlk yardım çantası', 'Gazlı bez, bandaj, turnike, eldiven, makas'],
  ['Kişisel ilaçlar ve reçete kopyası', 'En az 7 günlük'],
  ['Kimlik, tapu, sigorta fotokopileri', 'Su geçirmez poşette'],
  ['Nakit para', 'Bozuk ve küçük banknot'],
  ['Powerbank ve şarj kablosu', 'Dolu tut, 3 ayda bir kontrol et'],
  ['Pilli ya da el dinamolu radyo', 'Elektrik ve internet yokken resmi duyurular için'],
  ['Termal örtü ve battaniye', ''],
  ['Yedek giysi, iç çamaşırı, çorap', 'Mevsime uygun'],
  ['Sağlam ayakkabı ve iş eldiveni', 'Cam ve moloz için'],
  ['Toz maskesi', 'FFP2 tercih'],
  ['Hijyen: ıslak mendil, sabun, ped, tuvalet kâğıdı', ''],
  ['Çöp poşeti ve bant', 'Tuvalet, örtü, su geçirmezlik'],
  ['Çakı ve çok amaçlı alet', ''],
  ['Çakmak ve kibrit', 'Su geçirmez kapta'],
  ['Kalem ve not defteri', 'Önemli telefonlar yazılı olsun'],
  ['Yedek gözlük', ''],
  ['Bebek, yaşlı ve evcil hayvan ihtiyaçları', 'Mama, bez, tasma']
];

var CITIES = [
  ['İstanbul', 41.0082, 28.9784], ['Ankara', 39.9334, 32.8597], ['İzmir', 38.4237, 27.1428], ['Bursa', 40.1885, 29.0610],
  ['Antalya', 36.8969, 30.7133], ['Adana', 37.0000, 35.3213], ['Konya', 37.8746, 32.4932], ['Gaziantep', 37.0662, 37.3833],
  ['Kayseri', 38.7312, 35.4787], ['Samsun', 41.2867, 36.33], ['Trabzon', 41.0015, 39.7178], ['Erzurum', 39.9043, 41.2679],
  ['Van', 38.5012, 43.3729], ['Diyarbakır', 37.9144, 40.2306], ['Hatay', 36.2021, 36.1603], ['Malatya', 38.3552, 38.3095],
  ['Kahramanmaraş', 37.5753, 36.9228], ['Eskişehir', 39.7767, 30.5206], ['Muğla', 37.2153, 28.3636], ['Çanakkale', 40.1553, 26.4142]
];

// 30 saniyede özet ve öncelik (1 hayati, 2 önemli, 3 bilgi)
var QUICK = {
"cpr": [
1,
"112’yi ara, göğsün ortasına bastır: 5–6 cm, dakikada 110. Durma."
],
"cpr-cocuk": [
1,
"5 kurtarıcı nefes, sonra 30 bası 2 nefes. Bebekte 2 parmak, çocukta tek el."
],
"kanama": [
1,
"Temiz bezle yaraya sert ve kesintisiz bastır. Durmuyorsa kol/bacakta turnike, saati yaz."
],
"bogulma": [
1,
"Öksürebiliyorsa öksürt. Öksüremiyorsa 5 sırt vuruşu, 5 karın baskısı, cisim çıkana dek."
],
"koma": [
2,
"Nefes alıyor ama bilinci kapalıysa yan yatır, başı geride tut, nefesini izle."
],
"sok": [
1,
"112. Sırtüstü yatır, ört, sıcak tut. Yiyecek-içecek verme."
],
"yanik": [
2,
"En az 10–20 dakika serin akan suyla soğut, takıları çıkar, streç filmle gevşek ört."
],
"kirik": [
2,
"Bulduğun gibi sabitle, düzeltmeye çalışma, iki eklemi kapsayan atel yap."
],
"aski": [
3,
"Kol dirsekten bükük göğsün önünde, üçgen sargı kolu taşısın, düğüm boynun yanında."
],
"tasima": [
2,
"Sadece hemen bir tehlike varsa: arkasından koltuk altından kavra, geriye sürükle."
],
"hipotermi": [
2,
"Soğuktan çıkar, ıslak giysiyi değiştir, gövdeyi ısıt; ovma, alkol verme."
],
"sicak": [
1,
"112. Gölgeye al, ıslak bez ve yelpazeyle hızla soğut, bilinçliyse su ver."
],
"isirik": [
2,
"Hareketsiz kal, uzvu sabitle, hastaneye git. Kesme, emme, turnike yok."
],
"ezilme": [
1,
"Yerini ekiplere bildir, konuş, moral ver; saatlerce sıkışmış uzvu ekipsiz kurtarma."
],
"nobet": [
2,
"Etrafı güvenli yap, başı koru, tutma, ağzına bir şey koyma; 5 dakikayı geçerse 112."
],
"kalp": [
1,
"Göğüs ağrısı ya da yüz-kol-konuşma bozukluğunda hemen 112, saati not et."
],
"zehir": [
2,
"Ulusal Zehir Danışma 114’ü ara, kusturma. Karbonmonoksitte hemen temiz havaya."
],
"deprem": [
1,
"Sarsıntıda ÇÖK – KAPAN – TUTUN. Bitince ayakkabı, gaz vanası, toplanma alanı."
],
"enkaz": [
1,
"Hareketi azalt, ağzını kapat, boruya 3’er kez vur, düdük çal; bağırmak son çare."
],
"deprem-72": [
2,
"Önce güvenlik ve toplanma alanı, sonra SMS ile haber, pil ve su tasarrufu."
],
"sel": [
1,
"Hemen yükseğe çık, akan suya ve sel suyuna araçla girme."
],
"yangin": [
1,
"Alçal, kapıyı elinin tersiyle yokla, kapıları kapatarak çık; asansör yok."
],
"orman": [
1,
"112’yi ara, rüzgârın tersine ve yanlara kaç, yokuş yukarı kaçma."
],
"tsunami": [
1,
"Kıyıda güçlü sarsıntı ya da deniz çekilirse hemen yükseğe ya da içeri, yaya git."
],
"firtina": [
2,
"Gök gürültüsü 30 saniyeden yakınsa sığın; tepeden, tek ağaçtan, sudan uzaklaş."
],
"kimyasal": [
1,
"İçeri gir, kapı-pencere ve havalandırmayı kapat, üst kata çık."
],
"ucler": [
3,
"Öncelik sırası: nefes, barınak, su, yiyecek. Kaybolduysan dur, düşün, sonra karar ver."
],
"su": [
2,
"Süz, sonra 1 dakika kaynat ya da litreye 2 damla çamaşır suyu koyup 30 dakika bekle."
],
"ates": [
3,
"Korunaklı toprak zemin; tutuşturucu, çıra, yakıt sırasıyla. Söndürürken bol su."
],
"barinak": [
2,
"Önce zeminden yalıt, rüzgâra sırtını dön, barınağı küçük tut, kuru kal."
],
"yon": [
3,
"Güneş doğudan doğar; gölge çubuğu ya da Kutup Yıldızı ile kuzeyi bul."
],
"dugum": [
3,
"Sabit ilmek için kazık bağı, ucun kaçmaması için sekiz düğümü."
],
"harita-okuma": [
3,
"Yatay çizgi enlem, dikey çizgi boylam; kesin konumun haritanın altında yazar."
],
"yiyecek": [
3,
"Emin olmadığın bitkiyi ve hiçbir mantarı yeme; su yoksa yemek de yeme."
],
"suda": [
1,
"Kendini riske atmadan çıkar, 5 kurtarıcı nefesle başla, sonra kalp masajı."
],
"elektrik": [
1,
"Önce akımı kes, sonra dokun. Nefes yoksa kalp masajı; her zaman hastane."
],
"kafa": [
2,
"Boyun şüphesinde başı sabit tut, hareket ettirme; kusma ya da bilinç bulanıklığında 112."
],
"seker": [
2,
"Yutabiliyorsa 3–4 kesme şeker ya da meyve suyu ver; bilinci kapalıysa ağızdan bir şey verme."
],
"astim": [
2,
"Oturt, kendi mavi spreyinden 30–60 saniyede bir puf, en fazla 10; düzelmezse 112."
],
"burun": [
3,
"Öne eğil, burnun yumuşak kısmını 10–15 dakika sık, başı geriye yatırma."
],
"goz": [
2,
"Ovma; bol suyla yıka. Saplanan cismi çıkarma, iki gözü de kapat, hastane."
],
"hayvan-isirik": [
2,
"Yarayı 15 dakika sabunlu suyla yıka, aynı gün kuduz aşısı için sağlık kuruluşuna git."
],
"heyelan": [
2,
"Çatlak, eğilen ağaç ya da gürültü fark edersen yamaçtan yana doğru uzaklaş."
],
"cig": [
2,
"Çığın kenarına kaç; dururken yüzünün önünde hava boşluğu aç, bir kolunu yukarı uzat."
],
"soguk": [
2,
"Araçta kal, motoru saatte 10 dakika çalıştır, egzozu kardan temizle."
],
"sicak-dalga": [
2,
"11:00–16:00 güneşten kaçın, susamadan su iç, yaşlıları ve çocukları kontrol et."
],
"elektrik-kesinti": [
3,
"Buzdolabını açma, fener kullan, jeneratörü yalnız dışarıda çalıştır."
],
"yaban": [
2,
"Koşma; kendini büyük göster, yavaşça geri çekil. Ayı saldırırsa yüzüstü yat, enseni koru."
],
"kamp": [
3,
"Rotanı birine bildir, telefonu ve powerbank’i doldur, dönüşü gün batımından önce planla."
],
"gece": [
2,
"Dur, konumunu kaydet, patikada kal; gerekirse güvenli yerde sabahı bekle."
],
"denize-dusme": [
1,
"Bağır, gözünü ayırma, yüzer bir şey at, konumu kaydet, Kanal 16."
],
"seyir-isik": [
3,
"Kırmızı iskele (sol), yeşil sancak (sağ); ikisini birden görüyorsan sağa dön."
],
"deniz-harita": [
3,
"Küçük rakamlar metre cinsinden derinlik; artı ya da yıldız işareti kaya demektir."
]
};
GUIDES.forEach(function (g) { var q = QUICK[g.id]; if (q) { g.pri = q[0]; g.q = q[1]; } else { g.pri = 3; g.q = g.sum; } });
