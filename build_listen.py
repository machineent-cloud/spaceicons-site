# The page a Voice Jotter link opens: spaceicons.app/listen/?t=… (from a PDF someone shared).
# Plays one recording for as long as the link lasts (30 days). Hidden from search engines.
from partials import page

body = '''<style>
[hidden]{display:none!important}
.ls{min-height:calc(100vh - 70px);display:flex;align-items:center;justify-content:center;padding:40px 18px;background:#1C130D;color:#FAF7F3}
.ls-box{max-width:420px;width:100%;text-align:center}
.ls-play{width:92px;height:92px;border-radius:50%;background:#F5A524;border:0;margin:0 auto 24px;display:flex;align-items:center;justify-content:center;cursor:pointer}
.ls-play svg{width:34px;height:34px;fill:#231812}
.ls-k{font-size:12px;letter-spacing:1.6px;color:#F5A524;font-weight:800}
.ls h1{font-size:28px;margin:10px 0 6px;color:#fff}
.ls .by{color:#C7B6A3;font-size:15px}
.ls-bar{height:5px;background:#4A3A2D;border-radius:9px;margin:30px 0 8px;cursor:pointer}.ls-bar i{display:block;height:5px;width:0;background:#F5A524;border-radius:9px}
.ls-t{display:flex;justify-content:space-between;color:#8E7D6C;font-size:13px}
.ls .small{color:#8E7D6C;font-size:13px;margin-top:36px;line-height:1.6}.ls .small a{color:#F5A524}
.ls .gone h1{font-size:24px}.ls .gone p{color:#C7B6A3;line-height:1.5}
</style>
<main class="ls"><div class="ls-box">
<div id="wait" class="by">Loading…</div>
<div id="ok" hidden>
<button class="ls-play" id="play" aria-label="Play"><svg viewBox="0 0 24 24" id="ic"><path d="M8 5v14l11-7z"/></svg></button>
<div class="ls-k">VOICE JOTTER</div><h1 id="title"></h1><div class="by" id="by"></div>
<div class="ls-bar" id="bar"><i id="fill"></i></div><div class="ls-t"><span id="now">0:00</span><span id="len"></span></div>
<audio id="au" preload="metadata"></audio>
<p class="small"><span id="until"></span><br>Shared with <a href="/">SpaceIcons</a>, the app that remembers creative work.</p>
</div>
<div id="gone" class="gone" hidden><h1>This link has ended.</h1><p>Voice Jotter links last 30 days. Ask the person who sent it for a new one.</p><p class="small"><a href="/">About SpaceIcons</a></p></div>
</div></main>
<script>
(function () {
  var SB = 'https://zhxtuyuyptflzmigxoqg.supabase.co', KEY = 'sb_publishable_BQChRu_cmM4-9lLVIpIMgA_JPPDLQhA';
  var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function $(id) { return document.getElementById(id); }
  function t(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function gone() { $('wait').hidden = true; $('gone').hidden = false; }
  var tok = (location.search.match(/[?&]t=([a-f0-9]{16,64})/) || [])[1];
  if (!tok) return gone();
  fetch(SB + '/functions/v1/listen?t=' + tok, { headers: { apikey: KEY } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.url) return gone();
    $('title').textContent = d.title || 'Voice Jotter';
    $('by').textContent = [d.from ? 'From ' + d.from : '', d.piece, d.secs ? t(d.secs) : ''].filter(Boolean).join(' · ');
    var e = new Date(d.expires); if (!isNaN(e)) $('until').textContent = 'This link works until ' + e.getDate() + ' ' + M[e.getMonth()] + ' ' + e.getFullYear() + '.';
    var au = $('au'); au.src = d.url; $('len').textContent = d.secs ? t(d.secs) : '';
    $('wait').hidden = true; $('ok').hidden = false;
    var PLAY = 'M8 5v14l11-7z', PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';
    $('play').onclick = function () { if (au.paused) au.play(); else au.pause(); };
    au.onplay = function () { $('ic').firstChild.setAttribute('d', PAUSE); $('play').setAttribute('aria-label', 'Pause'); };
    au.onpause = au.onended = function () { $('ic').firstChild.setAttribute('d', PLAY); $('play').setAttribute('aria-label', 'Play'); };
    au.onloadedmetadata = function () { if (isFinite(au.duration)) $('len').textContent = t(au.duration); };
    au.ontimeupdate = function () { $('now').textContent = t(au.currentTime); if (au.duration) $('fill').style.width = (100 * au.currentTime / au.duration) + '%'; };
    $('bar').onclick = function (ev) { var r = this.getBoundingClientRect(); if (au.duration) au.currentTime = au.duration * (ev.clientX - r.left) / r.width; };
  }).catch(gone);
})();
</script>'''

html = page('A Voice Jotter recording · SpaceIcons', 'A Voice Jotter recording shared from SpaceIcons.', body)
html = html.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"', 1)
import os; os.makedirs('listen', exist_ok=True)
open('listen/index.html', 'w').write(html)
print('ok')
