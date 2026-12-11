# The tester install page: spaceicons.app/install. Short enough to read on a phone, easy to share on WhatsApp.
# When a new test build is ready, put its download link in APK_URL and run this again.
from partials import page

APK_URL = 'https://expo.dev/accounts/jhawolfs-team/projects/spaceicons/builds/4ab76e8c-2cbc-4161-865e-a1d59eb1c67d'   # version 1.5.0 (11 Dec 2026). Replace with each new full build.

btn = (f'<p><a class="btn" href="{APK_URL}" style="display:inline-block;background:#F5A524;color:#231812;font-weight:700;padding:14px 22px;border-radius:14px;text-decoration:none">Download SpaceIcons for Android</a></p>'
       if APK_URL else '<div class="note"><b>The download link is on its way.</b> Wale will send it to you on WhatsApp. Open it on your Android phone, then follow the steps below.</div>')

body = f'''<main class="doc"><div class="wrap narrow">
<h1>Install SpaceIcons</h1><p class="upd">For beta testers · Android 7 or newer · about 5 minutes</p>
<p>SpaceIcons isn’t in the Play Store yet, so you install it straight from a link. Your phone will ask you a couple of times if you’re sure. That’s normal for apps from outside the Play Store, and you only do it once.</p>
{btn}

<h2>1. Download it</h2>
<ol>
<li>Open this page <b>on your Android phone</b> and tap the button above. It opens SpaceIcons’ download page on Expo, the service we build the app with.</li>
<li>Tap <b>Install</b> (or <b>Download</b>). If Chrome says the file might be harmful, tap <b>Download anyway</b>.</li>
<li>When it finishes, tap <b>Open</b>. You can also find it in your <b>Files</b> or <b>Downloads</b> app, named something like <i>spaceicons.apk</i>.</li>
</ol>

<h2>2. Allow the install</h2>
<p>Your phone will say it isn’t allowed to install apps from this source. Tap <b>Settings</b>, switch on <b>Allow from this source</b>, then go back and tap <b>Install</b>.</p>
<p>If you don’t see that message, switch it on yourself, for the app you downloaded with (Chrome or WhatsApp):</p>
<table>
<tr><th>Phone</th><th>Where to find it</th></tr>
<tr><td><b>Tecno, Infinix, itel</b></td><td>Settings → Security &amp; privacy (or Security) → Install unknown apps → Chrome → Allow</td></tr>
<tr><td><b>Samsung</b></td><td>Settings → Apps → ⋮ (top right) → Special access → Install unknown apps → Chrome → Allow</td></tr>
<tr><td><b>Xiaomi, Redmi, Poco</b></td><td>Settings → Apps → Manage apps → Chrome → Install unknown apps → Allow</td></tr>
<tr><td><b>Others</b></td><td>Search your Settings for <i>Install unknown apps</i></td></tr>
</table>
<div class="note"><b>Samsung phones with Auto Blocker:</b> if nothing happens when you tap Install, go to Settings → Security and privacy → <b>Auto Blocker</b> and switch it off, install SpaceIcons, then switch it back on.</div>

<h2>3. If Play Protect speaks up</h2>
<p>Google Play Protect may say it doesn’t recognise the app, because it’s new. Tap <b>More details</b> → <b>Install anyway</b>. If it offers to scan the app, you can let it; it won’t find anything.</p>

<h2>4. Open it and sign in</h2>
<ol>
<li>Open <b>SpaceIcons</b>. Watch the short opening, or tap to skip it.</li>
<li>Choose <b>Continue with email</b>, type your email, and enter the 6-digit code we send you. Check spam or promotions if it isn’t there after a minute. Use <b>Continue with Google</b> only if Wale has told you your Gmail is on the tester list.</li>
<li>Answer the three setup questions. You’re in.</li>
<li>Allow notifications when it asks, the first time you add something with a time. That’s how reminders reach you.</li>
</ol>

<h2>5. Keep reminders on time</h2>
<p>Many phones pause apps to save battery, which delays reminders. In SpaceIcons go to <b>Settings → Reminders → Not arriving on time?</b> and follow the two steps there. It takes a minute.</p>

<h2>Updates</h2>
<p>Small improvements arrive by themselves. If you’re told there’s a new one, close SpaceIcons completely and open it again (twice if needed). Every so often there’s a bigger update; you’ll get a new link for that and install it over the top, the same way. Your work stays.</p>

<h2>Tell us what you think</h2>
<p>Anything confusing, broken or missing is exactly what we want to hear, including small things. Send a screenshot or a voice note to Wale on WhatsApp, or email <a href="mailto:hello@spaceicons.app?subject=SpaceIcons%20beta%20feedback">hello@spaceicons.app</a>.</p>
<div class="note" style="margin-top:22px">How we handle your information: <a href="/privacy/">privacy policy</a>.</div>
</div></main>'''

html = page('Install SpaceIcons · Beta testers', 'How to install the SpaceIcons beta on your Android phone.', body)
html = html.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"', 1)
open('install/index.html', 'w').write(html)
print('ok')
