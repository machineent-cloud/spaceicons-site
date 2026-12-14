from partials import page, orbit, tabs, SKY
ORB = tabs([('Mark your spot','Never lose your place','#features','pin'),('Get paid','Invoices in two taps','#features','pay'),('Cues on time','Kit packed, every time','#features','cue'),('Credits','Proof of your work','#features','star'),('Class plans','A whole term, planned','#features','plan')])
body = f'''
<section class="hero space">{SKY}<div class="wrap">
<div><div class="kicker">For every kind of creative</div>
<h1>Your creative work, remembered.</h1>
<p style="margin:14px 0 18px;color:#F7C46A;font-weight:700;font-size:clamp(19px,2.2vw,24px);letter-spacing:-.2px">Your next collaborator, found.</p>
<p class="lead">Plan it. Make it. Keep every step. SpaceIcons remembers exactly where you stopped, cues you before every session, and turns finished work into a record you can share.</p>
<div class="cta"><a class="btn" href="#beta">Join the beta →</a><a class="btn ghost" href="/app/">Open on your laptop</a><a class="btn ghost" href="/creatives-map/">The Creatives Map</a></div></div>
{ORB}
</div></section>

<section id="features"><div class="wrap">
<div class="sh"><div class="kicker" style="color:var(--amberInk)">What it does</div><h2>Built from twenty years in the studio.</h2>
<p>Every tool comes from real work: rehearsals, classes, school programmes, shows and getting paid for them.</p></div>
<div class="grid">
<div class="card"><div class="ic">⚑</div><h3>Mark your spot</h3><p>End a session by saving where you stopped and what comes next. It’s waiting for you at the start of the next one.</p></div>
<div class="card"><div class="ic">♪</div><h3>Cues, on time</h3><p>Reminders before, during and after every class or rehearsal: your kit list, sign in, sign out, and what to prepare.</p></div>
<div class="card"><div class="ic">✓</div><h3>Credits that count</h3><p>Finished work becomes your record. Work tracked in SpaceIcons as it happened carries a ✓, so people know it’s real.</p></div>
<div class="card"><div class="ic">₦</div><h3>Get paid</h3><p>Quotes, invoices and receipts in a few taps, and a clear view of money in from your craft and your hustle.</p></div>
<div class="card"><div class="ic">▦</div><h3>Plan classes and terms</h3><p>Curricula for 6 or 12 weeks, class plans, and termly reports for the schools you teach in.</p></div>
<div class="card"><div class="ic">◎</div><h3>Formations and music</h3><p>Lay out your dancers on stage, step through each count, and keep the music for every piece with it.</p></div>
</div></div></section>

<section class="alt"><div class="wrap two" style="align-items:center">
<div><div class="kicker" style="color:var(--amberInk)">Craft and hustle</div><h2>Your art, and everything that pays for it.</h2>
<p style="color:var(--muted)">Most creatives do more than one thing. SpaceIcons keeps your craft (choreography, music, theatre, visual art and more) and your hustle (the clothing line, the events, the side business) side by side, without mixing them up.</p></div>
<div class="card"><h3>Private by design</h3><p>Your journal, pieces, schedule and money are backed up privately to your account, so a lost phone never means lost work. Nobody else can see them. There are no ads, and we don’t sell your data. You choose what, if anything, goes on the Creatives Map.</p><p style="margin-top:12px"><a href="/privacy/">Read the privacy policy →</a></p></div>
</div></section>

<section><div class="wrap"><div class="dark"><div class="glow"></div>
<div style="position:relative;max-width:640px"><span class="pill"><i></i>Invite-only beta</span>
<h2 style="margin-top:14px">The Creatives Map.</h2>
<p>See the creatives, studios and classes around you, by neighbourhood. Show that you’re open to work, get enquiries that are strictly business, and find the dancer, musician or space you need.</p>
<p style="margin-top:22px"><a class="btn" href="/creatives-map/">How the map works →</a></p></div></div></div></section>

<section class="alt" id="beta"><div class="wrap two" style="align-items:center">
<div><div class="kicker" style="color:var(--amberInk)">Join the beta</div><h2>Android first, by invitation.</h2>
<p style="color:var(--muted)">SpaceIcons is in a closed beta on Android while we test it with creatives in Lagos. iPhone comes later.</p></div>
<div class="card"><ul class="list">
<li><span class="n">1</span><div><b>Ask for an invite</b><span>Email <a href="mailto:hello@spaceicons.app?subject=SpaceIcons%20beta">hello@spaceicons.app</a> with your name, your craft and where you’re based, or ask a member.</span></div></li>
<li><span class="n">2</span><div><b>Install the app</b><span>You’ll get a link to install the Android beta.</span></div></li>
<li><span class="n">3</span><div><b>Tell us what you think</b><span>The app is shaped by the people using it. Every bit of feedback is read.</span></div></li>
</ul></div>
</div></section>

<section><div class="wrap narrow" style="text-align:center">
<div class="kicker" style="color:var(--amberInk)">Who’s behind it</div>
<h2>Made in Lagos by a working creative.</h2>
<p style="color:var(--muted);margin-top:14px">SpaceIcons is built by Wale Johnson, a choreographer, dance educator and author with more than twenty years in the Nigerian dance industry. It started as the tool he wished he had, and grew into one for every creative.</p>
</div></section>
'''
open('index.html','w').write(page('SpaceIcons · Your creative work, remembered', 'SpaceIcons remembers where you stopped, cues you before every session, and turns finished work into a record. Dance-first, for every creative. Made in Lagos.', body))
