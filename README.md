# Tusi Paʻia

<table>
<tr><td align="center" bgcolor="#A84F33" style="padding:24px">
  <img src="assets/lockup-vertical-linen.png" alt="Tusi Paʻia — The Samoan Bible" width="360" />
</td></tr>
</table>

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

The public site uses the supplied full-colour Tusi Paʻia logo: an open Bible, gold cross, crimson wheat and gold leaves on a transparent background. It is shown prominently in the home masthead and consistently in the site header, footer, Bible loading state, browser icons, installed app and social preview. The brand board at [`design-board.html`](design-board.html) documents the current logo; [`style-sheet.html`](style-sheet.html) documents the site's interface styles.

### Official Logo

<p align="center">
  <img src="assets/brand/tusi-paia-official-logo.png" alt="Tusi Paʻia official logo" width="240" />
</p>

| Asset | Use |
| --- | --- |
| `assets/brand/tusi-paia-official-logo.png` | Official full-colour logo used throughout the site |
| `assets/favicon-32.png`, `assets/favicon-64.png`, `assets/favicon.ico` | Browser favicons |
| `assets/icon-192.png`, `assets/icon-512.png`, `assets/icon-maskable-512.png` | Installed app icons |
| `assets/apple-touch-180.png` | iOS home-screen icon |
| `assets/social-card.png` | Social and Open Graph preview |
| `assets/motifs/` | Decorative Samoan-inspired motif library |

Keep the original artwork and proportions intact: do not crop, stretch, recolour or add effects. The website's interface retains its warm paper palette, with centered page content; scripture columns in the Bible reader use traditional justified alignment.

### Typography

Fonts are self-hosted in `assets/fonts/` (SIL Open Font License 1.1), including Latin Extended subsets for Samoan macrons. Three cuts, one system — the board is locked.

- **Tusi Paia Revival Display 400/600/700** — the display cut, condensed to the proportion of the 1887 book type. Wordmark, chapter titles and headings, set **upright**; the emphasis line inside a heading takes terracotta or apricot rather than a slant.
- **Tusi Paia Revival 400/600/700** — the text cut. Scripture, body copy, notes and interface text.
- **Tusi Paia Label 400/600** — spaced capitals at +0.2em for eyebrows, navigation and controls; the face ships a patched ʻokina (U+02BB).

The revival is adapted from Noto Serif Display; the label cut from Jost. Both are named and licensed as Tusi Paia fonts, and the display cut is generated by instancing the upstream variable font at `wdth 62.5` and `wght 600/700`. See `assets/fonts/OFL.txt`.

### Logo Lockups & App Icons

<p align="center">
  <img src="assets/lockup-vertical-ink.png" alt="Stacked logo" width="220" />
  &nbsp;&nbsp;
  <img src="assets/lockup-horizontal-ink.png" alt="Horizontal logo" width="330" />
</p>

<p align="center">
  <img src="assets/app-icon.svg" alt="Terracotta app icon" width="120" />
  &nbsp;&nbsp;
  <img src="assets/app-icon-light.svg" alt="Linen app icon" width="120" />
  &nbsp;&nbsp;
  <img src="assets/favicon-64.png" alt="Favicon" width="64" />
</p>

| Asset | Intended use |
| --- | --- |
| `assets/lockup-vertical-ink.png` / `-linen.png` | Primary stacked lockup, light or dark ground |
| `assets/lockup-horizontal-ink.png` / `-linen.png` | Horizontal lockup for headers and compact spaces |
| `assets/identity/mark-*.svg` / `.png` | Official mark in ink, linen, terracotta, olive, apricot and sand |
| `assets/mark-ink.png` / `assets/mark-linen.png` | Lowercase aliases of the same mark, one ink per ground |
| `assets/type-specimen.svg` / `.png` | Full character set of the revival face |
| `assets/wordmark-*.png`, `assets/tagline-*.png` | Wordmark and taglines extracted from the board |
| `assets/app-icon.svg`, `assets/app-icon-light.svg` | App icon variants (terracotta / linen) |
| `assets/favicon.svg`, `assets/favicon.ico` | Favicons |
| `assets/social-card.png` | Social/link preview |
| `assets/motifs/` | Official motif library extracted from the board (single ink, + linen variants) |
| `assets/brand/mark-photo-2026.jpeg` | Source photograph of the cross-and-wheat book mark |
| `assets/brand/revival-specimen-reference.png` | Supplied revival specimen page, kept as the typographic reference |
| `assets/identity/mark-base.svg` | Traced vector master that every mark and icon is generated from |

### Official Motifs

The board defines fifty fala, tapa and Samoan symbol marks in one ink colour, to be used sparingly. The site uses a curated subset, extracted from the board artwork at source resolution:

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
| Triangle band | Page header band and chapter frieze |
| Compass rosette | Section dividers, watermarks, chapter band corner |
| Fern | Flanking the chapter header band |
| Starburst | Low-opacity texture on ink panels |
| Weave | Footer hairline |
| Chevron / waves / canoe / turtle | Reserved for future editorial use |

**Keep motifs restrained:** one band, one divider, and at most one watermark per page; low-opacity textures must never compete with scripture or body text.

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

Measured principal body-text pairs include ink on linen 13.4:1, linen on olive 4.6:1, linen on ink 13.4:1, ink on sand 10.6:1 — and UI borders at 3:1, measured against the actual token pairs rather than by eye. Two deliberate exceptions follow the locked board: its terracotta↔linen pair measures 4.4:1, used for accent labels, links and hero copy exactly as the board's own cream-on-terracotta panels use it, and apricot on terracotta measures 3:1, which is reserved there for large display accents where 3:1 is the threshold. Decorative motif opacity is ornamental and carries no information.



`assets/shadcnspace-ui.css` carries the interface system. It is shadcn/ui's anatomy and tokens — `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--input`, `--ring`, a stepped radius scale, elevation, and one focus ring — applied across button variants (default, outline, secondary, ghost, dark, icon), card, badge, input, tabs, list rows, alerts and separators.

`assets/site-header.css`, `assets/site-header.js` and `assets/page-polish.css` share navigation, language and text sizing across the public pages. The site uses the supplied full-colour logo and motifs, Revival Display for headings, EB Garamond for Scripture, and larger, sentence-case Label text on controls. The homepage illustrations in `assets/home/` are decorative, not archival images.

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
