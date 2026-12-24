// Cansimidi — çevrimdışı acil durum uygulaması
// Saf JavaScript; sunucu, hesap ya da takip yok. Veriler yalnızca bu cihazda saklanır.
(function () {
  'use strict';

  // ---------- Yardımcılar ----------
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('hz.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('hz.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function pad(n) { return String(n).padStart(2, '0'); }
  function hm(d) { return d ? pad(d.getHours()) + ':' + pad(d.getMinutes()) : '—'; }
  function dur(ms) { var m = Math.max(0, Math.round(ms / 60000)); return m < 60 ? m + ' dk' : Math.floor(m / 60) + ' sa ' + (m % 60) + ' dk'; }
  function norm(s) { return String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  // ---------- Dil (Türkçe / English) ----------
  var LANG = store.get('lang', /^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en');
  var LOC = LANG === 'tr' ? 'tr-TR' : 'en-GB';
  var EN = window.I18N_EN || {};
  document.documentElement.lang = LANG;
  if (LANG === 'en') Hesap.setLang('en');
  // Bir metni çevirir; sayılar # olarak eşleşir ve yerine geri konur
  function T(s) {
    if (LANG === 'tr' || s == null) return s;
    var str = String(s), m = str.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
    if (!core) return str;
    if (EN[core] != null) return m[1] + EN[core] + m[3]; // sayılar dahil birebir eşleşme
    var nums = [], key = core.replace(/\d+(?:[.,]\d+)*/g, function (x) { nums.push(x); return '#'; });
    var v = EN[key];
    if (v == null) {
      // birleşik metinler: "A · B" parçaları ve "Etiket: değer" kalıbı ayrı çevrilir
      var out = core;
      if (core.indexOf(' · ') > 0) out = core.split(' · ').map(function (p) { return T(p); }).join(' · ');
      else { var mm = core.match(/^([^:]{2,40}:)\s+([\s\S]+)$/); if (mm && EN[mm[1]] != null) out = EN[mm[1]] + ' ' + T(mm[2]); }
      out = out.replace(/\(varsayılan\)/g, '(default)').replace(/\(VARSAYILAN\)/g, '(DEFAULT)').replace(/İstanbul/g, 'Istanbul').replace(/İSTANBUL/g, 'ISTANBUL');
      return out === core ? str : m[1] + out + m[3];
    }
    var i = 0;
    v = v.replace(/#/g, function () { var x = nums[i++] || ''; return /^\d+,\d{1,2}$/.test(x) ? x.replace(',', '.') : x; });
    return m[1] + v + m[3];
  }
  var TR_ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  function trTree(root) {
    if (LANG === 'tr' || !root) return;
    if (root.nodeType === 3) { var t = T(root.nodeValue); if (t !== root.nodeValue) root.nodeValue = t; return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.nodeName) || root.hasAttribute('data-notr')) return;
    TR_ATTR.forEach(function (k) { var v = root.getAttribute(k); if (v) { var t = T(v); if (t !== v) root.setAttribute(k, t); } });
    if (root.nodeName === 'TEXTAREA') return;
    for (var c = root.firstChild; c; c = c.nextSibling) trTree(c);
  }
  if (LANG === 'en' && window.MutationObserver) {
    new MutationObserver(function (list) {
      list.forEach(function (r) {
        if (r.type === 'characterData' || r.type === 'attributes') trTree(r.target);
        else r.addedNodes.forEach(function (n) { trTree(n); });
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TR_ATTR });
    document.title = 'Cansimidi';
    addEventListener('DOMContentLoaded', function () { trTree(document.body); });
    trTree(document.body);
  }
  function setLang(l) { store.set('lang', l); location.reload(); }

  function trUpper(s) { return String(s).toLocaleUpperCase('tr'); }

  var I = {
    home: 'M3 11 12 3l9 8v10H3z',
    aid: 'M12 7v10M7 12h10M4 4h16v16H4z',
    quake: 'M2 12h4l2-6 4 12 3-9 2 3h5',
    pin: 'M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22zM12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    morse: 'M3 12h2M8 12h5M16 12h2M20 12h1M4 6h16M4 18h16',
    radio: 'M5 9h14v11H5zM8 9 17 3M9 14h.01M12 14h5M12 17h5',
    sky: 'M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    fire: 'M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-3 3 0-2-1-4-3-6 0 4-4 6-4 12 0 4 3 7 7 7z',
    bag: 'M6 7h12l1 14H5zM9 7V5a3 3 0 0 1 6 0v2M9 13l2 2 4-4',
    tool: 'M9 2h6v5l-1 2v13h-4V9L9 7zM9 5h6',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
    back: 'M15 18l-6-6 6-6',
    moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
    book: 'M4 4h7v16H4zM13 4h7v16h-7z',
    chev: 'M9 6l6 6-6 6',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
    cloud: 'M7 17h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 10a3.5 3.5 0 0 0 1 7zM11 19l-2 3M15 19l-2 3',
    check: 'M4 4h16v16H4zM8 12l3 3 5-6',
    sms: 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5'
  };
  function tile(x) {
    return '<a class="tile" href="#' + x[0] + '" style="--tc:' + x[4] + '"><span class="ic">' + ic(x[3], 26) + '</span><b>' + x[1] + '</b><small>' + x[2] + '</small></a>';
  }
  function ic(name, size) { return '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"' + (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : '') + '><path d="' + I[name] + '"/></svg>'; }

  var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var STANDALONE = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  var FILE_MODE = location.protocol === 'file:';
  var IN_FRAME = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  var VER = '2.1';
  var LOGO = '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><path d="M256 58 L420 120 V246 C420 350 350 424 256 458 C162 424 92 350 92 246 V120 Z" fill="#E5484D"/><g stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"><path d="M256 150V178M256 322V350M156 250H184M328 250H356M185 179 205 199M307 301 327 321M327 179 307 199M205 301 185 321"/></g><circle cx="256" cy="250" r="48" fill="#FFFFFF"/><circle cx="256" cy="250" r="23" fill="#FFE3A3"/></svg>';
  // ---------- Kalıcı durum ----------
  var S = {
    pos: store.get('pos', null),       // son GPS konumu
    manual: store.get('manual', null), // elle seçilen şehir
    heading: null,
    battery: null,
    offline: 'bilinmiyor'
  };
  if (store.get('night', false)) document.documentElement.classList.add('night');
  if (store.get('lg', false)) document.documentElement.classList.add('lg');

  // ---------- Ses ----------
  var AC = null;
  function actx() {
    // iPhone: yan taraftaki sessiz anahtarı açıkken de siren ve mors duyulsun
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {}
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; }
    return AC;
  }
  var beepNode = null;
  function beep(on, freq) {
    var ac = actx(); if (!ac) return;
    if (on && !beepNode) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = freq || 750; o.type = 'sine'; g.gain.value = 0;
      g.gain.setTargetAtTime(0.6, ac.currentTime, 0.005);
      o.connect(g).connect(ac.destination); o.start(); beepNode = { o: o, g: g };
    } else if (!on && beepNode) {
      var b = beepNode; beepNode = null;
      b.g.gain.setTargetAtTime(0, ac.currentTime, 0.005); setTimeout(function () { try { b.o.stop(); } catch (e) {} }, 60);
    }
  }
  function click(freq, len) {
    var ac = actx(); if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = freq || 1000; g.gain.value = 0.7;
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (len || 0.06));
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + (len || 0.06) + 0.02);
  }
  var siren = null;
  function sirenSet(on) {
    var ac = actx(); if (!ac) return false;
    if (on && !siren) {
      var o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.value = 950; lfo.frequency.value = 0.6; lg.gain.value = 450; g.gain.value = 0.35;
      lfo.connect(lg).connect(o.frequency); o.connect(g).connect(ac.destination); o.start(); lfo.start();
      siren = { o: o, lfo: lfo };
    } else if (!on && siren) { try { siren.o.stop(); siren.lfo.stop(); } catch (e) {} siren = null; }
    return true;
  }

  // ---------- Fener (kamera flaşı) ----------
  var torch = { track: null, stream: null, on: false };
  function torchInit() {
    if (torch.track) return Promise.resolve(true);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.resolve(false);
    return navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } } }).then(function (s) {
      var t = s.getVideoTracks()[0], c = t && t.getCapabilities ? t.getCapabilities() : {};
      if (!c || !c.torch) { s.getTracks().forEach(function (x) { x.stop(); }); return false; }
      torch.track = t; torch.stream = s; return true;
    }).catch(function () { return false; });
  }
  function torchSet(on) {
    torch.on = on;
    if (torch.track) torch.track.applyConstraints({ advanced: [{ torch: !!on }] }).catch(function () {});
  }
  function torchRelease() {
    if (torch.stream) torch.stream.getTracks().forEach(function (t) { t.stop(); });
    torch = { track: null, stream: null, on: false };
  }

  // ---------- Ekran açık tutma ----------
  var wake = null, wakeWant = false, wakeVid = null;
  function wakeVideo(on) {
    if (on) {
      if (!wakeVid) {
        wakeVid = document.createElement('video');
        wakeVid.setAttribute('playsinline', ''); wakeVid.setAttribute('muted', ''); wakeVid.muted = true; wakeVid.loop = true;
        wakeVid.src = window.WAKE_SRC || 'uyanik.mp4'; wakeVid.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';
        document.body.appendChild(wakeVid);
      }
      var p = wakeVid.play(); if (p && p.catch) p.catch(function () {});
    } else if (wakeVid) wakeVid.pause();
  }
  function keepAwake(on) {
    wakeWant = on;
    if (on && !wake) {
      if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; w.addEventListener('release', function () { wake = null; }); }).catch(function () { wakeVideo(true); });
      else wakeVideo(true);
    }
    if (!on) { if (wake) { wake.release().catch(function () {}); wake = null; } wakeVideo(false); }
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && wakeWant && !wake) keepAwake(true); });

  // ---------- Mors oynatıcı ----------
  function morseOf(text) {
    var up = trUpper(text);
    return up.split(/\s+/).filter(Boolean).map(function (w) {
      return w.split('').map(function (c) { return MORSE[c] || ''; }).filter(Boolean).join(' ');
    }).filter(Boolean);
  }
  function timeline(text) { // [açık?, birim] dizisi
    var tl = [];
    morseOf(text).forEach(function (w, wi) {
      if (wi) tl.push([0, 7]);
      w.split(' ').forEach(function (l, li) {
        if (li) tl.push([0, 3]);
        l.split('').forEach(function (s, si) { if (si) tl.push([0, 1]); tl.push([1, s === '.' ? 1 : 3]); });
      });
    });
    return tl;
  }
  var player = null;
  function play(text, unitMs, out, loop, onEnd) {
    stopPlayer();
    var tl = timeline(text); if (!tl.length) return;
    if (loop) tl.push([0, 14]);
    var p = { stop: false, timer: null }, i = 0;
    player = p;
    (function next() {
      if (p.stop) return;
      if (i >= tl.length) { if (loop) i = 0; else { out(false); player = null; if (onEnd) onEnd(); return; } }
      var seg = tl[i++]; out(!!seg[0]);
      p.timer = setTimeout(next, seg[1] * unitMs);
    })();
    p.out = out;
  }
  function stopPlayer() {
    if (player) { player.stop = true; clearTimeout(player.timer); if (player.out) player.out(false); player = null; }
  }

  // ---------- Konum ----------
  var watchId = null, geoErr = '';
  function startGPS() {
    if (watchId != null || !navigator.geolocation) { if (!navigator.geolocation) geoErr = 'Bu cihaz konum servisi sunmuyor.'; return; }
    try {
      watchId = navigator.geolocation.watchPosition(function (p) {
        geoErr = '';
        S.pos = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, alt: p.coords.altitude, altAcc: p.coords.altitudeAccuracy, spd: p.coords.speed, hdg: p.coords.heading, t: Date.now() };
        store.set('pos', S.pos); store.set('gpsOk', true);
        if (store.get('rec', false) && p.coords.accuracy <= 60) {
          var tr = store.get('track', []), last = tr[tr.length - 1];
          if (!last || Hesap.distance(last[0], last[1], S.pos.lat, S.pos.lon) >= 8) {
            tr.push([+S.pos.lat.toFixed(6), +S.pos.lon.toFixed(6), Date.now(), S.pos.alt != null ? Math.round(S.pos.alt) : null]);
            if (tr.length > 20000) tr.shift();
            store.set('track', tr);
          }
        }
        onLive();
      }, function (e) {
        geoErr = e.code === 1 ? 'Konum izni verilmedi. Tarayıcı/telefon ayarlarından bu uygulamaya konum izni ver.' : e.code === 3 ? 'Uydu sinyali bekleniyor… Açık havaya çık; internetsiz ilk konum 1–5 dakika sürebilir.' : 'Konum alınamadı. Konum servisinin (GPS) açık olduğundan emin ol.';
        onLive();
      }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 120000 });
    } catch (e) { geoErr = 'Konum bu görünümde kullanılamıyor.'; }
  }
  function stopGPS() { if (watchId != null) { navigator.geolocation.clearWatch(watchId); watchId = null; } }
  function getTarget() {
    var t = store.get('target', null);
    if (typeof t === 'number') { var w = store.get('wps', [])[t]; t = w ? { name: w.name, lat: w.lat, lon: w.lon } : null; store.set('target', t); }
    return t;
  }
  function isTarget(w, t) { return !!t && Math.abs(w.lat - t.lat) < 1e-7 && Math.abs(w.lon - t.lon) < 1e-7; }
  var WX_ICON = '<span style="width:36px;height:36px;border-radius:10px;background:#1B3346;color:#7CC4FF;display:flex;align-items:center;justify-content:center;flex:none">' + '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 10a3.5 3.5 0 0 0 1 7zM11 19l-2 3M15 19l-2 3"/></svg></span>';
  var TA_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="flex:none"><rect x="1" y="1" width="22" height="22" rx="4" fill="#1F8F4E"/><circle cx="8" cy="8" r="2.2" fill="#fff"/><circle cx="16" cy="8" r="2.2" fill="#fff"/><path d="M4.5 19v-4.5a3.5 3.5 0 0 1 7 0V19M12.5 19v-4.5a3.5 3.5 0 0 1 7 0V19" fill="#fff"/></svg>';
  function assemblyAreas() { return store.get('wps', []).filter(function (w) { return w.kind === 'toplanma'; }); }
  function nearestAssembly() {
    var p = S.pos, list = assemblyAreas(); if (!list.length) return null;
    if (!p) return { w: list[0] };
    var best = null; list.forEach(function (w) { var d = Hesap.distance(p.lat, p.lon, w.lat, w.lon); if (!best || d < best.d) best = { w: w, d: d, b: Hesap.bearing(p.lat, p.lon, w.lat, w.lon) }; });
    return best;
  }
  function parseCoord(s) { // "38.4802, 27.2165" ya da "38,4802 27,2165"
    var n = String(s).replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g);
    if (!n || n.length < 2) return null;
    var la = +n[0], lo = +n[1]; return Math.abs(la) <= 90 && Math.abs(lo) <= 180 ? [la, lo] : null;
  }
  function trackStats(tr) {
    var d = 0; for (var i = 1; i < tr.length; i++) d += Hesap.distance(tr[i - 1][0], tr[i - 1][1], tr[i][0], tr[i][1]);
    return { dist: d, time: tr.length > 1 ? tr[tr.length - 1][2] - tr[0][2] : 0 };
  }
  // Dosya paylaşma / indirme (iPhone'da paylaş menüsü açılır: AirDrop, Dosyalar'a kaydet, Mesajlar)
  function shareFile(name, type, content, btn) {
    var file = null;
    try { file = new File([content], name, { type: type }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], title: name }).catch(function () {});
    }
    try {
      var url = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type: type })), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    } catch (e) { if (btn) btn.textContent = 'Bu görünümde dosya kaydedilemiyor'; }
  }
  function shareText(title, text, btn) {
    if (navigator.share) return navigator.share({ title: title, text: text }).catch(function () {});
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { if (btn) btn.textContent = 'Panoya kopyalandı'; }, function () { if (btn) btn.textContent = 'Paylaşılamadı'; });
  }
  function here() { // hesaplar için kullanılacak konum
    if (S.pos) return { lat: S.pos.lat, lon: S.pos.lon, src: 'GPS', age: Date.now() - S.pos.t };
    if (S.manual) return { lat: S.manual[1], lon: S.manual[2], src: S.manual[0] };
    return { lat: 41.0082, lon: 28.9784, src: 'İstanbul (varsayılan)' };
  }
  function ageText(ms) { if (ms < 90000) return 'şimdi'; var m = Math.round(ms / 60000); return m < 60 ? m + ' dk önce' : m < 1440 ? Math.round(m / 60) + ' sa önce' : Math.round(m / 1440) + ' gün önce'; }

  // ---------- Pusula ----------
  var compassOn = false;
  function onOrient(e) {
    var h = null;
    if (typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
    else if (e.absolute && typeof e.alpha === 'number') h = 360 - e.alpha;
    if (h == null) return;
    var so = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    S.heading = (h + so + 360) % 360;
    onLive();
  }
  function startCompass() {
    function go() {
      if (compassOn) return;
      compassOn = true;
      if ('ondeviceorientationabsolute' in window) window.addEventListener('deviceorientationabsolute', onOrient);
      else window.addEventListener('deviceorientation', onOrient);
    }
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
      return DeviceOrientationEvent.requestPermission().then(function (r) { if (r === 'granted') { go(); return true; } return false; }).catch(function () { return false; });
    }
    go(); return Promise.resolve(true);
  }

  // ---------- Canlı güncellemeler ----------
  var liveHook = null;
  function onLive() { if (liveHook) liveHook(); if (ovLive) ovLive(); }

  // ---------- Kaplama ekran (SOS, ışık, tıbbi kart) ----------
  var ov = $('#overlay'), ovLive = null, ovCleanup = null;
  function openOverlay(html, bind, cleanup) {
    closeOverlay(true);
    ov.className = ''; ov.style.background = ''; ov.style.color = '';
    ov.innerHTML = html + '<button class="ov-close" id="ovx">Kapat</button>';
    ov.hidden = false;
    $('#ovx').onclick = function () { closeOverlay(); };
    ovCleanup = cleanup || null;
    if (bind) bind();
    $('#ovx').focus();
  }
  function closeOverlay(silent) {
    if (ovCleanup) { var c = ovCleanup; ovCleanup = null; c(); }
    ovLive = null; ov.hidden = true; ov.innerHTML = ''; ov.className = '';
    keepAwake(false);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) closeOverlay(); });

  function coordBlock() {
    var p = S.pos;
    if (!p) return '<div class="ov-coord">Konum aranıyor…</div><p style="margin-top:8px">Açık havada GPS 1–5 dk sürebilir.</p>';
    return '<div class="ov-coord">' + esc(Hesap.toDMS(p.lat, p.lon)).replace(' ', '<br>') + '</div>' +
      '<p class="mono" style="margin-top:8px;font-size:18px">' + p.lat.toFixed(5) + ', ' + p.lon.toFixed(5) + '<br>MGRS ' + esc(Hesap.toMGRS(p.lat, p.lon)) + '</p>' +
      '<p style="margin-top:6px;opacity:.8">±' + Math.round(p.acc) + ' m · ' + ageText(Date.now() - p.t) + '</p>';
  }

  // ---------- Güvendeyim / Yardım lazım SMS ----------
  // SMS internet istemez; şebeke zayıfken bile aramadan kolay geçer.
  function smsNumbers() {
    return (store.get('family', {}).sms || []).map(function (s) { return String(s || '').replace(/[^\d+]/g, ''); }).filter(function (n) { return n.length >= 7; });
  }
  function smsBody(kind, p) {
    var pos = p ? T('Konumum:') + ' ' + Hesap.toDMS(p.lat, p.lon) + ' (' + p.lat.toFixed(5) + ', ' + p.lon.toFixed(5) + '), ±' + Math.round(p.acc) + ' m, ' + hm(new Date(p.t)) + '. https://maps.google.com/?q=' + p.lat.toFixed(5) + ',' + p.lon.toFixed(5)
      : T('Konum alınamadı.');
    if (kind === 'drill') return T('TATBİKAT – bu gerçek değil.') + ' ' + T('GÜVENDEYİM.') + ' ' + pos + ' (Cansimidi)';
    return (kind === 'ok' ? T('GÜVENDEYİM.') : T('YARDIM LAZIM! Lütfen 112’ye bildir.')) + ' ' + pos + ' (Cansimidi)';
  }
  function smsSend(kind, btn) {
    var nums = smsNumbers();
    function go(p) {
      var body = encodeURIComponent(smsBody(kind, p));
      var url = 'sms:' + nums.join(',') + (IOS ? '&body=' : '?body=') + body;
      if (window.__hzSmsHook) window.__hzSmsHook(url); else location.href = url; // kanca yalnızca testlerde tanımlı
      if (btn) btn.dataset.busy = '';
    }
    var p = S.pos;
    if (p && Date.now() - p.t < 15 * 60000) return go(p);
    // konum yoksa ya da eskiyse 20 saniyeye kadar bekle
    startGPS();
    if (btn) { btn.dataset.busy = '1'; var old = btn.querySelector('small'); if (old) old.textContent = T('Konum alınıyor… (en çok 20 sn)'); }
    var t0 = Date.now(), iv = setInterval(function () {
      if ((S.pos && Date.now() - S.pos.t < 60000) || Date.now() - t0 > 20000) { clearInterval(iv); go(S.pos && Date.now() - S.pos.t < 24 * 36e5 ? S.pos : null); }
    }, 500);
  }
  function smsButtons() {
    var n = smsNumbers().length;
    return '<div class="smsrow"><button class="smsbtn ok" id="smsok">' + ic('sms', 28) + '<span><b>Güvendeyim</b><small>' + (n ? n + ' kişiye konumlu SMS' : 'Konumlu SMS, kişiyi sen seç') + '</small></span></button>' +
      '<button class="smsbtn help" id="smshelp">' + ic('sms', 28) + '<span><b>Yardım lazım</b><small>' + (n ? n + ' kişiye konumlu SMS' : 'Konumlu SMS, kişiyi sen seç') + '</small></span></button></div>' +
      (n ? '' : '<p class="small mute" style="margin:6px 2px 0">' + T('Kişileri bir kez kaydet:') + ' <a href="#canta" id="smsset">' + T('Çantam › Aile planı › Haber verilecek telefonlar') + '</a></p>');
  }
  function bindSms() {
    var o = $('#smsok'), h = $('#smshelp');
    if (o) o.onclick = function () { smsSend('ok', o); };
    if (h) h.onclick = function () { smsSend('help', h); };
    var st = $('#smsset'); if (st) st.onclick = function () { setTimeout(function () { var e = $('#f_sms1'); if (e) { e.scrollIntoView({ block: 'center' }); e.focus(); } }, 120); };
  }

  function openSOS() {
    startGPS();
    var med = store.get('med', {});
    var medLine = [med.blood && 'Kan: ' + med.blood, med.allergy && 'Alerji: ' + med.allergy].filter(Boolean).join(' · ');
    openOverlay(
      '<p style="font-size:14px;letter-spacing:.12em;font-weight:800">SOS · ··· ––– ···</p>' +
      '<div id="ovc" style="margin-top:12px">' + coordBlock() + '</div>' +
      (medLine ? '<p style="margin-top:12px;font-weight:700">' + esc(medLine) + '</p>' : '') +
      '<div class="ov-row">' +
      '<a class="btn" href="tel:112" style="font-size:22px;font-weight:800">112 ara</a>' +
      '<button class="btn" id="ovsms">SMS ile konumu gönder</button>' +
      '<button class="btn" id="ovsiren">Siren: kapalı</button>' +
      '<button class="btn" id="ovtorch">Fener: deneniyor…</button>' +
      '</div><p style="margin-top:14px;font-size:13px;opacity:.85">Ekran SOS ritminde yanıp söner. Kurtarıcıya koordinatı oku.</p>',
      function () {
        keepAwake(true);
        ovLive = function () { var c = $('#ovc'); if (c) c.innerHTML = coordBlock(); };
        var useTorch = false, sirenOn = false;
        function out(on) {
          ov.classList.toggle('flash-on', on);
          if (useTorch) torchSet(on);
        }
        play('SOS', 220, out, true);
        torchInit().then(function (ok) {
          useTorch = ok; var b = $('#ovtorch'); if (!b) return;
          b.textContent = ok ? 'Fener: açık' : 'Fener: bu cihazda yok';
          b.onclick = function () { if (!torch.track) return; useTorch = !useTorch; if (!useTorch) torchSet(false); b.textContent = useTorch ? 'Fener: açık' : 'Fener: kapalı'; };
        });
        $('#ovsms').onclick = function () { smsSend('help'); };
        $('#ovsiren').onclick = function () { sirenOn = !sirenOn; sirenSet(sirenOn); this.textContent = sirenOn ? 'Siren: açık' : 'Siren: kapalı'; };
      },
      function () { stopPlayer(); sirenSet(false); torchSet(false); torchRelease(); }
    );
  }

  function openLight(kind) {
    openOverlay('<p style="font-size:18px;font-weight:700;opacity:.6">' + (kind === 'red' ? 'Kırmızı ışık · gece görüşünü korur' : 'Ekran feneri') + '</p>', function () {
      keepAwake(true);
      ov.classList.add(kind === 'red' ? 'red-light' : 'flash-on');
    });
  }

  function wrapText(ctx, text, x, y, maxW, lh) {
    var words = String(text).split(/\s+/), line = '', lines = 0;
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = words[i]; lines++; } else line = t;
    }
    if (line) { ctx.fillText(line, x, y); y += lh; }
    return y;
  }
  function lockImage() {
    var m = store.get('med', {}), c = document.createElement('canvas'), W = 1179, H = 2556, x = 110, mw = W - 220;
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.fillStyle = '#0B0D0C'; g.fillRect(0, 0, W, H);
    var y = 1080;
    g.fillStyle = '#C62828'; g.fillRect(x, y, mw, 8); y += 80;
    g.fillStyle = '#FF8A8A'; g.font = '800 44px -apple-system, system-ui, sans-serif'; g.fillText(LANG === 'tr' ? 'ACİL DURUMDA · IN CASE OF EMERGENCY' : 'IN CASE OF EMERGENCY · ACİL DURUMDA', x, y); y += 90;
    g.fillStyle = '#FFFFFF'; g.font = '800 92px -apple-system, system-ui, sans-serif'; y = wrapText(g, m.name || T('Ad soyad'), x, y, mw, 106) + 16;
    [['Kan grubu', m.blood], ['Alerji', m.allergy], ['Hastalık', m.disease], ['İlaçlar', m.meds], ['Acil kişi', m.ice1], ['Acil kişi 2', m.ice2], ['Not', m.note]].forEach(function (r) {
      if (!r[1] || y > H - 260) return;
      g.fillStyle = '#9AA39E'; g.font = '600 42px -apple-system, system-ui, sans-serif'; g.fillText(T(r[0]).toLocaleUpperCase(LOC), x, y); y += 66;
      g.fillStyle = '#F2F4F3'; g.font = '700 62px -apple-system, system-ui, sans-serif'; y = wrapText(g, r[1], x, y, mw, 74) + 30;
    });
    g.fillStyle = '#C62828'; g.font = '800 64px -apple-system, system-ui, sans-serif'; g.fillText('112', x, H - 170);
    g.fillStyle = '#9AA39E'; g.font = '500 34px -apple-system, system-ui, sans-serif'; g.fillText(T('Cansimidi · tıbbi bilgi kartı'), x + 170, H - 180);
    return c;
  }
  function openLockImage() {
    var c = lockImage(), url = c.toDataURL('image/png');
    openOverlay('<div style="max-width:520px;width:100%;max-height:92vh;overflow:auto;text-align:left">' +
      '<p style="font-weight:800;font-size:18px">Kilit ekranı görseli</p>' +
      '<img src="' + url + '" alt="Tıbbi bilgi kartı kilit ekranı görseli" style="display:block;width:min(60vw,260px);margin:12px auto;border-radius:22px;border:1px solid #333">' +
      '<div class="ov-row"><button class="btn" id="lockshare">Fotoğraflara kaydet / paylaş</button></div>' +
      '<ol style="font-size:14px;line-height:1.5;padding-left:20px;margin-top:12px"><li>Düğmeye dokun, <b>Görüntüyü Kaydet</b>’i seç (ya da görsele basılı tut › Fotoğraflar’a Ekle).</li><li>iPhone: <b>Ayarlar › Duvar Kâğıdı › Yeni Duvar Kâğıdı Ekle › Fotoğraflar</b>, bu görseli seç.</li><li>Kilit ekranında saatin altında kalan kısım görünür; kurtarıcılar telefonu açmadan okur.</li></ol>' +
      '<p style="font-size:13px;opacity:.8;margin-top:8px">İpucu: iPhone’un <b>Sağlık › Tıbbi Kimlik</b> bölümünü de doldur ve “Kilitliyken Göster”i aç; acil arama ekranından görünür.</p></div>', function () {
      ov.style.background = '#111';
      $('#lockshare').onclick = function () { var b = this; c.toBlob(function (blob) { shareFile('acil-kilit-ekrani.png', 'image/png', blob, b); }, 'image/png'); };
    });
  }
  function medText() {
    var m = store.get('med', {});
    return [T('TIBBİ BİLGİ KARTI'), m.name && T('Ad:') + ' ' + m.name, m.blood && T('Kan grubu:') + ' ' + m.blood, m.allergy && T('Alerji:') + ' ' + m.allergy, m.disease && T('Hastalık:') + ' ' + m.disease, m.meds && T('İlaçlar:') + ' ' + m.meds, m.ice1 && T('Acil kişi:') + ' ' + m.ice1, m.ice2 && T('Acil kişi 2:') + ' ' + m.ice2, m.note && T('Not:') + ' ' + m.note].filter(Boolean).join('\n');
  }
  function familyText() {
    var f = store.get('family', {});
    return [T('AİLE AFET PLANI'), f.meet1 && T('Buluşma noktası 1:') + ' ' + f.meet1, f.meet2 && T('Buluşma noktası 2:') + ' ' + f.meet2, f.out && T('Şehir dışı irtibat:') + ' ' + f.out, f.school && T('Okul / iş:') + ' ' + f.school, f.notes && T('Notlar:') + ' ' + f.notes, T('Hatlar yoğunsa arama yerine SMS at. Acil: 112')].filter(Boolean).join('\n');
  }
  // QR kod: başka telefon kamerasıyla okur, internet gerekmez (Faz 4)
  function openQR(title, text) {
    var svg = '', note = '';
    if (window.qrcode) {
      qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      var t = text;
      for (var tries = 0; tries < 6 && !svg; tries++) {
        try { var q = qrcode(0, 'L'); q.addData(t, 'Byte'); q.make(); svg = q.createSvgTag({ cellSize: 4, margin: 4, scalable: true }); }
        catch (e) { t = t.slice(0, Math.floor(t.length * 0.8)); note = 'Metin çok uzun olduğu için kısaltıldı.'; }
      }
    }
    openOverlay('<div style="max-width:420px;width:100%"><p style="font-weight:800;font-size:18px">' + esc(title) + '</p>' +
      (svg ? '<div style="background:#fff;padding:12px;border-radius:16px;margin:14px auto;width:min(80vw,360px)">' + svg.replace('<svg ', '<svg role="img" aria-label="QR kod" style="width:100%;height:auto;display:block" ') + '</div>' : '<p>QR oluşturulamadı.</p>') +
      '<p style="font-size:14px;opacity:.9">Diğer telefon kamerasını bu koda tutsun; metin ekranda belirir. İnternet ve eşleştirme gerekmez.</p>' +
      (note ? '<p style="font-size:13px;opacity:.75;margin-top:6px">' + note + '</p>' : '') + '</div>', function () { ov.style.background = '#111'; keepAwake(true); });
  }
  function openMedCard() {
    var m = store.get('med', {}), f = store.get('family', {});
    var rows = [['Ad soyad', m.name], ['Kan grubu', m.blood], ['Alerjiler', m.allergy], ['Kronik hastalık', m.disease], ['Düzenli ilaçlar', m.meds], ['Acil kişi', m.ice1], ['Acil kişi 2', m.ice2], ['Not', m.note], ['Buluşma noktası', f.meet1]];
    openOverlay('<div style="max-width:640px;width:100%;text-align:left;background:#fff;color:#111;border-radius:18px;padding:22px;max-height:85vh;overflow:auto">' +
      '<p style="font-weight:800;color:#C62828;letter-spacing:.08em">TIBBİ BİLGİ KARTI</p>' +
      rows.filter(function (r) { return r[1]; }).map(function (r) { return '<p style="margin-top:10px"><span style="font-size:13px;color:#555">' + r[0] + '</span><br><b style="font-size:20px">' + esc(r[1]) + '</b></p>'; }).join('') +
      (rows.some(function (r) { return r[1]; }) ? '' : '<p style="margin-top:10px">Henüz bilgi girilmedi. Çantam › Tıbbi kart bölümünden doldur.</p>') +
      '</div>', function () { ov.style.background = '#222'; keepAwake(true); });
  }

  // ---------- Gezinme ----------
  var NAV = [
    ['home', 'Ana', 'home'], ['ilk', 'İlk yardım', 'aid'], ['afet', 'Afet rehberi', 'quake'], ['harita', 'Harita', 'map'], ['konum', 'Konum & pusula', 'pin'],
    ['mors', 'Mors & sinyal', 'morse'], ['telsiz', 'Telsiz', 'radio'], ['hava', 'Hava bozuyor mu?', 'cloud'], ['tatbikat', 'Tatbikat & test', 'check'], ['gok', 'Gök & hava', 'sky'], ['yasam', 'Hayatta kalma', 'fire'],
    ['canta', 'Çantam & plan', 'bag'], ['araclar', 'Araçlar', 'tool'], ['ara', 'Ara', 'search']
  ];
  var TABS = [['home', 'Ana', 'home'], ['rehber', 'Rehber', 'book'], ['harita', 'Harita', 'map'], ['konum', 'Konum', 'pin'], ['araclar', 'Araçlar', 'tool'], ['ara', 'Ara', 'search']];
  $('#side').innerHTML = '<div class="brand">' + LOGO + 'CANSİMİDİ</div>' + NAV.map(function (n) { return '<a href="#' + n[0] + '" data-r="' + n[0] + '">' + ic(n[2]) + n[1] + '</a>'; }).join('');
  $('#tabs').innerHTML = TABS.map(function (n) { return '<a href="#' + n[0] + '" data-r="' + n[0] + '">' + ic(n[2]) + n[1] + '</a>'; }).join('');

  function header(title, eyebrow, back) {
    return '<div class="top">' + (back ? '<a class="iconbtn" href="#' + back + '" aria-label="Geri">' + ic('back') + '</a>' : '') +
      '<div class="grow"><div class="eyebrow">' + esc(eyebrow || '') + '</div><h1>' + esc(title) + '</h1></div></div>';
  }

  // ---------- Sayfalar ----------
  var V = {};

  V.home = function () {
    var h = here(), now = new Date(), t = Hesap.sunTimes(now, h.lat, h.lon), m = Hesap.moon(now);
    var left = t.sunset && t.sunset > now ? dur(t.sunset - now) : 'gün battı';
    var mods = [
      ['ilk', 'İlk yardım', 'Kalp masajı, kanama, boğulma', 'aid', '#FF7A7A'],
      ['afet', 'Afet rehberi', 'Deprem, sel, yangın', 'quake', '#FFD166'],
      ['harita', 'Harita', 'Çevrimdışı Türkiye, iz kaydı', 'map', '#7CC4FF'],
      ['konum', 'Konum & pusula', 'GPS, MGRS, hedefe yön', 'pin', '#9FC3E8'],
      ['mors', 'Mors & sinyal', 'Fener, ses, ekran', 'morse', '#E5484D'],
      ['telsiz', 'Telsiz', 'Frekans, Mayday, fonetik', 'radio', '#B9A4FF'],
      ['hava', 'Hava bozuyor mu?', 'Gözlemle fırtına uyarısı', 'cloud', '#7CC4FF'],
      ['tatbikat', 'Tatbikat & test', 'Deprem tatbikatı, bilgi testi', 'check', '#5FD39A'],
      ['gok', 'Gök & hava', 'Güneş, ay, rüzgâr, bulut', 'sky', '#5FD3C6'],
      ['yasam', 'Hayatta kalma', 'Su, ateş, barınak, yön', 'fire', '#F08A5D'],
      ['canta', 'Çantam & plan', 'Liste, tıbbi kart, aile', 'bag', '#5FD39A'],
      ['araclar', 'Araçlar', 'Fener, siren, gece modu', 'tool', '#C9D0CC']
    ];
    return {
      html: '<div class="top"><div class="grow"><div class="eyebrow">ÇEVRİMDIŞI ACİL DURUM REHBERİ</div><h1 class="brandh">' + LOGO + 'Cansimidi</h1></div>' +
        '<button class="iconbtn" id="langbtn" data-notr aria-label="' + (LANG === 'tr' ? 'Switch to English' : 'Türkçeye geç') + '" style="font-weight:800;font-size:14px;margin-right:8px">' + (LANG === 'tr' ? 'EN' : 'TR') + '</button>' +
        '<button class="iconbtn" id="nightbtn" aria-label="Gece modu (kırmızı ekran)" aria-pressed="' + document.documentElement.classList.contains('night') + '">' + ic('moon') + '</button></div>' +
        '<div class="chips" id="chips"></div>' +
        (IOS && !STANDALONE && !IN_FRAME && !store.get('iosTip', false) ?
          '<div class="banner" id="iosTip"><div class="grow"><b>iPhone’a kur, internetsiz çalışsın</b><ol style="margin:6px 0 0;padding-left:20px;font-size:.92em"><li>Safari’de alttaki <b>Paylaş</b> düğmesine dokun (kare ve yukarı ok).</li><li><b>Ana Ekrana Ekle</b>’yi seç, <b>Ekle</b>’ye dokun.</li><li>Ana ekrandaki <b>Cansimidi</b> simgesinden aç. Artık uçak modunda da çalışır.</li></ol></div><button class="pill" id="iosTipX">Tamam</button></div>' : '') +
        '<section class="sos" aria-label="Acil durum"><button class="sosbtn" id="sosbtn">SOS</button><div class="txt"><h3>Acil durum modu</h3>' +
        '<p class="mute small">Ekran ve fener SOS ritminde yanıp söner, ekranda konumun büyük yazılır. İstersen siren de çalar.</p></div>' +
        '<div class="call"><a class="callbtn" href="tel:112">112<span>Tüm acil durumlar</span></a><a class="callbtn" href="tel:114">114<span>Zehir danışma</span></a></div></section>' +
        smsButtons() +
        '<a class="row" id="tacard" href="#konum" style="margin-top:12px;border-color:#1F5A38;background:#12201A">' + TA_ICON.replace('width="22" height="22"', 'width="36" height="36"') + '<span class="grow"><b>Toplanma alanım</b><small id="tainfo">Henüz kaydetmedin. Dokun ve resmi alanını ekle.</small></span>' + ic('chev') + '</a>' +
        '<a class="row" href="#hava" style="margin-top:8px;border-color:#2B4A63;background:#101A22">' + WX_ICON + '<span class="grow"><b>Hava bozuyor mu?</b><small>Gökyüzüne bak, gördüklerine dokun</small></span>' + ic('chev') + '</a>' +
        '<h2>Modüller</h2><div class="grid">' + mods.map(tile).join('') + '</div>' +
        '<h2>Bugün · ' + esc(h.src) + '</h2><div class="grid">' +
        '<div class="card stat"><div class="k">GÜN BATIMI <span class="tag">HESAP</span></div><div class="v" style="color:var(--acc)">' + hm(t.sunset) + '</div><div class="small mute">Kalan ışık: ' + left + '</div></div>' +
        '<div class="card stat"><div class="k">GÜN DOĞUMU <span class="tag">HESAP</span></div><div class="v">' + hm(t.sunrise) + '</div><div class="small mute">Alacakaranlık ' + hm(t.dusk) + '</div></div>' +
        '<div class="card stat"><div class="k">AY <span class="tag">HESAP</span></div><div class="v">%' + Math.round(m.fraction * 100) + '</div><div class="small mute">' + Hesap.moonName(m.phase) + '</div></div>' +
        '<div class="card stat"><div class="k">KONUM <span class="tag sensor">GPS</span></div><div class="v small" id="hpos" style="font-size:1em">—</div><div class="small mute" id="hposa"></div></div>' +
        '</div>' +
        '<p class="src">Sürüm ' + VER + ' · <span>Bu bilgilerin hiçbiri internetten gelmez: güneş ve ay formülle hesaplanır, konum uydudan alınır. <a href="#hakkinda">Nasıl çalışır?</a></span></p>',
      bind: function () {
        $('#sosbtn').onclick = openSOS;
        bindSms();
        $('#tacard').onclick = function (e) { var n = nearestAssembly(); if (n) store.set('target', { name: n.w.name, lat: n.w.lat, lon: n.w.lon }); else { e.preventDefault(); location.hash = 'konum'; setTimeout(function () { var t = document.getElementById('toplanma'); if (t) t.scrollIntoView(); }, 50); } };
        $('#langbtn').onclick = function () { setLang(LANG === 'tr' ? 'en' : 'tr'); };
        if ($('#iosTipX')) $('#iosTipX').onclick = function () { store.set('iosTip', true); $('#iosTip').remove(); };
        $('#nightbtn').onclick = function () { toggleNight(); this.setAttribute('aria-pressed', document.documentElement.classList.contains('night')); };
        if (store.get('gpsOk', false)) startGPS();
        liveHook = function () {
          var p = S.pos, el = $('#hpos'); if (!el) return;
          if (p) { el.textContent = p.lat.toFixed(4) + ', ' + p.lon.toFixed(4); $('#hposa').textContent = '±' + Math.round(p.acc) + ' m · ' + ageText(Date.now() - p.t); }
          else { el.innerHTML = '<a href="#konum">Konumu bul</a>'; $('#hposa').textContent = geoErr ? 'Bekleniyor' : ''; }
          renderChips();
          var n = nearestAssembly(), ti = $('#tainfo');
          if (ti && n) ti.textContent = n.w.name + (n.d != null ? ' · ' + Hesap.fmtDist(n.d) + ' · ' + Math.round(n.b) + '° ' + Hesap.compassName(n.b) + ' · ' + T('dokun: pusulayla git') : '');
        };
        liveHook();
      }
    };
  };

  function renderChips() {
    var c = $('#chips'); if (!c) return;
    var off = FILE_MODE ? '<span class="chip ok">● DOSYADAN AÇIK · İNTERNETSİZ</span>' : S.offline === 'hazır' ? '<span class="chip ok">● ÇEVRİMDIŞI HAZIR</span>' : S.offline === 'yok' ? '<span class="chip warn">Çevrimdışı kurulum yok</span>' : '<span class="chip">Çevrimdışı hazırlanıyor…</span>';
    var gps = S.pos && Date.now() - S.pos.t < 120000 ? '<span class="chip">GPS ±' + Math.round(S.pos.acc) + ' m</span>' : '<span class="chip">GPS bekliyor</span>';
    var bat = S.battery != null ? '<span class="chip">PİL %' + Math.round(S.battery * 100) + '</span>' : '';
    c.innerHTML = off + gps + bat;
  }

  // Rehber listesi: filtre çipleri, 30 saniyede özet, öncelik etiketi
  var PRI = { 1: ['HAYATİ', 'pri1'], 2: ['ÖNEMLİ', 'pri2'], 3: ['BİLGİ', 'pri3'] };
  function priTag(g) { var p = PRI[g.pri || 3]; return '<span class="ptag ' + p[1] + '">' + p[0] + '</span>'; }
  function guideRow(g) {
    return '<a class="row grow-row" href="#g-' + g.id + '" style="border-left:5px solid ' + CATS[g.cat].color + '"><span class="grow"><span class="rtitle"><b>' + esc(g.title) + '</b> ' + priTag(g) + '</span>' +
      '<small>' + esc(g.q) + '</small></span>' + ic('chev') + '</a>';
  }
  var FILTERS = [['hepsi', 'Tümü'], ['hayati', 'Hayati'], ['ilk', 'İlk yardım'], ['afet', 'Afet'], ['yasam', 'Doğa'], ['deniz', 'Deniz']];
  function filterGuides(f) {
    return GUIDES.filter(function (g) { return f === 'hepsi' || (f === 'hayati' ? g.pri === 1 : g.cat === f); })
      .sort(function (x, y) { return (x.pri || 3) - (y.pri || 3); });
  }
  V.rehber = function () {
    var f = store.get('rflt', 'hepsi');
    return {
      html: header('Rehberler', GUIDES.length + ' KONU · TÜM İÇERİK CİHAZDA') +
        '<div class="fchips" role="tablist" aria-label="Rehber filtresi">' + FILTERS.map(function (x) {
          var n = filterGuides(x[0]).length;
          return '<button class="fchip' + (x[0] === f ? ' on' : '') + '" role="tab" aria-selected="' + (x[0] === f) + '" data-f="' + x[0] + '">' + x[1] + ' <span>' + n + '</span></button>';
        }).join('') + '</div>' +
        '<div class="list" id="glist"></div>' +
        '<h2>Araçlar ve bilgiler</h2><div class="grid">' + [
          ['tatbikat', 'Tatbikat & test', 'Deprem tatbikatı, bilgi testi', 'check', '#5FD39A'], ['hava', 'Hava bozuyor mu?', 'Gözlemle fırtına uyarısı', 'cloud', '#7CC4FF'],
          ['mors', 'Mors & sinyal', 'Çevirici, işaretler', 'morse', '#E5484D'], ['telsiz', 'Telsiz', 'Frekans, Mayday', 'radio', '#B9A4FF'],
          ['gok', 'Gök & hava', 'Güneş, ay, Bofor', 'sky', '#5FD3C6'], ['canta', 'Çantam & plan', 'Çanta, tıbbi kart, aile', 'bag', '#5FD39A']
        ].map(tile).join('') + '</div>',
      bind: function () {
        function draw(fl) {
          $('#glist').innerHTML = filterGuides(fl).map(guideRow).join('');
          $$('.fchip').forEach(function (b) { var on = b.getAttribute('data-f') === fl; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
        }
        $$('.fchip').forEach(function (b) { b.onclick = function () { var fl = b.getAttribute('data-f'); store.set('rflt', fl); draw(fl); }; });
        draw(f);
      }
    };
  };

  function catView(cat) {
    return function () {
      var list = GUIDES.filter(function (g) { return g.cat === cat; }).sort(function (x, y) { return (x.pri || 3) - (y.pri || 3); });
      return { html: header(CATS[cat].name, list.length + ' KONU', 'rehber') + '<div class="list">' + list.map(guideRow).join('') + '</div>' +
        (cat === 'ilk' ? '<p class="src">Ciddi durumlarda önce 112’yi ara. Telefonu hoparlöre alırsan görevli de adım adım yönlendirir.</p>' : '') };
    };
  }
  V.ilk = catView('ilk'); V.afet = catView('afet'); V.yasam = catView('yasam'); V.deniz = catView('deniz');

  function guideView(g) {
    var words = (g.title + ' ' + g.steps.map(function (s) { return s.g || s.join(' '); }).join(' ') + ' ' + (g.dont || []).join(' ')).split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 160));
    var n = 0, html = '<div class="gband" style="background:' + CATS[g.cat].color + '"></div>' + header(g.title, CATS[g.cat].name.toLocaleUpperCase('tr') + (g.tag ? ' · ' + g.tag : ''), g.cat) +
      '<div class="gmeta">' + priTag(g) + '<span class="small mute">' + esc(g.sum) + '</span><span class="small mute">· ' + mins + ' dk okuma</span></div>' +
      '<div class="quick" style="border-color:' + CATS[g.cat].color + '"><div class="eyebrow" style="color:' + CATS[g.cat].color + '">30 SANİYEDE</div><p>' + esc(g.q) + '</p></div>' +
      '<div class="btns" style="margin-bottom:14px"><button class="btn" id="speak">Sesli oku</button>' + (g.cat === 'ilk' ? '<a class="btn red" href="tel:112">112 ara</a>' : '') + '</div>';
    if (g.metronome) html += '<div class="card" style="margin-bottom:12px"><div class="eyebrow">KALP MASAJI RİTMİ · DAKİKADA 110</div>' +
      '<div class="big" id="metro" aria-live="polite">Hazır</div><div class="btns"><button class="btn pri" id="mstart">Ritmi başlat</button>' +
      '<label class="check" style="margin:0;flex:1 1 160px"><input type="checkbox" id="monly"> <span>Yalnız bası (nefes molası yok)</span></label></div></div>';
    if (g.timer) html += '<div class="note" style="margin-bottom:12px"><div class="eyebrow" style="color:#E6D9A8">' + g.timer.toLocaleUpperCase('tr') + ' ZAMANLAYICI</div>' +
      '<div class="mono" style="font-size:1.8em;font-weight:800;color:var(--acc)" id="tval">—</div><div class="btns"><button class="btn pri" id="tstart">Şimdi takıldı</button><button class="btn" id="treset">Sıfırla</button></div></div>';
    html += '<div class="steps">' + g.steps.map(function (s) {
      if (s.g) return '<div class="group">' + esc(s.g) + '</div>';
      n++;
      var fig = g.figs && g.figs[n - 1] && window.KNOTS && KNOTS[g.figs[n - 1]] ? '<div class="kfig">' + KNOTS[g.figs[n - 1]].map(function (k) { return '<figure>' + knotSvg(k[1], k[0]) + '<figcaption>' + esc(k[0]) + '</figcaption></figure>'; }).join('') + '</div>' : '';
      return '<div class="step"><span class="n">' + n + '</span><div style="flex:1"><b>' + esc(s[0]) + '</b><p>' + esc(s[1]) + '</p>' + fig + '</div></div>';
    }).join('') + '</div>';
    if (g.dont) html += '<div class="dont"><b>YAPMA</b><ul style="margin:6px 0 0;padding-left:20px">' + g.dont.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>';
    html += '<p class="src">' + (g.cat === 'ilk' ? SRC_ILK : g.cat === 'afet' ? SRC_AFET : g.cat === 'deniz' ? 'COLREG (denizde çatışmayı önleme kuralları), IALA A ve genel denizcilik eğitimi bilgileri. Resmi seyir eğitiminin yerini tutmaz.' : 'Genel doğa ve hayatta kalma eğitimi bilgileri.') + '</p>';
    return {
      html: html,
      bind: function () {
        $('#speak').onclick = function () {
          if (!window.speechSynthesis) { this.textContent = 'Sesli okuma desteklenmiyor'; return; }
          if (speechSynthesis.speaking) { speechSynthesis.cancel(); this.textContent = 'Sesli oku'; return; }
          var txt = T(g.title) + '. ' + g.steps.map(function (s) { return s.g ? T(s.g) + '.' : T(s[0]) + '. ' + T(s[1]); }).join(' ') + (g.dont ? ' ' + T('Yapma:') + ' ' + g.dont.map(T).join(' ') : '');
          var u = new SpeechSynthesisUtterance(txt); u.lang = LANG === 'tr' ? 'tr-TR' : 'en-US'; u.rate = 0.95;
          var b = this; u.onend = function () { b.textContent = 'Sesli oku'; };
          speechSynthesis.speak(u); this.textContent = 'Durdur';
        };
        if (g.metronome) {
          var mt = null, count = 0, pauseUntil = 0;
          $('#mstart').onclick = function () {
            if (mt) { clearInterval(mt); mt = null; this.textContent = 'Ritmi başlat'; $('#metro').textContent = 'Durdu'; keepAwake(false); return; }
            count = 0; pauseUntil = 0; keepAwake(true); this.textContent = 'Durdur';
            mt = setInterval(function () {
              var el = $('#metro'); if (!el) { clearInterval(mt); return; }
              if (Date.now() < pauseUntil) return;
              count++; click(count === 30 ? 1400 : 1000);
              el.textContent = count;
              if (count >= 30) { count = 0; if (!$('#monly').checked) { pauseUntil = Date.now() + 4000; setTimeout(function () { var e = $('#metro'); if (e && Date.now() < pauseUntil) e.textContent = '2 nefes'; }, 300); } }
            }, 60000 / 110);
            stopFns.push(function () { clearInterval(mt); keepAwake(false); });
          };
        }
        if (g.timer) {
          var key = 'timer.' + g.id;
          var tick = function () {
            var el = $('#tval'); if (!el) return;
            var t0 = store.get(key, null);
            if (!t0) { el.textContent = '—'; return; }
            var s = Math.floor((Date.now() - t0) / 1000);
            el.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + '  (' + hm(new Date(t0)) + ')';
          };
          var ti = setInterval(tick, 1000); tick();
          stopFns.push(function () { clearInterval(ti); });
          $('#tstart').onclick = function () { store.set(key, Date.now()); tick(); };
          $('#treset').onclick = function () { store.set(key, null); tick(); };
        }
      }
    };
  }

  V.mors = function () {
    var abc = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789'.split('').filter(function (c, i, a) { return c !== 'İ'; });
    var wpm = store.get('wpm', 8);
    return {
      html: header('Mors & sinyal', 'SİNYAL ARAÇLARI', 'rehber') +
        '<label for="mtext">Mesaj (yazdıkça çevrilir)</label><input id="mtext" maxlength="60" autocomplete="off" value="' + esc(store.get('mtext', 'SOS')) + '">' +
        '<div class="chips" style="margin-top:10px">' + (LANG === 'tr' ? ['SOS', 'YARDIM', 'YARALI VAR', 'SU LAZIM', 'İYİYİZ', 'BURADAYIZ'] : ['SOS', 'HELP', 'INJURED', 'NEED WATER', 'WE ARE OK', 'WE ARE HERE']).map(function (p) { return '<button class="pill" data-notr data-p="' + p + '">' + p + '</button>'; }).join('') + '</div>' +
        '<div class="morseout" id="mout" aria-live="polite"></div><p class="small mute" id="mstat" style="margin:6px 0 12px"></p>' +
        '<label for="wpm">Hız</label><select id="wpm">' + [[5, 'Yavaş (5 kelime/dk) · uzak fener'], [8, 'Orta (8 kelime/dk)'], [12, 'Hızlı (12 kelime/dk) · ses']].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] == wpm ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
        '<div class="btns" style="margin-top:12px"><button class="btn pri" id="sTorch">Fenerle gönder</button><button class="btn" id="sSound">Sesle gönder</button><button class="btn" id="sScreen">Ekranla gönder</button><button class="btn" id="sStop">Durdur</button></div>' +
        '<p class="small mute" id="tmsg" style="margin-top:8px"></p>' +
        '<h2>Dinle ve çöz <span class="tag sensor">MİKROFON</span> <span class="tag">DENEYSEL</span></h2><div class="card">' +
        '<p class="small mute">Düdük, korna ya da telsizden gelen mors seslerini mikrofonla dinler, harflere çevirir. Sessiz ortamda ve sabit hızdaki sinyalde en iyi çalışır.</p>' +
        '<div class="meter" style="margin-top:10px" aria-hidden="true"><div id="lvl"></div></div>' +
        '<div class="morseout" id="ldec" style="margin-top:10px;min-height:56px" aria-live="polite">…</div><p class="mono small mute" id="lsym" style="margin-top:6px;min-height:1.5em"></p>' +
        '<div class="btns" style="margin-top:8px"><button class="btn pri" id="lgo">Dinlemeye başla</button><button class="btn" id="lclr">Temizle</button></div><p class="small mute" id="lmsg" style="margin-top:6px"></p></div>' +
        '<h2>Alfabe · Türkçe harfler dahil</h2><div class="abc" id="abc" data-notr>' + abc.map(function (c) { return '<div data-c="' + c + '"><b>' + c + '</b><span>' + MORSE[c].replace(/\./g, '·').replace(/-/g, '–') + '</span></div>'; }).join('') + '</div>' +
        '<h2>Işık, ses ve beden işaretleri</h2><div class="grid2">' +
        '<div class="card"><h3>Uluslararası imdat</h3><p class="mute small" style="margin-top:6px">Herhangi bir sinyali (ışık, düdük, ayna, ateş) <b>3’lü</b> grup halinde tekrarla. Mors: ··· ––– ··· (SOS).</p></div>' +
        '<div class="card"><h3>Dağda (Alp) imdat işareti</h3><p class="mute small" style="margin-top:6px">1 dakikada 6 sinyal (10 sn arayla), 1 dakika sessizlik, tekrarla. Cevap: dakikada 3 sinyal.</p></div>' +
        '<div class="card"><h3>Helikoptere kol işareti</h3><p class="mute small" style="margin-top:6px">İki kol yukarıda V/Y şeklinde: <b>Yardım istiyoruz</b>. Bir kol yukarı bir kol aşağı: <b>Yardım gerekmiyor</b>.</p></div>' +
        '<div class="card"><h3>Sinyal aynası</h3><p class="mute small" style="margin-top:6px">İki parmağını V yapıp hedefi aralarına al; aynanın yansımasını parmakların üstüne düşür ve hafifçe salla. Telefon ekranı da ayna olur.</p></div>' +
        '</div>' +
        '<h2>Yer-hava işaretleri (ICAO)</h2><p class="small mute" style="margin-bottom:8px">Yere en az 3 m boyunda, zeminle zıt renkte (taş, dal, giysi, kazınmış toprak) yap.</p>' +
        '<div class="grid">' + GROUND.map(function (g) { return '<div class="card" style="text-align:center"><div class="mono" data-notr style="font-size:2.4em;font-weight:800;color:var(--acc)">' + esc(g[0]) + '</div><div class="small">' + esc(g[1]) + '</div></div>'; }).join('') + '</div>',
      bind: function () {
        var inp = $('#mtext');
        function upd() {
          var w = morseOf(inp.value), u = 0;
          $('#mout').textContent = w.length ? w.join('   /   ').replace(/\./g, '·').replace(/-/g, '–') : '…';
          timeline(inp.value).forEach(function (s) { u += s[1]; });
          var unit = 1200 / +$('#wpm').value;
          $('#mstat').textContent = 'Gönderim süresi ≈ ' + (u * unit / 1000).toFixed(1).replace('.', ',') + ' sn';
          var used = {}; trUpper(inp.value).split('').forEach(function (c) { used[c === 'İ' ? 'I' : c] = 1; });
          $$('#abc div').forEach(function (d) { d.classList.toggle('hit', !!used[d.getAttribute('data-c')]); });
          store.set('mtext', inp.value);
        }
        inp.oninput = upd;
        $$('[data-p]').forEach(function (b) { b.onclick = function () { inp.value = b.getAttribute('data-p'); upd(); }; });
        $('#wpm').onchange = function () { store.set('wpm', +this.value); upd(); };
        upd();
        function unit() { return 1200 / +$('#wpm').value; }
        $('#sSound').onclick = function () { play(inp.value, unit(), function (on) { beep(on); }, false); };
        $('#sScreen').onclick = function () {
          var txt = inp.value, u = unit();
          openOverlay('<p style="font-size:20px;font-weight:700;opacity:.5">' + esc(trUpper(txt)) + '</p>', function () {
            keepAwake(true);
            play(txt, u, function (on) { ov.classList.toggle('flash-on', on); }, true);
          }, function () { stopPlayer(); });
        };
        $('#sTorch').onclick = function () {
          var txt = inp.value, u = Math.max(unit(), 200);
          $('#tmsg').textContent = 'Fener açılıyor…';
          torchInit().then(function (ok) {
            if (!ok) { $('#tmsg').textContent = 'Bu cihaz/tarayıcı fenere erişim vermiyor (iPhone’da tarayıcıdan fener kontrolü yok). Ekranla göndermeyi kullan.'; return; }
            $('#tmsg').textContent = 'Fenerle gönderiliyor (tekrarlı). Durdur’a bas.';
            keepAwake(true);
            play(txt, u, function (on) { torchSet(on); }, true);
          });
        };
        $('#sStop').onclick = function () { stopPlayer(); beep(false); torchSet(false); $('#tmsg').textContent = ''; };
        // --- mikrofonla mors çözme ---
        var REV = {}; Object.keys(MORSE).forEach(function (k) { if (k !== 'İ' && !REV[MORSE[k]]) REV[MORSE[k]] = k; });
        var L = null;
        function lstop() {
          if (!L) return; clearInterval(L.iv); L.stream.getTracks().forEach(function (t) { t.stop(); }); try { L.src.disconnect(); } catch (e) {} L = null;
          var b = $('#lgo'); if (b) { b.textContent = 'Dinlemeye başla'; b.className = 'btn pri'; }
        }
        function lunit() { // birim süre: kısa süreler (nokta ve harf içi boşluk) çoğunluktadır
          if (!L.hist.length) return 0;
          var s = L.hist.slice().sort(function (p, q) { return p - q; });
          return s[Math.floor((s.length - 1) * 0.25)];
        }
        function lflush(space) {
          if (L.curD.length) { var u = lunit(); L.cur = L.curD.map(function (x) { return x >= u * 2 ? '-' : '.'; }).join(''); L.curD = []; L.spaced = false; }
          if (L.cur) { L.text += REV[L.cur] || '?'; L.cur = ''; $('#lsym').textContent = ''; }
          if (space && L.text && L.text.slice(-1) !== ' ') L.text += ' ';
          $('#ldec').textContent = L.text || '…';
        }
        $('#lclr').onclick = function () { if (L) { L.text = ''; L.cur = ''; L.curD = []; } $('#ldec').textContent = '…'; $('#lsym').textContent = ''; };
        $('#lgo').onclick = function () {
          if (L) { lstop(); return; }
          var msg = $('#lmsg');
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { msg.textContent = 'Bu görünümde mikrofon kullanılamıyor.'; return; }
          navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (stream) {
            var ac = actx(); if (!ac) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
            var src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0; src.connect(an);
            var buf = new Float32Array(an.frequencyBinCount), lo = Math.floor(300 * an.fftSize / ac.sampleRate), hi = Math.ceil(3200 * an.fftSize / ac.sampleRate);
            L = { stream: stream, src: src, on: false, t: performance.now(), ring: [], hist: [], curD: [], lastEnd: 0, unit: 0, cur: '', text: '', spaced: true };
            msg.textContent = 'Dinleniyor… Telefonu ses kaynağına yaklaştır.';
            var b = $('#lgo'); b.textContent = 'Dinlemeyi durdur'; b.className = 'btn on';
            L.iv = setInterval(function () {
              if (!$('#lgo')) { lstop(); return; }
              an.getFloatFrequencyData(buf);
              var peak = -200; for (var i = lo; i <= hi; i++) if (buf[i] > peak) peak = buf[i];
              if (peak < -180) return;
              // son ~2 sn: alt dilim = gürültü, üst dilim = sinyal; eşik ikisinin ortası
              L.ring.push(peak); if (L.ring.length > 250) L.ring.shift();
              var srt = L.ring.slice().sort(function (p, q) { return p - q; }), noise = srt[Math.floor(srt.length * 0.2)], top = srt[Math.floor(srt.length * 0.97)];
              var span = top - noise, now = performance.now();
              var thr = noise + span * 0.5, on = (span < 15 || L.ring.length < 60) ? false : (L.on ? peak > thr - 3 : peak > thr + 3);
              $('#lvl').style.width = Math.max(0, Math.min(100, (peak - noise) * 2.5)) + '%';
              if (on === L.on) L.pend = null;
              if (on !== L.on) {
                // kısa sıçramaları ele: yeni durum en az 20 ms sürmeli
                if (!L.pend || L.pend.s !== on) { L.pend = { s: on, t0: now }; return; }
                if (now - L.pend.t0 < 20) return;
                var tc = L.pend.t0, d = tc - L.t; L.pend = null;
                L.t = tc; L.on = on;
                if (!on) { L.curD.push(d); L.hist.push(d); }            // ses bitti: süresini sakla
                else if (L.curD.length) L.hist.push(d);                  // harf içi boşluk = 1 birim
                if (L.hist.length > 40) L.hist.shift();
                $('#lsym').textContent = L.curD.map(function (x) { var u = lunit(); return u && x >= u * 2 ? '–' : '·'; }).join('');
              } else if (!on && L.curD.length) {
                var u = lunit(), gap = now - L.t;
                if (u && gap > u * 2.2) { lflush(false); L.lastEnd = L.t; }
              } else if (!on && !L.spaced && L.lastEnd) {
                var u2 = lunit();
                if (u2 && now - L.lastEnd > u2 * 5.5) { lflush(true); L.spaced = true; }
              }
            }, 8);
          }).catch(function () { msg.textContent = 'Mikrofon izni verilmedi.'; });
        };
        stopFns.push(function () { stopPlayer(); beep(false); torchSet(false); torchRelease(); keepAwake(false); lstop(); });
      }
    };
  };

  V.telsiz = function () {
    var col = { acil: '#E5484D', pmr: '#E5484D', amator: '#7CC4FF', genel: '#A3ABA6' };
    return {
      html: header('Telsiz', 'FREKANSLAR VE USUL', 'rehber') +
        '<div class="card" style="padding:4px 12px"><div class="scroll"><table><thead><tr><th>Kanal</th><th>Kullanım</th><th>Frekans</th></tr></thead><tbody>' +
        FREQS.map(function (f) { return '<tr><td><span class="dot" style="display:inline-block;background:' + col[f[3]] + ';margin-right:8px"></span><b>' + esc(f[0]) + '</b></td><td class="mute">' + esc(f[1]) + '</td><td class="mono" style="color:var(--acc);white-space:nowrap;font-weight:700">' + esc(f[2]) + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>' +
        '<p class="small mute" style="margin-top:8px">Amatör bantlarda yayın için lisans gerekir; can tehlikesinde her frekansta yardım çağırmak serbesttir. PMR446 lisanssızdır. Frekansları kullanmadan önce cihazının kılavuzuyla doğrula.</p>' +
        '<h2>Mayday çağrısı · sırayla oku</h2><div class="dont" style="margin-top:0"><div class="mono" id="mayday" style="line-height:1.8;color:#F1DADA"></div></div>' +
        '<h2>Usul kelimeleri</h2><div class="list">' + PROWORDS.map(function (p) { return '<div class="row"><b class="mono" style="min-width:130px;color:var(--acc)">' + esc(p[0]) + '</b><span class="grow mute">' + esc(p[1]) + '</span></div>'; }).join('') + '</div>' +
        '<h2>NATO fonetik alfabesi</h2><div class="abc" data-notr>' + NATO.map(function (w) { return '<div><b style="color:var(--acc)">' + w[0] + '</b><span style="color:var(--soft);font-family:inherit">' + w + '</span></div>'; }).join('') + '</div>' +
        '<h2>İpuçları</h2><div class="card"><ul style="margin:0;padding-left:20px;color:var(--soft)"><li>Bas, 1 saniye bekle, sonra konuş; bitirince “Tamam” de.</li><li>Kısa konuş, pili koru: önceden belirlenen saatlerde (ör. her saat başı 5 dk) dinleme yap.</li><li>Yüksek yer ve açık alan menzili katlar; anteni dik tut.</li><li>Sayıları tek tek oku: 156.800 → “bir beş altı nokta sekiz sıfır sıfır”.</li></ul></div>',
      bind: function () {
        if (store.get('gpsOk', false)) startGPS();
        liveHook = function () {
          var p = S.pos, el = $('#mayday'); if (!el) return;
          var pos = p ? Hesap.toDMS(p.lat, p.lon) : '[konum: Konum ekranından al]';
          el.innerHTML = 'MAYDAY MAYDAY MAYDAY<br>Burası [ad / çağrı adı] ×3<br>MAYDAY [ad]<br>Konum: ' + esc(pos) + '<br>Durum: [ne oldu]<br>Kişi sayısı: [ ] · Yaralı: [ ]<br>İhtiyaç: [tıbbi / tahliye / su]<br>TAMAM';
        };
        liveHook();
      }
    };
  };

  V.konum = function () {
    return {
      html: header('Konum & pusula', 'UYDU VE SENSÖRLER · İNTERNETSİZ', 'home') +
        '<div class="grid2"><div class="card"><div class="eyebrow">KONUMUM <span class="tag sensor">GPS</span></div>' +
        '<div id="gpsbox" style="margin-top:8px"></div><div class="btns" style="margin-top:12px"><button class="btn pri" id="gpsgo">Konumu bul</button><button class="btn" id="copy">Paylaş</button><button class="btn" id="posqr">QR kod</button><a class="btn" href="#harita">Haritada gör</a></div></div>' +
        '<div class="card" style="text-align:center"><div class="eyebrow" style="text-align:left">PUSULA <span class="tag sensor">SENSÖR</span></div>' +
        '<div class="compass" style="margin-top:8px"><svg viewBox="0 0 200 200" role="img" aria-label="Pusula"><circle cx="100" cy="100" r="96" fill="#0E1110" stroke="#262C29" stroke-width="2"/>' +
        '<g id="rose">' + (function (L) { return [L.N, L.E, L.S, L.W]; })(Hesap.L()).map(function (l, i) { var a = i * 90 * Math.PI / 180; return '<text x="' + (100 + 48 * Math.sin(a)) + '" y="' + (106 - 48 * Math.cos(a)) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (i === 0 ? '#E5484D' : '#C9D0CC') + '" font-family="system-ui">' + l + '</text>'; }).join('') +
        Array.apply(null, Array(36)).map(function (_, i) { var a = i * 10 * Math.PI / 180, r1 = i % 9 === 0 ? 62 : 66; return '<line x1="' + (100 + r1 * Math.sin(a)) + '" y1="' + (100 - r1 * Math.cos(a)) + '" x2="' + (100 + 70 * Math.sin(a)) + '" y2="' + (100 - 70 * Math.cos(a)) + '" stroke="#3A4440" stroke-width="2"/>'; }).join('') +
        '</g><g id="tgt" style="display:none"><path d="M100 30l10 22h-20z" fill="#5FD39A"/></g><path d="M100 14l8 14h-16z" fill="#E5484D"/><circle cx="100" cy="100" r="4" fill="#E8ECE9"/></svg></div>' +
        '<div class="big" id="hdg">—</div><div class="small" id="tgtinfo" style="min-height:1.5em;color:var(--green)"></div><button class="btn" id="cmpgo" style="width:100%">Pusulayı aç</button>' +
        '<p class="small mute" style="margin-top:8px;text-align:left">Sarı ok telefonun baktığı yön, yeşil ok seçtiğin hedef. Manyetik kuzeyi gösterir; Türkiye’de gerçek kuzey bundan ~5–6° batıdadır. Telefonu yatay tut, metalden uzak dur; sapma olursa havada 8 çiz.</p></div></div>' +
        '<h2>İşaret noktaları <span class="tag saved">CİHAZDA KAYITLI</span></h2>' +
        '<div class="card"><label for="wpname" style="margin-top:0">Şu anki konumu kaydet</label><div class="btns"><input id="wpname" placeholder="Örn: kamp, araç, su kaynağı" style="flex:2 1 200px"><button class="btn pri" id="wpsave">Kaydet</button></div>' +
        '<p class="small mute" id="wpmsg" style="margin-top:6px">Bir noktayı “hedef” seçersen pusulada yeşil ok yönü gösterir. Haritaya dokunarak da nokta ekleyebilirsin.</p></div>' +
        '<div class="list" id="wplist" style="margin-top:10px"></div>' +
        '<h2 id="toplanma">Afet toplanma alanlarım <span class="tag saved">CİHAZDA KAYITLI</span></h2>' +
        '<div class="card"><div style="display:flex;gap:12px;align-items:flex-start">' + TA_ICON.replace('width="22" height="22"', 'width="40" height="40"') + '<p class="small" style="color:var(--soft)">Resmi toplanma alanını <b>internet varken</b> öğren ve buraya kaydet: e-Devlet’te <b>“Afet ve Acil Durum Toplanma Alanı Sorgulama”</b> hizmetini aç, adresini seç, çıkan alanın koordinatını (ya da haritadaki yerini) not et. Sonra internetsizken pusula seni oraya yönlendirir.</p></div>' +
        '<label for="taname">Alan adı</label><input id="taname" placeholder="Örn: Atatürk Parkı toplanma alanı">' +
        '<label for="tacoord">Koordinat (e-Devlet’ten ya da haritadan)</label><input id="tacoord" placeholder="Örn: 38.4802, 27.2165" inputmode="decimal">' +
        '<div class="btns" style="margin-top:10px"><button class="btn pri" id="tasave">Koordinatla kaydet</button><button class="btn" id="tahere">Bulunduğum yeri kaydet</button></div>' +
        '<p class="small mute" id="tamsg" style="margin-top:6px">Haritada bir noktaya dokunup “Toplanma alanı yap” da diyebilirsin. Yerinde gördüğün yeşil “Acil Toplanma Alanı” tabelasının yanında “Bulunduğum yeri kaydet”e bas.</p></div>' +
        '<h2>GPS yoksa: hesaplar için şehir seç</h2><div class="card"><label for="city" style="margin-top:0">Güneş ve ay saatleri bu konuma göre hesaplanır</label><select id="city"><option value="">GPS kullan</option>' +
        CITIES.map(function (c, i) { return '<option value="' + i + '"' + (S.manual && S.manual[0] === c[0] ? ' selected' : '') + '>' + c[0] + '</option>'; }).join('') + '</select></div>',
      bind: function () {
        function wpRender() {
          var p = S.pos, el = $('#wplist'), target = getTarget(); if (!el) return;
          var wps = store.get('wps', []);
          el.innerHTML = wps.length ? wps.map(function (w, i) {
            var info = p ? Hesap.fmtDist(Hesap.distance(p.lat, p.lon, w.lat, w.lon)) + ' · ' + Math.round(Hesap.bearing(p.lat, p.lon, w.lat, w.lon)) + '° ' + Hesap.compassName(Hesap.bearing(p.lat, p.lon, w.lat, w.lon)) : 'Mesafe için konum gerekli';
            var on = isTarget(w, target);
            return '<div class="row">' + (w.kind === 'toplanma' ? TA_ICON : '<span class="dot" style="background:' + (on ? '#5FD39A' : '#3A4440') + '"></span>') + '<span class="grow"><b>' + esc(w.name) + '</b><small class="mono">' + w.lat.toFixed(5) + ', ' + w.lon.toFixed(5) + '</small><small>' + info + '</small></span>' +
              '<button class="pill" data-t="' + i + '">' + (on ? 'Hedef ✓' : 'Hedef') + '</button><button class="pill" data-d="' + i + '" aria-label="Sil: ' + esc(w.name) + '">Sil</button></div>';
          }).join('') : '<p class="mute small">Henüz kayıtlı nokta yok.</p>';
          $$('[data-t]', el).forEach(function (b) { b.onclick = function () { var w = wps[+b.getAttribute('data-t')]; store.set('target', isTarget(w, getTarget()) ? null : { name: w.name, lat: w.lat, lon: w.lon }); liveHook(); }; });
          $$('[data-d]', el).forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-d'); if (isTarget(wps[i], getTarget())) store.set('target', null); wps.splice(i, 1); store.set('wps', wps); liveHook(); }; });
        }
        liveHook = function () {
          var p = S.pos, box = $('#gpsbox'), target = getTarget(); if (!box) return;
          box.innerHTML = p ?
            '<div class="coord">' + esc(Hesap.toDMS(p.lat, p.lon)) + '</div>' +
            '<table style="margin-top:8px"><tbody>' +
            '<tr><th>Ondalık</th><td class="mono">' + p.lat.toFixed(6) + ', ' + p.lon.toFixed(6) + '</td></tr>' +
            '<tr><th>UTM</th><td class="mono">' + esc(Hesap.utmText(p.lat, p.lon)) + '</td></tr>' +
            '<tr><th>MGRS</th><td class="mono">' + esc(Hesap.toMGRS(p.lat, p.lon)) + '</td></tr>' +
            '<tr><th>Rakım</th><td class="mono">' + (p.alt != null ? Math.round(p.alt) + ' m' + (p.altAcc ? ' (±' + Math.round(p.altAcc) + ')' : '') : 'cihaz vermiyor') + '</td></tr>' +
            '<tr><th>Doğruluk</th><td class="mono">±' + Math.round(p.acc) + ' m · ' + ageText(Date.now() - p.t) + '</td></tr>' +
            (p.spd != null ? '<tr><th>Hız</th><td class="mono">' + (p.spd * 3.6).toFixed(1) + ' km/sa</td></tr>' : '') +
            '</tbody></table>' + (geoErr ? '<p class="small mute" style="margin-top:6px">' + esc(geoErr) + '</p>' : '')
            : '<p class="mute">' + esc(geoErr || 'Konum bulmak için düğmeye bas. GPS internet kullanmaz; uçak modunda bile çalışır (konum servisi açık olmalı).') + '</p>';
          var ti = $('#tgtinfo');
          if (target && p) ti.textContent = 'Hedef: ' + target.name + ' · ' + Hesap.fmtDist(Hesap.distance(p.lat, p.lon, target.lat, target.lon)) + ' · ' + Math.round(Hesap.bearing(p.lat, p.lon, target.lat, target.lon)) + '°';
          else ti.textContent = target ? 'Hedef: ' + target.name : '';
          if (S.heading != null) {
            $('#hdg').textContent = Math.round(S.heading) + '° ' + Hesap.compassName(S.heading);
            $('#rose').setAttribute('transform', 'rotate(' + (-S.heading) + ' 100 100)');
            var tg = $('#tgt');
            if (target && p) { tg.style.display = ''; tg.setAttribute('transform', 'rotate(' + (Hesap.bearing(p.lat, p.lon, target.lat, target.lon) - S.heading) + ' 100 100)'); }
            else tg.style.display = 'none';
          }
          wpRender();
        };
        $('#gpsgo').onclick = function () { geoErr = 'Uydu sinyali aranıyor…'; startGPS(); liveHook(); };
        $('#copy').onclick = function () {
          var p = S.pos; if (!p) return;
          shareText(T('Konumum'), T('Konumum:') + ' ' + Hesap.toDMS(p.lat, p.lon) + '\n' + p.lat.toFixed(6) + ', ' + p.lon.toFixed(6) + '\nMGRS ' + Hesap.toMGRS(p.lat, p.lon) + '\n±' + Math.round(p.acc) + ' m, ' + new Date(p.t).toLocaleString(LOC), this);
        };
        $('#posqr').onclick = function () { var p = S.pos; if (!p) { geoErr = 'Önce konumu bul.'; liveHook(); return; } openQR(T('Konumum'), T('Konum:') + ' ' + Hesap.toDMS(p.lat, p.lon) + '\n' + p.lat.toFixed(6) + ', ' + p.lon.toFixed(6) + '\nMGRS ' + Hesap.toMGRS(p.lat, p.lon) + '\n' + new Date(p.t).toLocaleString(LOC)); };
        $('#cmpgo').onclick = function () {
          var b = this; startCompass().then(function (ok) {
            b.textContent = ok ? 'Pusula açık' : 'Pusula izni verilmedi';
            setTimeout(function () { if (S.heading == null && $('#hdg')) $('#hdg').textContent = 'Sensör yok'; }, 3000);
          });
        };
        function taAdd(name, lat, lon) {
          var wps = store.get('wps', []); wps.push({ name: name || T('Toplanma alanı'), lat: lat, lon: lon, t: Date.now(), kind: 'toplanma' });
          store.set('wps', wps); $('#taname').value = ''; $('#tacoord').value = ''; $('#tamsg').textContent = T('Toplanma alanı kaydedildi.'); liveHook();
        }
        $('#tasave').onclick = function () { var c = parseCoord($('#tacoord').value); if (!c) { $('#tamsg').textContent = T('Koordinatı “enlem, boylam” biçiminde yaz: 38.4802, 27.2165'); return; } taAdd($('#taname').value.trim(), c[0], c[1]); };
        $('#tahere').onclick = function () { var p = S.pos; if (!p) { $('#tamsg').textContent = T('Önce konumu bul.'); return; } taAdd($('#taname').value.trim(), p.lat, p.lon); };
        $('#wpsave').onclick = function () {
          var p = S.pos; if (!p) { $('#wpmsg').textContent = 'Önce konumu bul.'; return; }
          var wps = store.get('wps', []); wps.push({ name: $('#wpname').value.trim() || 'Nokta ' + (wps.length + 1), lat: p.lat, lon: p.lon, t: Date.now() });
          store.set('wps', wps); $('#wpname').value = ''; $('#wpmsg').textContent = 'Kaydedildi.'; liveHook();
        };
        $('#city').onchange = function () { S.manual = this.value === '' ? null : CITIES[+this.value]; store.set('manual', S.manual); };
        if (store.get('gpsOk', false)) startGPS();
        if (compassOn) $('#cmpgo').textContent = 'Pusula açık';
        liveHook();
      }
    };
  };

  // ---------- Çevrimdışı harita ----------
  V.harita = function () {
    var rec = store.get('rec', false);
    return {
      html: header('Harita', 'ÇEVRİMDIŞI · TÜRKİYE', 'home') +
        '<div class="mapwrap" id="mapwrap"><canvas id="map" aria-label="Çevrimdışı harita. Sürükle, iki parmakla yakınlaştır, bir noktaya dokun." role="img"></canvas>' +
        '<div class="mapbtns"><button class="iconbtn" id="zin" aria-label="Yakınlaştır">+</button><button class="iconbtn" id="zout" aria-label="Uzaklaştır">−</button><button class="iconbtn" id="zme" aria-label="Konumuma git">' + ic('pin') + '</button></div>' +
        '<div class="mapnorth" aria-hidden="true">▲<br>' + Hesap.L().N + '</div><div class="mapscale" id="mapscale"><span></span></div><div class="mapme" id="mapme" style="display:none"></div></div>' +
        '<div class="btns" style="margin-top:8px"><button class="pill" id="leg" aria-expanded="false">Gösterge</button><button class="pill" id="mtheme">' + (store.get('maptheme', 'gunduz') === 'gunduz' ? 'Gece görünümü' : 'Gündüz görünümü') + '</button><a class="pill" href="#g-harita-okuma" style="display:inline-flex;align-items:center;text-decoration:none;color:var(--ink)">Harita nasıl okunur?</a><button class="pill" id="gfmt">' + (store.get('gridfmt', 'dms') === 'dms' ? 'Izgara: derece-dakika-saniye (38°28′48″)' : 'Izgara: ondalık derece (38.480°)') + '</button></div>' +
        '<div class="card legend" id="legend" hidden>' + [
          ['<circle cx="12" cy="12" r="6" fill="#7CC4FF" stroke="#0E1110" stroke-width="2"/>', 'Sen (halka: konumun kesinliği)'],
          ['<path d="M12 18 5 5h14z" fill="#B9A4FF"/>', 'Kayıtlı işaret noktası'], ['<path d="M12 18 5 5h14z" fill="#5FD39A"/>', 'Hedef (kesik yeşil çizgi: hedefe doğru)'],
          ['<path d="M2 18 10 8l5 6 7-9" stroke="#E5484D" stroke-width="3" fill="none"/>', 'İz kaydın'], ['<rect x="7" y="7" width="10" height="10" fill="#E5484D"/>', 'İzin başladığı yer'],
          ['<path d="M2 12h20" stroke="#E0913A" stroke-width="3"/>', 'Otoyol / ana yol'], ['<path d="M2 12h20" stroke="#B8925E" stroke-width="2"/>', 'Diğer yol'],
          ['<path d="M2 12h20" stroke="#8B9690" stroke-width="2" stroke-dasharray="5 3"/>', 'Demiryolu'], ['<rect x="3" y="5" width="18" height="14" fill="rgba(201,150,80,.45)"/>', 'Şehir yerleşim alanı'],
          ['<path d="M2 14c5-6 9 4 20-4" stroke="#2C5A78" stroke-width="2" fill="none"/>', 'Nehir'], ['<rect x="3" y="5" width="18" height="14" fill="#16303F"/>', 'Göl'],
          ['<path d="M2 12h20" stroke="#8E7F69" stroke-width="2"/>', 'İl sınırı'], ['<path d="M2 12h20" stroke="#CDBFA6" stroke-width="1.2" stroke-dasharray="3 2"/>', 'İlçe sınırı'], ['<path d="M12 4l7 13H5z" fill="#D9C9A3"/>', 'Dağ zirvesi ve yüksekliği'], ['<rect x="3" y="3" width="18" height="18" rx="3" fill="#1F8F4E"/><circle cx="9" cy="9" r="2" fill="#fff"/><circle cx="15" cy="9" r="2" fill="#fff"/><rect x="6" y="12" width="5" height="6" fill="#fff"/><rect x="13" y="12" width="5" height="6" fill="#fff"/>', 'Kaydettiğin afet toplanma alanı'],
          ['<path d="M2 12h20M12 2v20" stroke="rgba(229,72,77,.7)" stroke-width="1"/>', 'Koordinat çizgisi (enlem ─, boylam │)']
        ].map(function (l) { return '<div class="lrow"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">' + l[0] + '</svg><span>' + l[1] + '</span></div>'; }).join('') + '</div>' +
        '<div class="card" id="mapinfo" style="margin-top:10px"><p class="small mute">Bir noktaya dokun: koordinatını, sana uzaklığını gör; işaret noktası olarak kaydet.</p></div>' +
        '<h2>İz kaydı <span class="tag sensor">GPS</span></h2><div class="card"><div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div class="stat"><div class="k">MESAFE</div><div class="v" id="trd">—</div></div><div class="stat"><div class="k">SÜRE</div><div class="v" id="trt">—</div></div><div class="stat"><div class="k">NOKTA</div><div class="v" id="trn">—</div></div></div>' +
        '<div class="btns" style="margin-top:12px"><button class="btn ' + (rec ? 'on' : 'pri') + '" id="trrec">' + (rec ? 'Kaydı durdur' : 'Kaydı başlat') + '</button><button class="btn" id="trback">Başlangıca dön</button><button class="btn" id="trgpx">GPX olarak paylaş</button><button class="btn" id="trclr">İzi sil</button></div>' +
        '<p class="small mute" style="margin-top:8px">Kayıt sırasında ekran açık tutulur. iPhone’da uygulama arka plana geçerse ya da ekran kilitlenirse konum alınamaz; uzun yürüyüşte telefonu cebinde ekranı açık taşımak yerine ara ara açıp kontrol et (kayıt kaldığı yerden sürer).</p></div>' +
        '<p class="src">Harita genel yönelim içindir: il sınırları, kıyılar, göller, nehirler ve şehirler. Patika ve sokak göstermez. Yollar yalnızca ana yollardır. Veri: Natural Earth (kamu malı); ilçe sınırları © OpenStreetMap katkıcıları (ODbL), geoBoundaries.</p>',
      bind: function () {
        var cv = $('#map'), wrap = $('#mapwrap'), ctx = cv.getContext('2d'), D = window.MAPDATA;
        if (!D) { $('#mapinfo').innerHTML = '<p>Harita verisi yüklenemedi.</p>'; return; }
        var v = store.get('mapview', null), W = 0, H = 0, dpr = 1, sel = null, raf = 0;
        function fit() {
          W = wrap.clientWidth; H = wrap.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 3);
          cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
          if (!v) { var b = D.bbox; v = { lon: 35.2, lat: 39, k: Math.min(W / ((b[2] - b[0]) * 0.78), H / (b[3] - b[1])) * 1.02 }; }
          draw();
        }
        function cosC() { return Math.cos(v.lat * Math.PI / 180); }
        function px(lon, lat) { return [(lon - v.lon) * v.k * cosC() + W / 2, (v.lat - lat) * v.k + H / 2]; }
        function ll(x, y) { return [v.lon + (x - W / 2) / (v.k * cosC()), v.lat - (y - H / 2) / v.k]; }
        function path(flat, close) {
          var c = cosC(), k = v.k, ox = W / 2 - v.lon * k * c, oy = H / 2 + v.lat * k, step = k < 30 ? 4 : k < 80 ? 2 : 1;
          ctx.moveTo(flat[0] * k * c + ox, oy - flat[1] * k);
          for (var i = 2 * step; i < flat.length; i += 2 * step) ctx.lineTo(flat[i] * k * c + ox, oy - flat[i + 1] * k);
          ctx.lineTo(flat[flat.length - 2] * k * c + ox, oy - flat[flat.length - 1] * k);
          if (close) ctx.closePath();
        }
        // Renk temaları: gündüz (basılı harita gibi açık) ve gece (koyu)
        var THEMES = {
          gunduz: { sea: '#AFD3EA', land: '#E7E3DA', landLine: '#B9B2A4', prov: ['#F7F2E4', '#F1ECDC', '#F9F5EA', '#EEE8D6', '#F4EFE0'], provLine: '#8E7F69', distLine: '#CDBFA6',
            urb: 'rgba(236,190,120,.55)', lake: '#AFD3EA', riv: '#5E9DCB', coast: '#5D8FB3', rail: '#6E6E6E', road1: '#E07B1F', road2: '#E9A94C', road3: '#C9A27A', casing: '#FFFFFF',
            txt: '#26231E', halo: 'rgba(255,255,255,.92)', provTxt: '#7A6448', distTxt: '#4D4A44', ctyTxt: '#8D877C', seaTxt: '#2F6C99', mtnTxt: '#8A7254', peak: '#7B5A2E', grid: 'rgba(179,38,30,.30)', gridTxt: '#B3261E', dot: '#26231E' },
          gece: { sea: '#0F1B24', land: '#111413', landLine: '#2A302D', prov: ['#232C28', '#27302B', '#212A25', '#2A322C', '#252E29'], provLine: '#6A7D73', distLine: '#36423C',
            urb: 'rgba(201,150,80,.3)', lake: '#16303F', riv: '#2C5A78', coast: '#4A7A95', rail: '#8B9690', road1: '#E0913A', road2: '#B8925E', road3: '#8C7A62', casing: 'rgba(0,0,0,.5)',
            txt: '#E8ECE9', halo: 'rgba(14,17,16,.88)', provTxt: '#A9B6AE', distTxt: '#8E9892', ctyTxt: '#6E7872', seaTxt: '#5E8FAD', mtnTxt: '#7F948A', peak: '#D9C9A3', grid: 'rgba(229,72,77,.18)', gridTxt: 'rgba(229,72,77,.9)', dot: '#E8ECE9' }
        };
        var C = THEMES.gunduz, boxes = [];
        // Yazı yerleştirme: çakışan yazılar atlanır (force: kullanıcı işaretleri her zaman yazılır)
        function label(t, x, y, font, color, force) {
          t = T(t);
          ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          var w = ctx.measureText(t).width, h = parseInt(font.match(/(\d+)px/)[1], 10), bx = [x - w / 2 - 3, y - h / 2 - 2, x + w / 2 + 3, y + h / 2 + 2];
          if (bx[2] < 0 || bx[0] > W || bx[3] < 0 || bx[1] > H) return false;
          if (!force) for (var i = 0; i < boxes.length; i++) { var o = boxes[i]; if (bx[0] < o[2] && bx[2] > o[0] && bx[1] < o[3] && bx[3] > o[1]) return false; }
          boxes.push(bx);
          ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeStyle = C.halo; ctx.strokeText(t, x, y); ctx.fillStyle = color; ctx.fillText(t, x, y);
          return true;
        }
        function stroke(list, get) { list.forEach(function (r) { ctx.beginPath(); path(get ? get(r) : r, false); ctx.stroke(); }); }
        function draw() {
          raf = 0; if (!W) return;
          C = THEMES[store.get('maptheme', 'gunduz')] || THEMES.gunduz; boxes = [];
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.fillStyle = C.sea; ctx.fillRect(0, 0, W, H);
          // komşu ülkeler
          ctx.fillStyle = C.land; ctx.strokeStyle = C.landLine; ctx.lineWidth = 1;
          D.cty.forEach(function (c) { ctx.beginPath(); c[3].forEach(function (r) { path(r, true); }); ctx.fill('evenodd'); ctx.stroke(); });
          // iller (dolgu)
          D.prov.forEach(function (p, i) { ctx.fillStyle = C.prov[i % C.prov.length]; ctx.beginPath(); p[3].forEach(function (r) { path(r, true); }); ctx.fill('evenodd'); });
          // yerleşim alanları
          if (D.urb && v.k >= 35) { ctx.fillStyle = C.urb; D.urb.forEach(function (u) { ctx.beginPath(); path(u, true); ctx.fill(); }); }
          // ilçe sınırları
          if (D.ilce && v.k >= 70) { ctx.strokeStyle = C.distLine; ctx.lineWidth = v.k > 300 ? 1.2 : 0.8; ctx.setLineDash(v.k > 300 ? [] : [3, 2]); D.ilce.forEach(function (d) { d[3].forEach(function (r) { ctx.beginPath(); path(r, true); ctx.stroke(); }); }); ctx.setLineDash([]); }
          // il sınırları (ilçelerin üstünde, belirgin)
          ctx.strokeStyle = C.provLine; ctx.lineWidth = v.k > 60 ? 1.8 : 0.9;
          D.prov.forEach(function (p) { ctx.beginPath(); p[3].forEach(function (r) { path(r, true); }); ctx.stroke(); });
          // göller, nehirler, kıyı
          ctx.fillStyle = C.lake; D.lake.forEach(function (l) { ctx.beginPath(); path(l, true); ctx.fill(); });
          ctx.strokeStyle = C.riv; D.riv.forEach(function (r) { if (r[0] > (v.k < 40 ? 6 : v.k < 120 ? 8 : 12)) return; ctx.lineWidth = r[0] <= 4 ? 1.8 : 1.1; ctx.beginPath(); path(r[1], false); ctx.stroke(); });
          ctx.strokeStyle = C.coast; ctx.lineWidth = 1.3; stroke(D.coast);
          // demiryolu ve yollar (açık zeminde beyaz kenarlı)
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          if (D.rail && v.k >= 60) { ctx.strokeStyle = C.rail; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); stroke(D.rail); ctx.setLineDash([]); }
          if (D.road && v.k >= 28) {
            [3, 2, 1].forEach(function (t) {
              if ((t === 2 && v.k < 55) || (t === 3 && v.k < 140)) return;
              var wdt = t === 1 ? (v.k < 80 ? 1.8 : v.k < 400 ? 3 : 4.5) : t === 2 ? (v.k < 400 ? 1.6 : 2.8) : 1.2;
              var mine = D.road.filter(function (r) { return r[0] === t; });
              if (t < 3) { ctx.strokeStyle = C.casing; ctx.lineWidth = wdt + 2; stroke(mine, function (r) { return r[2]; }); }
              ctx.strokeStyle = t === 1 ? C.road1 : t === 2 ? C.road2 : C.road3; ctx.lineWidth = wdt; stroke(mine, function (r) { return r[2]; });
            });
          }
          // koordinat ızgarası: ekrandaki konum biçimiyle aynı (derece-dakika-saniye ya da ondalık)
          var tl = ll(0, 0), br = ll(W, H), dmsMode = store.get('gridfmt', 'dms') === 'dms', g = 10, LT = Hesap.L();
          var steps = dmsMode ? [10, 5, 2, 1, 30 / 60, 20 / 60, 15 / 60, 10 / 60, 5 / 60, 2 / 60, 1 / 60, 30 / 3600, 20 / 3600, 15 / 3600, 10 / 3600, 5 / 3600, 2 / 3600, 1 / 3600]
            : [10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.002, 0.001, 0.0005, 0.0002, 0.0001];
          steps.forEach(function (c) { if (c * v.k * cosC() >= 95) g = c; });
          var dec = g < 0.001 ? 4 : g < 0.01 ? 3 : g < 0.1 ? 2 : g < 1 ? 1 : 0;
          function gl(val, pos, neg) {
            var h = val >= 0 ? pos : neg, a2 = Math.abs(val);
            if (!dmsMode) return a2.toFixed(dec) + '°' + h;
            var s = Math.round(a2 * 3600), d = Math.floor(s / 3600), mi = Math.floor(s / 60) % 60, se = s % 60;
            return d + '°' + (mi || se ? String(mi).padStart(2, '0') + '′' : '') + (se ? String(se).padStart(2, '0') + '″' : '') + h;
          }
          ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.font = '600 11px ui-monospace,Menlo,monospace';
          function gtext(t, x, y, al, bl) { ctx.textAlign = al; ctx.textBaseline = bl; ctx.lineWidth = 3; ctx.strokeStyle = C.halo; ctx.strokeText(t, x, y); ctx.fillStyle = C.gridTxt; ctx.fillText(t, x, y); ctx.strokeStyle = C.grid; ctx.lineWidth = 1; }
          for (var ix = Math.ceil(tl[0] / g - 1e-9); ix * g <= br[0]; ix++) { var lo = ix * g, x = px(lo, 0)[0]; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); gtext(gl(lo, LT.E, LT.W), x + 3, 4, 'left', 'top'); boxes.push([x, 0, x + 90, 18]); }
          for (var iy = Math.ceil(br[1] / g - 1e-9); iy * g <= tl[1]; iy++) { var la = iy * g, y = px(0, la)[1]; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); gtext(gl(la, LT.N, LT.S), 4, y - 2, 'left', 'bottom'); boxes.push([0, y - 16, 90, y]); }
          // haritanın altında: konumun, ızgarayla aynı biçimde
          var rd = $('#mapme');
          if (rd) {
            var mp = S.pos, fmt = function (p) { return dmsMode ? Hesap.toDMS(p.lat, p.lon) : p.lat.toFixed(5) + '°' + LT.N + ' ' + p.lon.toFixed(5) + '°' + LT.E; };
            rd.innerHTML = (mp ? '<b>' + T('Sen:') + '</b> ' + esc(fmt(mp)) + ' · ±' + Math.round(mp.acc) + ' m' : '') +
              (v.k > 6000 ? '<br><span>' + T('Bu yakınlıkta haritada ayrıntı yok; konumunu turuncu koordinat çizgilerinden oku.') + '</span>' : '');
            rd.style.display = rd.innerHTML ? '' : 'none';
          }
          // ---- kullanıcı katmanı: iz, hedef, işaretler, sen (yazılar önce yer kapsın) ----
          var tr = store.get('track', []), target = getTarget(), me = S.pos;
          if (tr.length > 1) { ctx.strokeStyle = '#E5484D'; ctx.lineWidth = 4; ctx.beginPath(); tr.forEach(function (t, i) { var q = px(t[1], t[0]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke();
            var s0 = px(tr[0][1], tr[0][0]); ctx.fillStyle = '#E5484D'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.fillRect(s0[0] - 6, s0[1] - 6, 12, 12); ctx.strokeRect(s0[0] - 6, s0[1] - 6, 12, 12); }
          if (target && me) { var a = px(me.lon, me.lat), b2 = px(target.lon, target.lat); ctx.setLineDash([7, 6]); ctx.strokeStyle = '#1E9E57'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke(); ctx.setLineDash([]); }
          store.get('wps', []).forEach(function (w) { var q = px(w.lon, w.lat), on = isTarget(w, target);
            if (w.kind === 'toplanma') { ctx.fillStyle = '#1F8F4E'; ctx.strokeStyle = on ? '#5FD39A' : '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(q[0] - 11, q[1] - 24, 22, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q[0] - 4, q[1] - 17, 2.2, 0, 7); ctx.arc(q[0] + 4, q[1] - 17, 2.2, 0, 7); ctx.fill(); ctx.fillRect(q[0] - 7, q[1] - 13, 6, 8); ctx.fillRect(q[0] + 1, q[1] - 13, 6, 8); label(w.name, q[0], q[1] - 34, '700 13px system-ui', '#16803F', true); return; }
            ctx.fillStyle = on ? '#1E9E57' : '#7B5CE0'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - 8, q[1] - 16); ctx.lineTo(q[0] + 8, q[1] - 16); ctx.closePath(); ctx.fill(); ctx.stroke(); label(w.name, q[0], q[1] - 26, '700 13px system-ui', on ? '#16803F' : '#5B3FC4', true); });
          if (sel) { var q2 = px(sel[0], sel[1]); ctx.strokeStyle = C.txt; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(q2[0], q2[1], 10, 0, 7); ctx.moveTo(q2[0] - 16, q2[1]); ctx.lineTo(q2[0] + 16, q2[1]); ctx.moveTo(q2[0], q2[1] - 16); ctx.lineTo(q2[0], q2[1] + 16); ctx.stroke(); boxes.push([q2[0] - 16, q2[1] - 16, q2[0] + 16, q2[1] + 16]); }
          if (me) { var m = px(me.lon, me.lat), r = me.acc / 111320 * v.k; if (r > 6) { ctx.fillStyle = 'rgba(40,130,230,.18)'; ctx.strokeStyle = 'rgba(40,130,230,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(m[0], m[1], r, 0, 7); ctx.fill(); ctx.stroke(); }
            ctx.fillStyle = '#2B8CEB'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(m[0], m[1], 8, 0, 7); ctx.stroke(); ctx.fill(); boxes.push([m[0] - 10, m[1] - 10, m[0] + 10, m[1] + 10]); }
          // ---- yazılar, önem sırasıyla ----
          [['Karadeniz', 34.6, 42.75], ['Akdeniz', 31.5, 35.85], ['Ege Denizi', 25.75, 38.9], ['Marmara Denizi', 28.15, 40.73]].forEach(function (s) {
            if (s[0] === 'Marmara Denizi' && v.k < 60) return;
            var q = px(s[1], s[2]); label(s[0], q[0], q[1], 'italic 600 ' + (v.k < 60 ? 13 : 16) + 'px system-ui', C.seaTxt);
          });
          var seen = {}; D.cty.forEach(function (c) { if (!c[0] || seen[c[0]]) return; seen[c[0]] = 1; var q = px(c[1], c[2]); label(c[0], q[0], q[1], '600 12px system-ui', C.ctyTxt); });
          function dot(q, rad) { ctx.fillStyle = C.dot; ctx.strokeStyle = C.halo; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q[0], q[1], rad, 0, 7); ctx.stroke(); ctx.fill(); }
          D.place.forEach(function (p) { if (p[3] > 2) return; var q = px(p[1], p[2]); if (label(p[0], q[0], q[1] - 13, '800 14px system-ui', C.txt)) dot(q, 4); });
          if (v.k >= 22 && v.k < 300) D.prov.forEach(function (p) { var q = px(p[1], p[2]); label(p[0].toLocaleUpperCase(LOC), q[0], q[1], (v.k > 90 ? '700 13px' : '700 10px') + ' system-ui', C.provTxt); });
          D.place.forEach(function (p) { if (p[3] <= 2 || v.k < 60) return; var q = px(p[1], p[2]); if (label(p[0], q[0], q[1] - 11, '700 12px system-ui', C.txt)) dot(q, 3); });
          if (D.ilce && v.k >= 110) D.ilce.forEach(function (d) { if (d[0] === 'Merkez') return; var q = px(d[1], d[2]); label(d[0], q[0], q[1], (v.k > 400 ? '600 13px' : '600 11px') + ' system-ui', C.distTxt); });
          if (D.peak && v.k >= 28) D.peak.forEach(function (p) {
            var q = px(p[1], p[2]);
            if (label(p[0] + (p[3] ? ' ' + p[3] + ' m' : ''), q[0], q[1] + 14, '600 11px system-ui', C.peak)) { ctx.fillStyle = C.peak; ctx.beginPath(); ctx.moveTo(q[0], q[1] - 7); ctx.lineTo(q[0] + 6, q[1] + 4); ctx.lineTo(q[0] - 6, q[1] + 4); ctx.closePath(); ctx.fill(); }
          });
          if (D.mtn && v.k >= 15 && v.k < 160) D.mtn.forEach(function (m) { if (m[3] !== 'Range/mtn') return; var q = px(m[1], m[2]); label(m[0].toLocaleUpperCase(LOC), q[0], q[1], 'italic 700 11px system-ui', C.mtnTxt); });
          // ölçek
          var mpp = 111320 / v.k, want = mpp * 100, nice = [1, 2, 5], best = 10;
          for (var e = 0; e < 8; e++) nice.forEach(function (n) { var d = n * Math.pow(10, e); if (d <= want) best = d; });
          var sb = $('#mapscale'); if (sb) { sb.style.width = (best / mpp) + 'px'; sb.firstChild.textContent = best >= 1000 ? (best / 1000) + ' km' : best + ' m'; }
          wrap.classList.toggle('light', store.get('maptheme', 'gunduz') === 'gunduz');
          store.set('mapview', v);
        }
        function redraw() { if (!raf) raf = requestAnimationFrame(draw); }
        function zoomAt(f, x, y) {
          var before = ll(x, y); v.k = Math.max(8, Math.min(40000, v.k * f)); var after = ll(x, y);
          v.lon += before[0] - after[0]; v.lat += before[1] - after[1]; redraw();
        }
        // dokunma ve fare
        var pts = {}, startPt = null, moved = 0, pinch = null;
        cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.offsetX, e.offsetY]; var ids = Object.keys(pts);
          if (ids.length === 1) { startPt = [e.offsetX, e.offsetY, Date.now()]; moved = 0; } else if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) }; moved = 99; } });
        cv.addEventListener('pointermove', function (e) { if (!pts[e.pointerId]) return; var prev = pts[e.pointerId], ids = Object.keys(pts); pts[e.pointerId] = [e.offsetX, e.offsetY];
          if (ids.length === 1) { var dx = e.offsetX - prev[0], dy = e.offsetY - prev[1]; moved += Math.abs(dx) + Math.abs(dy); v.lon -= dx / (v.k * cosC()); v.lat += dy / v.k; redraw(); }
          else if (ids.length === 2 && pinch) { var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch.d > 0) zoomAt(d / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch.d = d; } });
        function up(e) { var wasTap = startPt && moved < 8 && Date.now() - startPt[2] < 500 && Object.keys(pts).length === 1; delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null;
          if (wasTap) { sel = ll(e.offsetX, e.offsetY); showSel(); redraw(); } if (!Object.keys(pts).length) startPt = null; }
        cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
        cv.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.25 : 0.8, e.offsetX, e.offsetY); }, { passive: false });
        $('#zin').onclick = function () { zoomAt(1.6, W / 2, H / 2); };
        $('#zout').onclick = function () { zoomAt(1 / 1.6, W / 2, H / 2); };
        $('#mtheme').onclick = function () { var d = store.get('maptheme', 'gunduz') === 'gunduz'; store.set('maptheme', d ? 'gece' : 'gunduz'); this.textContent = T(d ? 'Gündüz görünümü' : 'Gece görünümü'); redraw(); };
        $('#leg').onclick = function () { var lg = $('#legend'); lg.hidden = !lg.hidden; this.setAttribute('aria-expanded', String(!lg.hidden)); };
        $('#gfmt').onclick = function () { var d = store.get('gridfmt', 'dms') === 'dms'; store.set('gridfmt', d ? 'dd' : 'dms'); this.textContent = T(d ? 'Izgara: ondalık derece (38.480°)' : 'Izgara: derece-dakika-saniye (38°28′48″)'); redraw(); };
        $('#zme').onclick = function () { startGPS(); if (S.pos) { v.lon = S.pos.lon; v.lat = S.pos.lat; v.k = Math.max(v.k, 3000); redraw(); } else $('#mapinfo').innerHTML = '<p class="small">' + esc(geoErr || 'Konum aranıyor… Açık havada 1–5 dk sürebilir.') + '</p>'; };
        function showSel() {
          var lat = sel[1], lon = sel[0], me = S.pos, box = $('#mapinfo');
          box.innerHTML = '<div class="eyebrow">SEÇİLEN NOKTA</div><div class="coord" style="font-size:1.05em;margin-top:4px">' + esc(Hesap.toDMS(lat, lon)) + '</div>' +
            '<p class="mono small mute">' + lat.toFixed(5) + ', ' + lon.toFixed(5) + ' · MGRS ' + esc(Hesap.toMGRS(lat, lon)) + '</p>' +
            (me ? '<p class="small" style="margin-top:4px">Bana uzaklık: <b>' + Hesap.fmtDist(Hesap.distance(me.lat, me.lon, lat, lon)) + '</b> · yön <b>' + Math.round(Hesap.bearing(me.lat, me.lon, lat, lon)) + '° ' + Hesap.compassName(Hesap.bearing(me.lat, me.lon, lat, lon)) + '</b></p>' : '') +
            '<div class="btns" style="margin-top:10px"><input id="selname" placeholder="Nokta adı" style="flex:2 1 160px"><button class="btn pri" id="selsave">Kaydet ve hedef yap</button><button class="btn" id="selta">Toplanma alanı yap</button></div>';
          $('#selta').onclick = function () {
            var wps = store.get('wps', []); wps.push({ name: $('#selname').value.trim() || T('Toplanma alanı'), lat: lat, lon: lon, t: Date.now(), kind: 'toplanma' });
            store.set('wps', wps); sel = null; redraw(); box.innerHTML = '<p class="small">' + T('Toplanma alanı kaydedildi.') + '</p>';
          };
          $('#selsave').onclick = function () {
            var w = { name: $('#selname').value.trim() || 'Haritadan nokta', lat: lat, lon: lon, t: Date.now() }, wps = store.get('wps', []);
            wps.push(w); store.set('wps', wps); store.set('target', { name: w.name, lat: lat, lon: lon }); sel = null; redraw();
            box.innerHTML = '<p class="small">Kaydedildi ve hedef yapıldı. <a href="#konum">Pusulada yönü gör</a></p>';
          };
        }
        function stats() {
          var tr = store.get('track', []), s = trackStats(tr);
          if (!$('#trd')) return;
          $('#trd').textContent = tr.length > 1 ? Hesap.fmtDist(s.dist) : '—'; $('#trt').textContent = tr.length > 1 ? dur(s.time) : '—'; $('#trn').textContent = tr.length;
        }
        $('#trrec').onclick = function () {
          var on = !store.get('rec', false); store.set('rec', on);
          this.textContent = on ? 'Kaydı durdur' : 'Kaydı başlat'; this.className = 'btn ' + (on ? 'on' : 'pri');
          if (on) { startGPS(); keepAwake(true); } else keepAwake(false);
        };
        $('#trback').onclick = function () {
          var tr = store.get('track', []); if (!tr.length) { $('#mapinfo').innerHTML = '<p class="small">Henüz iz kaydı yok.</p>'; return; }
          store.set('target', { name: 'İz başlangıcı', lat: tr[0][0], lon: tr[0][1] }); location.hash = 'konum';
        };
        $('#trgpx').onclick = function () {
          var tr = store.get('track', []), wps = store.get('wps', []);
          var x = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Hazirlik" xmlns="http://www.topografix.com/GPX/1/1">\n' +
            wps.map(function (w) { return '<wpt lat="' + w.lat.toFixed(6) + '" lon="' + w.lon.toFixed(6) + '"><name>' + esc(w.name) + '</name></wpt>\n'; }).join('') +
            '<trk><name>Cansimidi izi</name><trkseg>\n' + tr.map(function (t) { return '<trkpt lat="' + t[0] + '" lon="' + t[1] + '">' + (t[3] != null ? '<ele>' + t[3] + '</ele>' : '') + '<time>' + new Date(t[2]).toISOString() + '</time></trkpt>'; }).join('\n') + '\n</trkseg></trk>\n</gpx>\n';
          shareFile('cansimidi-iz.gpx', 'application/gpx+xml', x, this);
        };
        $('#trclr').onclick = function () { var b = this; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Emin misin? Tekrar dokun'; return; } store.set('track', []); delete b.dataset.sure; b.textContent = 'İzi sil'; stats(); redraw(); };
        liveHook = function () { stats(); redraw(); };
        var ro = new ResizeObserver(fit); ro.observe(wrap);
        stopFns.push(function () { ro.disconnect(); if (!store.get('rec', false)) keepAwake(false); });
        if (store.get('gpsOk', false) || store.get('rec', false)) startGPS();
        if (store.get('rec', false)) keepAwake(true);
        stats();
      }
    };
  };

  V.gok = function () {
    var h = here(), now = new Date(), t = Hesap.sunTimes(now, h.lat, h.lon), m = Hesap.moon(now), np = Hesap.nextPhases(now);
    var dayLen = t.sunrise && t.sunset ? dur(t.sunset - t.sunrise) : '—';
    function dstr(d) { return d ? d.toLocaleDateString(LOC, { day: 'numeric', month: 'long', weekday: 'short' }) + ' ' + hm(d) : '—'; }
    var lit = m.fraction, waxing = m.phase < 0.5, rx = Math.abs(1 - 2 * lit) * 40;
    var moonSvg = '<svg viewBox="0 0 100 100" width="90" height="90" role="img" aria-label="Ay evresi: %' + Math.round(lit * 100) + '"><circle cx="50" cy="50" r="40" fill="#2A302D"/>' +
      '<path d="M50 10 A40 40 0 0 ' + (waxing ? 1 : 0) + ' 50 90 A' + rx + ' 40 0 0 ' + (lit > 0.5 ? (waxing ? 1 : 0) : (waxing ? 0 : 1)) + ' 50 10z" fill="#F1E9C9"/></svg>';
    return {
      html: header('Gök & hava', 'HESAPLAMALAR · ' + h.src.toLocaleUpperCase('tr'), 'home') +
        '<a class="row" href="#hava" style="margin-bottom:12px;border-color:#2B4A63;background:#101A22">' + WX_ICON + '<span class="grow"><b>Hava bozuyor mu?</b><small>Gökyüzünde gördüklerine dokun, ne yapacağını söylesin</small></span>' + ic('chev') + '</a>' +
        '<div class="grid">' + [['Şafak (alacakaranlık)', t.dawn], ['Gün doğumu', t.sunrise], ['Öğle (güneş güneyde)', t.noon], ['Gün batımı', t.sunset], ['Karanlık', t.dusk]].map(function (x) {
          return '<div class="card stat"><div class="k">' + x[0] + '</div><div class="v">' + hm(x[1]) + '</div></div>'; }).join('') +
        '<div class="card stat"><div class="k">Gün uzunluğu</div><div class="v" style="font-size:1.1em">' + dayLen + '</div></div></div>' +
        '<div class="card" style="margin-top:12px;display:flex;gap:16px;align-items:center;flex-wrap:wrap">' + moonSvg +
        '<div><div class="eyebrow">AY <span class="tag">HESAP</span></div><h3 style="font-size:1.3em">' + Hesap.moonName(m.phase) + ' · %' + Math.round(lit * 100) + '</h3>' +
        '<p class="mute small">Dolunay: ' + dstr(np.full) + '<br>Yeni ay: ' + dstr(np.nw) + '</p><p class="mute small" style="margin-top:4px">Dolunay gecesi araziyi aydınlatır; yeni ayda yıldızlar en iyi görünür.</p></div></div>' +
        '<p class="src" style="margin-top:8px"><span>Saatler, tarih ve konumdan astronomik formülle cihazda hesaplanır (±1–2 dk).</span> <span>Konum:</span> <span>' + esc(h.src) + '</span> · <a href="#konum">değiştir</a></p>' +
        '<h2>Bulutlardan hava tahmini</h2><div class="list">' + CLOUDS.map(function (c, i) { return '<div class="row cloudrow">' + (window.CLOUD_ART && CLOUD_ART[i] ? CLOUD_ART[i] : '') + '<span class="grow"><b>' + esc(c[0]) + '</b><small>' + esc(c[1]) + '</small></span></div>'; }).join('') + '</div>' +
        '<h2>Bofor rüzgâr ölçeği · gözle tahmin</h2><div class="card" style="padding:4px 12px"><div class="scroll"><table><thead><tr><th>Bofor</th><th>Knot</th><th>Ad</th><th>Denizde ve karada görünüm</th></tr></thead><tbody>' +
        BEAUFORT.map(function (b) { var c = b[0] <= 3 ? '#5FD39A' : b[0] <= 5 ? '#FFD166' : b[0] <= 7 ? '#F08A5D' : '#FF7A7A'; return '<tr><td><span class="mono" style="display:inline-block;min-width:30px;text-align:center;border-radius:6px;padding:2px 6px;background:' + c + ';color:#0E1110;font-weight:800">' + b[0] + '</span></td><td class="mono">' + b[1] + '</td><td>' + b[2] + '</td><td class="mute">' + b[3] + '</td></tr>'; }).join('') +
        '</tbody></table></div></div><p class="small mute" style="margin-top:8px">1 knot = 1,85 km/sa. Küçük tekneler için Bofor 5 ve üstü tehlikelidir. Türkiye kıyılarında gelgit yalnızca 10–40 cm’dir; deniz seviyesini asıl rüzgâr ve basınç değiştirir.</p>' +
        '<div class="btns" style="margin-top:14px"><a class="btn" href="#deniz">Deniz rehberleri: denize adam düştü, seyir ışıkları, harita okuma</a></div>' +
        '<h2>IALA-A şamandıralar (Türkiye)</h2><div class="grid">' +
        [['#E5484D', 'Kırmızı · iskele', 'Limana girerken solunda bırak'], ['#3FB97A', 'Yeşil · sancak', 'Limana girerken sağında bırak'], ['#FFD166', 'Sarı-siyah · kardinal', 'Tehlikenin tepedeki konilerin gösterdiği yönünden geç'], ['#E5484D', 'Siyah-kırmızı · ayrık tehlike', 'Etrafında tehlike; uzak dur']].map(function (b) {
          return '<div class="card"><span class="dot" style="background:' + b[0] + ';width:16px;height:16px;display:inline-block"></span><h3 style="margin-top:6px">' + b[1] + '</h3><p class="small mute">' + b[2] + '</p></div>'; }).join('') + '</div>'
    };
  };

  V.hava = function () {
    return {
      html: header('Hava bozuyor mu?', 'GÖZLEMLE FIRTINA UYARISI · İNTERNETSİZ', 'home') +
                '<div class="card"><p class="small mute">Ölçüm gerekmez. Gökyüzüne ve çevrene bak, gördüklerine dokun; uygulama ne yapman gerektiğini söyler.</p>' +
        '<div id="wxres" style="margin:12px 0" aria-live="polite"></div><div class="list" id="wxlist"></div>' +
        '<div class="btns" style="margin-top:10px"><button class="btn" id="wxclr">Temizle</button></div></div>' +
        '<h2>Bulut türleri ne anlatır?</h2><div class="list">' + CLOUDS.map(function (c, i) { return '<div class="row cloudrow">' + (window.CLOUD_ART && CLOUD_ART[i] ? CLOUD_ART[i] : '') + '<span class="grow"><b>' + esc(c[0]) + '</b><small>' + esc(c[1]) + '</small></span></div>'; }).join('') + '</div>' +
        '<p class="src">Bu bir hava tahmini değildir; dağcı ve denizcilerin kullandığı gözlem işaretlerine dayanır. Rüzgâr şiddeti için <a href="#gok">Gök & hava › Bofor ölçeği</a>.</p>',
      bind: function () {
        // Hava bozulma işaretleri: [metin, puan]; kesin fırtına işaretleri 'f' ile
        var SIGNS = [
          ['Gök gürültüsü duyuyorum ya da şimşek görüyorum', 5, 'f'],
          ['Kule gibi yükselen, tepesi örs şeklinde koyu bulut var', 5, 'f'],
          ['Gökyüzü gri tabakayla kapanıyor, bulutlar alçalıyor', 2],
          ['Rüzgâr belirgin güçleniyor ya da yönü değişti', 2],
          ['Hava birden serinledi', 2],
          ['Denizde dalgalar büyüyor, beyaz köpük arttı', 2],
          ['Güneşin ya da ayın çevresinde hale (halka) var', 1],
          ['Yüksekte ince tüy gibi bulutlar çoğalıyor', 1],
          ['Sabah doğu tarafı kızıl', 1],
          ['Akşam batı tarafı kızıl', -1],
          ['Sadece pamuk gibi, tabanı düz beyaz bulutlar var', -1]
        ];
        var sel = store.get('wxsel', {});
        function render() {
          var score = 0, storm = false;
          SIGNS.forEach(function (s, i) { if (sel[i]) { score += s[1]; if (s[2]) storm = true; } });
          var any = Object.keys(sel).some(function (k) { return sel[k]; });
          var r = !any ? ['#6E7872', 'Gördüklerini işaretle', 'İşaret yoksa hava şimdilik değişmiyor olabilir; birkaç saatte bir tekrar bak.']
            : storm ? ['#C62828', 'Fırtına yakın: hemen sığınağa', 'Tepelerden, tek ağaçlardan ve sudan uzaklaş. Şimşekle gök gürültüsü arası 30 saniyeden kısaysa çok yakın demektir. Araç ya da sağlam bina en iyisi; çadır korumaz.']
            : score >= 4 ? ['#E07B1F', 'Hava bozuyor: birkaç saat içinde', 'Rüzgâr ve yağış gelebilir. Dönüşü ya da barınağı şimdi planla, denizdeysen limana yönel.']
            : score >= 2 ? ['#C9A227', 'Değişken: dikkatli ol', 'Bozulma başlıyor olabilir. Bir saat sonra gökyüzüne yeniden bak.']
            : ['#3FB97A', 'Bozulma işareti yok', 'Görünüşe göre hava iyi. Yine de gökyüzünü ara ara kontrol et.'];
          $('#wxres').innerHTML = '<div style="border-left:5px solid ' + r[0] + ';padding:4px 0 4px 12px"><b style="color:' + r[0] + ';font-size:1.1em">' + T(r[1]) + '</b><p class="small" style="color:var(--soft);margin-top:4px">' + T(r[2]) + '</p></div>';
          $('#wxlist').innerHTML = SIGNS.map(function (s, i) {
            return '<label class="check' + (sel[i] ? ' done' : '') + '" style="opacity:1"><input type="checkbox" data-wx="' + i + '"' + (sel[i] ? ' checked' : '') + '><span><b style="text-decoration:none">' + T(s[0]) + '</b></span></label>';
          }).join('');
          $$('[data-wx]').forEach(function (c) { c.onchange = function () { sel[c.getAttribute('data-wx')] = c.checked; store.set('wxsel', sel); render(); }; });
        }
        $('#wxclr').onclick = function () { sel = {}; store.set('wxsel', sel); render(); };
        render();
      }
    };
  };

  V.canta = function () {
    var done = store.get('bag', {}), med = store.get('med', {}), fam = store.get('family', {}), calc = store.get('calc', { p: 3, d: 3 });
    var total = BAG.length, n = BAG.filter(function (b, i) { return done[i]; }).length;
    function field(id, lab, val, ph, type) { return '<label for="' + id + '">' + lab + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '">'; }
    return {
      html: header('Çantam & plan', 'HAZIRLIK · CİHAZDA KAYITLI', 'home') +
        '<div class="card"><div class="eyebrow">72 SAATLİK AFET ÇANTASI</div><div class="mono" style="font-size:1.6em;font-weight:800;margin-top:4px"><span id="bagn">' + n + '</span> / ' + total + '</div>' +
        '<div style="height:10px;background:var(--bg);border-radius:6px;margin-top:8px;overflow:hidden"><div id="bagbar" style="height:100%;width:' + Math.round(n / total * 100) + '%;background:var(--green)"></div></div>' +
        '<p class="small mute" style="margin-top:8px">Son kontrol: <b id="lastchk">' + (store.get('bagdate', null) ? new Date(store.get('bagdate')).toLocaleDateString(LOC) : 'hiç') + '</b> · Çantayı 6 ayda bir kontrol et (su, pil, ilaç tarihleri).</p>' +
        '<div class="btns" style="margin-top:8px"><button class="btn" id="chkdone">Bugün kontrol ettim</button></div></div>' +
        '<div class="list" style="margin-top:10px" id="baglist">' + BAG.map(function (b, i) {
          return '<label class="check' + (done[i] ? ' done' : '') + '"><input type="checkbox" data-b="' + i + '"' + (done[i] ? ' checked' : '') + '><span><b>' + esc(b[0]) + '</b>' + (b[1] ? '<small>' + esc(b[1]) + '</small>' : '') + '</span></label>';
        }).join('') + '</div>' +
        '<h2>Stok hesabı</h2><div class="card"><div class="grid2"><div><label for="cp" style="margin-top:0">Kişi sayısı</label><input id="cp" type="number" min="1" max="30" value="' + calc.p + '"></div><div><label for="cd" style="margin-top:0">Gün</label><input id="cd" type="number" min="1" max="60" value="' + calc.d + '"></div></div><div id="calcout" style="margin-top:12px"></div></div>' +
        '<h2>Tıbbi kart</h2><div class="card">' + field('m_name', 'Ad soyad', med.name) + field('m_blood', 'Kan grubu', med.blood, 'Örn: A Rh+') + field('m_allergy', 'Alerjiler', med.allergy, 'İlaç, gıda, arı…') +
        field('m_disease', 'Kronik hastalıklar', med.disease) + field('m_meds', 'Düzenli ilaçlar ve dozları', med.meds) + field('m_ice1', 'Acil durumda aranacak kişi', med.ice1, 'Ad · telefon', 'text') + field('m_ice2', 'İkinci kişi', med.ice2, 'Ad · telefon') + field('m_note', 'Not (organ bağışı, protez, gebelik…)', med.note) +
        '<div class="btns" style="margin-top:12px"><button class="btn pri" id="medshow">Tam ekran göster</button><button class="btn" id="medlock">Kilit ekranı görseli yap</button><button class="btn" id="medshare">Paylaş</button><button class="btn" id="medqr">QR kod</button></div><p class="small mute" style="margin-top:6px">SOS ekranında kan grubu ve alerji de gösterilir. Bilgiler yalnızca bu cihazda kalır.' + (IOS ? ' iPhone’da <b>Sağlık › Tıbbi Kimlik</b>’i de doldurmayı unutma.' : '') + '</p></div>' +
        '<h2>Aile afet planı</h2><div class="card">' + field('f_meet1', 'Buluşma noktası 1 (mahallede)', fam.meet1, 'Örn: Okul bahçesi / toplanma alanı') + field('f_meet2', 'Buluşma noktası 2 (mahalle dışında)', fam.meet2) +
        '<label style="margin-top:14px"><b style="color:var(--ink)">Haber verilecek telefonlar</b> · Güvendeyim / Yardım lazım SMS’i bu numaralara gider</label>' +
        [1, 2, 3, 4, 5].map(function (k) { return '<input id="f_sms' + k + '" type="tel" inputmode="tel" autocomplete="off" style="margin-top:6px" placeholder="' + (k === 1 ? 'Örn: 0532 123 45 67' : 'Telefon ' + k) + '" value="' + esc((fam.sms || [])[k - 1] || '') + '">'; }).join('') +
        field('f_out', 'Şehir dışındaki irtibat kişisi', fam.out, 'Hatlar yoğunken herkes bu kişiye haber verir') + field('f_school', 'Okul / iş adresleri', fam.school) +
        '<label for="f_notes">Diğer notlar</label><textarea id="f_notes" placeholder="Vana yeri, evcil hayvan, yaşlı bakımı…">' + esc(fam.notes || '') + '</textarea>' +
        '<div class="btns" style="margin-top:12px"><button class="btn" id="famshare">Planı ailemle paylaş</button><button class="btn" id="famqr">QR kod</button></div><p class="small mute" style="margin-top:6px">iPhone’lar arasında AirDrop internetsiz de çalışır. QR kod ise her telefonla çalışır: karşıdaki kamerayı koda tutar.</p></div>',
      bind: function () {
        $$('[data-b]').forEach(function (c) {
          c.onchange = function () {
            var d = store.get('bag', {}); d[c.getAttribute('data-b')] = c.checked; store.set('bag', d);
            c.closest('.check').classList.toggle('done', c.checked);
            var k = BAG.filter(function (b, i) { return d[i]; }).length; $('#bagn').textContent = k; $('#bagbar').style.width = Math.round(k / BAG.length * 100) + '%';
          };
        });
        $('#chkdone').onclick = function () { store.set('bagdate', Date.now()); $('#lastchk').textContent = new Date().toLocaleDateString(LOC); };
        function calcUpd() {
          var p = Math.max(1, Math.min(30, +$('#cp').value || 1)), d = Math.max(1, Math.min(60, +$('#cd').value || 1));
          store.set('calc', { p: p, d: d });
          $('#calcout').innerHTML = '<div class="grid">' + [['Su', p * d * 4 + ' L', 'kişi × gün × 4 L (içme + hijyen)'], ['İçme suyu (en az)', p * d * 2 + ' L', 'yalnızca içmek için'], ['Enerji', (p * d * 2000).toLocaleString(LOC) + ' kcal', 'kişi başı günde ~2000'], ['Pil (AA)', Math.max(4, d * 2) + ' adet', 'fener ve radyo için'], ['Çöp poşeti', p * d * 2 + ' adet', 'tuvalet ve atık']].map(function (x) {
            return '<div class="card stat" style="background:var(--bg)"><div class="k">' + x[0] + '</div><div class="v">' + x[1] + '</div><div class="small mute">' + x[2] + '</div></div>'; }).join('') + '</div>';
        }
        $('#cp').oninput = calcUpd; $('#cd').oninput = calcUpd; calcUpd();
        ['name', 'blood', 'allergy', 'disease', 'meds', 'ice1', 'ice2', 'note'].forEach(function (k) {
          $('#m_' + k).oninput = function () { var m = store.get('med', {}); m[k] = this.value; store.set('med', m); };
        });
        [1, 2, 3, 4, 5].forEach(function (k) {
          $('#f_sms' + k).oninput = function () { var f = store.get('family', {}); f.sms = f.sms || []; f.sms[k - 1] = this.value; store.set('family', f); };
        });
        ['meet1', 'meet2', 'out', 'school', 'notes'].forEach(function (k) {
          $('#f_' + k).oninput = function () { var f = store.get('family', {}); f[k] = this.value; store.set('family', f); };
        });
        $('#medshow').onclick = openMedCard;
        $('#medlock').onclick = openLockImage;
        $('#medshare').onclick = function () { shareText(T('Tıbbi bilgi kartı'), medText(), this); };
        $('#famshare').onclick = function () { shareText(T('Aile afet planı'), familyText(), this); };
        $('#medqr').onclick = function () { openQR('Tıbbi bilgi kartı', medText()); };
        $('#famqr').onclick = function () { openQR('Aile afet planı', familyText()); };
      }
    };
  };

  function toggleNight() { var on = !document.documentElement.classList.contains('night'); document.documentElement.classList.toggle('night', on); store.set('night', on); }

  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; });

  V.araclar = function () {
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return {
      html: header('Araçlar', 'IŞIK, SES, AYARLAR', 'home') +
        '<div class="grid">' +
        '<button class="tile" id="t_torch"><span class="ic" style="color:#FFD166">' + ic('sky') + '</span><b>Fener</b><small id="t_torch_s">Kamera flaşı</small></button>' +
        '<button class="tile" id="t_white"><span class="ic">' + ic('sky') + '</span><b>Ekran feneri</b><small>Beyaz tam ekran</small></button>' +
        '<button class="tile" id="t_red"><span class="ic" style="color:#FF7A7A">' + ic('moon') + '</span><b>Kırmızı ışık</b><small>Gece görüşünü korur</small></button>' +
        '<button class="tile" id="t_siren"><span class="ic" style="color:#FF7A7A">' + ic('radio') + '</span><b>Siren</b><small id="t_siren_s">Kapalı</small></button>' +
        '<button class="tile" id="t_whistle"><span class="ic" style="color:#E5484D">' + ic('morse') + '</span><b>Düdük</b><small id="t_wh_s">3 kısa = imdat</small></button>' +
        '<button class="tile" id="t_sos"><span class="ic" style="color:#FF7A7A">' + ic('aid') + '</span><b>SOS modu</b><small>Işık + konum</small></button>' +
        '</div>' +
        '<h2>Dil · Language</h2><div class="btns"><button class="btn' + (LANG === 'tr' ? ' on' : '') + '" id="l_tr" data-notr>Türkçe</button><button class="btn' + (LANG === 'en' ? ' on' : '') + '" id="l_en" data-notr>English</button></div>' +
        '<h2>Görünüm</h2><div class="list">' +
        '<label class="check"><input type="checkbox" id="o_night"' + (document.documentElement.classList.contains('night') ? ' checked' : '') + '><span><b>Gece modu</b><small>Tüm arayüz kırmızı; karanlıkta gözünü kamaştırmaz.</small></span></label>' +
        '<label class="check"><input type="checkbox" id="o_lg"' + (document.documentElement.classList.contains('lg') ? ' checked' : '') + '><span><b>Büyük yazı</b><small>Panik, yorgunluk ve gözlüksüz okuma için.</small></span></label></div>' +
        '<h2>Çevrimdışı kurulum</h2><div class="card"><p id="offst">Kontrol ediliyor…</p>' +
        '<div class="btns" style="margin-top:10px"><button class="btn pri" id="inst"' + (installEvt ? '' : ' hidden') + '>Ana ekrana ekle</button></div>' +
        '<p class="small mute" style="margin-top:8px">' + (ios ? (STANDALONE ? 'Uygulama ana ekrandan açılmış; kurulum tamam.' : 'iPhone/iPad: Safari’de alttaki Paylaş düğmesi (kare ve yukarı ok) › <b>Ana Ekrana Ekle</b> › Ekle.') : 'Android: Chrome menüsü (⋮) › <b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>. Bilgisayar: adres çubuğundaki yükle simgesi.') +
        ' Kurulumdan sonra uygulama uçak modunda da açılır.</p></div>' +
        '<h2>Verilerim</h2><div class="card"><p class="small mute">Tıbbi kart, çanta listesi, işaret noktaları ve aile planı yalnızca bu cihazda saklanır; hiçbir yere gönderilmez.</p><div class="btns" style="margin-top:10px"><button class="btn" id="bkout">Yedek al</button><label class="btn" for="bkin" style="margin:0;color:var(--ink);font-size:1em">Yedeği geri yükle</label><input type="file" id="bkin" accept=".json,application/json" hidden><button class="btn" id="wipe">Tüm kayıtlarımı sil</button></div><p class="small mute" id="bkmsg" style="margin-top:8px">Yedek dosyasını iCloud Drive’a ya da Dosyalar’a kaydedebilirsin; telefon değişince geri yüklersin.</p></div>' +
        '<p class="src"><a href="#hakkinda">Hakkında ve kaynaklar</a></p>',
      bind: function () {
        $('#t_torch').onclick = function () {
          var s = $('#t_torch_s');
          if (torch.on) { torchSet(false); torchRelease(); s.textContent = 'Kapalı'; keepAwake(false); return; }
          s.textContent = 'Açılıyor…';
          torchInit().then(function (ok) {
            if (!ok) { s.textContent = 'Bu cihazda yok · ekran fenerini kullan'; return; }
            torchSet(true); keepAwake(true); s.textContent = 'Açık · kapatmak için dokun';
          });
        };
        $('#t_white').onclick = function () { openLight('white'); };
        $('#t_red').onclick = function () { openLight('red'); };
        var sOn = false;
        $('#t_siren').onclick = function () { sOn = !sOn; sirenSet(sOn); $('#t_siren_s').textContent = sOn ? 'Çalıyor · durdurmak için dokun' : 'Kapalı'; };
        var whOn = false;
        $('#t_whistle').onclick = function () {
          whOn = !whOn; $('#t_wh_s').textContent = whOn ? 'Çalıyor · durdurmak için dokun' : '3 kısa = imdat';
          if (whOn) play('S', 300, function (on) { beep(on, 2800); }, true); else { stopPlayer(); beep(false); }
        };
        $('#t_sos').onclick = openSOS;
        $('#o_night').onchange = toggleNight;
        $('#l_tr').onclick = function () { setLang('tr'); };
        $('#l_en').onclick = function () { setLang('en'); };
        $('#o_lg').onchange = function () { document.documentElement.classList.toggle('lg', this.checked); store.set('lg', this.checked); };
        $('#inst').onclick = function () { if (installEvt) { installEvt.prompt(); installEvt = null; this.hidden = true; } };
        $('#bkout').onclick = function () {
          var d = {}; try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('hz.') === 0) d[k] = localStorage.getItem(k); }); } catch (e) {}
          shareFile('cansimidi-yedek-' + new Date().toISOString().slice(0, 10) + '.json', 'application/json', JSON.stringify({ app: 'hazirlik', v: 1, data: d }), this);
        };
        $('#bkin').onchange = function () {
          var f = this.files && this.files[0], msg = $('#bkmsg'); if (!f) return;
          var r = new FileReader();
          r.onload = function () {
            try {
              var o = JSON.parse(r.result); if (!o || o.app !== 'hazirlik' || typeof o.data !== 'object') throw 0;
              var n = 0; Object.keys(o.data).forEach(function (k) { if (k.indexOf('hz.') === 0 && typeof o.data[k] === 'string') { localStorage.setItem(k, o.data[k]); n++; } });
              S.pos = store.get('pos', null); S.manual = store.get('manual', null);
              msg.textContent = n + ' kayıt geri yüklendi.';
            } catch (e) { msg.textContent = 'Bu dosya bir Cansimidi yedeği değil.'; }
          };
          r.readAsText(f);
        };
        $('#wipe').onclick = function () {
          var b = this;
          if (b.dataset.sure) { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('hz.') === 0) localStorage.removeItem(k); }); } catch (e) {} S.pos = null; S.manual = null; b.textContent = 'Silindi'; delete b.dataset.sure; return; }
          b.dataset.sure = '1'; b.textContent = 'Emin misin? Tekrar dokun';
        };
        offlineStatus().then(function () {
          var el = $('#offst'); if (!el) return;
          el.innerHTML = FILE_MODE ? '<span class="chip ok">● DOSYADAN AÇIK</span> Uygulama bu cihazdaki dosyadan çalışıyor; internet gerekmez. Konum ve pusula bazı tarayıcılarda dosyadan açıldığında çalışmayabilir.' : S.offline === 'hazır' ? '<span class="chip ok">● ÇEVRİMDIŞI HAZIR</span> Tüm dosyalar bu cihazda; internet olmadan açılır.' :
            (S.offline === 'bekliyor' ? '<span class="chip">Hazırlanıyor…</span> Dosyalar cihaza kaydediliyor; birkaç saniye sonra hazır olur.' : '<span class="chip warn">Kurulmadı</span> Bu görünümde çevrimdışı önbellek kullanılamıyor. Uygulamayı kendi adresinden açıp ana ekrana ekle.');
        });
        stopFns.push(function () { sirenSet(false); stopPlayer(); beep(false); });
      }
    };
  };

  V.hakkinda = function () {
    return { html: header('Nasıl çalışır?', 'HAKKINDA', 'home') +
      '<div class="card"><div class="scroll"><table><thead><tr><th>Bilgi</th><th>Nereden gelir</th><th>Güvenilirlik</th></tr></thead><tbody>' +
      [['Güneş ve ay saatleri', 'Tarih + saat + konumla astronomik formül', 'Çok yüksek (±1–2 dk)'], ['Konum', 'GPS uyduları (internet gerekmez)', 'Yüksek; açık havada. İlk konum 1–5 dk sürebilir'], ['Pusula', 'Telefonun manyetik sensörü', 'İyi; metalden uzak dur, kalibre et'],
        ['Koordinat dönüşümü (UTM, MGRS)', 'WGS84 formülleri', 'Çok yüksek'], ['Rehberler', 'Uygulamanın içine gömülü metinler', 'Kaynakları her sayfada yazılı'], ['Hava bozulma uyarısı', 'Senin gözlemlerin (bulut, rüzgâr, gök gürültüsü)', 'Yol gösterir; hava tahmini değildir'], ['Harita', 'Natural Earth verisi, uygulamaya gömülü', 'Genel yönelim için; patika ve sokak yok'], ['Afet toplanma alanları', 'Senin kaydettiğin noktalar', 'Resmi liste yalnızca e-Devlet sorgusunda; Konum › Afet toplanma alanlarım bölümünden ekle'], ['Hava tahmini', '—', 'İnternetsiz mümkün değil']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td class="mute">' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>' +
      '<h2>Önemli</h2><div class="note">Bu uygulama bir başvuru kaynağıdır; ilk yardım eğitiminin, resmi uyarıların ve seyir haritalarının yerini tutmaz. Mümkün olan her durumda 112’yi ara. Bir ilk yardım kursuna katılmak en iyi hazırlıktır.</div>' +
      '<h2>Kaynaklar</h2><div class="card small mute"><p>İlk yardım: ' + SRC_ILK + '</p><p style="margin-top:6px">Afet: ' + SRC_AFET + '</p><p style="margin-top:6px">Yer-hava işaretleri: ICAO Ek 12. Bofor ölçeği: Dünya Meteoroloji Örgütü. Şamandıralar: IALA A bölgesi.</p><p style="margin-top:6px">Yazı tipleri: Atkinson Hyperlegible ve Barlow Condensed (SIL Open Font License 1.1).</p><p style="margin-top:6px">Harita verisi: Natural Earth (kamu malı). İlçe sınırları: © OpenStreetMap katkıcıları, ODbL 1.0 (geoBoundaries üzerinden).</p><p style="margin-top:6px">Sürüm ' + VER + ' · Hesap yok, sunucu yok, takip yok.</p></div>' };
  };

  V.ara = function () {
    return {
      html: header('Ara', 'TÜM REHBERLERDE · İNTERNETSİZ') + '<label for="q" style="margin-top:0">Ne arıyorsun?</label><input id="q" type="search" placeholder="Örn: nefes almıyor, yanık, toplanma, Bornova, kanal 16" autocomplete="off" value="' + esc(store.get('q', '')) + '">' +
        '<p class="small mute" style="margin-top:6px">Belirti, durum, malzeme, frekans ya da bir il/ilçe adı yazabilirsin; il ve ilçeler haritada açılır.</p><div class="list" id="res" style="margin-top:12px"></div>',
      bind: function () {
        // Sayfalar: [rota, başlık, açıklama, anahtar kelimeler TR, EN]
        var pages = [
          ['mors', 'Mors çevirici ve sinyaller', 'Mors & sinyal', 'mors sos isik fener ayna dudük yer hava isaretleri helikopter imdat', 'morse signal light mirror whistle ground air helicopter distress'],
          ['telsiz', 'Telsiz frekansları', 'Telsiz', 'telsiz frekans kanal mayday pan nato fonetik pmr cb amator', 'radio frequency channel phonetic ham'],
          ['konum', 'Konum ve pusula', 'Konum & pusula', 'gps koordinat mgrs utm pusula kuzey isaret noktasi kayboldum hedef', 'location coordinates compass north waypoint lost target'],
          ['konum', 'Afet toplanma alanlarım', 'Konum & pusula', 'toplanma alani afet acil toplanma e-devlet deprem bulusma', 'assembly area emergency meeting point earthquake'],
          ['gok', 'Gök ve hava', 'Gök & hava', 'gunes ay dolunay gun batimi gun dogumu bofor ruzgar samandira iala deniz', 'sun moon sunset sunrise beaufort wind buoy sea'],
          ['tatbikat', 'Tatbikat ve bilgi testi', 'Tatbikat & test', 'tatbikat deprem tatbikati test bilgi testi soru quiz', 'drill earthquake drill quiz test questions'],
          ['hava', 'Hava bozuyor mu?', 'Gözlemle fırtına uyarısı', 'hava bozuyor firtina simsek gok gurultusu bulut ruzgar yagmur yildirim', 'weather storm thunder lightning cloud wind rain'],
          ['canta', 'Çantam ve plan', 'Çantam & plan', 'canta deprem cantasi liste su stok tibbi kart kan grubu alerji aile plan bulusma kilit ekrani', 'bag kit checklist water stock medical card blood allergy family plan lock screen'],
          ['araclar', 'Araçlar', 'Araçlar', 'fener siren dudük kirmizi isik gece modu yedek dil ingilizce', 'flashlight torch siren whistle red light night mode backup language english'],
          ['harita', 'Çevrimdışı harita', 'Harita', 'harita il ilce sehir yol iz kaydi gpx geri donus gosterge', 'map province district city road track record gpx return legend']
        ];
        // Sayfa içi bilgiler de aranabilsin
        var items = [];
        BAG.forEach(function (b) { items.push(['#canta', b[0], 'Çantam & plan', b[0] + ' ' + b[1]]); });
        FREQS.forEach(function (f) { items.push(['#telsiz', f[0] + ' · ' + f[2], 'Telsiz', f[0] + ' ' + f[1] + ' ' + f[2]]); });
        PROWORDS.forEach(function (w) { items.push(['#telsiz', w[0], 'Telsiz', w[0] + ' ' + w[1]]); });
        GROUND.forEach(function (gr) { items.push(['#mors', gr[0] + ' · ' + gr[1], 'Yer-hava işaretleri (ICAO)', gr[1] + ' yer hava isareti']); });
        BEAUFORT.forEach(function (bf) { items.push(['#gok', 'Bofor ' + bf[0] + ' · ' + bf[2], 'Gök & hava', 'bofor ' + bf[0] + ' ' + bf[2] + ' ' + bf[3]]); });
        CLOUDS.forEach(function (c) { items.push(['#hava', c[0], 'Hava bozuyor mu?', c[0] + ' ' + c[1]]); });
        // kelime başından eşleşme: "pil" → "pil", "pilli" bulur; "kapılma" bulmaz
        function wordsOf(s) { return ' ' + norm(s).replace(/[^a-z0-9]+/g, ' ') + ' '; }
        function has(hay, w) { return hay.indexOf(' ' + w) >= 0; }
        function score(hay, title, words) {
          if (!words.every(function (w) { return has(hay, w); })) return 0;
          var sc = 1; words.forEach(function (w) { if (has(title, w)) sc += 3; }); return sc;
        }
        function run() {
          var raw = $('#q').value.trim(), q = norm(raw); store.set('q', $('#q').value);
          var res = $('#res'); if (!q) { res.innerHTML = '<p class="mute small">' + T('Belirti, durum ya da konu yaz.') + '</p>'; return; }
          var words = norm(raw).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/), hits = [];
          GUIDES.forEach(function (g) {
            var title = wordsOf(T(g.title)), hay = wordsOf(T(g.title) + ' ' + T(g.sum) + ' ' + g.steps.map(function (s) { return s.g ? T(s.g) : T(s[0]) + ' ' + T(s[1]); }).join(' ') + ' ' + (g.dont || []).map(T).join(' '));
            var sc = score(hay, title, words); if (!sc) return;
            if (has(wordsOf(T(g.sum)), words[0])) sc += 2;
            hits.push([sc + 1, '#g-' + g.id, T(g.title), T(CATS[g.cat].name) + ' · ' + T(g.sum)]);
          });
          pages.forEach(function (p) { var t = wordsOf(T(p[1])), sc = score(wordsOf(T(p[1]) + ' ' + p[3] + ' ' + p[4]), t, words); if (sc) hits.push([sc + 2, '#' + p[0], T(p[1]), T(p[2])]); });
          items.forEach(function (it) { var t = wordsOf(T(it[1])), sc = score(wordsOf(T(it[1]) + ' ' + T(it[3]) + ' ' + it[3]), t, words); if (sc) hits.push([sc, it[0], T(it[1]), T(it[2])]); });
          // il ve ilçe adları: haritada aç
          if (q.length >= 3 && window.MAPDATA) {
            var places = [];
            (MAPDATA.prov || []).forEach(function (p) { if (norm(p[0]).indexOf(q) === 0) places.push([p[0], p[1], p[2], 90, 'İl']); });
            (MAPDATA.ilce || []).forEach(function (d) { if (d[0] !== 'Merkez' && norm(d[0]).indexOf(q) === 0) places.push([d[0], d[1], d[2], 600, 'İlçe']); });
            places.slice(0, 8).forEach(function (pl) { hits.push([norm(pl[0]) === q ? 20 : 5, 'map:' + pl[1] + ',' + pl[2] + ',' + pl[3], pl[0], T(pl[4]) + ' · ' + T('haritada göster')]); });
          }
          hits.sort(function (a, b) { return b[0] - a[0]; });
          res.innerHTML = hits.length ? hits.slice(0, 30).map(function (h) {
            var href = h[1].indexOf('map:') === 0 ? '#harita' : h[1];
            return '<a class="row" href="' + href + '"' + (h[1].indexOf('map:') === 0 ? ' data-map="' + h[1].slice(4) + '"' : '') + '><span class="grow"><b data-notr>' + esc(h[2]) + '</b><small data-notr>' + esc(h[3]) + '</small></span>' + ic('chev') + '</a>';
          }).join('') : '<p class="mute">' + T('Sonuç yok. Daha kısa bir kelime dene.') + '</p>';
          $$('[data-map]', res).forEach(function (a) { a.onclick = function () { var m = a.getAttribute('data-map').split(','); store.set('mapview', { lon: +m[0], lat: +m[1], k: +m[2] }); }; });
        }
        $('#q').oninput = run; run();
      }
    };
  };

  // ---------- Tatbikat ve bilgi testi ----------
  var QUIZ = [["Yetişkinde kalp masajı dakikada kaç bası olmalı?", ["60–80", "100–120", "150–180"], 1, "Dakikada 100–120 bası, 5–6 cm derinlik. Uygulamadaki ritim 110."], ["Yetişkinde göğüs ne kadar derine bastırılmalı?", ["2–3 cm", "5–6 cm", "8–10 cm"], 1, "Yaklaşık 5–6 cm. Kırık kaburga korkusuyla yavaşlama."], ["Ciddi kanamada ilk yapılacak şey nedir?", ["Hemen turnike takmak", "Yaraya temiz bezle sert ve kesintisiz bastırmak", "Yaraya kahve ya da toz basmak"], 1, "Önce doğrudan baskı. Kol ya da bacakta kanama durmazsa turnike."], ["Turnike nereye takılır?", ["Yaranın 5–7 cm üstüne, kalbe yakın tarafa", "Yaranın altına", "Dirsek ya da diz ekleminin üstüne"], 0, "Yaranın 5–7 cm üstüne, eklem üstüne değil. Takılma saatini yaz."], ["Boğulan yetişkin öksüremiyor ve konuşamıyorsa ne yaparsın?", ["Su içiririm", "5 sırt vuruşu, ardından 5 karın baskısı", "Sırtüstü yatırıp beklerim"], 1, "Cisim çıkana dek 5 sırt vuruşu ve 5 karın baskısını sürdür."], ["Bebekte boğulmada hangisi YAPILMAZ?", ["Sırt vuruşu", "Göğüs basısı", "Karın baskısı"], 2, "Bebekte karın baskısı yapılmaz: 5 sırt vuruşu ve 5 göğüs basısı."], ["Yanık için doğru ilk yardım hangisi?", ["Diş macunu sürmek", "Buz koymak", "10–20 dakika serin akan suyla soğutmak"], 2, "Serin akan su; buz, yağ, diş macunu, yoğurt yok."], ["Deprem sırasında evdeysen ne yaparsın?", ["Hemen dışarı koşarım", "Merdivene giderim", "Çök – Kapan – Tutun"], 2, "Sarsıntı bitene dek sağlam bir eşyanın yanında çök, başını ve enseni koru, tutun."], ["Depremden sonra gaz kokusu alıyorsun. Ne yaparsın?", ["Işığı açıp bakarım", "Kibritle kaçağı ararım", "Ateş yakmam, düğmelere dokunmam, vanayı kapatıp çıkarım"], 2, "Kıvılcım patlamaya yol açabilir. Vanayı kapat, dışarı çık."], ["Enkaz altında sesini duyurmanın en iyi yolu hangisi?", ["Sürekli bağırmak", "Boruya ya da duvara 3’erli vurmak, düdük çalmak", "Telefonla durmadan aramak"], 1, "Bağırmak enerjini ve havanı tüketir; vuruş ve düdük daha uzağa ulaşır."], ["Ne kadar akan su bir insanı düşürebilir?", ["15 cm", "1 metre", "2 metre"], 0, "Yalnızca 15 cm akan su insanı, 60 cm su aracı sürükleyebilir."], ["Suyu kaynatarak arıtırken ne kadar kaynatmalısın?", ["10 saniye", "Fokur fokur 1 dakika", "Ilıyınca yeter"], 1, "1 dakika fokur fokur kaynat; 2000 m üstünde 3 dakika."], ["Şimşekle gök gürültüsü arası 30 saniyeden kısaysa?", ["Yürümeye devam ederim", "Hemen sığınağa girerim", "Tek bir ağacın altına sığınırım"], 1, "30-30 kuralı: sığın, son gürültüden 30 dakika sonra çık. Ağaç altı tehlikelidir."], ["Bilinci kapalı ama normal nefes alan biri için ne yaparsın?", ["Kalp masajı", "Koma pozisyonu ve sürekli izlem", "Ağzından su veririm"], 1, "Yan yatır, başı geride tut, nefesini izle; nefes durursa kalp masajı."], ["Ulusal Zehir Danışma Merkezi’nin numarası kaç?", ["110", "114", "155"], 1, "Zehirlenmelerde 114; acil durumlarda 112."], ["Orman yangınında hangi yöne kaçarsın?", ["Yokuş yukarı", "Rüzgârın tersine ve yanlara", "Rüzgârla aynı yöne"], 1, "Ateş rüzgârla ve yokuş yukarı hızlı ilerler."], ["Kutup Yıldızı hangi yönü gösterir?", ["Kuzey", "Güney", "Doğu"], 0, "Büyük Ayı’nın kepçe ucundaki iki yıldızın hattını 5 kat uzat."], ["Gece bir teknenin yalnızca kırmızı ışığını görüyorsan neresine bakıyorsun?", ["Sağ tarafına (sancak)", "Sol tarafına (iskele)", "Arkasına"], 1, "Kırmızı iskele (sol), yeşil sancak (sağ)."], ["Sıcak çarpmasında bilinci bulanık birine ne yaparsın?", ["Ateş düşürücü veririm", "112’yi arar, serin yere alıp hızla soğuturum", "Sıkıca örterim"], 1, "Sıcak çarpması acildir; ateş düşürücü işe yaramaz."], ["Hipotermide ne yapılmaz?", ["Islak giysiyi değiştirmek", "Gövdeyi ılık şişeyle ısıtmak", "Alkol vermek ve uzuvları ovmak"], 2, "Alkol ve ovma zararlıdır; nazik davran, gövdeden ısıt."]];
  V.tatbikat = function () {
    var last = store.get('drillLast', null), best = store.get('quizBest', null);
    return {
      html: header('Tatbikat & test', 'HAZIRLIĞINI DENE', 'home') +
        '<div class="grid2">' +
        '<div class="card tcard" style="--tc:#E5484D"><div class="eyebrow">DEPREM TATBİKATI</div><h3 style="margin-top:4px">Adım adım, evdekilerle birlikte</h3>' +
        '<p class="small mute" style="margin-top:6px">Telefon sarsıntı alarmı çalar; Çök – Kapan – Tutun, çıkış, toplanma alanı ve haber verme adımlarını sırayla yaparsınız. 5–10 dakika sürer.</p>' +
        '<p class="small" style="margin-top:8px">Son tatbikat: <b>' + (last ? new Date(last.t).toLocaleDateString(LOC) + ' · ' + dur(last.ms) : T('hiç')) + '</b></p>' +
        '<button class="btn red" id="drillgo" style="width:100%;margin-top:10px">Tatbikatı başlat</button></div>' +
        '<div class="card tcard" style="--tc:#5FD39A"><div class="eyebrow">BİLGİ TESTİ</div><h3 style="margin-top:4px">10 soru, açıklamalı</h3>' +
        '<p class="small mute" style="margin-top:6px">İlk yardım, deprem, sel, yangın ve doğa sorularından her seferinde rastgele 10 tanesi gelir. Yanlış cevapta doğrusu ve nedeni gösterilir.</p>' +
        '<p class="small" style="margin-top:8px">En iyi sonucun: <b>' + (best != null ? best + ' / 10' : T('henüz yok')) + '</b></p>' +
        '<button class="btn pri" id="quizgo" style="width:100%;margin-top:10px">Teste başla</button></div></div>' +
        '<div id="tstage" style="margin-top:14px"></div>' +
        '<p class="src">Tatbikatı yılda en az iki kez, mümkünse gece de yapın. Testteki bilgiler uygulamadaki rehberlerle aynı kaynaklara dayanır.</p>',
      bind: function () {
        var st = $('#tstage'), timer = null, t0 = 0;
        function stop() { if (timer) { clearInterval(timer); timer = null; } keepAwake(false); }
        stopFns.push(stop);
        // ---- Deprem tatbikatı ----
        var DSTEP = [
          ['SARSINTI!', 'ÇÖK – KAPAN – TUTUN', 'Sağlam bir masanın altına ya da iç duvar dibine çök, başını ve enseni kollarınla koru, sarsıntı bitene dek tutun.', 'afet-cok'],
          ['Sarsıntı durdu', 'Hazırlan', null, null, ['Ayakkabını giy (cam kırıkları)', 'El fenerini al', 'Gaz vanasının ve şalterin yerini göster (tatbikatta kapatma)', 'Deprem çantanı al', 'Yaralı var mı, kontrol et']],
          ['Binadan çık', 'Merdivenle, sakin', 'Asansör kullanma. Kapıları kapatarak çık; dışarıda bina, duvar ve direklerden uzak dur.'],
          ['Toplanma alanına git', '', null],
          ['Ailene haber ver', 'Kısa mesaj, arama değil', 'Gerçek bir depremde burada “Güvendeyim” SMS’ini gönderirdin. İstersen “TATBİKAT” yazan bir deneme mesajı gönder.']
        ];
        function drill(i) {
          stop(); keepAwake(true);
          if (i === 0) {
            t0 = Date.now(); var left = 40;
            st.innerHTML = '<div class="card dstage" style="border-color:#E5484D"><div class="shake"><div class="eyebrow" style="color:#FF8A8A">' + T(DSTEP[0][0]) + '</div><h2 class="dbig">' + T(DSTEP[0][1]) + '</h2>' +
              (window.KNOTS && KNOTS['afet-cok'] ? '<div style="max-width:420px">' + knotSvg(KNOTS['afet-cok'][0][1], KNOTS['afet-cok'][0][0]) + '</div>' : '') + '</div>' +
              '<p style="margin-top:8px">' + T(DSTEP[0][2]) + '</p><div class="big" id="dcnt" aria-live="polite">40</div><button class="btn pri" id="dnext" style="width:100%">Sarsıntı bitti</button></div>';
            timer = setInterval(function () { left--; var e = $('#dcnt'); if (!e) return stop(); e.textContent = left > 0 ? left : T('Bitti'); if (left > 0) click(left <= 5 ? 1400 : 900, 0.08); else { clearInterval(timer); timer = null; } }, 1000);
          } else if (i === 1) {
            st.innerHTML = '<div class="card dstage"><div class="eyebrow">2 / 5</div><h2 class="dbig">' + T(DSTEP[1][0]) + '</h2><p class="mute">' + T(DSTEP[1][1]) + '</p><div class="list" style="margin-top:10px">' +
              DSTEP[1][4].map(function (x, k) { return '<label class="check"><input type="checkbox" data-dc="' + k + '"><span><b>' + T(x) + '</b></span></label>'; }).join('') +
              '</div><button class="btn pri" id="dnext" style="width:100%;margin-top:12px" disabled>Hepsi tamam, devam</button></div>';
            $$('[data-dc]').forEach(function (c) { c.onchange = function () { $('#dnext').disabled = !$$('[data-dc]').every(function (x) { return x.checked; }); }; });
          } else if (i === 2) {
            st.innerHTML = '<div class="card dstage"><div class="eyebrow">3 / 5</div><h2 class="dbig">' + T(DSTEP[2][0]) + '</h2><p class="mute">' + T(DSTEP[2][1]) + '</p><p style="margin-top:8px">' + T(DSTEP[2][2]) + '</p><div class="big" id="dclock"></div><button class="btn pri" id="dnext" style="width:100%">Dışarıdayım</button></div>';
            var tick = function () { var e = $('#dclock'); if (e) e.textContent = Math.floor((Date.now() - t0) / 60000) + ':' + pad(Math.floor((Date.now() - t0) / 1000) % 60); };
            tick(); timer = setInterval(tick, 1000);
          } else if (i === 3) {
            var n = nearestAssembly();
            st.innerHTML = '<div class="card dstage"><div class="eyebrow">4 / 5</div><h2 class="dbig">' + T(DSTEP[3][0]) + '</h2>' +
              (n ? '<div class="row" style="margin-top:10px">' + TA_ICON + '<span class="grow"><b>' + esc(n.w.name) + '</b><small>' + (n.d != null ? Hesap.fmtDist(n.d) + ' · ' + Math.round(n.b) + '° ' + Hesap.compassName(n.b) : '') + '</small></span></div><p class="small mute" style="margin-top:6px">' + T('Yürüyerek git; yolda bina ve direklerden uzak dur. Gerçekte pusula seni yönlendirir.') + '</p>'
                : '<p style="margin-top:8px">' + T('Kayıtlı toplanma alanın yok. Tatbikattan sonra e-Devlet’ten öğrenip Konum › Afet toplanma alanlarım bölümüne ekle.') + '</p>') +
              '<button class="btn pri" id="dnext" style="width:100%;margin-top:12px">Vardım</button></div>';
          } else if (i === 4) {
            st.innerHTML = '<div class="card dstage"><div class="eyebrow">5 / 5</div><h2 class="dbig">' + T(DSTEP[4][0]) + '</h2><p class="mute">' + T(DSTEP[4][1]) + '</p><p style="margin-top:8px">' + T(DSTEP[4][2]) + '</p>' +
              '<div class="btns" style="margin-top:12px"><button class="btn" id="dsms">Deneme SMS’i gönder</button><button class="btn pri" id="dnext">Tatbikatı bitir</button></div></div>';
            $('#dsms').onclick = function () { smsSend('drill', this); };
          } else {
            var ms = Date.now() - t0; store.set('drillLast', { t: Date.now(), ms: ms });
            st.innerHTML = '<div class="card dstage" style="border-color:#1F8F4E"><div class="eyebrow" style="color:#5FD39A">' + T('TATBİKAT TAMAM') + '</div><h2 class="dbig">' + dur(ms) + '</h2>' +
              '<p>' + T('Tebrikler. Konuşun: Neler aksadı? Fener ve ayakkabı yerinde miydi? Çanta eksik mi? Toplanma alanını herkes biliyor mu?') + '</p>' +
              '<p class="small mute" style="margin-top:6px">' + T('6 ay sonra tekrarlayın; bir sonrakini gece, ışıklar kapalıyken deneyin.') + '</p></div>';
            keepAwake(false); return;
          }
          var nx = $('#dnext'); if (nx) nx.onclick = function () { drill(i + 1); };
          st.scrollIntoView({ block: 'start' });
        }
        $('#drillgo').onclick = function () { drill(0); };
        // ---- Bilgi testi ----
        $('#quizgo').onclick = function () {
          stop();
          var pool = QUIZ.map(function (q, k) { return k; }).sort(function () { return Math.random() - 0.5; }).slice(0, 10), qi = 0, score = 0;
          function show() {
            if (qi >= pool.length) {
              var b = store.get('quizBest', null); if (b == null || score > b) store.set('quizBest', score);
              st.innerHTML = '<div class="card dstage"><div class="eyebrow">' + T('SONUÇ') + '</div><h2 class="dbig">' + score + ' / 10</h2><p>' + T(score >= 9 ? 'Çok iyi! Bilgin sağlam.' : score >= 6 ? 'İyi. Yanlış yaptığın konuların rehberlerine bir göz at.' : 'Rehberleri okuyup tekrar dene; panik anında bu bilgiler hayat kurtarır.') + '</p>' +
                '<button class="btn pri" id="qagain" style="width:100%;margin-top:12px">Yeniden dene</button></div>';
              $('#qagain').onclick = $('#quizgo').onclick; return;
            }
            var q = QUIZ[pool[qi]];
            st.innerHTML = '<div class="card dstage"><div class="qbar"><div style="width:' + (qi / pool.length * 100) + '%"></div></div><div class="eyebrow" style="margin-top:8px">' + T('SORU') + ' ' + (qi + 1) + ' / 10</div><h3 class="qtext">' + esc(q[0]) + '</h3><div class="list" style="margin-top:10px">' +
              q[1].map(function (o, k) { return '<button class="qopt" data-q="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="qfb"></div></div>';
            $$('[data-q]').forEach(function (b) {
              b.onclick = function () {
                var k = +b.getAttribute('data-q'), ok = k === q[2];
                if (ok) score++;
                $$('[data-q]').forEach(function (x) { x.disabled = true; var j = +x.getAttribute('data-q'); if (j === q[2]) x.classList.add('right'); else if (j === k) x.classList.add('wrong'); });
                $('#qfb').innerHTML = '<div class="note' + (ok ? ' info' : '') + '" style="margin-top:10px"><b>' + T(ok ? 'Doğru!' : 'Yanlış.') + '</b> ' + esc(q[3]) + '</div><button class="btn pri" id="qnext" style="width:100%;margin-top:10px">' + T(qi === pool.length - 1 ? 'Sonucu gör' : 'Sonraki soru') + '</button>';
                click(ok ? 1200 : 300, 0.12);
                $('#qnext').onclick = function () { qi++; show(); };
              };
            });
            st.scrollIntoView({ block: 'start' });
          }
          show();
        };
      }
    };
  };

  // ---------- Yönlendirici ----------
  var stopFns = [];
  function route() {
    stopFns.forEach(function (f) { try { f(); } catch (e) {} }); stopFns = [];
    liveHook = null;
    if (window.speechSynthesis && speechSynthesis.speaking) speechSynthesis.cancel();
    var r = (location.hash || '#home').slice(1), view;
    if (r.indexOf('g-') === 0) { var g = GUIDES.filter(function (x) { return x.id === r.slice(2); })[0]; view = g ? guideView(g) : V.home(); }
    else view = (V[r] || V.home)();
    var needGPS = /^(home|konum|telsiz|harita)$/.test(r);
    if (!needGPS && ov.hidden && !store.get('rec', false)) stopGPS();
    $('#main').innerHTML = view.html;
    var tabR = r.indexOf('g-') === 0 || /^(ilk|afet|yasam|deniz|mors|telsiz|gok|hava|tatbikat|canta|hakkinda)$/.test(r) ? 'rehber' : r;
    $$('#tabs a, #side a').forEach(function (a) {
      var ar = a.getAttribute('data-r'), on = ar === r || (a.parentNode.id === 'tabs' && ar === tabR) || (a.parentNode.id === 'side' && r.indexOf('g-') === 0 && ar === (GUIDES.filter(function (x) { return 'g-' + x.id === r; })[0] || {}).cat);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (view.bind) view.bind();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- Çevrimdışı ----------
  var swFailed = false;
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if ($('#upd')) return;
      var d = document.createElement('div'); d.id = 'upd';
      d.innerHTML = '<span>Yeni sürüm indirildi.</span><button class="pill" id="updgo">Yenile</button>';
      document.body.appendChild(d); $('#updgo').onclick = function () { location.reload(); };
    });
  }
  function offlineStatus() {
    if (!window.caches) { S.offline = 'yok'; return Promise.resolve(); }
    return caches.keys().then(function (k) { S.offline = k.some(function (x) { return x.indexOf('hazirlik-') === 0; }) ? 'hazır' : swFailed ? 'yok' : 'bekliyor'; }).catch(function () { S.offline = 'yok'; });
  }
  if ('serviceWorker' in navigator && !FILE_MODE) {
    try {
      navigator.serviceWorker.register('sw.js').then(function () {
        return navigator.serviceWorker.ready;
      }).then(function () { setTimeout(function () { offlineStatus().then(renderChips); }, 1500); }).catch(function () { swFailed = true; offlineStatus().then(renderChips); });
    } catch (e) { swFailed = true; }
  } else swFailed = true;
  offlineStatus().then(renderChips);
  if (navigator.getBattery) navigator.getBattery().then(function (b) { S.battery = b.level; renderChips(); b.addEventListener('levelchange', function () { S.battery = b.level; renderChips(); }); }).catch(function () {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  route();
})();
