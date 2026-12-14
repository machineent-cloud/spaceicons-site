# The private Creatives Map on the website: spaceicons.app/creatives-map/explore (invite code needed).
# Not linked from the menu and hidden from search engines while the map is private.
from partials import page

MAPBOX_VER = '3.34.2'
body = f'''<link href="https://api.mapbox.com/mapbox-gl-js/v{MAPBOX_VER}/mapbox-gl.css" rel="stylesheet">
<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add('embed')</script>
<style>
/* inside the laptop app (spaceicons.app/app): just the map, no site header or footer */
.embed header.top,.embed footer{{display:none!important}}.embed #explore{{height:100vh}}.embed .ex-gate{{min-height:100vh}}
[hidden]{{display:none!important}}
.ex-gate{{min-height:calc(100vh - 70px);display:flex;align-items:center;justify-content:center;padding:40px 18px;background:radial-gradient(ellipse at 80% 10%,#2a1a3a55,transparent 50%),#04040A;position:relative;overflow:hidden}}
.ex-gate:before{{content:"";position:absolute;inset:0;background-image:radial-gradient(1px 1px at 12% 20%,#fff9,transparent),radial-gradient(1px 1px at 70% 12%,#fffa,transparent),radial-gradient(1.5px 1.5px at 85% 40%,#fff8,transparent),radial-gradient(1px 1px at 30% 60%,#fff6,transparent),radial-gradient(1px 1px at 55% 80%,#fff7,transparent),radial-gradient(1px 1px at 20% 88%,#fff5,transparent),radial-gradient(1.5px 1.5px at 90% 75%,#fff7,transparent),radial-gradient(1px 1px at 45% 30%,#fff5,transparent)}}
.ex-box{{position:relative;max-width:420px;width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:28px 24px;color:#F3ECE3;backdrop-filter:blur(6px)}}
.ex-box img{{width:56px;height:56px}}.ex-box h1{{font-size:28px;margin:14px 0 6px;color:#fff}}.ex-box p{{color:#C7B6A3;margin:0 0 18px;font-size:15.5px;line-height:1.5}}
.ex-box input{{width:100%;box-sizing:border-box;font-size:18px;letter-spacing:2px;text-transform:uppercase;padding:14px 16px;border-radius:14px;border:1.5px solid #4A3A2D;background:#1C130D;color:#fff;outline:none}}
.ex-box input:focus{{border-color:#F5A524}}.ex-box button{{margin-top:12px;width:100%;padding:14px;border:0;border-radius:14px;background:#F5A524;color:#231812;font-weight:700;font-size:16px;cursor:pointer}}
.ex-box .msg{{min-height:20px;color:#FF8A6B;font-size:14px;margin-top:10px}}.ex-box .small{{font-size:13px;color:#8E7D6C;margin:14px 0 0}}
#explore{{display:flex;height:calc(100vh - 70px);background:#04040A}}
.ex-side{{width:360px;flex:none;display:flex;flex-direction:column;background:#140E0A;border-right:1px solid #2C221A;color:#F3ECE3}}
.ex-head{{padding:16px 16px 10px}}.ex-head h2{{font-size:20px;margin:0;color:#fff}}.ex-head .mu{{color:#B5A797;font-size:13px}}
.ex-head input{{width:100%;box-sizing:border-box;margin-top:12px;padding:11px 14px;border-radius:12px;border:1px solid #3A2E24;background:#211913;color:#fff;font-size:15px;outline:none}}
.tabs2{{display:flex;gap:6px;margin-top:10px}}.tabs2 button{{flex:1;padding:8px 0;border-radius:10px;border:1px solid #3A2E24;background:transparent;color:#B5A797;font-weight:600;cursor:pointer}}.tabs2 button.on{{background:#F5A524;border-color:#F5A524;color:#231812}}
#list{{list-style:none;margin:0;padding:4px 8px 16px;overflow:auto;flex:1}}#list button{{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 8px;border:0;background:transparent;border-radius:12px;color:#F3ECE3;cursor:pointer}}#list button:hover{{background:#211913}}
#list b{{display:block;font-size:14.5px}}#list em{{display:block;font-style:normal;color:#B5A797;font-size:12.5px}}#list .empty{{color:#B5A797;padding:20px 10px;font-size:14px}}
.ex-foot{{padding:10px 16px;border-top:1px solid #2C221A;font-size:12.5px;color:#8E7D6C;display:flex;justify-content:space-between;gap:10px}}.ex-foot button{{background:none;border:0;color:#F5A524;cursor:pointer;font-weight:600}}
#map{{flex:1}}
.face{{display:inline-flex;border-radius:50%;border:2.5px solid;overflow:hidden;background:#2A1F18;flex:none;align-items:center;justify-content:center;box-sizing:border-box}}.face img{{width:100%;height:100%;object-fit:cover}}.face img.helm{{width:80%;height:80%;object-fit:contain}}
.pin{{border:0;background:none;padding:0;cursor:pointer;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}}
.dotc{{display:inline-block;width:14px;height:14px;border-radius:50%;background:#5FB3AA;border:2px solid #fff;flex:none}}.sq{{display:inline-flex;width:22px;height:22px;border-radius:6px;background:#F5A524;color:#231812;font-size:12px;align-items:center;justify-content:center;flex:none}}
.mapboxgl-popup-content{{background:#211913;color:#F3ECE3;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.5)}}.mapboxgl-popup-tip{{border-top-color:#211913!important;border-bottom-color:#211913!important}}.mapboxgl-popup-close-button{{color:#B5A797;font-size:18px;right:6px;top:4px}}
.excard{{display:flex;gap:12px;align-items:flex-start}}.excard .ct{{display:flex;flex-direction:column;gap:2px;min-width:0}}.card b{{font-size:16px;color:#fff}}.excard .aka{{font-size:12.5px;color:#B5A797}}.excard .cr{{color:#F7C46A;font-size:13px;font-weight:600}}.excard .mu{{color:#B5A797;font-size:12.5px}}.excard .small{{font-size:12px;margin-top:6px}}
.excard .av{{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#F3ECE3;margin-top:4px}}.excard .av i{{width:8px;height:8px;border-radius:50%}}.excard .go{{margin-top:8px;color:#F5A524;font-weight:700;font-size:14px;text-decoration:none}}
#toggle-list{{display:none}}.nomap{{color:#B5A797;padding:30px;text-align:center}}
@media (max-width:760px){{#explore{{flex-direction:column;position:relative}}.ex-side{{position:absolute;left:0;right:0;bottom:0;width:auto;max-height:22%;z-index:5;border-right:0;border-top:1px solid #2C221A;border-radius:18px 18px 0 0;transition:max-height .25s}}body.list-open .ex-side{{max-height:78%}}#map{{height:100%}}#toggle-list{{display:block;margin:0 auto 6px;width:44px;height:5px;border-radius:3px;background:#4A3A2D;border:0;cursor:pointer}}.ex-head{{padding-top:8px}}}}
</style>
<div id="gate" class="ex-gate"><form id="gate-form" class="ex-box" autocomplete="off">
<img src="/assets/mark.png" alt="">
<h1>The Creatives Map</h1>
<p>A private preview for invited members and testers. Enter the invite code you were given to see who’s on the map.</p>
<input id="gate-code" placeholder="SI-XXXX-XXXX" aria-label="Invite code" maxlength="40" spellcheck="false">
<button id="gate-go" type="submit">Open the map</button>
<div id="gate-msg" class="msg" role="status"></div>
<p class="small">Looking only. To join the map, edit your profile or reply to enquiries, use the SpaceIcons app.</p>
</form></div>
<div id="explore" hidden>
<aside class="ex-side"><button id="toggle-list" type="button" aria-label="Show the list"></button>
<div class="ex-head"><h2>Creatives Map</h2><div class="mu" id="count"></div>
<input id="q" type="search" placeholder="Search names, crafts, areas" aria-label="Search">
<div class="tabs2"><button type="button" data-t="people" class="on">Creatives</button><button type="button" data-t="classes">Classes</button><button type="button" data-t="places">Studios</button></div></div>
<ul id="list"></ul>
<div class="ex-foot"><span>Private preview · neighbourhoods only</span><button id="leave" type="button">Leave</button></div></aside>
<div id="map"></div>
</div>
<script src="https://api.mapbox.com/mapbox-gl-js/v{MAPBOX_VER}/mapbox-gl.js"></script>
<script src="/assets/explore.js?v=202612111200"></script>
'''
html = page('Creatives Map · SpaceIcons', 'A private preview of the SpaceIcons Creatives Map.', body)
html = html.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"', 1)
html = html.replace('<footer>', '<footer style="display:none">', 1)   # the map fills the screen
import os; os.makedirs('creatives-map/explore', exist_ok=True)
open('creatives-map/explore/index.html', 'w').write(html)
print('ok')
