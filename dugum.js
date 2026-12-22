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
      '<text x="96" y="72" class="kb">56°</text><text x="112" y="118" class="ks2">56° = KD</text>']]
  };
})();

function knotSvg(inner, label) {
  return '<svg class="knot" viewBox="0 0 200 130" role="img" aria-label="' + label.replace(/"/g, '&quot;') + '"><defs><marker id="kah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E8ECE9"/></marker></defs>' + inner + '</svg>';
}
