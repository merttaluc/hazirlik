// Hazırlık — internetsiz hesaplamalar: güneş, ay, koordinat dönüşümleri, mesafe/yön.
// Güneş ve ay formülleri: Jean Meeus "Astronomical Algorithms" tabanlı, SunCalc ile aynı yaklaşım.
var Hesap = (function () {
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, tan = Math.tan, asin = Math.asin, atan = Math.atan2, acos = Math.acos, rad = PI / 180;
  var LT = { N: 'K', S: 'G', E: 'D', W: 'B', dirs: ['K', 'KKD', 'KD', 'DKD', 'D', 'DGD', 'GD', 'GGD', 'G', 'GGB', 'GB', 'BGB', 'B', 'BKB', 'KB', 'KKB'] };
  function setLang(l) { if (l === 'en') LT = { N: 'N', S: 'S', E: 'E', W: 'W', dirs: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'] }; }
  var dayMs = 864e5, J1970 = 2440588, J2000 = 2451545, e = rad * 23.4397, J0 = 0.0009;

  function toDays(date) { return date.valueOf() / dayMs - 0.5 + J1970 - J2000; }
  function fromJulian(j) { return new Date((j + 0.5 - J1970) * dayMs); }
  function declination(l, b) { return asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)); }
  function rightAscension(l, b) { return atan(sin(l) * cos(e) - tan(b) * sin(e), cos(l)); }
  function solarMeanAnomaly(d) { return rad * (357.5291 + 0.98560028 * d); }
  function eclipticLongitude(M) {
    var C = rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M));
    return M + C + rad * 102.9372 + PI;
  }
  function sunCoords(d) { var M = solarMeanAnomaly(d), L = eclipticLongitude(M); return { dec: declination(L, 0), ra: rightAscension(L, 0) }; }
  function julianCycle(d, lw) { return Math.round(d - J0 - lw / (2 * PI)); }
  function approxTransit(Ht, lw, n) { return J0 + (Ht + lw) / (2 * PI) + n; }
  function solarTransitJ(ds, M, L) { return J2000 + ds + 0.0053 * sin(M) - 0.0069 * sin(2 * L); }
  function hourAngle(h, phi, d) { return acos((sin(h) - sin(phi) * sin(d)) / (cos(phi) * cos(d))); }

  // Güneşin doğuş/batış/alacakaranlık saatleri (yerel saatle Date nesneleri)
  function sunTimes(date, lat, lng) {
    var lw = rad * -lng, phi = rad * lat, d = toDays(date), n = julianCycle(d, lw), ds = approxTransit(0, lw, n),
      M = solarMeanAnomaly(ds), L = eclipticLongitude(M), dec = declination(L, 0), Jnoon = solarTransitJ(ds, M, L);
    function pair(h) {
      var w = hourAngle(h * rad, phi, dec);
      if (isNaN(w)) return [null, null];
      var Jset = solarTransitJ(approxTransit(w, lw, n), M, L), Jrise = Jnoon - (Jset - Jnoon);
      return [fromJulian(Jrise), fromJulian(Jset)];
    }
    var s = pair(-0.833), c = pair(-6);
    return { noon: fromJulian(Jnoon), sunrise: s[0], sunset: s[1], dawn: c[0], dusk: c[1] };
  }

  function moonCoords(d) {
    var L = rad * (218.316 + 13.176396 * d), M = rad * (134.963 + 13.064993 * d), F = rad * (93.272 + 13.229350 * d),
      l = L + rad * 6.289 * sin(M), b = rad * 5.128 * sin(F), dt = 385001 - 20905 * cos(M);
    return { ra: rightAscension(l, b), dec: declination(l, b), dist: dt };
  }

  // Ay: aydınlanan oran (0–1) ve evre (0 yeni ay, 0.5 dolunay)
  function moon(date) {
    var d = toDays(date), s = sunCoords(d), m = moonCoords(d), sdist = 149598000,
      phi = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra)),
      inc = atan(sdist * sin(phi), m.dist - sdist * cos(phi)),
      angle = atan(cos(s.dec) * sin(s.ra - m.ra), sin(s.dec) * cos(m.dec) - cos(s.dec) * sin(m.dec) * cos(s.ra - m.ra));
    return { fraction: (1 + cos(inc)) / 2, phase: 0.5 + 0.5 * inc * (angle < 0 ? -1 : 1) / PI };
  }
  function moonName(p) {
    if (p < 0.03 || p > 0.97) return 'Yeni ay';
    if (p < 0.22) return 'Büyüyen hilal';
    if (p < 0.28) return 'İlk dördün';
    if (p < 0.47) return 'Büyüyen şişkin ay';
    if (p < 0.53) return 'Dolunay';
    if (p < 0.72) return 'Küçülen şişkin ay';
    if (p < 0.78) return 'Son dördün';
    return 'Küçülen hilal';
  }
  // Bir sonraki dolunay ve yeni ay (saatlik tarama)
  function nextPhases(date) {
    var out = {}, prev = moon(date).phase;
    for (var h = 1; h < 24 * 31 && (!out.full || !out.nw); h++) {
      var t = new Date(date.valueOf() + h * 36e5), p = moon(t).phase;
      if (!out.full && prev < 0.5 && p >= 0.5) out.full = t;
      if (!out.nw && p < prev - 0.5) out.nw = t;
      prev = p;
    }
    return out;
  }

  // ---- Koordinatlar ----
  function dms(v, pos, neg) {
    var a = Math.abs(v), d = Math.floor(a), mf = (a - d) * 60, m = Math.floor(mf), s = (mf - m) * 60;
    if (s >= 59.95) { s = 0; m++; } if (m === 60) { m = 0; d++; }
    return d + '°' + String(m).padStart(2, '0') + '′' + s.toFixed(1).padStart(4, '0') + '″' + (v >= 0 ? pos : neg);
  }
  function toDMS(lat, lon) { return dms(lat, LT.N, LT.S) + ' ' + dms(lon, LT.E, LT.W); }

  function toUTM(lat, lon) {
    var zone = Math.floor((lon + 180) / 6) + 1;
    if (lat >= 56 && lat < 64 && lon >= 3 && lon < 12) zone = 32;
    if (lat >= 72 && lat < 84) { if (lon >= 0 && lon < 9) zone = 31; else if (lon >= 9 && lon < 21) zone = 33; else if (lon >= 21 && lon < 33) zone = 35; else if (lon >= 33 && lon < 42) zone = 37; }
    var a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), e4 = e2 * e2, e6 = e4 * e2, ep2 = e2 / (1 - e2);
    var phi = lat * rad, lam = lon * rad, lam0 = ((zone - 1) * 6 - 180 + 3) * rad;
    var N = a / Math.sqrt(1 - e2 * sin(phi) * sin(phi)), T = tan(phi) * tan(phi), C = ep2 * cos(phi) * cos(phi), A = cos(phi) * (lam - lam0);
    var M = a * ((1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256) * phi - (3 * e2 / 8 + 3 * e4 / 32 + 45 * e6 / 1024) * sin(2 * phi)
      + (15 * e4 / 256 + 45 * e6 / 1024) * sin(4 * phi) - (35 * e6 / 3072) * sin(6 * phi));
    var E = k0 * N * (A + (1 - T + C) * Math.pow(A, 3) / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5) / 120) + 500000;
    var Nn = k0 * (M + N * tan(phi) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4) / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6) / 720));
    if (lat < 0) Nn += 1e7;
    var band = 'CDEFGHJKLMNPQRSTUVWXX'.charAt(Math.max(0, Math.min(20, Math.floor((lat + 80) / 8))));
    return { zone: zone, band: band, E: E, N: Nn };
  }
  function utmText(lat, lon) {
    if (lat < -80 || lat > 84) return 'Kutup bölgesi (UPS)';
    var u = toUTM(lat, lon);
    return u.zone + u.band + ' ' + Math.floor(u.E) + ' ' + LT.E + '  ' + Math.floor(u.N) + ' ' + LT.N;
  }
  function toMGRS(lat, lon) {
    if (lat < -80 || lat > 84) return '—';
    var u = toUTM(lat, lon), set = u.zone % 6 || 6;
    var cols = ['ABCDEFGH', 'JKLMNPQR', 'STUVWXYZ'][(set - 1) % 3];
    var colL = cols.charAt(Math.floor(u.E / 100000) - 1);
    var rows = 'ABCDEFGHJKLMNPQRSTUV', ri = Math.floor(u.N / 100000) % 20;
    if (set % 2 === 0) ri = (ri + 5) % 20;
    var e5 = String(Math.floor(u.E % 100000)).padStart(5, '0'), n5 = String(Math.floor(u.N % 100000)).padStart(5, '0');
    return u.zone + u.band + ' ' + colL + rows.charAt(ri) + ' ' + e5 + ' ' + n5;
  }

  function distance(a1, o1, a2, o2) {
    var R = 6371008.8, dA = (a2 - a1) * rad, dO = (o2 - o1) * rad;
    var h = sin(dA / 2) * sin(dA / 2) + cos(a1 * rad) * cos(a2 * rad) * sin(dO / 2) * sin(dO / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function bearing(a1, o1, a2, o2) {
    var y = sin((o2 - o1) * rad) * cos(a2 * rad), x = cos(a1 * rad) * sin(a2 * rad) - sin(a1 * rad) * cos(a2 * rad) * cos((o2 - o1) * rad);
    return (atan(y, x) / rad + 360) % 360;
  }
  function compassName(deg) {
    return LT.dirs[Math.round(deg / 22.5) % 16];
  }
  function fmtDist(m) { return m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(m < 10000 ? 2 : 1).replace('.', ',') + ' km'; }

  return { setLang: setLang, L: function () { return LT; }, sunTimes: sunTimes, moon: moon, moonName: moonName, nextPhases: nextPhases, toDMS: toDMS, toUTM: toUTM, utmText: utmText, toMGRS: toMGRS,
    distance: distance, bearing: bearing, compassName: compassName, fmtDist: fmtDist };
})();
if (typeof module !== 'undefined') module.exports = Hesap;
