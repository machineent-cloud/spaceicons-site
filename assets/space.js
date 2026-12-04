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
    // show it tilted away from us, turning very slowly (one turn in about six minutes)
    var out = cv.getContext('2d'), spin = 0, lastG = 0;
    function show(t) {
      if (lastG && !still) spin += (t - lastG) / 360000 * 6.283; lastG = t;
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

  // ---------- the revolving world: faces on the inner ring, space rocks on the outer ring ----------
  document.querySelectorAll('.orbit').forEach(function (o) {
    var rings = Array.prototype.slice.call(o.querySelectorAll('.ring'));
    var rocks = Array.prototype.slice.call(o.querySelectorAll('.rock'));
    var faces = Array.prototype.slice.call(o.querySelectorAll('.person'));
    var R = [ { tilt: -16, spin: 1, turn: 52000, tiltTurn: 150000, base: -Math.PI / 2, sx: 1, sy: 1 },
              { tilt: 14, spin: -1, turn: 64000, tiltTurn: 190000, base: Math.PI / 4, sx: 0.56, sy: 1.3 } ];
    var paused = false, last = 0, nextFlip = 0, recent = [];
    o.addEventListener('mouseenter', function () { paused = true; }); o.addEventListener('mouseleave', function () { paused = false; });
    function put(el, r, j, per, cx, cy, rx, ry, minS, top) {
      var a = r.base + j * 6.283 / per, x = rx * r.sx * Math.cos(a), y = ry * r.sy * Math.sin(a), tl = r.tilt * Math.PI / 180;
      var X = x * Math.cos(tl) - y * Math.sin(tl), Y = x * Math.sin(tl) + y * Math.cos(tl);
      var depth = (Math.sin(a) + 1) / 2, sc = minS + (1 - minS + 0.08) * depth;
      el.style.transform = 'translate(' + (cx + X) + 'px,' + (cy + Y) + 'px) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
      el.style.opacity = (0.35 + 0.65 * depth).toFixed(2); el.style.zIndex = depth > 0.5 ? top : 1;
      el.style.filter = depth < 0.3 ? 'blur(' + ((0.3 - depth) * 4).toFixed(1) + 'px)' : 'none';
      return depth;
    }
    function place(t) {
      var dt = last ? t - last : 0; last = t;
      var w = o.clientWidth, h = o.clientHeight, cx = w / 2, cy = h / 2;
      var rx = Math.max(70, Math.min(w * 0.43, w / 2 - 64)), ry = h * 0.2, front = null, frontDepth = -1;
      R.forEach(function (r, k) {
        if (!paused && !still) { r.base += r.spin * dt / r.turn * 6.283; r.tilt += r.spin * dt / r.tiltTurn * 54; }
        if (rings[k]) rings[k].style.transform = 'translate(-50%,-50%) rotate(' + r.tilt.toFixed(2) + 'deg)';
      });
      rocks.forEach(function (el, j) {
        var d = put(el, R[0], j, rocks.length, cx, cy, rx, ry, 0.66, 5);
        // a gentle tumble, never a spin, so the words stay readable
        var wob = still ? 0 : Math.sin(t / 2300 + j * 1.7) * 7;
        el.querySelector('.tumble').style.transform = 'rotate(' + wob.toFixed(2) + 'deg)';
        if (d > frontDepth && recent.indexOf(el) < 0) { frontDepth = d; front = el; }
      });
      faces.forEach(function (el, j) { put(el, R[1], j, faces.length, cx, cy, rx, ry, 0.62, 3); });
      if (!still && !paused) {
        if (!nextFlip) nextFlip = t + 3200;
        if (t > nextFlip && front && frontDepth > 0.75) { front.classList.toggle('back'); recent.push(front); if (recent.length > 2) recent.shift(); nextFlip = t + 3800; }
      }
      if (!still) requestAnimationFrame(place);
    }
    requestAnimationFrame(place); window.addEventListener('resize', function () { if (still) place(0); });
  });

  // ---------- keep working offline after the first visit ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();
