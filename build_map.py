from partials import page, orbit, SKY
import re, json
src = open('/home/claude/app/spaceicons/src/map/rules.js').read()
rules = re.findall(r"\['[^']*', '([^']*)', '((?:[^'\\]|\\.)*)'\]", src.replace("’", "’"))
rl = ''.join(f'<li><span class="n">{i+1}</span><div><b>{t}</b><span>{d}</span></div></li>' for i,(t,d) in enumerate(rules))
ORB = orbit([], [('amara','Amara · Dancer'),('leila','Leila · DJ'),('arjun','Arjun · Musician'),('tunde','Tunde · Choreographer'),('claire','Claire · Teacher'),('zainab','Zainab · Singer'),('rafael','Rafael · Photographer'),('minji','Min-ji · Actor')])
body = f'''
<section class="hero space">{SKY}<div class="wrap">
<div><div class="kicker">The Creatives Map · invite-only beta</div>
<h1>Find your people.</h1>
<p class="lead">Creatives, studios and classes around you, by neighbourhood. Be seen for your work, show when you’re open to it, and get enquiries that are strictly business.</p>
<div class="cta"><a class="btn" href="/creatives-map/explore/">Open the map →</a><a class="btn ghost" href="#join">How to join</a><a class="btn ghost" href="#agreement">The community agreement</a></div></div>
{ORB}
</div></section>

<section><div class="wrap">
<div class="sh"><h2>A map of creatives, worldwide.</h2><p>Start with the world, search any city or neighbourhood, and the map flies there to show who and what is around. Zoom out to go wider. People sit in their neighbourhood, never at a home address.</p></div>
<div class="mapwrap"><div class="wsearch"><form class="ws" id="ws"><input id="wq" placeholder="Search a city or area: Brixton, Accra, Yaba…" autocomplete="off" aria-label="Search a place"><button>Search</button></form><div id="wres" class="wres" hidden></div></div>
<span class="tag">Example data</span><button class="wbtn" id="wworld" type="button">World</button>
<div class="demo-map" role="application" aria-label="Example map of creatives around the world"></div>
<div class="wsheet"><b id="wsh">Creatives around the world</b><span id="wsp">Tap a beacon or search a place.</span><div id="wcards" class="wcards"></div></div></div>
<div class="maplegend"><span><i></i>Open to work</span><span><i class="s"></i>Studios and venues</span><span><i class="c"></i>Classes</span><span><i class="l"></i>Looking for</span><span>Inside the app, the map shows real members.</span></div>
</div></section>

<section class="alt"><div class="wrap">
<div class="sh"><h2>Strictly business, not another social app.</h2><p>No feed, no likes, no followers. The map is for being found, finding people and getting work done.</p></div>
<div class="grid">
<div class="card"><div class="ic">◉</div><h3>Be seen</h3><p>Your SpaceIcons profile, your studio, your classes and your credits, with ✓ for work tracked as it happened.</p></div>
<div class="card"><div class="ic">●</div><h3>Open to work</h3><p>Show whether you’re open to work, booked until a date, or not taking work. People can filter the map by it.</p></div>
<div class="card"><div class="ic">✉</div><h3>Enquiries, not chat</h3><p>A short, structured request: what it is, when, where, budget and a note. The reply is one of four set answers.</p></div>
<div class="card"><div class="ic">★</div><h3>Studios and classes</h3><p>Studios appear at their real address with a weekly timetable. Find a class near you in a few taps.</p></div>
<div class="card"><div class="ic">⌕</div><h3>Looking for</h3><p>Need four dancers for a video, a musician for a show, a space to rehearse? Post it. Posts close after 14 days.</p></div>
<div class="card"><div class="ic">⚑</div><h3>Report and block</h3><p>Every profile, studio, class and enquiry can be reported or blocked. Reports go straight to the team.</p></div>
</div></div></section>

<section class="alt"><div class="wrap two">
<div><h2>What members see, and what they don’t.</h2>
<p style="color:var(--muted)">Your profile on the map is your SpaceIcons profile. You choose what’s on it, and you can hide it or remove it any time.</p>
<div class="note" style="margin-top:18px">Your pin sits in your <b>neighbourhood</b>, never at your home address. Only studios and venues appear at an exact address.</div></div>
<div class="card"><h3>Shown</h3><p>Name and stage name, photo, craft and roles, your area, and whichever you switch on: about and genres, credits, contact details, studio and classes.</p>
<h3 style="margin-top:16px">Never shown</h3><p>Your Year, your money and invoices, your notes and journal, your schedule. Contact details you keep hidden are only shared with someone after you say yes to their enquiry.</p></div>
</div></section>

<section><div class="wrap two">
<div><h2>How an enquiry works.</h2><p style="color:var(--muted)">Built so it can’t turn into endless chat.</p></div>
<ul class="list">
<li><span class="n">1</span><div><b>Someone sends an enquiry</b><span>Hire for a job, book a class, collaborate or rent a studio. Date, area, budget and a short note. No links or phone numbers.</span></div></li>
<li><span class="n">2</span><div><b>You reply with a set answer</b><span>I’m available, let’s talk · Not available then · Send me more details (once) · Not for me.</span></div></li>
<li><span class="n">3</span><div><b>If you say yes, you talk directly</b><span>They see the contact details you chose, and the conversation moves to email or WhatsApp. Agree pay, credit and ownership before the work starts.</span></div></li>
</ul></div></section>

<section class="alt" id="agreement"><div class="wrap narrow">
<div class="sh"><div class="kicker" style="color:var(--amberInk)">The community agreement</div><h2>The map works because people trust each other.</h2><p>Everyone agrees to this before they come in. Breaking it can get you removed from the map.</p></div>
<ul class="list">{rl}</ul>
</div></section>

<section id="join"><div class="wrap two" style="align-items:center">
<div><h2>How to join.</h2><p style="color:var(--muted)">The map is invite-only while we test it, and it’s for adults: you need to be 18 or over.</p></div>
<ul class="list">
<li><span class="n">1</span><div><b>Get the app, sign in, and get an invite code</b><span>From a member, or email <a href="mailto:hello@spaceicons.app?subject=Creatives%20Map%20invite">hello@spaceicons.app</a>.</span></div></li>
<li><span class="n">2</span><div><b>Open the Creatives Map and enter your code</b><span>You’re already signed in with Google or your email, so there’s nothing else to set up.</span></div></li>
<li><span class="n">3</span><div><b>Agree to the community agreement</b><span>Then choose your area, your availability, and what’s on your profile.</span></div></li>
</ul></div></section>
'''
open('creatives-map/index.html','w').write(page('The Creatives Map · SpaceIcons', 'Find creatives, studios and classes around you in Lagos. Invite-only, strictly business, with a community agreement everyone signs.', body))
print(len(rules), 'rules')
