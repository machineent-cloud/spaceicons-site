# 404.html doubles as the web profile page: spaceicons.app/their-name.
# GitHub Pages sends every unknown address here; profile.js checks whether it's someone's profile.
from partials import page
body = '''<main id="profile" hidden></main>
<main id="lost" class="doc" hidden><div class="wrap narrow" style="text-align:center"><img src="/assets/mark-light.png" alt="" style="width:120px"><h1 style="margin-top:20px">Lost in space.</h1><p>That page doesn’t exist. <a href="/">Back to SpaceIcons</a></p></div></main>
<noscript><main class="doc"><div class="wrap narrow"><h1>Lost in space.</h1><p><a href="/">Back to SpaceIcons</a></p></div></main></noscript>
<script src="/assets/profile.js?v=VER" defer></script>'''
import re
ver = re.search(r'site\.css\?v=(\d+)', open('partials.py').read()).group(1)
html = page('SpaceIcons', 'A creative on SpaceIcons.', body.replace('VER', ver))
# the laptop version lives at /app; a link straight to one of its screens (spaceicons.app/app/diary) lands here first,
# so remember where it was going and open the app, which then goes there
APP = "<script>(function(){var p=location.pathname;if(p.indexOf('/app/')===0&&p.length>5){try{sessionStorage.setItem('si.goto',p.slice(4)+location.search)}catch(e){}location.replace('/app/')}})();</script>"
html = html.replace('<head>', '<head>' + APP, 1)
open('404.html', 'w').write(html)
print('404.html built')
