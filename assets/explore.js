// The private Creatives Map on the website: spaceicons.app/creatives-map/explore
// Opens only with an invite code (the same codes as the app). The server checks the code and sends back what
// members already chose to show on the map, at neighbourhood level. Looking only: no contact details, no editing.
(function () {
  var SB = 'https://zhxtuyuyptflzmigxoqg.supabase.co', KEY = 'sb_publishable_BQChRu_cmM4-9lLVIpIMgA_JPPDLQhA';
  var MAPBOX = 'pk.eyJ1IjoibWFjaGluZWVudCIsImEiOiJjbXhjYnJwYnAxYThmMzVzZjBjMjJvaXUxIn0.n54m63EYobI9aQT-f0gLXw';
  var COLOUR = { dance: '#C8664A', music: '#2F8C84', theatre: '#6F75D8', film: '#5AA9DA', visual: '#A272B8', design: '#D46A93', writing: '#7F8FA3', making: '#94AD55', other: '#A69886' };
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AV = { open: ['Open to work', '#6BC995'], booked: ['Booked', '#F0B35A'], off: ['Not taking work', '#B5A797'] };
  var CODE_KEY = 'si.explore.code';

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeImg(u) { u = String(u || ''); return /^https:\/\//i.test(u) ? u : ''; }
  function rpc(fn, body) {
    return fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('net'); return r.json(); });
  }
  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // ---------- the code ----------
  var tries = 0;
  function open(code, quiet) {
    var btn = $('gate-go'), msg = $('gate-msg');
    if (!code) { msg.textContent = 'Enter your invite code.'; return; }
    if (tries >= 8) { msg.textContent = 'Too many tries. Wait a little and try again.'; return; }
    tries++; btn.disabled = true; btn.textContent = 'Checking…'; msg.textContent = '';
    rpc('map_preview', { invite_code: code }).then(function (d) {
      btn.disabled = false; btn.textContent = 'Open the map';
      if (!d) { store(CODE_KEY, null); if (!quiet) msg.textContent = 'That code doesn’t work. Check it, or ask the person who invited you.'; return; }
      store(CODE_KEY, code); try { start(d); } catch (e) { $('map').innerHTML = '<p class="nomap">The map couldn’t load. The list still works.</p>'; }
    }).catch(function () { btn.disabled = false; btn.textContent = 'Open the map'; msg.textContent = 'We couldn’t reach the map. Check your connection and try again.'; });
  }
  $('gate-form').addEventListener('submit', function (e) { e.preventDefault(); open($('gate-code').value.trim()); });
  var saved = read(CODE_KEY); if (saved) { $('gate-code').value = saved; open(saved, true); }
  $('leave').addEventListener('click', function () { store(CODE_KEY, null); location.reload(); });

  // ---------- the map ----------
  var map, markers = [], data, tab = 'people', query = '';
  function start(d) {
    data = d; $('gate').hidden = true; $('explore').hidden = false;
    $('count').textContent = d.profiles.length + (d.profiles.length === 1 ? ' creative' : ' creatives') + ' · ' + d.classes.length + (d.classes.length === 1 ? ' class' : ' classes') + ' · ' + d.places.length + (d.places.length === 1 ? ' studio' : ' studios');
    if (!window.mapboxgl) { $('map').innerHTML = '<p class="nomap">The map couldn’t load. The list still works.</p>'; draw(); return; }
    mapboxgl.accessToken = MAPBOX;
    var all = d.profiles.concat(d.places, d.classes).filter(function (x) { return x.lat != null; });
    var c = all.length ? all.reduce(function (a, x) { return [a[0] + x.lng / all.length, a[1] + x.lat / all.length]; }, [0, 0]) : [3.42, 6.5];
    map = new mapboxgl.Map({ container: 'map', style: 'mapbox://styles/mapbox/standard', center: c, zoom: all.length ? 10.5 : 9, attributionControl: true });
    map.on('style.load', function () { try { map.setConfigProperty('basemap', 'lightPreset', 'night'); map.setConfigProperty('basemap', 'showPointOfInterestLabels', false); } catch (e) { /* older style */ } });
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
    draw();
  }
  function lead(p) {
    var stageLead = p.stage_lead === null || p.stage_lead === undefined ? true : p.stage_lead;
    var main = stageLead || !p.full_name ? p.name : p.full_name, second = p.full_name && p.full_name !== p.name ? (stageLead ? p.full_name : 'aka ' + p.name) : '';
    return [main, second];
  }
  function what(p) { return p.headline || (p.crafts && p.crafts.length ? p.crafts.join(' · ') : p.craft) || 'Creative'; }
  function face(p, size) {
    var fam = COLOUR[p.fam] ? p.fam : 'other', img = safeImg(p.photo_url);
    return '<span class="face" style="width:' + size + 'px;height:' + size + 'px;border-color:' + COLOUR[fam] + '">' + (img ? '<img src="' + esc(img) + '" alt="">' : '<img class="helm" src="/assets/helmets/' + fam + '.png" alt="">') + '</span>';
  }
  function when(c) { return [(c.days || []).map(function (d) { return DAYS[d]; }).join(', '), c.start_time ? c.start_time + (c.end_time ? '–' + c.end_time : '') : ''].filter(Boolean).join(' · '); }
  function items() {
    var q = query.toLowerCase();
    var has = function (s) { return !q || String(s || '').toLowerCase().indexOf(q) >= 0; };
    if (tab === 'people') return data.profiles.filter(function (p) { return has(p.name) || has(p.full_name) || has(what(p)) || has(p.area) || has((p.genres || []).join(' ')); });
    if (tab === 'classes') return data.classes.filter(function (c) { return has(c.title) || has(c.genre) || has(c.area) || has(c.venue); });
    return data.places.filter(function (s) { return has(s.name) || has(s.area); });
  }
  // people in the same neighbourhood share a point: spread them in a small circle so each can be tapped
  function spread(list) {
    var groups = {};
    list.forEach(function (x, i) { var k = x.lat + ',' + x.lng; (groups[k] = groups[k] || []).push(i); });
    return list.map(function (x, i) {
      var g = groups[x.lat + ',' + x.lng]; if (g.length < 2) return [x.lng, x.lat];
      var j = g.indexOf(i), a = (2 * Math.PI * j) / g.length, r = 0.004 + 0.0008 * g.length;
      return [x.lng + r * Math.cos(a), x.lat + r * Math.sin(a) * 0.9];
    });
  }
  function card(x) {
    if (tab === 'people') {
      var n = lead(x), av = AV[x.availability] || AV.open;
      return '<div class="excard">' + face(x, 64) + '<div class="ct"><b>' + esc(n[0]) + '</b>' + (n[1] ? '<span class="aka">' + esc(n[1]) + '</span>' : '') +
        '<span class="cr">' + esc(what(x)) + '</span><span class="mu">' + esc([x.area, x.years].filter(Boolean).join(' · ')) + '</span>' +
        '<span class="av"><i style="background:' + av[1] + '"></i>' + av[0] + '</span>' +
        (x.slug ? '<a class="go" href="/' + esc(x.slug) + '" target="_blank" rel="noopener">View profile →</a>' : '<span class="mu small">Full profile in the SpaceIcons app</span>') + '</div></div>';
    }
    if (tab === 'classes') return '<div class="excard"><span class="dotc"></span><div class="ct"><b>' + esc(x.title) + '</b><span class="cr">' + esc([x.genre, x.level].filter(Boolean).join(' · ')) + '</span><span class="mu">' + esc(when(x)) + '</span><span class="mu">' + esc([x.venue, x.area].filter(Boolean).join(' · ')) + '</span>' + (x.price ? '<span class="cr">' + esc(x.price) + '</span>' : '') + '</div></div>';
    return '<div class="excard"><span class="sq">◆</span><div class="ct"><b>' + esc(x.name) + '</b><span class="cr">' + (x.kind === 'venue' ? 'Venue' : 'Studio') + '</span><span class="mu">' + esc(x.area) + '</span>' + (x.about ? '<span class="mu">' + esc(x.about) + '</span>' : '') + '</div></div>';
  }
  var popup;
  function show(x, pos) {
    if (!map) return;
    if (popup) popup.remove();
    popup = new mapboxgl.Popup({ offset: 24, maxWidth: '300px', closeButton: true }).setLngLat(pos).setHTML(card(x)).addTo(map);
    map.flyTo({ center: pos, zoom: Math.max(map.getZoom(), 12.5), speed: 0.8 });
  }
  function draw() {
    markers.forEach(function (m) { m.remove(); }); markers = [];
    var list = items(), pos = spread(list);
    if (map) list.forEach(function (x, i) {
      var el = document.createElement('button'); el.className = 'pin pin-' + tab; el.type = 'button';
      el.innerHTML = tab === 'people' ? face(x, 40) : tab === 'classes' ? '<span class="dotc"></span>' : '<span class="sq">◆</span>';
      el.setAttribute('aria-label', tab === 'people' ? lead(x)[0] : (x.title || x.name));
      el.addEventListener('click', function (e) { e.stopPropagation(); show(x, pos[i]); });
      markers.push(new mapboxgl.Marker({ element: el }).setLngLat(pos[i]).addTo(map));
    });
    var ul = $('list');
    ul.innerHTML = list.length ? list.map(function (x, i) {
      var t = tab === 'people' ? '<span class="li-face">' + face(x, 38) + '</span><span><b>' + esc(lead(x)[0]) + '</b><em>' + esc(what(x)) + (x.area ? ' · ' + esc(x.area) : '') + '</em></span>'
        : tab === 'classes' ? '<span class="dotc"></span><span><b>' + esc(x.title) + '</b><em>' + esc([when(x), x.area].filter(Boolean).join(' · ')) + '</em></span>'
        : '<span class="sq">◆</span><span><b>' + esc(x.name) + '</b><em>' + esc(x.area || '') + '</em></span>';
      return '<li><button type="button" data-i="' + i + '">' + t + '</button></li>';
    }).join('') : '<li class="empty">' + (query ? 'Nobody matches “' + esc(query) + '”.' : tab === 'people' ? 'No creatives on the map yet.' : tab === 'classes' ? 'No classes on the map yet.' : 'No studios on the map yet.') + '</li>';
    Array.prototype.forEach.call(ul.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-i'); show(list[i], pos[i]); document.body.classList.remove('list-open'); }); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.tabs2 button'), function (b) {
    b.addEventListener('click', function () { tab = b.getAttribute('data-t'); Array.prototype.forEach.call(document.querySelectorAll('.tabs2 button'), function (x) { x.classList.toggle('on', x === b); }); if (popup) popup.remove(); draw(); });
  });
  $('q').addEventListener('input', function (e) { query = e.target.value.trim(); draw(); });
  $('toggle-list').addEventListener('click', function () { document.body.classList.toggle('list-open'); });
})();
