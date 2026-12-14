from partials import page
UPD = '<p class="upd">Last updated: 14 December 2026 · Beta</p>'

privacy = f'''<main class="doc"><div class="wrap narrow">
<h1>Privacy policy</h1>{UPD}
<p>SpaceIcons is an app that helps creatives keep track of their work, and the Creatives Map is an optional, invite-only part of it where creatives can find each other. This policy explains what information is involved, where it goes, and your rights. It’s written to be read, not skimmed past.</p>
<div class="toc"><b>In short</b><ul>
<li>Your journal, pieces, schedule, notes and money live <b>on your phone</b> and are backed up privately to your account. Videos, photos and Voice Jotter recordings are never uploaded.</li>
<li>We send a few <b>emails about your own work</b> (your week, your month, new enquiries, unpaid invoices). You can turn any of them off in <i>Settings → Emails</i>.</li>
<li>Only if you join the <b>Creatives Map</b> do we store information online: your email, the profile you choose to show, your studios, classes, posts and enquiries.</li>
<li>No ads. We don’t sell or rent your information, and we don’t use it for advertising.</li>
<li>You can see, change, hide or delete your information. See <a href="/delete-account/">Delete your account</a>.</li></ul></div>

<h2>1. Who we are</h2>
<p>SpaceIcons is run by Wale Johnson, Lagos, Nigeria (“we”, “us”). We are the data controller for the information described here. Contact: <a href="mailto:hello@spaceicons.app">hello@spaceicons.app</a>.</p>

<h2>2. Information that stays on your phone</h2>
<p>Most of SpaceIcons works without an account and without sending anything to us. These are stored only on your device: your profile in the app, pieces and projects, journal entries and “mark your spot” notes, schedule and classes, curricula and class plans, formations and music details, quotes, invoices, receipts and money records, school programme details, and links to photos and videos on your phone.</p>
<p>We can’t see this information. If you delete the app, or use <i>Settings → Delete all my data</i>, it’s gone. If you don’t sign in, there is no online copy.</p>
<h3>Backup</h3>
<p>Everyone signs in to SpaceIcons with Google or an email code. SpaceIcons then backs up the information above to your account so you can bring it back on a new phone: your records, settings and profile, but not your videos, photos or Voice Jotter recordings (their notes and links are included). Backups are stored privately and encrypted by our hosting provider, Supabase. Only you can reach your backup through the app; no other user, including other Creatives Map members, can see it. We don’t read, analyse or share backups. As the operator, we could technically access stored files, and would only do so if you ask us to help, or if the law requires it. You can switch automatic backup off, or delete your backup, in <i>Settings → Backup</i>; deleting your account deletes it too.</p>
<p>If you switch on <i>Sync across devices</i> (in testing, for some accounts), each item you change is also saved to your account as it happens, so it appears on your other devices. It is stored privately in the same way as your backup, only you can reach it, and deleting everything from <i>Settings → Your data → Everywhere</i> deletes it too.</p>
<h3>Emails, and the summary they’re made from</h3>
<p>So we can email you about your own work, your phone keeps a small summary next to your backup: the next five weeks of your work schedule (titles, times and places, and the weather forecast for them), any unpaid invoices (who, the invoice number, the amount and the due date), how many classes and rehearsals you did last month and what you finished, your first name, your time zone and which emails you want. Personal reminders are never included. Our server reads this summary to send the emails you’ve chosen to the email address you sign in with, and keeps a record of which emails it sent so you don’t get the same one twice. When someone sends you an enquiry, we email you its title and type, never the sender’s contact details. Turn emails off in <i>Settings → Emails</i> and the summary is deleted.</p>
<h3>Feedback you send us</h3>
<p>If you use <i>Settings → Send feedback</i>, we receive what you write, the type you picked, a screenshot if you choose to add one, the name of the screen you came from, the app version and your phone’s make and model, linked to your account so we can follow up. Screenshots are stored privately; only we can see them. Nothing else from your work is sent. We email each piece of feedback to ourselves so we can read it. If you shake your phone while SpaceIcons is open, it opens this same feedback page with a picture of your screen already attached; nothing is sent unless you press Send, and you can remove the picture or turn shaking off in Settings.</p>
<h3>Crash reports</h3>
<p>If the app crashes or hits an error, it sends a short technical report to Sentry, the service we use to find and fix problems: what went wrong and where in the app’s code, the app version, and your phone’s make, model and Android version. It contains nothing from your work (no notes, titles, names or emails) and no record of what you tapped. Crash reports are kept for up to 90 days.</p>
<h3>Weather</h3>
<p>If you add where you’re based, your phone asks our weather provider for the weather around your neighbourhood, using its rough position (to about a kilometre), to show it on Today and to warn you in reminders when rain is likely. This shares that rough position and your IP address with the provider. We don’t store your weather requests.</p>

<h2>3. Information we hold if you join the Creatives Map</h2>
<table><tr><th>What</th><th>Why</th></tr>
<tr><td><b>Account</b>: your email address and a sign-in identifier; the invite code you used; when you joined; when you agreed to the community agreement</td><td>To sign you in (by a code sent to your email, or with Google), keep the map invite-only, and show that you accepted the rules</td></tr>
<tr><td><b>Google sign-in</b> (only if you choose it): your name, email address and Google account identifier, received from Google</td><td>Only to sign you in and keep your account. We don’t get your Google password, contacts, files or anything else from your Google account, and we don’t post anything to it</td></tr>
<tr><td><b>Your map profile</b>: name and stage name, photo, headline, what you do, styles, years of experience, bio, links, best work (titles, links and any pictures you add), “also does” items, credits and the organisations in them, and counts of your tracked work (such as classes taught), as you choose to show them; your neighbourhood and its approximate location</td><td>To show your profile to other members. You choose what’s shown, and can hide your profile at any time</td></tr>
<tr><td><b>Contact details</b>: the email, Instagram and WhatsApp you add for work</td><td>Shown on your profile if you choose. If you hide them, they are stored privately and shared only with someone after you say yes to their enquiry</td></tr>
<tr><td><b>Availability</b>: open to work, booked until a date, or not taking work</td><td>To show on your profile and let members filter the map</td></tr>
<tr><td><b>Studios and classes</b> you put on the map, including a studio’s address and exact location</td><td>So people can find them. If you use “I’m at the studio now”, your phone’s location is used once to place the studio’s pin; we don’t track your location</td></tr>
<tr><td><b>Looking for posts</b></td><td>To show them to members until they close</td></tr>
<tr><td><b>Enquiries</b> you send and receive: type, title, date, area, budget band, notes, replies and their times</td><td>To deliver enquiries and replies between members</td></tr>
<tr><td><b>Web profile</b> (only if you turn it on): a public page at spaceicons.app/your-name showing your name, photo, what you do, neighbourhood, best work, credits, about and classes, and your email or Instagram only if you chose to show contact details. Never your WhatsApp, Year, money or notes</td><td>So people without the app, such as someone who wants to hire you, can see your work and contact you. Anyone with the link can see it. Turn it off at any time and the page stops showing</td></tr>
<tr><td><b>Enquiries from your web profile</b>: the sender’s name, email address, what it’s about, when, budget and message</td><td>To deliver the enquiry to you. The sender’s details are shown only to you, so you can reply by email</td></tr>
<tr><td><b>Reports</b> you make, and any reports about you</td><td>To keep the map safe and enforce the community agreement</td></tr>
</table>
<p>People you block are remembered on your phone only.</p>

<h2>4. Who else processes information</h2>
<p>We use a small number of service providers, who act on our instructions:</p>
<ul>
<li><b>Supabase</b>: hosts your account, backup and email summary, the Creatives Map database and profile photos, on servers in Europe.</li>
<li><b>Resend</b>: sends the sign-in code emails and the emails described above, from servers in Ireland.</li>
<li><b>WeatherAPI.com</b> (and <b>Open-Meteo</b> as a back-up): provide the weather forecast for your neighbourhood.</li>
<li><b>Mapbox</b>: provides the Creatives Map’s map images. Your phone downloads them directly, which shares your IP address with Mapbox.</li>
<li><b>Expo</b>: delivers app updates. Your phone contacts Expo’s servers to check for updates, which shares technical details such as the app version and your IP address.</li>
<li><b>OpenStreetMap</b>: provides map images when Mapbox isn’t available, and helps find places when you search for an area. This shares your IP address and what you search for with OpenStreetMap’s servers.</li>
</ul>
<p>Some of these providers are outside Nigeria. We choose providers that protect personal data to a standard comparable to Nigerian law, and transfer only what’s needed to run the service.</p>
<p>Other members see your map profile, studios, classes and posts as described above. We don’t share your information with anyone else unless the law requires it, or to protect someone’s safety.</p>

<h2>5. Our legal reasons</h2>
<p>Under the Nigeria Data Protection Act 2023, we rely on: your <b>consent</b> (joining the map and choosing what to show, which you can withdraw at any time); providing the <b>service you asked for</b> (signing you in, delivering enquiries); and our <b>legitimate interests</b> in keeping the map safe and secure (handling reports, preventing misuse).</p>

<h2>6. How long we keep it</h2>
<ul>
<li>Your map profile, studios and classes: until you remove them or delete your account.</li>
<li>Your email summary: replaced each time your phone updates it, and deleted when you turn emails off or delete your account. Our record of emails sent: 90 days.</li>
<li>Looking for posts stop showing when they close (after up to 31 days). Enquiries close after 14 days without an answer.</li>
<li>We delete closed posts and enquiries that are more than 12 months old.</li>
<li>Feedback and its screenshots: up to 24 months, or until you ask us to delete it.</li>
<li>Reports: for as long as needed to deal with them and keep the map safe, and no longer than 24 months after the matter is closed.</li>
<li>When you delete your account, we delete your information within 30 days, except where the law requires us to keep something.</li>
</ul>

<h2>7. Your rights</h2>
<p>You have the right to: be told how your information is used (this page); see a copy of it; correct it; delete it; withdraw consent; object to how we use it; and receive it in a portable form. Most of this you can do in the app (<i>Me → Edit profile</i> and <i>Map settings</i>). For anything else, email <a href="mailto:hello@spaceicons.app">hello@spaceicons.app</a> from the email you signed in with. We’ll reply within 30 days.</p>
<p>If you’re not happy with how we’ve handled your information, you can complain to the Nigeria Data Protection Commission (NDPC).</p>

<h2>8. Ages</h2>
<p>SpaceIcons is for people aged 13 and over. The Creatives Map is for adults only: you must be 18 or over to join it. Because the app without the map keeps everything on your phone, we don’t collect information about users under 18. If we learn that someone under 18 has joined the map, we will remove their account.</p>

<h2>9. Security</h2>
<p>Information on the map is protected by access rules in the database, so members can only change their own information and only see what’s meant to be shown. Sign-in uses one-time codes, and connections are encrypted. No system is perfect: if a breach affected your information, we would tell you and the NDPC as the law requires.</p>

<h2>10. Changes</h2>
<p>SpaceIcons is in beta and will change. When this policy changes in a way that matters, we’ll update the date at the top and tell you in the app.</p>
</div></main>'''

terms = f'''<main class="doc"><div class="wrap narrow">
<h1>Terms of use</h1>{UPD}
<p>These terms are the agreement between you and Wale Johnson, who runs SpaceIcons (“we”). By using SpaceIcons you agree to them. If you don’t agree, please don’t use the app.</p>
<h2>1. The beta</h2>
<p>SpaceIcons is in beta. Features will change, things may break, and the service may be paused or stopped. Please keep your own copies of anything important, such as invoices you send to clients.</p>
<h2>2. Who can use it</h2>
<p>You must be 13 or over to use SpaceIcons, and 18 or over to join the Creatives Map. You must give accurate information when you join the map, and keep your sign-in email secure.</p>
<h2>3. Your work and your content</h2>
<p>Everything you create or add stays yours. By putting content on the Creatives Map (your profile, photo, credits, studios, classes and posts), you give us permission to store it and show it to other members for as long as it’s on the map. You can remove it at any time. You’re responsible for having the right to share what you post, and for it being true.</p>
<h2>4. The community agreement</h2>
<p>The <a href="/creatives-map/#agreement">community agreement</a> is part of these terms. We may remove content, suspend or remove anyone from the map who breaks it, or who puts others at risk, without notice.</p>
<h2>5. Work between members</h2>
<p>The Creatives Map helps people find each other. We’re not an agent, employer or party to any deal made between members, and we don’t handle payments between them. Before work starts, agree the pay, credit and who owns what, ideally in writing. Meet new people in public or at known studios, and use your judgement.</p>
<h2>6. Things you mustn’t do</h2>
<ul><li>Impersonate anyone, or create more than one profile.</li><li>Harass, threaten, scam or spam anyone.</li><li>Collect other members’ information for purposes unrelated to creative work, or share it without permission.</li><li>Post anything illegal, or anything involving children on the map.</li><li>Try to break, overload or get around the app’s security.</li></ul>
<h2>7. Responsibility</h2>
<p>We provide SpaceIcons as it is, and we can’t promise it will always work or be free of mistakes. As far as the law allows, we aren’t responsible for losses caused by using the app, by other members, or by deals between members. Nothing in these terms limits rights you have that the law doesn’t allow us to limit.</p>
<h2>8. Ending</h2>
<p>You can stop using SpaceIcons and delete your account at any time: see <a href="/delete-account/">Delete your account</a>. We may end or suspend access if these terms are broken.</p>
<h2>9. Law</h2>
<p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
<h2>10. Changes and contact</h2>
<p>We may update these terms; we’ll change the date above and tell you in the app when it matters. Questions: <a href="mailto:hello@spaceicons.app">hello@spaceicons.app</a>.</p>
</div></main>'''

delete = f'''<main class="doc"><div class="wrap narrow">
<h1>Delete your account</h1>{UPD}
<p>You can remove your information from SpaceIcons at any time. There are three levels, from lightest to complete.</p>
<h2>1. Hide yourself from the map</h2>
<p>In the app: <i>Creatives Map → Map settings</i> (the sliders icon) → switch off <b>Show me on the map</b>. Your profile, studio and classes disappear from everyone’s view straight away. You can switch it back on later.</p>
<h2>2. Remove everything from the map</h2>
<p>In the app: <i>Map settings → Remove everything from the map</i>. This deletes your map profile, photo, studios, classes and posts immediately. Your sign-in email and enquiries remain until you delete your account (below).</p>
<h2>3. Close your account completely</h2>
<p><b>In the app:</b> <i>Settings → Your data → Close my account</i>. It works straight away and deletes:</p>
<ul><li>your sign-in account and email address</li><li>your backup and synced copy of your work, and your Voice Jotter recordings</li><li>your icon page on the map, photo, contact details and availability</li><li>your studios, classes and posts</li><li>enquiries you sent and received, your email settings and the record of emails we sent you</li><li>screenshots you attached to feedback (the words you sent stay, no longer linked to you)</li></ul>
<p><b>Can’t use the app?</b> Email <a href="mailto:hello@spaceicons.app?subject=Delete%20my%20SpaceIcons%20account">hello@spaceicons.app</a> with the subject <b>Delete my SpaceIcons account</b>, from the email address you sign in with. We’ll confirm, then delete everything above within 30 days.</p>
<p>We may keep a record of a report or suspension for up to 24 months where it’s needed to keep the map safe, and anything the law requires us to keep.</p>
<h2>Information on your phone</h2>
<p>Your journal, pieces, schedule, money and other records live on your phone (and in your backup or synced copy if you switch those on, which closing your account deletes). To remove them: in the app, <i>Settings → Your data → Delete from this phone</i>, or uninstall SpaceIcons. Closing your account (above) clears them too.</p>
<div class="note" style="margin-top:22px">Questions about your information? See our <a href="/privacy/">privacy policy</a> or email <a href="mailto:hello@spaceicons.app">hello@spaceicons.app</a>.</div>
</div></main>'''

open('privacy/index.html','w').write(page('Privacy policy · SpaceIcons', 'How SpaceIcons and the Creatives Map handle your information.', privacy))
open('terms/index.html','w').write(page('Terms of use · SpaceIcons', 'The terms for using SpaceIcons and the Creatives Map.', terms))
open('delete-account/index.html','w').write(page('Delete your account · SpaceIcons', 'How to hide, remove or completely delete your SpaceIcons account and information.', delete))
