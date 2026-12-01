# Tusi Paʻia

<p align="center">
  <strong>A bilingual Bible reader and historical companion to the Samoan Bible.</strong><br />
  <em>English · Gagana Samoa · Scripture · History · Heritage</em>
</p>

---

## Overview

**Tusi Paʻia** brings the King James Version and the 1887 Samoan Bible together in a bilingual reading experience, alongside an illustrated guide to the history of the Bible and its translation into Samoan.

The project includes two connected experiences:

| Experience | Description |
| --- | --- |
| **Bible Reader** | Read the complete English and Samoan texts, search either language, navigate by book and chapter, and continue reading offline. |
| **Historical Guide** | Explore the history of scripture, manuscripts, translation, and the Samoan Bible through illustrations, timelines, and comparisons. |

## Features

### Bible Reader
- **Complete Bible:** all 66 books, 1,189 chapters and 31,102 verses of the King James Version, alongside the 1887 Samoan Bible.
- **Bilingual reading:** English and Samoan side by side, or either language on its own.
- **Search:** full-text search in both languages and direct scripture references (for example, `John 3:16`, `1 Cor 13`, or `Sal 23`).
- **Reading navigation:** testament and book browsing, chapter navigation, keyboard shortcuts, four text sizes, and recently opened chapters.
- **Offline access:** bundled scripture text and service-worker caching.
- **Installable:** add the reader to your device's home screen.
- **Responsive and accessible:** mobile navigation, semantic controls, visible focus, and reduced-motion support.

### Historical Guide
- An illustrated timeline of scripture, manuscripts, translation, printing, and major milestones.
- Visual explanations of scrolls and codices.
- English–Samoan passage comparisons with translation notes.
- The history of the Samoan Bible, including the London Missionary Society's translation work, early editions, revisions, and later translation efforts.
- An introduction to differences between Jewish, Protestant, Catholic, and Eastern Orthodox biblical canons.
- References to scholarly, museum, university-library, and Bible Society sources.

## Project Pages

| File | Purpose |
| --- | --- |
| [`landing.html`](landing.html) | Project landing page |
| [`bible.html`](bible.html) | Bilingual Bible reader |
| [`index.html`](index.html) | Illustrated historical guide |
| [`bible-kjv.json`](bible-kjv.json) | King James Version text |
| [`bible-samoan.json`](bible-samoan.json) | 1887 Samoan Bible text |

## Visual Identity

The design follows the **Tusi Paʻia Brand Board**: a restrained monochrome identity inspired by ink, paper, and siapō.

### Palette

| Name | Hex | Application |
| --- | --- | --- |
| Ink | `#1D1A16` | Headlines, text, dark surfaces |
| Tapa | `#55493D` | Secondary text and accents |
| Paper | `#EFEADF` | Main background |
| Stone | `#CDC8BD` | Rules, dividers, and UI details |

The identity intentionally avoids teal and red. The Samoa flag strip has been replaced by a neutral stone rule.

### Typography

Fonts are self-hosted in `assets/fonts/` (SIL Open Font License), including Latin Extended support for Samoan diacritics.

- **Fraunces** — display typography, headings, wordmark, and book titles.
- **Lora** — scripture and long-form reading.
- **DM Sans** — labels, navigation, and interface controls.

### Logo

The identity combines a cross, an open book, and a teuila flower. The wordmark is converted to vector paths for consistent, scalable rendering.

### Siapō Pattern System

Six geometric siapō motifs are recreated as seamless SVG tiles in `assets/motifs/`. They are used sparingly as bands, dividers, and subtle watermarks to support the identity without distracting from reading.

### Key Assets

| Asset | Description |
| --- | --- |
| `assets/logo.svg` | Primary stacked logo |
| `assets/logo-horizontal.svg` | Horizontal logo |
| `assets/mark-ink.svg` | Standalone mark |
| `assets/app-icon.svg` | App icon |
| `assets/app-icon-light.svg` | Light app icon |
| `assets/favicon.svg` | Vector favicon |
| `assets/motifs/` | Siapō pattern library |
| `assets/social-card.png` | Social preview image |

Additional raster icons are derived from the SVG artwork.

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

## Run Locally

This is a static site built with HTML, CSS, and JavaScript. There is no build process or external runtime dependency.

The historical guide can be opened directly. The reader should be served over HTTP because browsers restrict fetching local JSON files from `file://`.

```bash
python3 -m http.server 8000
```

Then open:

- Reader: http://localhost:8000/bible.html
- Landing page: http://localhost:8000/landing.html
- Historical guide: http://localhost:8000/index.html

## Data Format

Both bundled JSON files share the same structure:

- `books`: book ID, English and Samoan names, testament, and chapter count.
- `text`: scripture organised by book ID, chapter, and verse entries (`v` for verse number, `t` for text).

Verse numbering follows the KJV in both files, enabling the reader to align passages without a separate mapping table.

---

<p align="center">
  <em>Scripture in two languages. A history carried forward.</em>
</p>
