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

  // ---------- the revolving world: one wide ring round the logo ----------
  // Home: big 3D rocks carrying the words, inside a Saturn-like band of small rocks.
  // Creatives Map: the faces of the community. Everything uses one camera, so 3D and words line up.
  document.querySelectorAll('.orbit').forEach(function (o) {
    var rocks = Array.prototype.slice.call(o.querySelectorAll('.rock'));
    var faces = Array.prototype.slice.call(o.querySelectorAll('.person'));
    var items = rocks.length ? rocks : faces, isRock = rocks.length > 0;
    var D = isRock ? 8.6 : 7.4;
    var RG = isRock ? { r: 3.75, tilt: 0.30, roll: -0.22, turn: 120000 } : { r: 3.3, tilt: 0.36, roll: -0.08, turn: 110000 };
    RG.a = -Math.PI / 2;
    var W = 0, H = 0, F = 1, SM = 1, gl = null, paused = false, hidden = false, last = 0, nextFlip = 0, recent = [];
    var flips = items.map(function (el, j) { return { from: 0, to: 0, start: 0, up: j % 5 === 1 || j % 5 === 3 }; });
    o.addEventListener('mouseenter', function () { paused = true; }); o.addEventListener('mouseleave', function () { paused = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { hidden = !e[0].isIntersecting; }).observe(o);

    // a point on the ring: r from the logo, angle a, height h above the ring's plane
    function pt(r, a, h, wob) {
      var x = r * Math.cos(a), z = r * Math.sin(a), y = h || 0, st = Math.sin(RG.tilt), ct = Math.cos(RG.tilt);
      var y1 = y * ct - z * st, z1 = y * st + z * ct, rl = RG.roll + (wob || 0), sr = Math.sin(rl), cr = Math.cos(rl);
      return { x: x * cr - y1 * sr, y: x * sr + y1 * cr, z: z1 };
    }
    function proj(p) { var k = F / (D - p.z); return { x: W / 2 + p.x * k, y: H / 2 - p.y * k, s: D / (D - p.z) }; }
    function size() {
      W = o.clientWidth; H = o.clientHeight;
      var mx = 0, my = 0, px = isRock ? (W < 600 ? 4 : 10) : (W < 600 ? 40 : 66), py = W < 600 ? 46 : 64, rr = isRock ? 4.75 : RG.r;
      for (var i = 0; i < 64; i++) { var p = pt(rr, i / 64 * 6.2832), k = 1 / (D - p.z); mx = Math.max(mx, Math.abs(p.x) * k); my = Math.max(my, Math.abs(p.y) * k); }
      F = Math.min((W / 2 - px) / mx, (H / 2 - py) / my);
      SM = D / (D - RG.r * Math.cos(RG.tilt));     // the biggest anything gets, at the front
      // things are drawn at their front size and only ever scaled down, so they stay sharp
      o.style.setProperty('--rw', Math.round(1.25 * F / D * SM) + 'px');
      o.style.setProperty('--fw', Math.round((W < 600 ? 0.85 : 0.95) * F / D * SM) + 'px');
      if (gl) gl.size();
    }
    var ease = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };

    function frame(t) {
      var dt = last ? Math.min(t - last, 100) : 0; last = t;
      var moving = !still && !paused && !hidden;
      if (moving) RG.a += dt / RG.turn * 6.2832;
      var wob = still ? 0 : Math.sin(t / 26000) * 0.04, front = -1, frontZ = -99;
      items.forEach(function (el, j) {
        var p = pt(RG.r, RG.a + j * 6.2832 / items.length, 0, wob), q = proj(p), depth = (p.z / RG.r + 1) / 2;
        el.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + (q.s / SM).toFixed(3) + ')';
        el.style.zIndex = p.z >= 0 ? 5 : 2;
        el.style.opacity = (isRock && gl ? 0.6 + 0.4 * depth : 0.5 + 0.5 * depth).toFixed(2);
        if (isRock) {
          var f = flips[j], k = f.start ? Math.min(1, (t - f.start) / 2500) : 1;
          if (gl) gl.place(j, p, t, f.from + (f.to - f.from) * ease(k), f.up);
          if (p.z > frontZ && recent.indexOf(j) < 0 && Math.abs(p.x) < 1.6) { frontZ = p.z; front = j; }
        }
      });
      if (isRock && moving) {     // one slow flip at a time, on its own clock
        if (!nextFlip) nextFlip = t + 2500;
        if (t > nextFlip && front >= 0) {
          var f = flips[front]; f.from = f.to; f.to += Math.PI; f.start = t;
          items[front].classList.toggle('back'); recent.push(front); if (recent.length > 2) recent.shift();
          nextFlip = t + 6000;
        }
      }
      if (gl) gl.render(t, wob);
      if (!still) requestAnimationFrame(frame);
    }
    function start() { size(); o.classList.add('ready'); requestAnimationFrame(frame); }
    window.addEventListener('resize', function () { size(); if (still) frame(performance.now()); });

    function make3D(THREE) {
      var cv = [document.createElement('canvas'), document.createElement('canvas')];
      cv[0].className = 'gl back'; cv[1].className = 'gl front';
      var R = cv.map(function (c) {
        var r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
        r.setClearColor(0x000000, 0); r.outputEncoding = THREE.sRGBEncoding; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        return r;
      });
      var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60); cam.position.set(0, 0, D);
      scene.add(new THREE.AmbientLight(0xffe2c0, 0.30));
      var key = new THREE.DirectionalLight(0xffd9a0, 1.35); key.position.set(4, 3.5, 5); scene.add(key);
      var rim = new THREE.DirectionalLight(0xf5a524, 0.9); rim.position.set(-4, 1.5, -5); scene.add(rim);
      var fill = new THREE.DirectionalLight(0x8fa6ff, 0.18); fill.position.set(-3, -2, 4); scene.add(fill);
      var loader = new THREE.TextureLoader(), seed = 11, big = [], bits = [], mats = [];
      function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      function lumpy(g, amt) {
        var pos = g.attributes.position, v = new THREE.Vector3(), waves = [], craters = [];
        for (var w = 0; w < 7; w++) waves.push([rnd() * 6 - 3, rnd() * 6 - 3, rnd() * 6 - 3, rnd() * 6.28, (0.05 + rnd() * 0.07) * amt]);
        for (var c = 0; c < 5; c++) craters.push([new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), 0.18 + rnd() * 0.22, (0.05 + rnd() * 0.06) * amt]);
        for (var i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i); var n = v.clone().normalize(), d = 1;
          waves.forEach(function (q) { d += q[4] * Math.sin(n.x * q[0] + n.y * q[1] + n.z * q[2] + q[3]); });
          craters.forEach(function (q) { var dist = n.distanceTo(q[0]); if (dist < q[1]) { var u = dist / q[1]; d -= q[2] * (1 - u * u); } });
          v.copy(n).multiplyScalar(d); pos.setXYZ(i, v.x, v.y, v.z);
        }
        g.computeVertexNormals(); return g;
      }
      for (var j = 0; j < 5; j++) {
        var tex = loader.load('/assets/space/rocktex' + (j + 1) + '.jpg'); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
        mats.push(new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.035, roughness: 0.96, metalness: 0 }));
      }
      // the five big rocks: the words are carved into the stone and gilded, the benefit on the far side
      var fontReady = (document.fonts && document.fonts.load) ? document.fonts.load('700 64px "Space Grotesk"').catch(function () {}) : Promise.resolve();
      function engrave(m, j, front, back, up) {
        var img = new Image();
        img.onload = function () { fontReady.then(function () {
          var CW = 2048, CH = 1024, SX = 1.62;                       // SX undoes the stretch of wrapping a flat picture round the rock
          function cvs() { var c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }
          var col = cvs(), bmp = cvs(), emi = cvs(), cc = col.getContext('2d'), bc = bmp.getContext('2d'), ec = emi.getContext('2d');
          cc.drawImage(img, 0, 0, CW, CH); bc.drawImage(img, 0, 0, CW, CH); bc.fillStyle = 'rgba(128,128,128,.55)'; bc.fillRect(0, 0, CW, CH);
          ec.fillStyle = '#000'; ec.fillRect(0, 0, CW, CH);
          function lines(ctx, text, max) {
            var words = text.split(' '), out = [], cur = '';
            words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t; });
            out.push(cur); return out;
          }
          function write(text, cx, size, flipText) {
            [cc, bc, ec].forEach(function (ctx, k) {
              ctx.save(); ctx.translate(cx, CH / 2); if (flipText) ctx.rotate(Math.PI); ctx.scale(1 / SX, 1);
              ctx.font = '700 ' + size + 'px "Space Grotesk", Inter, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              var ls = lines(ctx, text, 800), lh = size * 1.08, y0 = -(ls.length - 1) * lh / 2;
              ls.forEach(function (l, i) {
                var y = y0 + i * lh;
                if (k === 0) {                                   // gold leaf sitting in a cut groove
                  ctx.fillStyle = 'rgba(30,14,4,.85)'; ctx.fillText(l, 0, y + size * 0.06);
                  var g = ctx.createLinearGradient(0, y - size / 2, 0, y + size / 2); g.addColorStop(0, '#FFE7A3'); g.addColorStop(0.5, '#F5B530'); g.addColorStop(1, '#C9851A');
                  ctx.fillStyle = g; ctx.fillText(l, 0, y);
                } else if (k === 1) { ctx.fillStyle = '#000'; ctx.fillText(l, 0, y); }   // carved in
                else { ctx.fillStyle = '#a8741f'; ctx.fillText(l, 0, y); }                // a faint glow so it reads in shadow
              });
              ctx.restore();
            });
          }
          write(front, CW * 0.25, 160); write(back, CW * 0.75, 128, up);
          var tex = function (c, srgb) { var t = new THREE.CanvasTexture(c); if (srgb) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };
          m.material = new THREE.MeshStandardMaterial({ map: tex(col, true), bumpMap: tex(bmp), bumpScale: 0.05, roughness: 0.9, metalness: 0.05,
            emissive: 0xffffff, emissiveMap: tex(emi, true), emissiveIntensity: 0.55 });
          o.classList.add('carved');
        }); };
        img.src = '/assets/space/rocktex' + (j % 5 + 1) + '.jpg';
      }
      items.forEach(function (el, j) {
        var m = new THREE.Mesh(lumpy(new THREE.SphereGeometry(1, 96, 64), 0.6), mats[j % 5]);
        m.scale.set(0.9, 0.52, 0.56); m.userData.ph = rnd() * 6.28; scene.add(m); big.push(m);
        var tx = el.querySelectorAll('.txt'); engrave(m, j, tx[0].textContent, tx[1].textContent, j % 5 === 1 || j % 5 === 3);
      });
      // Saturn's rings: a faint inner band, the main band with the big rocks, a dark gap, then a thin outer band
      function bandR() {
        var u = rnd();
        if (u < 0.2) return 2.55 + rnd() * 0.6;                                   // inner, faint
        if (u < 0.82) return 3.25 + ((rnd() + rnd() + rnd()) / 3) * 1.05;          // main band, thickest in the middle
        return 4.5 + rnd() * 0.45;                                                // outer, past the gap
      }
      var shapes = [0, 1, 2, 3].map(function () { return lumpy(new THREE.SphereGeometry(1, 14, 10), 2.2); });
      var NB = 700, dummy = new THREE.Object3D(), packs = shapes.map(function (g, k) {
        return [0, 1].map(function () { var im = new THREE.InstancedMesh(g, mats[k], NB); im.frustumCulled = false; im.count = 0; scene.add(im); return im; });
      });
      for (var b = 0; b < NB; b++) {
        var r0 = bandR(), u = rnd(), inner = r0 < 3.2, outer = r0 > 4.4;
        var sz = u < 0.78 ? 0.014 + rnd() * 0.026 : u < 0.96 ? 0.04 + rnd() * 0.035 : 0.08 + rnd() * 0.05;
        if (inner || outer) sz *= 0.6;
        bits.push({ k: b % 4, r: r0, a: rnd() * 6.2832, h: (rnd() - 0.5) * 0.12, sp: 1 + (3.75 - r0) * 0.05,
          sx: sz * (0.8 + rnd() * 0.6), sy: sz * (0.6 + rnd() * 0.4), sz: sz * (0.7 + rnd() * 0.5), rx: rnd() * 6, ry: rnd() * 6, ph: rnd() * 6 });
      }
      // fine dust through the bands, so they read as rings of light
      var DN = 2200, dust = [], dg = [new THREE.BufferGeometry(), new THREE.BufferGeometry()];
      for (var d = 0; d < DN; d++) { var rd = bandR(); dust.push({ r: rd + (rnd() - 0.5) * 0.1, a: rnd() * 6.2832, h: (rnd() - 0.5) * 0.06, sp: 1 + (3.75 - rd) * 0.05 }); }
      var dm = new THREE.PointsMaterial({ color: 0xe9c08a, size: 0.026, sizeAttenuation: true, transparent: true, opacity: 0.5, depthWrite: false });
      var dp = dg.map(function (g) { g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(DN * 3), 3)); var p = new THREE.Points(g, dm); p.frustumCulled = false; scene.add(p); return p; });
      return {
        canvases: cv,
        size: function () { R.forEach(function (r) { r.setSize(W, H, false); }); cam.aspect = W / H; cam.fov = 2 * Math.atan((H / 2) / F) * 180 / Math.PI; cam.updateProjectionMatrix(); },
        place: function (j, p, t, spin, up) {
          var m = big[j], ph = m.userData.ph; m.position.set(p.x, p.y, p.z);
          var dz = D - p.z;   // turn the carved face towards the viewer, then add a gentle drift and the flip
          m.rotation.set(Math.atan2(p.y, dz) + (up ? spin : 0) + (still ? 0 : Math.sin(t / 7000 + ph) * 0.08), -Math.atan2(p.x, dz) + (up ? 0 : spin) + (still ? 0 : Math.sin(t / 9000 + ph) * 0.1), still ? 0 : Math.sin(t / 11000 + ph) * 0.06);
        },
        render: function (t, wob) {
          var spinA = RG.a + Math.PI / 2;
          packs.forEach(function (pk) { pk[0].count = 0; pk[1].count = 0; });
          bits.forEach(function (d) {
            var p = pt(d.r, d.a + spinA * d.sp, d.h, wob), im = packs[d.k][p.z >= 0 ? 1 : 0];
            dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(d.rx + t / 5200, d.ry + t / 7300, d.ph); dummy.scale.set(d.sx, d.sy, d.sz);
            dummy.updateMatrix(); im.setMatrixAt(im.count++, dummy.matrix);
          });
          packs.forEach(function (pk) { pk.forEach(function (im) { im.instanceMatrix.needsUpdate = true; }); });
          var arr = [dg[0].attributes.position.array, dg[1].attributes.position.array], n = [0, 0];
          dust.forEach(function (d) { var p = pt(d.r, d.a + spinA * d.sp, d.h, wob), k = p.z >= 0 ? 1 : 0, i = n[k]++ * 3; arr[k][i] = p.x; arr[k][i + 1] = p.y; arr[k][i + 2] = p.z; });
          dg.forEach(function (g, k) { g.setDrawRange(0, n[k]); g.attributes.position.needsUpdate = true; });
          [0, 1].forEach(function (side) {
            big.forEach(function (m) { m.visible = side ? m.position.z >= 0 : m.position.z < 0; });
            packs.forEach(function (pk) { pk[0].visible = !side; pk[1].visible = !!side; });
            dp[0].visible = !side; dp[1].visible = !!side; R[side].render(scene, cam);
          });
        }
      };
    }
    if (!isRock) return start();      // faces need no 3D
    var test = document.createElement('canvas');
    if (!(window.WebGLRenderingContext && (test.getContext('webgl') || test.getContext('experimental-webgl')))) return start();
    var s = document.createElement('script'); s.src = '/assets/three.min.js?v=r149';
    s.onload = function () {
      try { gl = make3D(window.THREE); o.insertBefore(gl.canvases[0], o.firstChild); o.appendChild(gl.canvases[1]); o.classList.add('o3d'); }
      catch (e) { gl = null; }
      start();
    };
    s.onerror = start; document.head.appendChild(s);
  });

  // ---------- keep working offline after the first visit ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();
