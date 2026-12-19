// Web profiles: spaceicons.app/their-name. GitHub Pages sends any unknown address to 404.html,
// so this reads the address, asks the database for that profile (only if its owner turned it on), and draws it.
(function () {
  var SB = 'https://zhxtuyuyptflzmigxoqg.supabase.co', KEY = 'sb_publishable_BQChRu_cmM4-9lLVIpIMgA_JPPDLQhA';
  var handle = decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, '').toLowerCase();
  var lost = document.getElementById('lost'), root = document.getElementById('profile');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(handle) || handle.length < 3 || handle.length > 40) { lost.hidden = false; return; }

  var WORDS = { dance: ['Pieces', 'Styles'], music: ['Works', 'Genres'], theatre: ['Productions', 'Specialities'], film: ['Projects', 'Specialities'], visual: ['Works', 'Mediums'], design: ['Collections', 'Specialities'], writing: ['Works', 'Genres'], making: ['Projects', 'Specialities'], other: ['Projects', 'Specialities'] };
  var COLOUR = { dance: '#C8664A', music: '#2F8C84', theatre: '#6F75D8', film: '#5AA9DA', visual: '#A272B8', design: '#D46A93', writing: '#7F8FA3', making: '#94AD55', other: '#A69886' };
  var KINDS = [['hire', 'Hire for a job'], ['class', 'Book a class'], ['collab', 'Collaborate'], ['studio', 'Rent a studio']];
  var BUDGETS = ['Under ₦50k', '₦50k–150k', '₦150k–500k', '₦500k+', 'Let’s discuss'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // everything a person typed is escaped; links must be web links
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { u = String(u || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { var x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function kindOf(u) { var h = host(u); if (/youtube|youtu\.be|vimeo|tiktok/.test(h)) return '▶ Video'; if (/instagram/.test(h)) return 'Instagram'; if (/drive\.google|dropbox|onedrive/.test(h)) return 'Files'; if (/spotify|audiomack|soundcloud|apple\.com|boomplay/.test(h)) return '♪ Listen'; return '↗ Link'; }
  function rpc(fn, body) { return fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('net'); return r.json(); }); }

  rpc('public_profile', { handle: handle }).then(function (p) {
    if (!p) { lost.hidden = false; return; }
    draw(p);
  }).catch(function () { lost.hidden = false; lost.querySelector('p').innerHTML = 'We couldn’t load this page. Check your connection and try again. <a href="/">Back to SpaceIcons</a>'; });

  function draw(p) {
    var fam = COLOUR[p.fam] ? p.fam : 'other', W = WORDS[fam], col = COLOUR[fam];
    var stageLead = p.stage_lead === null || p.stage_lead === undefined ? true : p.stage_lead;
    var second = p.full_name ? (stageLead ? p.full_name : 'aka ' + p.full_name) : '';
    var av = p.availability || 'open';
    var avText = av === 'booked' && p.booked_until ? 'Booked until ' + fmt(p.booked_until) : av === 'off' ? 'Not taking work' : 'Open to work';
    document.title = p.name + (p.headline ? ' · ' + p.headline : '') + ' · SpaceIcons';
    var md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', (p.headline || p.craft || 'Creative') + (p.area ? ' in ' + p.area : '') + '. On SpaceIcons.');

    var photo = p.photo_url && safeUrl(p.photo_url) ? '<img class="pf-photo" src="' + esc(safeUrl(p.photo_url)) + '" alt="">' : '<span class="pf-photo helm"><img src="/assets/helmets/' + fam + '.png" alt=""></span>';
    var contacts = '';
    if (p.instagram) contacts += '<a class="btn ghost sm" href="https://instagram.com/' + encodeURIComponent(p.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
    if (p.email) contacts += '<a class="btn ghost sm" href="mailto:' + esc(p.email) + '">Email</a>';

    var h = '<section class="pf-hero"><div class="wrap narrow">'
      + '<div class="pf-who"><span class="pf-ring" style="border-color:' + col + '">' + photo + '</span><div>'
      + '<h1>' + esc(p.name) + '</h1>' + (second ? '<div class="pf-second">' + esc(second) + '</div>' : '')
      + (p.headline ? '<div class="pf-head">' + esc(p.headline) + '</div>' : '')
      + '<div class="pf-place">' + esc([p.area, p.years].filter(Boolean).join(' · ')) + '</div></div></div>'
      + '<div class="pf-av ' + av + '"><i></i>' + esc(avText) + '</div>'
      + '<div class="pf-btns">' + (av !== 'off' ? '<a class="btn" href="#enquire">Send an enquiry</a>' : '') + contacts + '</div>'
      + '</div></section><div class="wrap narrow pf-body">';

    var best = (p.best_work || []).filter(function (b) { return b && b.t && safeUrl(b.l); });
    if (best.length) {
      h += '<h3 class="pf-eb">Best work</h3><div class="pf-best n' + best.length + '">' + best.map(function (b, i) {
        var img = b.i && safeUrl(b.i);
        return '<a class="pf-tile' + (i === 0 ? ' big' : '') + '" href="' + esc(safeUrl(b.l)) + '" target="_blank" rel="noopener nofollow" style="background-color:' + col + (img ? ';background-image:url(' + esc(img) + ')' : '') + '">'
          + '<span class="k">' + esc(kindOf(safeUrl(b.l))) + '</span><span class="t">' + esc(b.t) + '</span>'
          + ((b.w || b.y) ? '<span class="s">' + esc([b.w, b.y].filter(Boolean).join(' · ')) + '</span>' : '') + '</a>';
      }).join('') + '</div>';
    }
    var st = p.stats || {}, credits = p.credits || [];
    var stats = [[st.works, W[0]], [st.classes, 'Classes taught ✓'], [credits.length, 'Credits'], [st.schools, st.schools === 1 ? 'School' : 'Schools']].filter(function (x) { return x[0] > 0; }).slice(0, 3);
    if (stats.length) h += '<div class="pf-stats">' + stats.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';

    if (credits.length) {
      h += '<h3 class="pf-eb">Credits</h3><p class="pf-note">✓ means the work was tracked in SpaceIcons as it happened.</p><ul class="pf-credits">' + credits.map(function (c, i) {
        return '<li' + (i >= 8 ? ' class="more" hidden' : '') + '><b>' + esc(c.t) + (c.ok ? ' <em>✓</em>' : '') + '</b><span>' + esc([c.r, c.o, c.c, c.y].filter(Boolean).join(' · ')) + '</span></li>';
      }).join('') + '</ul>' + (credits.length > 8 ? '<button class="pf-all" type="button">Show all ' + credits.length + '</button>' : '');
    }
    if (p.bio) h += '<h3 class="pf-eb">About</h3><p class="pf-bio">' + esc(p.bio) + '</p>';
    if ((p.genres || []).length) h += '<h3 class="pf-eb">' + W[1] + '</h3><div class="pf-tags">' + p.genres.map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') + '</div>';
    if ((p.worked_with || []).length) h += '<h3 class="pf-eb">Worked with</h3><div class="pf-tags">' + p.worked_with.map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') + '</div>';
    if ((p.ventures || []).length) h += '<h3 class="pf-eb">Also does</h3><ul class="pf-credits">' + p.ventures.map(function (v) { return '<li><b>' + (v.book ? '<i>' + esc(v.t) + '</i>' : esc(v.t)) + '</b><span>' + esc([v.k, v.r].filter(Boolean).join(' · ')) + '</span></li>'; }).join('') + '</ul>';
    if ((p.classes || []).length) h += '<h3 class="pf-eb">Classes</h3><ul class="pf-credits">' + p.classes.map(function (c) {
      var days = (c.days || []).slice().sort(function (a, b) { return ((a + 6) % 7) - ((b + 6) % 7); }).map(function (d) { return DAYS[d]; }).join(', ');
      return '<li><b>' + esc(c.title) + '</b><span>' + esc([days, c.start_time ? c.start_time + (c.end_time ? '–' + c.end_time : '') : '', c.venue || c.area, c.price].filter(Boolean).join(' · ')) + '</span></li>';
    }).join('') + '</ul>';
    var links = (p.links || []).map(safeUrl).filter(Boolean);
    if (links.length) h += '<h3 class="pf-eb">Links</h3><div class="pf-links">' + links.map(function (l) { return '<a href="' + esc(l) + '" target="_blank" rel="noopener nofollow">' + esc(host(l)) + '</a>'; }).join('') + '</div>';

    if (av !== 'off') {
      h += '<form id="enquire" class="pf-form card" novalidate><h2>Send ' + esc(p.name.split(' ')[0]) + ' an enquiry</h2>'
        + '<p class="pf-note">It goes straight to their SpaceIcons inbox. They reply to your email if it’s a fit. Your details are only shared with them.</p>'
        + '<label>What is it?<select name="what">' + KINDS.map(function (k) { return '<option value="' + k[0] + '">' + k[1] + '</option>'; }).join('') + '</select></label>'
        + '<label>In a few words<input name="about" maxlength="80" required placeholder="e.g. Choreography for a wedding entrance"></label>'
        + '<div class="two"><label>When <small>optional</small><input name="when" maxlength="40" placeholder="e.g. March 2027"></label>'
        + '<label>Budget <small>optional</small><select name="budget"><option value="">Choose</option>' + BUDGETS.map(function (b) { return '<option>' + esc(b) + '</option>'; }).join('') + '</select></label></div>'
        + '<label>Anything else <small>optional</small><textarea name="message" maxlength="500" rows="4"></textarea></label>'
        + '<div class="two"><label>Your name<input name="name" maxlength="60" required autocomplete="name"></label>'
        + '<label>Your email<input name="email" type="email" maxlength="120" required autocomplete="email"></label></div>'
        + '<label class="trap" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>'
        + '<p class="pf-msg" role="status"></p><button class="btn dark" type="submit">Send enquiry</button>'
        + '<p class="pf-note">Never pay anyone to get work. SpaceIcons will never ask you for money.</p></form>';
    }
    h += '<div class="pf-made"><img src="/assets/mark-light.png" alt=""><span>This profile is kept on <a href="/">SpaceIcons</a>, the app that remembers creative work.</span></div></div>';
    root.innerHTML = h; root.hidden = false;

    var all = root.querySelector('.pf-all');
    if (all) all.onclick = function () { root.querySelectorAll('.pf-credits .more').forEach(function (li) { li.hidden = false; }); all.remove(); };
    var f = root.querySelector('#enquire');
    if (f) f.onsubmit = function (e) {
      e.preventDefault(); var v = function (n) { return (f.elements[n].value || '').trim(); }, msg = f.querySelector('.pf-msg'), b = f.querySelector('button');
      msg.className = 'pf-msg';
      if (v('about').length < 2) return say('Say in a few words what it’s about.');
      if (v('name').length < 2) return say('Add your name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return say('Check your email address.');
      b.disabled = true; b.textContent = 'Sending…';
      rpc('web_enquire', { handle: handle, from_name: v('name'), from_email: v('email'), what: v('what'), about: v('about'), when_txt: v('when'), budget_txt: v('budget'), message: v('message'), trap: v('website') })
        .then(function (r) {
          if (r && r.ok) { f.innerHTML = '<h2>Sent.</h2><p>' + esc(p.name.split(' ')[0]) + ' will see it in SpaceIcons. If it’s a fit, they’ll reply to ' + esc(v('email')) + '.</p>'; f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
          else { say((r && r.msg) || 'That didn’t send. Try again.'); b.disabled = false; b.textContent = 'Send enquiry'; }
        }).catch(function () { say('That didn’t send. Check your connection and try again.'); b.disabled = false; b.textContent = 'Send enquiry'; });
      function say(t) { msg.textContent = t; msg.className = 'pf-msg bad'; return false; }
    };
  }
  function fmt(d) { var x = new Date(d + 'T12:00'); return x.getDate() + ' ' + MON[x.getMonth()] + ' ' + x.getFullYear(); }
})();
