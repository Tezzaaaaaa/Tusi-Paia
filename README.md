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
  <a href="history.html">Explore the history</a>
</p>

---

## Overview

**Tusi Paʻia** brings the King James Version and the 1887 Samoan Bible together in a bilingual reading experience, alongside an illustrated guide to the history of the Bible and its translation into Samoan.

| Experience | Description |
| --- | --- |
| **Bible Reader** | Read the complete English and Samoan texts, search either language, navigate by book and chapter, and continue reading offline. |
| **Historical Guide** | Explore scripture, manuscripts, translation, and the Samoan Bible through illustrations, timelines, and comparisons. |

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
| [`index.html`](index.html) | Project landing page |
| [`landing.html`](landing.html) | Legacy landing page redirect |
| [`bible.html`](bible.html) | Bilingual Bible reader |
| [`history.html`](history.html) | Illustrated historical guide |
| [`bible-kjv.json`](bible-kjv.json) | King James Version text |
| [`bible-samoan.json`](bible-samoan.json) | 1887 Samoan Bible text |

---

## Official Identity

The reader and historical guide follow the **Tusi Paʻia Brand Board**; the refreshed homepage uses a softer, complementary presentation with the same official marks. The original board specifies: six colours (ink, terracotta, olive, apricot, linen, sand), three typefaces (Fraunces, Lora, Space Mono), the official teuila-over-open-book mark, and the official fala/tapa motif library. Use the supplied marks and motifs as the source artwork — do not redraw, distort, recolour, or add effects.

### Official Marks

<table>
<tr>
<td align="center" width="50%">
<img src="assets/mark-ink.png" alt="Official ink Tusi Paʻia mark" width="180" /><br />
<strong>Ink mark</strong><br />
<sub>For linen and sand surfaces</sub>
</td>
<td align="center" width="50%">
<img src="assets/mark-linen.png" alt="Official linen Tusi Paʻia mark" width="180" /><br />
<strong>Linen mark</strong><br />
<sub>For terracotta, olive and ink surfaces</sub>
</td>
</tr>
</table>

The mark represents the **teuila** (Samoa's national flower) rising over an **open book** (the Bible). One ink, line art, on light ground — the board's construction is preserved exactly as extracted from the board artwork.

### Colour Palette

<table>
<tr>
<td bgcolor="#241D17" align="center" width="16%"><font color="#EFE6D4"><strong>INK</strong><br />#241D17</font></td>
<td bgcolor="#A84F33" align="center" width="16%"><font color="#EFE6D4"><strong>TERRACOTTA</strong><br />#A84F33</font></td>
<td bgcolor="#5B6C3C" align="center" width="16%"><font color="#EFE6D4"><strong>OLIVE</strong><br />#5B6C3C</font></td>
<td bgcolor="#F4B36A" align="center" width="16%"><strong>APRICOT</strong><br />#F4B36A</td>
<td bgcolor="#EFE6D4" align="center" width="16%"><strong>LINEN</strong><br />#EFE6D4</td>
<td bgcolor="#D8CDB6" align="center" width="16%"><strong>SAND</strong><br />#D8CDB6</td>
</tr>
</table>

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#241D17` | Text, line art, dark surfaces, hairline borders |
| Terracotta | `#A84F33` | Primary accent: hero, chapter band, buttons, links |
| Olive | `#5B6C3C` | Secondary ground: timeline strip, active reading states |
| Apricot | `#F4B36A` | Large accents only (display italics, timeline dots) |
| Linen | `#EFE6D4` | Main background and type on dark grounds |
| Sand | `#D8CDB6` | Recessed grounds, hover states, marked verses |

**Ground rule:** ink on linen, terracotta or olive; linen type on terracotta, olive or ink; apricot reserved for large accents.

### Typography

Fonts are self-hosted in `assets/fonts/` (SIL Open Font License), including Latin Extended support for Samoan diacritics. Three typefaces, one system — the board is locked.

- **Fraunces 600/700** — wordmark, chapter titles and headings.
- **Lora 400** — scripture and all reading text.
- **Space Mono 400** — small caps labels with wide tracking (+.2em), navigation and interface controls.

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
</p>

| Asset | Intended use |
| --- | --- |
| `assets/lockup-vertical-ink.png` / `-linen.png` | Primary stacked lockup, light or dark ground |
| `assets/lockup-horizontal-ink.png` / `-linen.png` | Horizontal lockup for headers and compact spaces |
| `assets/mark-ink.png` / `assets/mark-linen.png` | Official mark, one ink per ground |
| `assets/wordmark-*.png`, `assets/tagline-*.png` | Wordmark and taglines extracted from the board |
| `assets/app-icon.svg`, `assets/app-icon-light.svg` | App icon variants (terracotta / linen) |
| `assets/favicon.svg`, `assets/favicon.ico` | Favicons |
| `assets/social-card.png` | Social/link preview |
| `assets/motifs/` | Official motif library extracted from the board (single ink, + linen variants) |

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

Icons inherit `currentColor` and are sized in `em`, so they follow the type and the theme rather than needing separate day and night variants. The sprite is preloaded and cached by the service worker.

### Contrast

Measured principal body-text pairs include ink on linen 13.4:1, linen on olive 4.6:1, linen on ink 13.4:1, ink on sand 10.6:1 — and UI borders at 3:1, measured against the actual token pairs rather than by eye. Two deliberate exceptions follow the locked board: its terracotta↔linen pair measures 4.4:1, used for accent labels, links and hero copy exactly as the board's own cream-on-terracotta panels use it, and apricot on terracotta measures 3:1, which is reserved there for large display accents where 3:1 is the threshold. Decorative motif opacity is ornamental and carries no information.



`assets/shadcnspace-ui.css` carries the interface system. It is shadcn/ui's anatomy and tokens — `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--input`, `--ring`, a stepped radius scale, elevation, and one focus ring — applied across button variants (default, outline, secondary, ghost, dark, icon), card, badge, input, tabs, list rows, alerts and separators.

The skin is not shadcn's default. The semantic tokens map onto the brand board, so the interface reads in ink on linen, terracotta or olive — with linen type on the coloured grounds — in Fraunces 600/700 display, Lora 400 body and Space Mono 400 labels, with the official mark and motifs kept as borders, dividers and watermarks. Nothing here is a framework: one static stylesheet, no runtime, no build step.

The reader uses night mode, while the guide and landing pages use light surfaces. `bible.html` redefines the brand primitives on `body.night-reader`; the layer restates its semantic tokens on that same element, so every token resolves to the dark values without a second stylesheet.

## Run Locally

This is a static site built with HTML, CSS, and JavaScript. There is no build process or external runtime dependency.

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
