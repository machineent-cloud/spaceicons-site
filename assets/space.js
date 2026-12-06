// SpaceIcons: stars, comets and the revolving world of tabs. Calm, and still for anyone who asks for less motion.
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  // ---------- the galaxy: a spiral seen at an angle, drawn once from thousands of stars ----------
  document.querySelectorAll('.galaxy').forEach(function (box) {
    var S = 900, cv = document.createElement('canvas'); cv.width = S; cv.height = S; box.appendChild(cv);
    var off = document.createElement('canvas'); off.width = S; off.height = S;
    var g = off.getContext('2d'), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) / 2; }
    g.translate(S / 2, S / 2);   // drawn face-on; tilted when shown, so it can turn in its own plane
    g.globalCompositeOperation = 'lighter';
    // the soft disc of unresolved stars
    var halo = g.createRadialGradient(0, 0, 0, 0, 0, S * 0.46);
    halo.addColorStop(0, 'rgba(255,236,205,0.7)'); halo.addColorStop(0.14, 'rgba(255,214,160,0.36)');
    halo.addColorStop(0.45, 'rgba(210,170,130,0.13)'); halo.addColorStop(1, 'rgba(120,110,140,0)');
    g.fillStyle = halo; g.beginPath(); g.arc(0, 0, S * 0.46, 0, 6.283); g.fill();
    // two spiral arms of stars: warm near the centre, blue-white further out
    var maxR = S * 0.45, b = 0.36;
    for (var i = 0; i < 16000; i++) {
      var arm = i % 2, t = Math.pow(rnd(), 0.9) * 2.4 * Math.PI, r = 22 * Math.exp(b * t);
      if (r > maxR) continue;
      var spread = 0.32 + 0.4 * (r / maxR), a = t + arm * Math.PI + gauss() * spread, rr = r * (1 + gauss() * 0.22);
      var x = rr * Math.cos(a), y = rr * Math.sin(a), k = r / maxR;
      var col = k < 0.25 ? [255, 222, 175] : k < 0.55 ? [245, 232, 215] : [195, 212, 255];
      var size = rnd() < 0.015 ? 1.8 + rnd() * 1.4 : 0.5 + rnd() * 0.9, al = (0.12 + rnd() * 0.45) * (1 - k * 0.35);
      g.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + al.toFixed(3) + ')';
      g.beginPath(); g.arc(x, y, size, 0, 6.283); g.fill();
    }
    // a scatter of stars between the arms
    for (var j = 0; j < 4000; j++) {
      var a2 = rnd() * 6.283, r2 = Math.pow(rnd(), 0.6) * maxR;
      g.fillStyle = 'rgba(240,228,210,' + (0.05 + rnd() * 0.16).toFixed(3) + ')';
      g.beginPath(); g.arc(r2 * Math.cos(a2), r2 * Math.sin(a2), 0.4 + rnd() * 0.6, 0, 6.283); g.fill();
    }
    // pink star-forming knots along the arms
    for (var h = 0; h < 30; h++) {
      var th = (0.5 + rnd() * 1.8) * Math.PI, rh = 22 * Math.exp(b * th); if (rh > maxR * 0.95) continue;
      var ah = th + (h % 2) * Math.PI + gauss() * 0.12, xh = rh * Math.cos(ah), yh = rh * Math.sin(ah), sz = 2 + rnd() * 4;
      var kn = g.createRadialGradient(xh, yh, 0, xh, yh, sz * 2.2);
      kn.addColorStop(0, 'rgba(255,170,190,0.38)'); kn.addColorStop(1, 'rgba(255,120,150,0)');
      g.fillStyle = kn; g.beginPath(); g.arc(xh, yh, sz * 2.2, 0, 6.283); g.fill();
    }
    // dark dust lanes on the inner edge of each arm
    g.globalCompositeOperation = 'source-over';
    for (var d = 0; d < 2600; d++) {
      var arm2 = d % 2, td = (0.3 + Math.pow(rnd(), 0.9) * 1.9) * Math.PI, rd = 22 * Math.exp(b * td) * 0.94;
      if (rd > maxR * 0.9) continue;
      var ad = td + arm2 * Math.PI - 0.22 + gauss() * 0.12;
      g.fillStyle = 'rgba(28,19,13,' + (0.025 + rnd() * 0.05).toFixed(3) + ')';
      g.beginPath(); g.arc(rd * Math.cos(ad), rd * Math.sin(ad), 1.2 + rnd() * 2.6, 0, 6.283); g.fill();
    }
    // the bright core
    g.globalCompositeOperation = 'lighter';
    var core = g.createRadialGradient(0, 0, 0, 0, 0, S * 0.1);
    core.addColorStop(0, 'rgba(255,250,240,0.95)'); core.addColorStop(0.3, 'rgba(255,228,180,0.55)'); core.addColorStop(1, 'rgba(255,190,120,0)');
    g.fillStyle = core; g.beginPath(); g.arc(0, 0, S * 0.1, 0, 6.283); g.fill();
    // show it tilted away from us, turning very slowly (one turn in about two and a half minutes)
    var out = cv.getContext('2d'), spin = 0, lastG = 0;
    function show(t) {
      if (lastG && !still) spin += (t - lastG) / 150000 * 6.283; lastG = t;
      out.setTransform(1, 0, 0, 1, 0, 0); out.clearRect(0, 0, S, S);
      out.translate(S / 2, S / 2); out.rotate(-24 * Math.PI / 180); out.scale(1, 0.36); out.rotate(spin);
      out.drawImage(off, -S / 2, -S / 2);
      if (!still) setTimeout(function () { requestAnimationFrame(show); }, 80);
    }
    requestAnimationFrame(show);
  });

  // ---------- the sky ----------
  document.querySelectorAll('canvas.stars').forEach(function (cv) {
    var ctx = cv.getContext('2d'), stars = [], comets = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), nextComet = 0;
    function size() {
      var r = cv.parentElement.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 3200); stars = [];
      for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() < 0.08 ? 1.3 + Math.random() * 0.7 : 0.3 + Math.random() * 0.8, p: Math.random() * 6.28, s: 0.4 + Math.random() * 1.2, warm: Math.random() < 0.18 });
    }
    function comet(t) {
      var fromRight = Math.random() < 0.5;
      comets.push({ x: fromRight ? W * (0.6 + Math.random() * 0.4) : W * Math.random() * 0.5, y: H * Math.random() * 0.35, vx: (fromRight ? -1 : 1) * (5 + Math.random() * 3), vy: 2.2 + Math.random() * 1.5, born: t, life: 1300 });
      nextComet = t + 8000 + Math.random() * 6000;
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], a = still ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(s.p + t / 1000 * s.s * 0.6));
        if (!still) { s.x -= 0.012 * s.r; if (s.x < -2) s.x = W + 2; }
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fillStyle = s.warm ? 'rgba(255,214,150,' + a + ')' : 'rgba(250,247,243,' + a + ')'; ctx.fill();
        if (s.r > 1.3) { ctx.fillStyle = 'rgba(250,247,243,' + a * 0.12 + ')'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 3.5, 0, 6.283); ctx.fill(); }
      }
      if (!still) {
        if (!nextComet) nextComet = t + 2500;
        if (t > nextComet) comet(t);
        comets = comets.filter(function (c) {
          var k = (t - c.born) / c.life; if (k > 1) return false;
          c.x += c.vx; c.y += c.vy;
          var len = 110, nx = c.vx / Math.hypot(c.vx, c.vy), ny = c.vy / Math.hypot(c.vx, c.vy), fade = Math.sin(k * Math.PI);
          var g = ctx.createLinearGradient(c.x, c.y, c.x - nx * len, c.y - ny * len);
          g.addColorStop(0, 'rgba(255,236,200,' + 0.9 * fade + ')'); g.addColorStop(1, 'rgba(245,165,36,0)');
          ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x - nx * len, c.y - ny * len); ctx.stroke();
          return true;
        });
        requestAnimationFrame(draw);
      }
    }
    size(); window.addEventListener('resize', function () { size(); if (still) draw(0); });
    requestAnimationFrame(draw);
  });

  // ---------- the revolving world: one slow ring round the logo ----------
  // Home: glass tabs that stay upright and readable, flipping one at a time to show the benefit.
  // Creatives Map: the faces of the community.
  document.querySelectorAll('.orbit').forEach(function (o) {
    var isTab = o.classList.contains('tabs');
    var items = Array.prototype.slice.call(o.querySelectorAll(isTab ? '.tab' : '.person'));
    var track = o.querySelector('.track');
    var D = 8, RG = isTab ? { r: 3.4, tilt: 0.52, roll: -0.36, turn: 150000 } : { r: 3.3, tilt: 0.36, roll: -0.08, turn: 110000 };
    RG.a = -Math.PI / 2;
    var W = 0, H = 0, F = 1, SM = 1, paused = false, hidden = false, last = 0, nextFlip = 0, recent = [];
    o.addEventListener('mouseenter', function () { paused = true; }); o.addEventListener('mouseleave', function () { paused = false; });
    o.addEventListener('focusin', function () { paused = true; }); o.addEventListener('focusout', function () { paused = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { hidden = !e[0].isIntersecting; }).observe(o);
    function pt(a) {
      var x = RG.r * Math.cos(a), z = RG.r * Math.sin(a), st = Math.sin(RG.tilt), ct = Math.cos(RG.tilt);
      var y1 = -z * st, z1 = z * ct, sr = Math.sin(RG.roll), cr = Math.cos(RG.roll);
      return { x: x * cr - y1 * sr, y: x * sr + y1 * cr, z: z1 };
    }
    function proj(p) { var k = F / (D - p.z); return { x: W / 2 + p.x * k, y: H / 2 - p.y * k, s: D / (D - p.z) }; }
    function size() {
      W = o.clientWidth; H = o.clientHeight;
      var mx = 0, my = 0, px = isTab ? (W < 600 ? 62 : 98) : (W < 600 ? 40 : 66), py = isTab ? (W < 600 ? 28 : 36) : (W < 600 ? 46 : 64);
      for (var i = 0; i < 64; i++) { var p = pt(i / 64 * 6.2832), k = 1 / (D - p.z); mx = Math.max(mx, Math.abs(p.x) * k); my = Math.max(my, Math.abs(p.y) * k); }
      F = Math.min((W / 2 - px) / mx, (H / 2 - py) / my);
      SM = D / (D - RG.r * Math.cos(RG.tilt));
      o.style.setProperty('--fw', Math.round((W < 600 ? 0.85 : 0.95) * F / D * SM) + 'px');
      if (track) { var d = ''; for (var j = 0; j <= 72; j++) { var q = proj(pt(j / 72 * 6.2832)); d += (j ? 'L' : 'M') + q.x.toFixed(1) + ' ' + q.y.toFixed(1); }
        track.innerHTML = '<svg width="100%" height="100%"><path d="' + d + '"/></svg>'; }
    }
    function frame(t) {
      var dt = last ? Math.min(t - last, 100) : 0; last = t;
      var moving = !still && !paused && !hidden;
      if (moving) RG.a += dt / RG.turn * 6.2832;
      var front = -1, frontZ = -99;
      items.forEach(function (el, j) {
        var p = pt(RG.a + j * 6.2832 / items.length), q = proj(p), depth = (p.z / RG.r + 1) / 2;
        // tabs shrink only a little at the back, so every word stays readable
        var sc = isTab ? 0.8 + 0.2 * depth : q.s / SM;
        el.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
        el.style.zIndex = p.z >= 0 ? 5 : 2;
        el.style.opacity = (isTab ? 0.62 + 0.38 * depth : 0.5 + 0.5 * depth).toFixed(2);
        if (isTab && p.z > frontZ && recent.indexOf(j) < 0) { frontZ = p.z; front = j; }
      });
      if (isTab && moving) {
        if (!nextFlip) nextFlip = t + 2600;
        if (t > nextFlip && front >= 0) {
          items.forEach(function (el, k) { if (k !== front) el.classList.remove('back'); }); items[front].classList.add('back'); recent.push(front); if (recent.length > 2) recent.shift();
          nextFlip = t + 4200;
        }
      }
      if (!still) requestAnimationFrame(frame);
    }
    size(); o.classList.add('ready'); requestAnimationFrame(frame);
    window.addEventListener('resize', function () { size(); if (still) frame(performance.now()); });
  });

  // ---------- the example map on the Creatives Map page: world first, search any place ----------
  document.querySelectorAll('.demo-map').forEach(function (box) {
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/leaflet/leaflet.css'; document.head.appendChild(css);
    var s = document.createElement('script'); s.src = '/assets/leaflet/leaflet.js';
    s.onload = function () {
      var L = window.L, wrap = box.parentNode;
      // example cities and what's in them (not real members)
      var CITIES = { Lagos: [6.52, 3.38, 42], Accra: [5.6, -0.19, 18], London: [51.51, -0.12, 27], Paris: [48.86, 2.35, 12], Johannesburg: [-26.2, 28.04, 15], Nairobi: [-1.29, 36.82, 11],
        'São Paulo': [-23.55, -46.63, 9], 'New York': [40.71, -74.0, 21], Toronto: [43.65, -79.38, 8], Abuja: [9.07, 7.49, 10], Kigali: [-1.95, 30.06, 5], Berlin: [52.52, 13.4, 7] };
      var KIND = { open: ['Open to work', '#F5A524'], studio: ['Studio', '#FFC65A'], 'class': ['Class', '#5FB3AA'], look: ['Looking for', '#E08A6E'] };
      var NAMES = ['Dancer', 'Choreographer', 'Musician', 'Photographer', 'Actor', 'Teacher', 'DJ', 'Videographer'];
      function local(city) { var c = CITIES[city], sd = city.length * 97, out = []; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
        var ks = ['open', 'open', 'open', 'studio', 'class', 'class', 'look', 'open', 'studio', 'class'];
        ks.forEach(function (k, i) { out.push({ k: k, la: c[0] + (r() - .5) * .14, ln: c[1] + (r() - .5) * .18, t: k === 'open' ? NAMES[i % 8] : k === 'studio' ? 'Studio' : k === 'class' ? ['Afro', 'Contemporary', 'Hip hop', 'Ballet'][i % 4] + ' class' : 'Needs 4 dancers',
          d: k === 'class' ? ['Sat 10:00', 'Wed 18:00', 'Mon 17:30'][i % 3] : k === 'open' ? 'Open to work' : k === 'studio' ? 'Weekly timetable' : 'Music video · next week' }); });
        return out; }
      var m = L.map(box, { zoomControl: true, scrollWheelZoom: false, worldCopyJump: true, minZoom: 2 }).setView([18, 8], 2);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© OpenStreetMap contributors' }).addTo(m);
      var beacons = L.layerGroup().addTo(m), pins = L.layerGroup().addTo(m), here = null;
      var sh = wrap.querySelector('#wsh'), sp = wrap.querySelector('#wsp'), cards = wrap.querySelector('#wcards');
      Object.keys(CITIES).forEach(function (n) { var c = CITIES[n];
        L.marker([c[0], c[1]], { icon: L.divIcon({ className: '', iconSize: null, html: '<div class="bc' + (c[2] < 15 ? ' small' : '') + '"><span class="dot"></span><b>' + n + '<span>' + c[2] + '</span></b></div>' }), zIndexOffset: c[2] * 20 }).on('click', function () { go(n); }).addTo(beacons); });
      var allB = L.latLngBounds(Object.keys(CITIES).map(function (n) { return [CITIES[n][0], CITIES[n][1]]; }));
      function frame(fly) { var o = { paddingTopLeft: [30, 80], paddingBottomRight: [30, 190] }; if (fly) m.flyToBounds(allB, Object.assign({ duration: 1.4 }, o)); else m.fitBounds(allB, o); }
      function zcls() { box.classList.toggle('zfar', m.getZoom() < 3); } m.on('zoomend', zcls);
      function worldCards() { here = null; sh.textContent = 'Creatives around the world'; sp.textContent = 'Tap a beacon or search a place.';
        cards.innerHTML = Object.keys(CITIES).sort(function (a, b) { return CITIES[b][2] - CITIES[a][2]; }).map(function (n) { return '<div data-c="' + n + '"><small>' + CITIES[n][2] + ' creatives</small><strong>' + n + '</strong><em>Fly there</em></div>'; }).join('');
        cards.querySelectorAll('[data-c]').forEach(function (e) { e.onclick = function () { go(e.getAttribute('data-c')); }; }); }
      function showCity(n) { pins.clearLayers(); var list = local(n);
        list.forEach(function (x) { L.marker([x.la, x.ln], { icon: L.divIcon({ className: '', iconSize: null, html: '<span class="mp ' + (x.k === 'open' ? 'open' : x.k) + '"><i></i><b>' + x.t + '</b></span>' }) }).addTo(pins); });
        sh.textContent = list.length + ' in ' + n; sp.textContent = 'Zoom out or tap World to go wider.';
        cards.innerHTML = list.map(function (x) { return '<div style="--c:' + KIND[x.k][1] + '"><small>' + KIND[x.k][0] + '</small><strong>' + x.t + '</strong><em>' + x.d + '</em></div>'; }).join(''); }
      function go(n, bounds) { here = n; if (bounds) m.flyToBounds(bounds, { duration: 1.6 }); else m.flyTo([CITIES[n][0], CITIES[n][1]], 12, { duration: 1.8 });
        m.once('moveend', function () { m.removeLayer(beacons); showCity(n); }); }
      function world() { pins.clearLayers(); beacons.addTo(m); frame(true); worldCards(); }
      wrap.querySelector('#wworld').onclick = world;
      m.on('zoomend', function () { if (m.getZoom() < 5 && here) { pins.clearLayers(); beacons.addTo(m); worldCards(); } });
      function nearest(la, ln) { var best = null, bd = 1e9; Object.keys(CITIES).forEach(function (n) { var d = Math.pow(CITIES[n][0] - la, 2) + Math.pow(CITIES[n][1] - ln, 2); if (d < bd) { bd = d; best = n; } }); return bd < 4 ? best : null; }
      var res = wrap.querySelector('#wres');
      wrap.querySelector('#ws').onsubmit = function (e) { e.preventDefault(); var q = wrap.querySelector('#wq').value.trim(); if (!q) return;
        res.hidden = false; res.innerHTML = '<button disabled>Searching…</button>';
        fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&q=' + encodeURIComponent(q)).then(function (r) { return r.json(); }).then(function (j) {
          res.innerHTML = j.length ? j.map(function (p, i) { return '<button data-i="' + i + '">' + p.display_name.replace(/</g, '&lt;') + '</button>'; }).join('') : '<button disabled>No places found. Try a city or neighbourhood.</button>';
          res.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { var p = j[+b.getAttribute('data-i')], bb = p.boundingbox.map(Number), bounds = [[bb[0], bb[2]], [bb[1], bb[3]]], c = nearest(+p.lat, +p.lon); res.hidden = true;
            if (c) go(c, bounds); else { m.flyToBounds(bounds, { duration: 1.6 }); pins.clearLayers(); sh.textContent = 'No members here yet'; sp.textContent = 'Be the first: invite creatives you trust. Zoom out to see the nearest city.'; cards.innerHTML = ''; } }; });
        }).catch(function () { res.innerHTML = '<button disabled>Search isn’t available right now.</button>'; }); };
      document.addEventListener('click', function (e) { if (!res.contains(e.target) && !e.target.closest('.ws')) res.hidden = true; });
      frame(false); zcls(); worldCards();
    };
    document.head.appendChild(s);
  });

  // ---------- keep working offline after the first visit ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();
