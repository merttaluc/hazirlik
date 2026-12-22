// Hazırlık — düğüm çizimleri (şematik). Gri: ana ip, turuncu: uç (çalışan kısım).
// Sonra çizilen ip üstte görünür; koyu kenar, altta kalan ipi ayırır.
var KNOTS = (function () {
  function rope(d, w) { return '<path class="kh" d="' + d + '"/><path class="' + (w ? 'kw' : 'ks') + '" d="' + d + '"/>'; }
  function arrow(d) { return '<path class="ka" d="' + d + '" marker-end="url(#kah)"/>'; }
  var pole = '<rect x="84" y="4" width="32" height="122" rx="6" class="kp"/>';
  var main = function (d) { return '<path class="kh" style="stroke-width:16" d="' + d + '"/><path class="ks" style="stroke-width:11" d="' + d + '"/>'; };
  var thin = function (d) { return '<path class="kh" style="stroke-width:9" d="' + d + '"/><path class="kw" style="stroke-width:5" d="' + d + '"/>'; };
  return {
    // Kazık bağı (bowline): küçük halka = "tavşan deliği", uç = "tavşan"
    kazik: [
      ['1. Ana ipte küçük bir halka yap (ip kendi üstünden geçsin); uçla büyük halkayı oluştur',
        rope('M100 4 V58 C100 74 62 74 60 54 C58 34 98 30 120 60', false) +
        rope('M118 58 C138 78 136 120 100 121 C62 122 58 98 78 88', true) + arrow('M78 86 C78 76 78 66 79 54')],
      ['2. Ucu küçük halkadan aşağıdan yukarı çıkar, ana ipin arkasından dolandır',
        rope('M80 24 C82 6 118 6 118 24', true) + rope('M78 88 C79 80 80 74 80 66', true) +
        rope('M100 4 V58 C100 74 62 74 60 54 C58 34 98 30 120 60', false) +
        rope('M118 58 C138 78 136 120 100 121 C62 122 58 98 78 88', true) + rope('M80 66 C80 50 80 36 80 24', true) +
        arrow('M118 28 C118 38 100 40 92 50')],
      ['3. Ucu aynı halkadan aşağı geri sok, uçla ana ipi zıt yönlere çekip sık',
        rope('M80 24 C82 6 118 6 118 24', true) + rope('M78 88 C79 80 80 74 80 66', true) + rope('M90 64 C90 74 91 82 94 92', true) +
        rope('M100 4 V58 C100 74 62 74 60 54 C58 34 98 30 120 60', false) +
        rope('M118 58 C138 78 136 120 100 121 C62 122 58 98 78 88', true) + rope('M80 66 C80 50 80 36 80 24', true) + rope('M118 24 C118 36 92 38 90 64', true)]
    ],
    // Sekiz düğümü
    sekiz: [
      ['1. Ucu ana ipin üstünden geçirerek halka yap',
        rope('M6 72 H118', false) + rope('M118 72 C154 72 156 26 120 24 C90 22 80 48 86 100', true) + arrow('M88 104 C70 118 50 104 56 86')],
      ['2. Ucu ana ipin arkasından dolandır, ilk halkanın içinden geçir, sık: 8 şekli oluşur',
        rope('M6 86 C30 86 50 84 70 76 C90 68 100 50 120 40', false) + rope('M120 40 C140 30 166 40 160 62 C154 84 126 86 110 78', true) +
        rope('M86 66 C104 58 140 56 194 58', true) + rope('M110 78 C92 70 84 46 64 40 C44 34 30 50 38 64 C46 78 70 74 86 66', true)]
    ],
    // Kroze
    kroze: [
      ['1. İpi direğin önünden çapraz geçir, arkadan dolandır',
        pole + rope('M4 30 H84 L116 48', false) + arrow('M122 54 C134 60 132 66 120 64 L88 60')],
      ['2. İkinci turu birincinin altına paralel at; ucu bu turun altından çıkar, sık',
        pole + rope('M84 72 H196', true) + rope('M4 30 H84 L116 48', false) + rope('M84 56 L116 84', true)]
    ],
    // Prusik
    prusik: [
      ['1. İnce halka ipi kalın ipin etrafına dola, halkanın ucunu kendi içinden geçir (1 tur)',
        main('M100 2 V128') + thin('M78 50 C110 44 122 50 122 54') + thin('M96 58 C96 80 104 80 104 58') + thin('M100 78 V104') + arrow('M130 58 C140 50 138 36 128 34')],
      ['2. Aynı şekilde 3 tur sar, düzgünce yan yana diz; yük altında kilitlenir',
        main('M100 2 V128') + thin('M78 30 C110 24 122 30 122 34') + thin('M78 46 C110 40 122 46 122 50') + thin('M78 62 C110 56 122 62 122 66') +
        thin('M96 70 C96 90 104 90 104 70') + thin('M100 88 V112') + '<circle cx="100" cy="118" r="8" class="kring"/>']
    ],
    // Çadır gergisi
    gergi: [
      ['1. İpi kazığa dola, ucu ana ipe doğru geri getir',
        '<path d="M92 118 L108 118 L100 128 Z" class="kp"/><rect x="96" y="84" width="8" height="36" class="kp"/>' +
        rope('M10 6 L96 92', false) + rope('M96 92 C100 100 110 98 108 88 L132 50', true) + arrow('M134 46 C124 34 104 36 96 50')],
      ['2. Halkanın içinde ana ipe 2 tur, dışında 1 tur sar; kaydırarak gerginliği ayarla',
        '<path d="M92 118 L108 118 L100 128 Z" class="kp"/><rect x="96" y="84" width="8" height="36" class="kp"/>' +
        rope('M10 6 L96 92', false) + rope('M96 92 C100 100 110 98 108 88 L120 62', true) +
        rope('M120 62 C112 56 90 62 74 70', true) + rope('M70 58 C82 50 104 46 116 52', true) + rope('M64 46 C76 38 98 34 110 40', true) + rope('M54 32 C66 24 86 22 100 26 L150 8', true)]
    ]
,
    // ---- Harita okuma çizimleri ----
    'hk-koord': [['Nokta iki çizginin arasındaysa aradaki payı gözle böl', 
      '<rect x="0" y="0" width="200" height="130" fill="#1C2320"/>' +
      '<path d="M0 22H200M0 108H200M30 0V130M170 0V130" stroke="#F5A524" stroke-opacity=".5"/>' +
      '<text x="4" y="18" class="kt">38°30′</text><text x="4" y="104" class="kt">38°29′</text><text x="33" y="128" class="kt">27°12′</text><text x="173" y="128" class="kt" text-anchor="end">27°13′</text>' +
      '<path d="M100 44V108M100 44H30" stroke="#E8ECE9" stroke-dasharray="3 3"/>' +
      '<circle cx="100" cy="44" r="7" fill="#7CC4FF" stroke="#0E1110" stroke-width="2"/>' +
      '<text x="106" y="38" class="kb">38°29′45″</text><text x="104" y="98" class="kb">27°12′30″</text>' +
      '<text x="6" y="64" class="ks2">¼ aşağıda → 45″</text><text x="106" y="76" class="ks2">yarıda → 30″</text>']],
    'hk-dms': [['Ondalık dereceden derece-dakika-saniyeye', 
      '<rect x="0" y="0" width="200" height="130" fill="#1C2320"/>' +
      '<text x="100" y="24" text-anchor="middle" class="kb">38.480°</text>' +
      '<text x="100" y="50" text-anchor="middle" class="kt">0.480 × 60 = 28.8′</text>' +
      '<text x="100" y="74" text-anchor="middle" class="kt">0.8 × 60 = 48″</text>' +
      '<path d="M40 86H160" stroke="#3A4440"/><text x="100" y="112" text-anchor="middle" class="kb">38°28′48″</text>']],
    'hk-olcek': [['Ölçek çubuğunu iki nokta arasına ardı ardına koy', 
      '<rect x="0" y="0" width="200" height="130" fill="#1C2320"/>' +
      '<circle cx="30" cy="60" r="6" fill="#7CC4FF"/><path d="M170 66 163 52h14z" fill="#5FD39A"/>' +
      '<path d="M30 60H170" stroke="#E8ECE9" stroke-dasharray="3 3"/>' +
      '<path d="M30 80v8h46v-8M76 88h46v-8M122 88h46v-8" stroke="#E8ECE9" stroke-width="2" fill="none"/>' +
      '<text x="53" y="104" text-anchor="middle" class="kt">1 km</text><text x="99" y="104" text-anchor="middle" class="kt">2 km</text><text x="145" y="104" text-anchor="middle" class="kt">3 km</text>' +
      '<text x="100" y="30" text-anchor="middle" class="ks2">çubuk = 1 km → ~3 km</text>']],
    'hk-yonlendir': [['Haritanın kuzeyini (▲) gerçek kuzeye çevir; harita araziyle aynı yöne bakar', 
      '<rect x="0" y="0" width="200" height="130" fill="#1C2320"/>' +
      '<g transform="rotate(-25 70 66)"><rect x="30" y="26" width="80" height="80" rx="6" fill="#27302B" stroke="#4A5A52"/><path d="M70 34l6 12h-12z" fill="#E5484D"/><path d="M40 90c20-20 40 10 60-30" stroke="#E0913A" stroke-width="3" fill="none"/></g>' +
      '<path d="M120 66h22" stroke="#E8ECE9" stroke-width="2" marker-end="url(#kah)"/>' +
      '<rect x="146" y="26" width="46" height="80" rx="8" fill="#27302B" stroke="#4A5A52"/><path d="M169 36l6 12h-12z" fill="#E5484D"/><path d="M152 90c10-20 20 10 34-30" stroke="#E0913A" stroke-width="3" fill="none"/>' +
      '<text x="169" y="122" text-anchor="middle" class="ks2">▲ = kuzey</text>']],
    'hk-yon': [['Yön, kuzeyden saat yönünde ölçülen açıdır', 
      '<rect x="0" y="0" width="200" height="130" fill="#1C2320"/>' +
      '<path d="M60 105V15" stroke="#E5484D" stroke-width="2"/><text x="60" y="13" text-anchor="middle" class="kb" style="fill:#E5484D">▲</text>' +
      '<path d="M60 105 150 45" stroke="#5FD39A" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path d="M60 65A40 40 0 0 1 93 83" stroke="#F5A524" stroke-width="2" fill="none"/>' +
      '<circle cx="60" cy="105" r="7" fill="#7CC4FF" stroke="#0E1110" stroke-width="2"/><path d="M150 52 143 38h14z" fill="#5FD39A"/>' +
      '<text x="96" y="72" class="kb">56°</text><text x="112" y="118" class="ks2">56° = KD</text>']],
    // ---- İlk yardım ve doğa çizimleri (çöp adam: gri = yaralı, mavi = yardım eden) ----
    'ilk-turnike': [['Yaranın 5–7 cm üstüne (kalbe yakın tarafa) sık, eklem üstüne değil; saati yaz',
      '<rect width="200" height="130" fill="#1C2320"/>' +
      '<path d="M8 64H168" stroke="#C9D0CC" stroke-width="22" stroke-linecap="round"/><circle cx="178" cy="64" r="12" fill="#C9D0CC"/>' +
      '<ellipse cx="134" cy="62" rx="9" ry="6" fill="#E5484D"/><rect x="94" y="49" width="12" height="30" rx="3" fill="#F5A524"/>' +
      '<path d="M106 96H130" stroke="#E8ECE9" stroke-width="1.5" marker-end="url(#kah)" marker-start="url(#kah)"/>' +
      '<text x="104" y="112" class="kt">5–7 cm</text><text x="126" y="44" class="ks2">yara</text><text x="10" y="40" class="ks2">kalp tarafı</text><text x="12" y="104" class="ks2">saati yaz</text>']],
    'yon-golge': [['Gölge ucunu işaretle, 15 dk bekle, yeni ucu işaretle: 1. işaret batı, 2. işaret doğu',
      '<rect width="200" height="130" fill="#1C2320"/><path d="M8 100H192" stroke="#3A4440"/>' +
      '<path d="M100 100V36" stroke="#8C7A62" stroke-width="5" stroke-linecap="round"/><path d="M100 100 40 86M100 100 70 94" stroke="#5A6560" stroke-width="3"/>' +
      '<path d="M22 82 160 114" stroke="#F5A524" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#kah)"/>' +
      '<circle cx="40" cy="86" r="5" fill="#F5A524"/><circle cx="70" cy="94" r="5" fill="#F5A524"/>' +
      '<text x="12" y="70" class="ks2">1. işaret = batı</text><text x="112" y="126" class="ks2">2. işaret = doğu</text><text x="108" y="34" class="ks2">çubuk</text>']],
    'yon-kutup': [['Büyük Ayı’nın kepçe ucundaki iki yıldızı birleştir, 5 katı uzat: Kutup Yıldızı kuzeydir',
      '<rect width="200" height="130" fill="#0B1220"/>' +
      '<path d="M130 118 82 10" stroke="#F5A524" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M130 118 122 100 146 96 154 114 130 118M146 96 166 88 180 82 194 88" stroke="#3A4A62" stroke-width="1.2" fill="none"/>' +
      [[130, 118], [122, 100], [146, 96], [154, 114], [166, 88], [180, 82], [194, 88]].map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="3" fill="#E8ECE9"/>'; }).join('') +
      '<circle cx="82" cy="12" r="5" fill="#F5A524"/><text x="92" y="16" class="ks2">Kutup Yıldızı = kuzey</text><text x="132" y="68" class="ks2">Büyük Ayı</text><text x="70" y="70" class="ks2">× 5</text>']],
    'su-klor': [['Litre başına 2 damla (bulanıksa 4) kokusuz çamaşır suyu, karıştır, 30 dakika bekle',
      '<rect width="200" height="130" fill="#1C2320"/>' +
      '<rect x="28" y="40" width="44" height="76" rx="10" fill="#16303F" stroke="#7CC4FF" stroke-width="2"/><rect x="40" y="28" width="20" height="14" rx="3" fill="#7CC4FF"/><text x="50" y="84" text-anchor="middle" class="kb">1 L</text>' +
      '<path d="M100 18 104 28A4 4 0 1 1 96 28z" fill="#E8ECE9"/><path d="M112 34 116 44A4 4 0 1 1 108 44z" fill="#E8ECE9"/><text x="96" y="66" class="kb">2 damla</text>' +
      '<circle cx="160" cy="88" r="22" fill="none" stroke="#F5A524" stroke-width="3"/><path d="M160 88V72M160 88 172 94" stroke="#F5A524" stroke-width="3" stroke-linecap="round"/><text x="140" y="124" class="kt">30 dk</text>']],
    'ilk-cpr': [["Göğsün ortasına el topuğu, kollar dik; 5–6 cm bastır, dakikada 100–120", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 116 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M100 72 L112 100 L140 106\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M72 38 L100 70\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M102 70 L118 98 L146 102\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"22\" r=\"10\" fill=\"#5AAEF0\"/><path d=\"M112 107 L148 108 L184 110\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 101 L78 104 L100 104\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 103 L112 105\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M112 105 L146 104 L182 106\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"100\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M72 42 L70 70 L66 94\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"66\" cy=\"96\" r=\"6\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><path d=\"M42 58 V86\" fill=\"none\" stroke=\"#F5A524\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#kah)\"/><text x=\"18\" y=\"52\" class=\"kt\" text-anchor=\"start\">5–6 cm</text><text x=\"108\" y=\"26\" class=\"ks2\" text-anchor=\"start\">dakikada 100–120</text><text x=\"108\" y=\"40\" class=\"ks2\" text-anchor=\"start\">kollar dik</text><text x=\"40\" y=\"128\" class=\"ks2\" text-anchor=\"start\">göğüs ortası</text>"]],
    'ilk-koma': [["Yan yatmış, üstteki el yanağın altında, üstteki diz dik açıda, baş hafif geride", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 116 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M120 90 L156 94 L190 96\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 90 L66 104 L94 108\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 86 L120 88\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 86 L142 106 L168 106\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"84\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M54 82 L72 96 L42 96\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"42\" cy=\"96\" r=\"5\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><circle cx=\"142\" cy=\"106\" r=\"5\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><text x=\"8\" y=\"58\" class=\"ks2\" text-anchor=\"start\">baş geride, ağız yere bakar</text><text x=\"132\" y=\"128\" class=\"ks2\" text-anchor=\"start\">üst diz dik açı</text><text x=\"8\" y=\"128\" class=\"ks2\" text-anchor=\"start\">el yanağın altında</text>"]],
    'ilk-sirt': [["Öne eğ, göğsünden destekle; kürek kemiklerinin arasına el topuğuyla 5 sert vuruş", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 124 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M136 78 L132 100 L128 122\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M138 40 L116 56 L72 78\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92 76 L94 98 L90 122\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M58 62 L56 80 L60 96\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M56 58 L92 74\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92 74 L102 98 L104 122\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"62\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M60 60 L62 80 L66 96\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M140 34 L138 76\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M140 76 L146 100 L150 122\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"142\" cy=\"20\" r=\"10\" fill=\"#5AAEF0\"/><path d=\"M140 40 L116 40 L82 50\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"80\" cy=\"52\" r=\"6\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><path d=\"M98 28 L86 42\" fill=\"none\" stroke=\"#F5A524\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#kah)\"/><text x=\"8\" y=\"22\" class=\"ks2\" text-anchor=\"start\">kürek kemikleri arası</text><text x=\"8\" y=\"36\" class=\"ks2\" text-anchor=\"start\">5 sert vuruş</text>"]],
    'ilk-heimlich': [["Arkasına geç; yumruğu göbeğin hemen üstüne koy, içeri ve yukarı doğru sert çek", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 124 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M96 80 L104 100 L110 122\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M90 38 L76 52 L66 60\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92 32 L94 78\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92 80 L90 100 L92 122\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"96\" cy=\"16\" r=\"10\" fill=\"#5AAEF0\"/><path d=\"M70 80 L74 100 L78 122\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 34 L68 78\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M66 80 L60 100 L56 122\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"62\" cy=\"20\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M62 40 L50 60 L44 74\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M92 40 L82 56 L60 60\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"58\" cy=\"60\" r=\"6\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><path d=\"M36 70 C 28 60 30 50 40 46\" fill=\"none\" stroke=\"#F5A524\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#kah)\"/><text x=\"118\" y=\"52\" class=\"ks2\" text-anchor=\"start\">içeri ve yukarı</text><text x=\"118\" y=\"66\" class=\"ks2\" text-anchor=\"start\">göbeğin üstü</text><text x=\"118\" y=\"80\" class=\"ks2\" text-anchor=\"start\">5 kez, sert</text>"]],
    'afet-cok': [["ÇÖK – KAPAN – TUTUN: sarsıntı bitene dek bu pozisyonda kal", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 114 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M66 12V116M133 12V116\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M36 94 L40 108 L20 110\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 70 L36 92\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 92 L46 108 L26 110\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"56\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M33 74 L42 88 L46 100\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M116 94 L104 108 L128 110\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M98 80 L116 92\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M118 92 L106 106 L130 108\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"90\" cy=\"82\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M98 80 L88 70 L84 78\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"86\" cy=\"72\" r=\"5\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><path d=\"M140 58H196M146 58V114M190 58V114\" stroke=\"#8C7A62\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M178 94 L166 108 L190 110\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160 80 L178 92\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M180 92 L168 106 L192 108\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"152\" cy=\"82\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M160 84 L180 80 L192 72\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"190\" cy=\"72\" r=\"5\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><text x=\"33\" y=\"128\" class=\"kb\" text-anchor=\"middle\">ÇÖK</text><text x=\"100\" y=\"128\" class=\"kb\" text-anchor=\"middle\">KAPAN</text><text x=\"167\" y=\"128\" class=\"kb\" text-anchor=\"middle\">TUTUN</text>"]],
    'ilk-aski': [["Kol dirsekten 90° bükük göğsün önünde; üçgen sargı kolu taşır, düğüm boynun yanında", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><rect x=\"80\" y=\"36\" width=\"40\" height=\"80\" rx=\"16\" fill=\"#D5DBD7\"/><circle cx=\"100\" cy=\"20\" r=\"11\" fill=\"#D5DBD7\"/><path d=\"M118 42 L126 74 L128 104\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M82 42 L74 74 L112 66\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M68 84 L124 30 L118 86 Z\" fill=\"rgba(245,165,36,.55)\" stroke=\"#F5A524\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M68 84 C 72 50 84 30 98 30\" fill=\"none\" stroke=\"#F5A524\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"124\" cy=\"30\" r=\"5\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><text x=\"134\" y=\"32\" class=\"ks2\" text-anchor=\"start\">düğüm</text><text x=\"134\" y=\"66\" class=\"ks2\" text-anchor=\"start\">el dirsekten</text><text x=\"134\" y=\"78\" class=\"ks2\" text-anchor=\"start\">biraz yüksek</text><text x=\"8\" y=\"124\" class=\"ks2\" text-anchor=\"start\">sargı kolu taşır</text>"]],
    'ilk-rautek': [["Arkasından kollarını koltuk altından geçir, ön kolunu kavra, geriye sürükle", "<rect width=\"200\" height=\"130\" fill=\"#1C2320\"/><path d=\"M6 116 H194\" stroke=\"#3A4440\" stroke-width=\"2\"/><path d=\"M50 86 L34 102 L40 114\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 48 L86 70 L104 82\" fill=\"none\" stroke=\"#2F7FC0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 44 L50 84\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 84 L70 104 L62 114\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"30\" r=\"10\" fill=\"#5AAEF0\"/><path d=\"M98 100 L140 104 L176 106\" fill=\"none\" stroke=\"#9AA39E\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M88 66 L96 98\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M96 98 L138 100 L174 102\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"88\" cy=\"54\" r=\"10\" fill=\"#D5DBD7\"/><path d=\"M88 72 L100 84 L112 82\" fill=\"none\" stroke=\"#D5DBD7\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M66 50 L90 74 L108 84\" fill=\"none\" stroke=\"#5AAEF0\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"106\" cy=\"83\" r=\"6\" fill=\"#F5A524\" stroke=\"#1C2320\" stroke-width=\"2\"/><path d=\"M36 124 H8\" fill=\"none\" stroke=\"#F5A524\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#kah)\"/><text x=\"44\" y=\"128\" class=\"ks2\" text-anchor=\"start\">geriye sürükle</text><text x=\"116\" y=\"66\" class=\"ks2\" text-anchor=\"start\">ön kolunu kavra</text>"]]
  };
})();

function knotSvg(inner, label) {
  return '<svg class="knot" viewBox="0 0 200 130" role="img" aria-label="' + label.replace(/"/g, '&quot;') + '"><defs><marker id="kah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E8ECE9"/></marker></defs>' + inner + '</svg>';
}
