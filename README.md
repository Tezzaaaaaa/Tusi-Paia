# Tusi Paia

A bilingual (English / Gagana Samoa) Bible reader and historical guide.

Two parts, one project:

- **The reader** — `bible.html`, a full-text Bible app with the complete King James Version, search, chapter navigation, Samoan sample verses and offline support.
- **The guide** — `index.html`, an illustrated historical companion covering manuscripts, translation history and the Samoan Bible story, plus `landing.html` as its landing page.

## The Bible app (`bible.html`)

- **Complete King James Version** — all 66 books, 1,189 chapters and 31,102 verses, bundled as `bible-kjv.json` so the app works without a network.
- **Search** — full-text search across every verse, plus direct reference jumps (`john 3:16`, `1 cor 13`, `psalm 23`). Press `/` anywhere to focus search.
- **Bilingual reading** — Samoan verses are shown under the English where a Samoan Edited Old Version (SOV, 2017) wording has been checked. Samoan is available for Genesis 1:1 and Psalm 23:1; the app states plainly when a chapter has no checked Samoan sample rather than inventing one.
- **Reading controls** — old/new testament browsing, chapter chips, previous/next chapter, keyboard arrows, four text sizes, and a "jump back in" list of recently opened chapters.
- **Installable and offline** — `manifest.json` and `sw.js` make it installable as a home-screen app with an app icon, and cache the text for offline reading.
- **Accessible and responsive** — semantic buttons, `aria-pressed`/`aria-current` states, visible focus, reduced-motion support and a mobile drawer for the book list.

## The logo

The Tusi Paia mark is an open book under a star inside a gold seal, with a Samoa-inspired tricolour band — the same palette and typography as the guide (`--forest #142d29`, `--gold #b88d4d`, `--paper #f4f0e6`).

| File | Use |
| --- | --- |
| `assets/logo.svg` | Primary mark, vector — used in both site headers |
| `assets/logo.png` | 1024 px raster of the same mark |
| `assets/favicon.svg` | Simplified favicon mark |
| `assets/favicon.ico`, `favicon-192.png`, `favicon-512.png` | Browser tab and home-screen icons |
| `assets/icon-maskable-512.png` | Android maskable app icon |

## What is included in the guide

- A historical timeline covering the Hebrew scriptures, Greek translations, early Christian writings, manuscripts, the Latin Vulgate, printing and major English translation milestones.
- Illustrated diagrams explaining the difference between scrolls and codices.
- A side-by-side English and Samoan passage comparison, with selectable examples and translation commentary.
- A Samoan Bible history section covering the London Missionary Society translation work, early printed portions, complete editions, revisions and contemporary translation work.
- Context on canon differences between Jewish, Protestant, Catholic and Eastern Orthodox traditions.
- Links to museum, university-library, scholarly and Bible Society sources.

## Accuracy and scope

Dates are approximate where scholarship or catalogues differ. In particular, sources describe different stages of the early Samoan Bible project (translation, printing, complete edition and later revision), so the pages note the 1860/1862 discrepancy rather than presenting a false certainty.

The passage comparison identifies its editions: King James Version (English) and Samoan Edited Old Version (SOV, 2017). The site distinguishes historical evidence from theological interpretation.

The reader ships the King James Version (1769 text) because it is public domain. A full Samoan Bible text is not bundled: the SOV is in copyright and is published by the Bible Society of the South Pacific — hence the small set of checked sample verses. Italicised KJV words appear in [brackets], as printed in the 1769 text.

## Pages

- `bible.html` — the Bible reader app.
- `landing.html` — the project landing page, linking into the reader and the guide.
- `index.html` — the full historical guide.

## Run locally

Open `index.html` for the guide, but serve the folder over HTTP for the reader (browsers block `fetch` of the bundled text on `file://` pages):

```sh
python3 -m http.server 8000
# then open http://localhost:8000/bible.html
```

The site uses plain HTML, CSS and JavaScript; it has no build step or external runtime dependencies.
