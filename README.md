# Tusi Paʻia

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

## Brand

The site follows the official **Tusi Paʻia Brand Board**. The identity is monochrome by default — one ink on paper or tapa — and colour is deliberately absent except where the brand board's siapō motifs appear as neutral texture.

### Mark

A cross rising from an open book, with a teuila (Samoan national flower) bloom at the base — cross for scripture and faith, book for the Bible, teuila for Samoa. Set in ink on paper, or reversed paper-on-ink for the app icon.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#1D1A16` | Headlines, body text, dark surfaces |
| Tapa | `#55493D` | Secondary text, hairline accents |
| Paper | `#EFEADF` | Page background |
| Stone | `#CDC8BD` | Rules, chips, dividers |

There is no teal and no red in the system: the earlier placeholder palette is gone, and the Samoa flag strip is now a stone rule.

### Type

Self-hosted under `assets/fonts/` (SIL Open Font License, latin + latin-ext subsets so Samoan macrons render), with `fonts.css` declaring the faces:

- **Display — Fraunces 600/700:** headlines, the wordmark, book titles.
- **Body — Lora 400:** running text and all scripture, tuned for long reading.
- **Label — DM Sans 500:** caps with wide tracking, for eyebrows, crumbs and controls.

The wordmark in `assets/logo.svg` is not an image of the type — it is the Fraunces outlines converted to vector paths, so it stays sharp at any size and matches the brand board's setting.

### Assets

| File | Use |
| --- | --- |
| `assets/logo.svg` | Stacked lockup — mark, wordmark, "The Samoan Bible" |
| `assets/logo-horizontal.svg` | Horizontal lockup for headers and narrow spaces |
| `assets/mark-ink.svg` | Mark alone, ink on transparent |
| `assets/app-icon.svg` | App icon, paper mark on ink |
| `assets/app-icon-light.svg` | App icon, ink mark on paper |
| `assets/favicon.svg` | Vector favicon |
| `assets/icon-1024/512/192.png`, `assets/icon-maskable-*.png`, `assets/apple-touch-180.png` | Raster icons derived from the vectors |
| `assets/favicon.ico`, `favicon-32.png`, `favicon-64.png` | Browser tab icons |
| `assets/social-card.png` | 1200×630 link preview |

### Siapō motifs

The board's six siapō patterns live in `assets/motifs/`, rebuilt as seamless tiling geometry rather than bitmap crops, so they stay crisp at any size and can be repeated by CSS. Each has an ink version for paper and a `-paper` twin for use on ink fields.

| File | Pattern | Where it is used |
| --- | --- | --- |
| `siao-band-tile.svg` | Triangle with dot | The 20px band across the top of all three pages |
| `siao-rule.svg` | Line and diamond | Divider between major sections on the home and guide pages |
| `siao-pinwheel.svg` | Four-blade pinwheel | Faint 4–5% tint inside the dark timeline and comparison panels |
| `siao-rosette.svg` | Four-petal rosette | Watermark behind the Samoan story section |
| `siao-zigzag.svg` | Interlocking chevrons | Hairline at the top edge of the closing panel |
| `siao-grid.svg` | Fine lattice | Hairline above the footer |

Following the board's instruction to use them sparingly, each page carries one band, one divider and at most one watermark; the tints sit at 4–7% so they never compete with text.

The mark is vector-traced from the full-resolution artwork, so the outlines are the real drawing rather than a redraw. The teuila's separate petals and lens-shaped centres, the open book's two pages and the slits between them are all preserved as subpaths of one path, so the negative spaces cut through correctly at every size instead of filling in. There is no background rectangle in any file: the mark sits directly on paper or tapa, as the board requires. Every raster is rendered from the vectors.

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
