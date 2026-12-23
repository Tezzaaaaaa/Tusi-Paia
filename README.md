# Tusi Paʻia

<p align="center">
  <img src="assets/brand/tusi-paia-official-logo.png" alt="Tusi Paʻia emblem: open Bible, patterned cross and red frond" width="300" />
</p>

<p align="center">
  <strong>A bilingual Bible reader and historical companion to the Samoan Bible.</strong><br />
  <em>English · Gagana Samoa · Scripture · History · Heritage</em>
</p>

<p align="center">
  <a href="index.html">Project home</a> ·
  <a href="bible.html">Read the Bible</a> ·
  <a href="history.html">Explore the history</a> ·
  <a href="design-board.html">Brand board</a> ·
  <a href="style-sheet.html">Style sheet</a>
</p>

---

## Overview

**Tusi Paʻia** brings the King James Version and the 1887 Samoan Bible together in a bilingual reading experience, alongside an illustrated guide to the history of the Bible and its translation into Samoan.

| Experience | Description |
| --- | --- |
| **Bible Reader** | Read the complete English and Samoan texts, search either language, navigate by book and chapter, and continue reading offline. |
| **Historical Guide** | Explore scripture, manuscripts, translation, and the Samoan Bible through illustrations, timelines, and comparisons. |

## Features

### Home and navigation
- **English and Gagana Sāmoa:** use the language button at the top to change menus and guidance without changing the Scripture translations. The site remembers the choice on this device.
- **A− and A+:** four text sizes across all three pages, with the same visible controls on phones and desktops.
- **Direct routes:** continue reading, find a verse, choose a Testament, explore the history guide, or open the bilingual verse of the day.

### Bible Reader
- **Complete Bible:** all 66 books, 1,189 chapters and 31,102 verses of the King James Version, alongside the 1887 Samoan Bible.
- **Bilingual reading:** English and Samoan side by side, or either language on its own.
- **Search:** full-text search in both languages and direct scripture references (for example, `John 3:16`, `1 Cor 13`, or `Sal 23`).
- **Reading navigation:** choose a book and chapter or use the Book, Chapter and Verse lists. Press `/` for search and ← or → to change chapters. A passage link such as `bible.html#/JHN/3/16` goes straight to the verse.
- **Personal study:** saved chapters, verse bookmarks, highlights, notes and recently opened chapters stay in this browser's local storage, not in an account.
- **Offline access:** bundled scripture text and service-worker caching.
- **Installable:** add the reader to your device's home screen.
- **Responsive and accessible:** mobile navigation, semantic controls, visible focus, and reduced-motion support.

### Historical Guide
- A numbered contents list with links back from each of seven sections. Archive images, interactive maps and external sources require a connection; the guide text is cached locally.
- An illustrated timeline of scripture, manuscripts, translation, printing, and major milestones.
- Visual explanations of scrolls and codices.
- English–Samoan passage comparisons with translation notes.
- The history of the Samoan Bible, including the London Missionary Society's translation work, early editions, revisions, and later translation efforts.
- An introduction to differences between Jewish, Protestant, Catholic, and Eastern Orthodox biblical canons.
- References to scholarly, museum, university-library, and Bible Society sources.

## Project Pages

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Project landing page |
| [`landing.html`](landing.html) | Legacy landing page redirect |
| [`bible.html`](bible.html) | Bilingual Bible reader |
| [`history.html`](history.html) | Illustrated historical guide |
| [`design-board.html`](design-board.html) | Brand board — mark, type revival, colour, lockups, icons |
| [`style-sheet.html`](style-sheet.html) | Style sheet — live type scale, tokens and components |
| [`bible-kjv.json`](bible-kjv.json) | King James Version text |
| [`bible-samoan.json`](bible-samoan.json) | 1887 Samoan Bible text |

---

## Official Identity

The public site uses the supplied Tusi Paʻia emblem: an open Bible, a tapa-patterned cross and a vivid red frond. The transparent ink-and-cream master appears throughout the site chrome, home masthead, browser icons, installed app and share preview; a cream-line companion is used on dark footer grounds. The brand board at [`design-board.html`](design-board.html) documents the current logo; [`style-sheet.html`](style-sheet.html) documents the site's interface styles.

### Official Logo

<p align="center">
  <img src="assets/brand/tusi-paia-official-logo.png" alt="Tusi Paʻia official logo" width="240" />
</p>

| Asset | Use |
| --- | --- |
| `assets/brand/tusi-paia-official-logo.png` | Transparent ink-and-cream emblem master for light surfaces |
| `assets/brand/tusi-paia-logo-linen.png` | Cream-line companion for dark footer grounds |
| `assets/favicon-32.png`, `assets/favicon-64.png`, `assets/favicon.ico` | Browser favicons |
| `assets/icon-192.png`, `assets/icon-512.png`, `assets/icon-maskable-512.png` | Installed app icons |
| `assets/apple-touch-180.png` | iOS home-screen icon |
| `assets/social-card.png` | Social and Open Graph preview |
| `assets/motifs/` | Decorative Samoan-inspired motif library |

Keep the supplied artwork and proportions intact: do not crop, stretch, recolour or add effects. The official interface palette follows Style Guide v2: Sandstone `#F8F3E6`, card `#FCF9F1`, Charcoal `#2E2A26`, Advent Red `#8B1E2D`, muted surface `#EFE8D6`, border `#E2D9C4`, Island Green `#4F7F5F`, Samoan Teal `#1F6B7A`, and Soft Gold `#D4AF37`. Red is the only action accent; green, teal, and gold are reserved for status, information, and highlights. Scripture is left-aligned in a centred 62ch measure.

The reader supports the v2 light palette and a matching dark palette; Sepia tokens are also defined for reading surfaces. The interface uses flat surfaces, 1px borders, restrained shadows, and only a single slender siapo divider per screen.

### Typography

The supplied guide names Davanti and Advent Sans, but those font files were not included. To keep the static app self-hosted and working offline, the implementation maps Scripture to the shipped EB Garamond, headings to Tusi Paia Revival Display, and interface copy to Tusi Paia Label. These embedded licensed faces support Samoan macrons and ʻokina. The canonical font/token mappings are in `assets/tusi-paia.css` and `tailwind.config.ts`.

### Official Motifs

The motif library brings together fala, tapa and Samoan-inspired marks. Under Style Guide v2, use a restrained siapo divider at most once per screen; motifs never sit behind text. The Bible reader stays focused and free of decorative backgrounds:

<p align="center">
  <img src="assets/motifs/band-triangles.png" alt="Triangle band motif" width="90" />
  <img src="assets/motifs/compass-rosette.png" alt="Compass rosette motif" width="80" />
  <img src="assets/motifs/fern.png" alt="Fern motif" width="60" />
  <img src="assets/motifs/turtle.png" alt="Turtle motif" width="80" />
  <img src="assets/motifs/canoe.png" alt="Canoe motif" width="90" />
  <img src="assets/motifs/weave.png" alt="Weave motif" width="80" />
</p>

| Motif | Application |
| --- | --- |
| Triangle band | Public-page cover banners and section breaks |
| Compass rosette | Home and history-page watermarks |
| Fern | Reserved for future editorial use; not in the Bible reader |
| Starburst | Low-opacity watermark on the history comparison cover |
| Weave | Public-page footer hairline |
| Chevron / waves / canoe / turtle | Reserved for future editorial use |

**Keep motifs intentional:** use continuous edge bands and section breaks to give the public pages a shared rhythm; keep background marks low-contrast and away from essential text. Do not add motifs to the Bible reader or let decoration compete with scripture.

---

## Text Editions & Editorial Notes

### English
**King James Version (1769 text).** Italicised words in the source edition are represented in brackets.

### Samoan
**O le Tusi Paʻia (1887 edition)**, associated with George Pratt and published by the British and Foreign Bible Society. The text was digitised from a scan; OCR artefacts and English editorial notes were removed, and italic styling was flattened to plain text. Three verses—Job 13:2, Jeremiah 42:2, and Hosea 2:2—are printed within the preceding verse in this edition and are merged in the data. The reader flags chapters where Samoan verse counts differ from the KJV.

### Modern Samoan translation
The **Samoan Edited Old Version (SOV, 2017)** is copyrighted and is not bundled. The guide includes a small number of checked quotations and links to the publisher.

The bundled editions are public domain. They are separate translations and should not be treated as word-for-word equivalents.

### Historical accuracy
Dates are identified as approximate where sources differ. The guide acknowledges the discrepancy in accounts of the early Samoan Bible project (including 1860 and 1862) and distinguishes historical documentation from theological interpretation.

## Interface Layer

### Icons

All icons are [Lucide](https://lucide.dev) — `lucide-static` v1.86.0, ISC licensed. They live in one sprite, `assets/icons/lucide-sprite.svg`, and every icon in the site is a reference into it:

```html
<svg class="icon" aria-hidden="true"><use href="assets/icons/lucide-sprite.svg#icon-menu"/></svg>
```

Icons inherit `currentColor` and are sized in `em`, so they follow the type and the theme rather than needing separate day and night variants. The sprite is cached by the service worker.

### Contrast

The v2 token pairings use Charcoal on Sandstone for body text, Advent Red for actions and focus, and functional green, teal, and gold only for their documented states. Verify contrast when introducing new color pairings; decorative motifs never carry meaning.



`assets/tusi-paia.css` is the sole official design source for Tusi Paʻia. It implements the supplied Style Guide v2 with shadcn/ui semantic tokens, shared components, typography, navigation, and page-specific home, Bible reader, history, and reference-page styles. All HTML pages load this one stylesheet. Do not add parallel CSS sources; update `assets/tusi-paia.css` for design changes. `tailwind.config.ts` documents the same token contract for a future Tailwind implementation; the current static site has no Tailwind build dependency.

The design uses the supplied emblem, EB Garamond for Scripture, Tusi Paia Revival Display for headings, and Tusi Paia Label for interface copy. The guide-named Davanti and Advent Sans files were not supplied, so the self-hosted approved revival fonts remain in use. Homepage illustrations are decorative, not archival images. `assets/site-header.js` handles behavior, not visual design.

The reader uses the device’s light or dark preference initially. Its night mode button saves an override for the reader only. The guide and home page use light surfaces.

## Run Locally

This is a static site built with HTML, CSS, and JavaScript. There is no build step to serve it and no runtime dependency: everything in `assets/` is committed.

The typography specimens and legacy identity references can be regenerated with `tools/build-identity.py`. Its final export step reads the official square logo and restores the current app icons, favicons and social card; it needs Python and `@resvg/resvg-js` to rasterise:

```bash
NODE_PATH=/path/to/node_modules python3 tools/build-identity.py
```

Skip it unless you are changing the mark or the type.

The historical guide can be opened directly. The reader should be served over HTTP because browsers restrict fetching local JSON files from `file://`.

```bash
python3 -m http.server 8000
```

Then open:

- Reader: http://localhost:8000/bible.html
- Landing page: http://localhost:8000/index.html
- Historical guide: http://localhost:8000/history.html

## Data Format

Both bundled JSON files share the same structure:

- `books`: book ID, English and Samoan names, testament, and chapter count.
- `text`: scripture organised by book ID, chapter, and verse entries (`v` for verse number, `t` for text).

Verse numbering follows the KJV in both files, enabling the reader to align passages without a separate mapping table.

---

<p align="center">
  <em>Scripture in two languages. A history carried forward.</em>
</p>
