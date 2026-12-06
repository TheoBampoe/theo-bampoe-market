# Theo Bampoe Market: guide for Claude

This is Theo Bampoe's digital product marketplace, built as an installable web app (PWA). Theo is the
**Chief Operator and the only person with control**. He edits it by asking Claude in any chat. Read this
file before changing anything.

## The owner, and who may change what

- Theo owns this GitHub repository. Only he, and Claude acting through his GitHub connection, push to it.
- Inside the running app, owner powers come from the **owner key**, checked by the owner backend
  (`backend/Code.gs`, a Google Apps Script in Theo's Google account). Visitors can only read the catalog
  and send orders, leads, enquiries and partner applications.
- **Never** write the owner key, an API key or any password into a file in this repository. The backend
  URL (`settings.backendUrl`) is public and may be committed.
- Do not add sign-up, user accounts or admin roles for anyone else unless Theo asks.
- The repository is public. Never commit paid product files (PDFs, videos, question banks meant for buyers);
  they live in Theo's Google Drive and are linked from each product's `deliveryLink`.

## How it is built

No framework and no build step: plain HTML, CSS and JavaScript, served as static files (GitHub Pages).

| File | What it holds |
| --- | --- |
| `index.html` | Page shell: header, tab bar, footer, AI panel, and the script tags in load order |
| `app.css` | All styles. Colours are tokens on `:root` with dark-mode overrides; reuse them |
| `js/config.js` | `DEFAULT_SETTINGS` (store name, payment details, backend URL, partner tiers) |
| `js/catalog.js` | Data: `ICONS`, `DEFAULT_CATEGORIES`, `SOURCES`, `CATALOG_ROWS`, `SUBS` (topics), `SUB_MAP`, `TOPIC_TEMPLATES` |
| `js/app.js` | State (`S`, `load`, `save`), helpers, components (`card`, `cover`), shop views, operator console tabs, AI assistant |
| `js/trends.js` | Trending page, research snapshot (`OPPS`), Learning Lab |
| `js/mock.js` | Free USMLE Step 1 mock (`MOCK_Q`) and the Leads tab |
| `js/videos.js` | `VIDEO_PLAN`: 1,000+ video topics per area (generated; loaded only when needed) |
| `js/studio.js` | Video Studio console tab (edit topics, status, video links, timetable, CSV, backup) and public `#lessons` pages |
| `js/owner.js` | Owner backend calls, live catalog, inbox sync, Publish & app tab, install prompt, phone More sheet, service worker registration |
| `js/main.js` | Router (`render`), `updateChrome`, all click/change/submit handlers, start-up |
| `sw.js` | Offline support, network first |
| `manifest.webmanifest`, `icons/` | Install metadata and icons |
| `backend/Code.gs` | Owner backend (not served; Theo pastes it into Apps Script) |
| `tests/smoke.py` | End-to-end test with a fake backend |

Load order: config, catalog, app, trends, mock, owner, studio, main. Scripts are classic scripts sharing one global scope, loaded in the order in `index.html`. A name defined
in an earlier file can be used by a later one. Do not convert to modules or add a bundler unless asked.

## Patterns to follow

- **Routes** are hash routes handled in `render()` in `js/main.js` (`#home`, `#cat-<id>`, `#t-<cat>-<topic>`,
  `#p-<productId>`, `#operator`, …). A new page = a `viewX()` function returning an HTML string + one line in `render()`.
- **Actions** use `data-act="name"` on a button and one branch in the click handler in `js/main.js`.
  Forms use `data-form="name"` and a branch in the submit handler.
- **Operator console tabs**: add `[id, "Label"]` to `tabs` in `viewOperator()` (`js/app.js`) and a
  function `opX()` to the `body` map.
- Escape every value you put into HTML with `esc()`. Format money with `money()` or `priceOf()`.
- Products: add rows to `CATALOG_ROWS` in `js/catalog.js`
  (`[id, category, format, priceGHS, sourceKey, flags, title, description]`; flags `f` featured, `s` coming soon,
  `a:cat1,cat2` also show in) and map them to topics in `SUB_MAP`.
- Data the owner edits in the console (`S.categories`, `S.products`, `S.settings`) is published through the
  backend and overrides the built-in catalog for everyone. If Theo has published from his console, the live
  catalog may differ from `catalog.js`: ask him to publish again after a code change to the catalog, or tell
  him the code change only shows for visitors whose app has no newer published catalog.
- Keep the look: Bricolage Grotesque headings, Figtree body, kente stripe, colourful category tiles,
  phone tab bar under 760px wide. Phone width must never scroll sideways.

## Every change: checklist

1. Make the change.
2. Bump the version string `2026.12.06` everywhere it appears (`index.html` query strings, `sw.js` and
   `STUDIO_VER` in `js/studio.js`)
   to today's date, e.g. `2027.01.15`, so phones fetch the new files.
3. Run `node --check` on each changed `.js` file, then `python3 tests/smoke.py` (needs Playwright + Chromium).
   Add a check to `tests/smoke.py` for any new journey.
4. Commit with a plain message saying what changed for Theo, and push to `main`. GitHub Pages republishes
   in about a minute.
5. If `backend/Code.gs` changed, tell Theo to paste it into Apps Script and deploy a new version
   (Deploy → Manage deployments → Edit → New version). The URL stays the same.

## Feature ideas Theo has mentioned

Add new requests here as they come, and tick them when shipped.

- [x] Video plan of 1,000+ topics per area, editable Video Studio with timetable, and free video lessons (Dec 2026)
- [x] Preview video on product pages (`videoUrl` field)
- [ ] (Theo will add more features)

## Video Studio data

Theo's edits live in `S.studio` on his device (`localStorage` key `tbm_studio_v1`): `edits[id]` holds
`t` (renamed title), `s` (status), `u` (video link), `n` (notes), `f` (free preview), `d` (deleted);
`adds` holds his own topics; `tt` the timetable. Ids are `area:slug(group):slug(topic)`, so do not rename
groups or topics in `js/videos.js` casually: that orphans his edits. Add new topics instead. Free-preview
Published videos are sent as `catalog.lessons` when he presses Publish changes.
