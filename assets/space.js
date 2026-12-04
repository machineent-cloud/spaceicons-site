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

  // ---------- the revolving world: real 3D rocks on the inner ring, faces on a wide outer ring ----------
  // Everything is placed with one simple camera, so the 3D rocks, their gold words and the faces line up.
  document.querySelectorAll('.orbit').forEach(function (o) {
    var rocks = Array.prototype.slice.call(o.querySelectorAll('.rock'));
    var faces = Array.prototype.slice.call(o.querySelectorAll('.person'));
    var paths = o.querySelectorAll('.rings path');
    var D = 7.4;                                                        // how far the camera sits from the logo
    var RK = { r: 2.2, tilt: 0.74, roll: -0.10, turn: 90000, dir: 1, a: -Math.PI / 2 };   // rocks: inner ring
    var FC = { r: 3.4, tilt: 0.44, roll: 0.07, turn: 120000, dir: -1, a: Math.PI / 5 }; // faces: wide, near-flat ring
    var W = 0, H = 0, F = 1, gl = null, paused = false, hidden = false, last = 0, nextFlip = 0, recent = [];
    var flips = rocks.map(function () { return { from: 0, to: 0, start: 0 }; });
    o.addEventListener('mouseenter', function () { paused = true; }); o.addEventListener('mouseleave', function () { paused = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { hidden = !e[0].isIntersecting; }).observe(o);

    function pt(R, a, wob) {
      var x = R.r * Math.cos(a), z = R.r * Math.sin(a), st = Math.sin(R.tilt), ct = Math.cos(R.tilt);
      var y1 = -z * st, z1 = z * ct, rl = R.roll + (wob || 0), sr = Math.sin(rl), cr = Math.cos(rl);
      return { x: x * cr - y1 * sr, y: x * sr + y1 * cr, z: z1 };
    }
    function proj(p) { var k = F / (D - p.z); return { x: W / 2 + p.x * k, y: H / 2 - p.y * k, s: D / (D - p.z) }; }
    function size() {
      W = o.clientWidth; H = o.clientHeight;
      // fit the wide ring (and the faces' labels) inside the frame
      var mx = 0, my = 0, px = W < 600 ? 42 : 62, py = W < 600 ? 52 : 70;
      for (var i = 0; i < 64; i++) { var p = pt(FC, i / 64 * 6.2832, 0), k = 1 / (D - p.z); mx = Math.max(mx, Math.abs(p.x) * k); my = Math.max(my, Math.abs(p.y) * k); }
      F = Math.min((W / 2 - px) / mx, (H / 2 - py) / my);
      o.style.setProperty('--rw', Math.round(1.2 * F / D) + 'px');
      if (gl) gl.size();
    }
    function ringPath(R, wob) {
      var d = '';
      for (var i = 0; i <= 96; i++) { var q = proj(pt(R, i / 96 * 6.2832, wob)); d += (i ? 'L' : 'M') + q.x.toFixed(1) + ' ' + q.y.toFixed(1); }
      return d;
    }
    var ease = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };

    function frame(t) {
      var dt = last ? Math.min(t - last, 100) : 0; last = t;
      var moving = !still && !paused && !hidden;
      if (moving) { RK.a += RK.dir * dt / RK.turn * 6.2832; FC.a += FC.dir * dt / FC.turn * 6.2832; }
      var wobR = still ? 0 : Math.sin(t / 23000) * 0.05, wobF = still ? 0 : Math.sin(t / 31000 + 2) * 0.05;
      if (paths[0]) paths[0].setAttribute('d', ringPath(RK, wobR));
      if (paths[1]) paths[1].setAttribute('d', ringPath(FC, wobF));

      var front = -1, frontZ = -9;
      rocks.forEach(function (el, j) {
        var p = pt(RK, RK.a + j * 6.2832 / rocks.length, wobR), q = proj(p), depth = (p.z / RK.r + 1) / 2;
        var sc = q.s, fade = 0.55 + 0.45 * depth;
        el.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
        el.style.zIndex = p.z >= 0 ? 5 : 2;
        el.style.opacity = gl ? fade.toFixed(2) : (0.45 + 0.55 * depth).toFixed(2);
        el.style.filter = depth < 0.25 ? 'blur(' + ((0.25 - depth) * 4).toFixed(1) + 'px)' : 'none';
        var f = flips[j], k = f.start ? Math.min(1, (t - f.start) / 2500) : 1, spin = f.from + (f.to - f.from) * ease(k);
        if (gl) gl.place(j, p, t, spin);
        if (p.z > frontZ && recent.indexOf(j) < 0 && Math.abs(p.x) < 1.3) { frontZ = p.z; front = j; }
      });
      faces.forEach(function (el, j) {
        var p = pt(FC, FC.a + j * 6.2832 / faces.length, wobF), q = proj(p), depth = (p.z / FC.r + 1) / 2;
        el.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + q.s.toFixed(3) + ')';
        el.style.zIndex = p.z >= 0 ? 6 : 1;
        el.style.opacity = (0.35 + 0.65 * depth).toFixed(2);
        el.style.filter = depth < 0.3 ? 'blur(' + ((0.3 - depth) * 5).toFixed(1) + 'px)' : 'none';
      });
      // one slow flip at a time, on its own clock: not tied to how fast the rings turn
      if (moving) {
        if (!nextFlip) nextFlip = t + 2500;
        if (t > nextFlip && front >= 0) {
          var f = flips[front]; f.from = f.to; f.to = f.to + Math.PI; f.start = t;
          rocks[front].classList.toggle('back'); recent.push(front); if (recent.length > 2) recent.shift();
          nextFlip = t + 6000;
        }
      }
      if (gl) gl.render();
      if (!still) requestAnimationFrame(frame);
    }
    function start() { size(); o.classList.add('ready'); requestAnimationFrame(frame); }
    window.addEventListener('resize', function () { size(); if (still) frame(performance.now()); });

    // the rocks themselves: lumpy, cratered stone wrapped in the texture of your rock images, lit like the scene
    function make3D(THREE) {
      var cv = [document.createElement('canvas'), document.createElement('canvas')];
      cv[0].className = 'gl back'; cv[1].className = 'gl front';
      var R = cv.map(function (c) {
        var r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
        r.setClearColor(0x000000, 0); r.outputEncoding = THREE.sRGBEncoding; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        return r;
      });
      var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60); cam.position.set(0, 0, D);
      scene.add(new THREE.AmbientLight(0xffe2c0, 0.32));
      var key = new THREE.DirectionalLight(0xffd9a0, 1.35); key.position.set(4, 3.5, 5); scene.add(key);
      var rim = new THREE.DirectionalLight(0xf5a524, 0.9); rim.position.set(-4, 1.5, -5); scene.add(rim);
      var fill = new THREE.DirectionalLight(0x8fa6ff, 0.18); fill.position.set(-3, -2, 4); scene.add(fill);
      var loader = new THREE.TextureLoader(), meshes = [], seed = 11;
      function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      rocks.forEach(function (el, j) {
        var g = new THREE.SphereGeometry(1, 72, 48), pos = g.attributes.position, v = new THREE.Vector3();
        var waves = [], craters = [];
        for (var w = 0; w < 7; w++) waves.push([rnd() * 6 - 3, rnd() * 6 - 3, rnd() * 6 - 3, rnd() * 6.28, 0.05 + rnd() * 0.07]);
        for (var c = 0; c < 5; c++) { var cvv = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(); craters.push([cvv, 0.18 + rnd() * 0.22, 0.05 + rnd() * 0.06]); }
        for (var i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i); var n = v.clone().normalize(), d = 1;
          waves.forEach(function (q) { d += q[4] * Math.sin(n.x * q[0] + n.y * q[1] + n.z * q[2] + q[3]); });
          craters.forEach(function (q) { var dist = n.distanceTo(q[0]); if (dist < q[1]) { var u = dist / q[1]; d -= q[2] * (1 - u * u) - (u > 0.75 ? q[2] * 0.6 * (u - 0.75) * 4 * (1 - u) * 4 : 0); } });
          v.copy(n).multiplyScalar(d); pos.setXYZ(i, v.x, v.y, v.z);
        }
        g.computeVertexNormals();
        var tex = loader.load('/assets/space/rocktex' + (j % 5 + 1) + '.jpg'); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
        var m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.035, roughness: 0.96, metalness: 0 }));
        m.scale.set(0.72, 0.44, 0.47); m.userData.ph = rnd() * 6.28;
        scene.add(m); meshes.push(m);
      });
      return {
        canvases: cv,
        size: function () { R.forEach(function (r) { r.setSize(W, H, false); }); cam.aspect = W / H; cam.fov = 2 * Math.atan((H / 2) / F) * 180 / Math.PI; cam.updateProjectionMatrix(); },
        place: function (j, p, t, spin) {
          var m = meshes[j], ph = m.userData.ph; m.position.set(p.x, p.y, p.z);
          m.rotation.set(0.25 + (still ? 0 : Math.sin(t / 7000 + ph) * 0.22), spin + (still ? 0 : Math.sin(t / 9000 + ph) * 0.25), still ? 0 : Math.sin(t / 11000 + ph) * 0.12);
        },
        render: function () {
          meshes.forEach(function (m) { m.visible = m.position.z < 0; }); R[0].render(scene, cam);
          meshes.forEach(function (m) { m.visible = m.position.z >= 0; }); R[1].render(scene, cam);
        }
      };
    }
    function fallback() { start(); }
    var test = document.createElement('canvas');
    var hasGL = !!(window.WebGLRenderingContext && (test.getContext('webgl') || test.getContext('experimental-webgl')));
    if (!hasGL) return fallback();
    var s = document.createElement('script'); s.src = '/assets/three.min.js?v=r149';
    s.onload = function () {
      try { gl = make3D(window.THREE); o.insertBefore(gl.canvases[0], o.firstChild.nextSibling); o.appendChild(gl.canvases[1]); o.classList.add('o3d'); }
      catch (e) { gl = null; }
      start();
    };
    s.onerror = fallback; document.head.appendChild(s);
  });

  // ---------- keep working offline after the first visit ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();
