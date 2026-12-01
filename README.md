# Tusi Paia

A bilingual (English / Gagana Samoa) Bible reader and historical guide.

Two parts, one project:

- **The reader** — `bible.html`, a full bilingual Bible app with the complete King James Version and the complete 1887 Samoan Bible side by side, search in both languages, chapter navigation and offline support.
- **The guide** — `index.html`, an illustrated historical companion covering manuscripts, translation history and the Samoan Bible story, plus `landing.html` as its landing page.

## The Bible app (`bible.html`)

- **The whole Bible in both languages** — all 66 books, 1,189 chapters and 31,102 verses of the King James Version (`bible-kjv.json`) with the complete 1887 Samoan Bible (`bible-samoan.json`) aligned verse by verse. Both files are bundled, so the app works without a network.
- **Search** — full-text search across both languages, plus direct reference jumps (`john 3:16`, `1 cor 13`, `sal 23`). Press `/` anywhere to focus search.
- **Three reading modes** — English + Samoan side by side, Samoan only, or English only. Samoan-only mode sets the Samoan text as the main reading text with the Samoan book names.
- **Reading controls** — old/new testament browsing with Samoan book names, chapter chips, previous/next chapter, keyboard arrows, four text sizes, and a "jump back in" list of recently opened chapters.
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

Both bundled texts are public domain, and they are different translations rather than word-for-word equivalents:

- **English** — King James Version (1769 text). Italicised KJV words appear in [brackets], as printed in the 1769 text.
- **Samoan** — *O le Tusi Paia* (1887 British and Foreign Bible Society edition, the revision associated with George Pratt). It was digitised from a scan, so the transcription carries the marks of a printed page: OCR paragraph markers and English editorial notes were stripped out, and italics markers were flattened to plain text. Three verses (Job 13:2, Jeremiah 42:2, Hosea 2:2) are printed as part of the preceding verse in that edition and are merged here; the reader says so when a chapter has fewer Samoan verses than English ones.

The modern **Samoan Edited Old Version (SOV, 2017)** is in copyright and published by the Bible Society of the South Pacific, so it is not bundled — the history guide quotes two checked SOV verses for comparison, and links to the publisher.

## Pages

- `bible.html` — the bilingual Bible reader app.
- `bible-kjv.json`, `bible-samoan.json` — the bundled English and Samoan texts.
- `landing.html` — the project landing page, linking into the reader and the guide.
- `index.html` — the full historical guide.

## Run locally

Open `index.html` for the guide, but serve the folder over HTTP for the reader (browsers block `fetch` of the bundled text on `file://` pages):

```sh
python3 -m http.server 8000
# then open http://localhost:8000/bible.html
```

The site uses plain HTML, CSS and JavaScript; it has no build step or external runtime dependencies.

### Bundled text files

`bible-kjv.json` and `bible-samoan.json` share one shape: `books` (id, English name, Samoan name, testament, chapter count) and `text`, keyed by book id, then chapter, then a list of `{ "v": verse, "t": "text" }`. Verse numbers are the KJV's, and both files use them, which is what lets the reader align the two languages without a lookup table.
