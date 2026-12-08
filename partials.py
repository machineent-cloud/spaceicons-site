HEAD = '''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<link rel="icon" href="/assets/favicon.png"><link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#1C130D"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://spaceicons.app/assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=202612081200"><script src="/assets/space.js?v=202612081200" defer></script></head><body>
<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/assets/mark-light.png" alt=""><span class="wm">SpaceIcons</span></a>
<nav class="nav"><a href="/creatives-map/">Creatives Map</a><a class="hide" href="/privacy/">Privacy</a><a class="hide2" href="/#beta">Join the beta</a></nav></div></header>'''
FOOT = '''<footer><div class="wrap">
<div><a class="brand" href="/"><img src="/assets/mark.png" alt="" style="width:30px;height:30px"><span class="wm" style="font-size:19px">SpaceIcons</span></a>
<p style="margin:10px 0 0;max-width:340px">Your creative work, remembered. Made in Lagos. In beta.</p></div>
<div class="links"><a href="/creatives-map/">The Creatives Map</a><a href="/privacy/">Privacy policy</a><a href="/terms/">Terms of use</a><a href="/delete-account/">Delete your account</a><a href="mailto:hello@spaceicons.app">hello@spaceicons.app</a></div>
<div style="width:100%;font-size:13px">© 2026 Wale Johnson. All rights reserved.</div>
</div></footer></body></html>'''
def page(title, desc, body): return HEAD.format(title=title, desc=desc) + body + FOOT

ICONS = {
 'pin':'<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
 'pay':'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
 'cue':'<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/>',
 'star':'<path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
 'plan':'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 'mail':'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 'studio':'<path d="M4 20V9l8-5 8 5v11"/><path d="M9.5 20v-6h5v6"/>',
 'look':'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 'open':'<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.5 2.4 2.4 4.6-5"/>',
}
def ico(k): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICONS[k]}</svg>'
def tabs(items):
    t = ''
    for n, (front, back, href, icon) in enumerate(items):
        t += (f'<a class="tab" href="{href}"><span class="tcard">'
              f'<span class="f"><span class="ic">{ico(icon)}</span><span><span class="n">{n+1:02d}</span><span class="t">{front}</span></span></span>'
              f'<span class="b"><span class="t">{back}</span><span class="go">→</span></span></span></a>')
    return (f'<div class="orbit tabs"><div class="track" aria-hidden="true"></div>'
            f'<div class="core"><img src="/assets/mark.png" alt="The SpaceIcons helmet"><span class="sheen"></span></div>{t}</div>')
def orbit(rocks, people):
    pp = ''.join(f'<span class="person" aria-hidden="true"><img src="/assets/space/{key}.webp" alt=""><em>{label}</em></span>' for key, label in people)
    return (f'<div class="orbit faces"><div class="track" aria-hidden="true"></div>'
            f'<div class="core"><img src="/assets/mark.png" alt="The SpaceIcons helmet"><span class="sheen"></span></div>{pp}</div>')
SKY = '<canvas class="stars" aria-hidden="true"></canvas><div class="galaxy" aria-hidden="true"></div>'
