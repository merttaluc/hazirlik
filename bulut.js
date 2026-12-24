// Hazırlık — bulut ve gökyüzü çizimleri (CLOUDS listesiyle aynı sırada). Elle çizilmiş vektör, telifsiz.
var CLOUD_ART = (function () {
  function svg(id, inner, label) {
    return '<svg class="cloudart" viewBox="0 0 160 100" role="img" aria-label="' + label + '"><defs>' + inner.defs + '</defs>' + inner.body + '</svg>';
  }
  function puff(cx, cy, s, fill, shade) { // kabarık bulut: üst üste daireler + düz taban
    var c = [[-22, 4, 13], [-8, -6, 17], [10, -9, 19], [26, 2, 14], [0, 6, 16], [-30, 10, 9], [34, 10, 9]];
    var top = c.map(function (k) { return '<circle cx="' + (cx + k[0] * s) + '" cy="' + (cy + k[1] * s) + '" r="' + (k[2] * s) + '" fill="' + fill + '"/>'; }).join('');
    return top + '<rect x="' + (cx - 38 * s) + '" y="' + (cy + 8 * s) + '" width="' + (76 * s) + '" height="' + (9 * s) + '" rx="' + (4 * s) + '" fill="' + shade + '"/>';
  }
  return [
    // 0 Pamuk bulutlar (kümülüs), tabanı düz: güzel hava
    svg('c0', {
      defs: '<linearGradient id="c0s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8FD8"/><stop offset="1" stop-color="#A9D6F5"/></linearGradient>',
      body: '<rect width="160" height="100" fill="url(#c0s)"/>' + puff(48, 40, 0.8, '#FFFFFF', '#D3DEE8') + puff(118, 30, 0.55, '#FFFFFF', '#D3DEE8') + puff(112, 64, 0.45, '#FFFFFF', '#D3DEE8') +
        '<path d="M0 88 Q40 80 80 86 T160 84 V100 H0Z" fill="#5E8C4A"/>'
    }, 'Mavi gökte tabanı düz, kabarık beyaz bulutlar'),
    // 1 Yüksek ince tüy bulutlar (sirrüs)
    svg('c1', {
      defs: '<linearGradient id="c1s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F6FC0"/><stop offset="1" stop-color="#8CC4EE"/></linearGradient>',
      body: '<rect width="160" height="100" fill="url(#c1s)"/>' +
        ['M10 30 C40 18 70 22 96 12 C100 10 104 12 100 16', 'M30 52 C60 40 90 46 122 30 C126 28 130 31 125 34', 'M60 72 C86 62 110 66 150 50', 'M6 62 C24 56 40 58 58 50', 'M96 84 C112 78 130 80 154 72'].map(function (d, i) {
          return '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-opacity="' + (0.9 - i * 0.1) + '" stroke-width="' + (3.2 - i * 0.3) + '" stroke-linecap="round"/>';
        }).join('') +
        '<path d="M14 34 C38 26 62 28 84 22" fill="none" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>'
    }, 'Koyu mavi gökte yüksekte ince, tüy gibi beyaz çizgiler'),
    // 2 Gri tabaka ve güneş çevresinde hale
    svg('c2', {
      defs: '<linearGradient id="c2s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C9AA8"/><stop offset="1" stop-color="#C4CCD3"/></linearGradient><radialGradient id="c2g"><stop offset="0" stop-color="#FFFDF0"/><stop offset=".5" stop-color="#F3F0E2" stop-opacity=".8"/><stop offset="1" stop-color="#F3F0E2" stop-opacity="0"/></radialGradient>',
      body: '<rect width="160" height="100" fill="url(#c2s)"/><circle cx="96" cy="40" r="20" fill="url(#c2g)"/><circle cx="96" cy="40" r="7" fill="#FFFDF2"/>' +
        '<circle cx="96" cy="40" r="31" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="2.5"/><circle cx="96" cy="40" r="34" fill="none" stroke="#F4C98A" stroke-opacity=".35" stroke-width="2"/>' +
        '<path d="M0 66 Q40 60 80 66 T160 64 V76 Q120 72 80 78 T0 76Z" fill="#7D8995" opacity=".6"/><path d="M0 80 Q50 74 100 80 T160 78 V100 H0Z" fill="#6E7A86"/>'
    }, 'Gri tabakayla kaplı gökte soluk güneş ve çevresinde halka'),
    // 3 Kümülonimbüs: kule gibi, tepesi örs, altında yağmur ve şimşek
    svg('c3', {
      defs: '<linearGradient id="c3s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5D7FA0"/><stop offset="1" stop-color="#A7B9C9"/></linearGradient><linearGradient id="c3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#C9D2DB"/><stop offset="1" stop-color="#4B5563"/></linearGradient>',
      body: '<rect width="160" height="100" fill="url(#c3s)"/>' +
        '<path d="M34 16 Q80 4 132 14 Q118 20 104 22 Q112 34 110 46 Q124 50 120 62 Q104 70 80 68 Q52 70 40 62 Q34 52 48 46 Q44 34 56 22 Q44 20 34 16Z" fill="url(#c3c)"/>' +
        '<path d="M48 66 L40 94M58 68 L50 96M68 68 L60 96M90 68 L82 96M100 66 L92 94M110 64 L102 92" stroke="#3B4654" stroke-width="2.5" stroke-opacity=".7"/>' +
        '<path d="M80 68 L72 82 L80 82 L72 96" fill="none" stroke="#FFE066" stroke-width="2.5" stroke-linejoin="round"/>'
    }, 'Kule gibi yükselen, tepesi düz örs şeklinde koyu bulut, altında yağmur ve şimşek'),
    // 4 Akşam kızıllığı batıda
    svg('c4', {
      defs: '<linearGradient id="c4s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3A67"/><stop offset=".55" stop-color="#E2725B"/><stop offset="1" stop-color="#F9C46B"/></linearGradient>',
      body: '<rect width="160" height="100" fill="url(#c4s)"/><circle cx="52" cy="78" r="14" fill="#FFD27A"/>' +
        '<path d="M70 40 Q100 34 140 40" stroke="#F08A6A" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/><path d="M20 50 Q50 44 86 50" stroke="#F5A07A" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>' +
        '<path d="M0 78 Q30 72 60 80 T120 76 T160 80 V100 H0Z" fill="#2A2320"/><text x="8" y="94" class="artlbl">batı</text>'
    }, 'Akşam batıda kızıl gökyüzü ve batan güneş'),
    // 5 Sabah kızıllığı doğuda, rüzgâr dönüyor
    svg('c5', {
      defs: '<marker id="c5a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FFFFFF"/></marker><linearGradient id="c5s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4A73"/><stop offset=".6" stop-color="#C9605A"/><stop offset="1" stop-color="#F28A55"/></linearGradient>',
      body: '<rect width="160" height="100" fill="url(#c5s)"/><circle cx="128" cy="80" r="13" fill="#FFB06A"/>' +
        '<path d="M20 30 Q60 22 100 30 T150 28" stroke="#E07C6E" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/><path d="M10 48 Q50 40 92 48" stroke="#D96B62" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>' +
        '<path d="M40 64 C52 58 60 66 72 62" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" marker-end="url(#c5a)"/>' +
        '<path d="M0 80 Q40 74 80 82 T160 78 V100 H0Z" fill="#2A2320"/><text x="152" y="94" class="artlbl" text-anchor="end">doğu</text><text x="40" y="58" class="artlbl">rüzgâr</text>'
    }, 'Sabah doğuda kızıl gökyüzü, doğan güneş ve dönen rüzgâr')
  ];
})();
