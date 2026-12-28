# nadavfriedman.com

Nadav Friedman's website, built to replace the Squarespace site. No framework
and no monthly fee: plain HTML, CSS and a little JavaScript, in the look of the
original site (black ground, tan type, Cormorant Garamond and Garamond, pill
buttons, centred logo).

## Layout

```
build.py            assembles src/ into public/
src/layout.html     shared header, WhatsApp band, footer, floating player
src/pages/*.html    page content (first line = title, description, nav)
public/             the deployable site (this folder goes online)
  assets/js/concerts.js   concert list, generated from the Gigim calendar
  assets/js/site.js       concert list, videos, player, contact form
  assets/css/site.css
  _redirects              /whatsapp short link + old Squarespace URLs
gigs.json           rules for turning calendar entries into concerts
tools/sync_gigim.py reads the Gigim calendar and writes concerts.js
.github/workflows/sync-gigs.yml   runs the sync every morning
```

Pages: Home · Live · Projects · About · Media · Study · Contact.

## Everyday updates

- **Concerts** come from the Gigim calendar. A GitHub Action runs every morning,
  reads the calendar and commits `concerts.js` when something changed (it can
  also be run by hand from the Actions tab). It needs the repository secret
  `GIGIM_ICS_URL`: the calendar's public iCloud link. Keep that link out of
  the code, because the calendar also holds private entries.
- **Which calendar entries appear** is decided in `gigs.json`: words that mark
  non-performances (recordings, rehearsals, meetings), private shows (listed
  with the act and city only), English names for acts and venues, and
  per-event overrides such as ticket links. Entries the sync cannot place are
  printed in the Action's log under "needs a decision".
- **Page text:** edit `src/pages/<page>.html`, then run `python3 build.py`.

To run the sync locally: `GIGIM_ICS_URL=... python3 tools/sync_gigim.py`.

## Going live (Cloudflare Pages, free)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect this repository.
2. Build command: `python3 build.py` · Output directory: `public`.
3. Custom domains → add `nadavfriedman.com` and `www.nadavfriedman.com`, and follow the
   DNS steps. If the domain is registered at Squarespace, either point its DNS at
   Cloudflare or transfer the domain. Keep any email records (MX) as they are.
4. Cancel the Squarespace site plan only after the new site is live on the domain.

## Student practice app (/drums/)

The practice room (חדר האימונים) for Nadav's drum students, at `nadavfriedman.com/drums/`. It installs to
the phone's home screen, works offline, and needs no account: each student has a personal link.

```
public/drums/exercises.js        unit 1, the rudiments and their variations (ids are the keys of saved logs: never rename)
public/drums/pages.js            original reading pages and snare solos, in a short text notation
public/drums/grooves.js          groove unit, in progress: students do not see it until grooveOpen() in app.js returns true
public/drums/units.js            joins pages and grooves into units and stages
public/drums/score.js            notation and playback of whole pages
public/drums/player.js           rudiment notation, sounds, metronome, mixer channels
public/drums/kit4.js             recorded drum kit (Virtuosity Drums, CC0), the bass drum is built in player.js; rename the file if the recordings change
public/drums/app.js              the journal, timer, personal lists, teacher screen, sync
functions/drums/api/[[path]].js  the server (Cloudflare Pages Function)
```

It needs two settings in the Cloudflare Pages project (Settings, Production), then a redeploy:

- a D1 database bound as `DRUMS_DB` (the table is created on first use)
- a secret named `DRUMS_TEACHER_KEY`: the teacher password, at least 10 characters. Never put it in this repository.

After changing anything in `public/drums/`, run `python3 tools/stamp_drums.py`. It writes each script to
`public/drums/v/` under a name that changes with its content, so no cache can serve an old version. `python3 build.py` does not touch these files.

## Contact form

Until a form service is connected, the form opens the visitor's email app. To receive
messages directly, create a free form at formspree.io and put its endpoint URL in
`FORM_ENDPOINT` at the top of `public/assets/js/site.js`.
