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
| [`index.html`](index.html) | Project home — motion-wallpaper hero, pathways, verse of the day, help |
| [`landing.html`](landing.html) | Legacy landing page redirect |
| [`bible.html`](bible.html) | Bilingual Bible reader |
| [`history.html`](history.html) | Illustrated historical guide |
| [`bible-kjv.json`](bible-kjv.json) | King James Version text |
| [`bible-samoan.json`](bible-samoan.json) | 1887 Samoan Bible text |

---

## Design System

`assets/tusi-paia.css` is the site's single design source. It implements the supplied **Independent Bible App — Visual Design System** board (Adventist identity design language, independently interpreted), archived at [`assets/design/adventist-visual-design-system.jpg`](assets/design/adventist-visual-design-system.jpg). The former sandstone/red palette, brand board, style sheet, and Tailwind token file have been removed; this stylesheet and the board are the whole system. Do not add parallel stylesheets — every HTML page loads `assets/tusi-paia.css`, and design changes belong there.

### Colour

Purposeful use of colour, per the board's usage guide: orange carries primary actions, charcoal carries text and icons, blue is the sparing accent, and the greys carry surfaces and borders.

| Token | Value | Role |
| --- | --- | --- |
| Advent Orange | `#F57C00` | Primary actions (40–60%) |
| Charcoal | `#1E1E1E` | Text / icons (20–40%) |
| Pure White | `#FFFFFF` | Base |
| Cool Grey | `#E8EEEB` | Surfaces & borders (10–20%) |
| Mid Grey | `#687280` | Borders |
| Advent Blue | `#084FBA` | Accent elements (10–20%) |

Two shades are deepened from the board orange only where contrast requires it: `--orange-text` (`#B85C00`, 4.6:1 on white) for small orange text, and `--orange-deep` (`#D96C00`, 3.5:1) for large display accents and button hover. White on Advent Orange is 2.7:1 and fails WCAG AA, so the primary button pairs **Charcoal text on Orange** (6.2:1) — a one-token change (`--primary-foreground`) if the board's white-on-orange pairing is preferred for large labels.

The footer is the board's charcoal bar with the orange/blue diagonal slash and the spaced **READ · STUDY · GROW** line.

### Typography

| Role | Face (board) | Implementation |
| --- | --- | --- |
| Site-wide default, headings, interface | Advent Sans | `"Advent Sans", "Inter", …` — Inter variable (100–900), latin + latin-ext |
| Bible reader / Scripture | Davanti | `"Davanti", "Source Serif 4", …` — Source Serif 4 variable (200–900, + italics) |

The licensed Advent Sans and Davanti files were not supplied with the board, so both faces are registered from self-hosted SIL OFL 1.1 substitutes that cover Samoan macrons (ā ē ī ō ū) and ʻokina (U+02BB) offline. The brand names lead each stack in `assets/tusi-paia.css`, so licensed WOFF2 files dropped into `assets/fonts/` take over with no code change. Hierarchy follows the board: H1 page title, H2 section title, H3 card title, body text, small/meta text, and Scripture at 18px / 1.8 leading in a 62ch measure. Font licences are in `assets/fonts/OFL-Inter.txt` and `assets/fonts/OFL-SourceSerif4.txt`.

### Layout, components, principles

- **Grid:** 7 equal columns, 24px gutters, 16px page margins (container `76rem`).
- **Components (board anatomy):** orange primary, charcoal secondary, and outline buttons; pill tabs (cool-grey track, white active pill); pill search field; cards & lists with coloured icon tiles and chevrons; orange-ruled verse-highlight cards; settings-style rows for help and disclosures; labelled badges and notices.
- **Principles:** clean and modern · highly readable · purposeful use of colour · consistent spacing · accessible for all. Focus is a 3px Advent Blue outline; motion honours `prefers-reduced-motion` (below).

### Backdrops: fale wallpaper + siapo sections

- **Main-page backdrop (motion):** `assets/fale-wallpaper.js` renders the supplied Samoan fale wallpaper on a fixed full-page canvas behind the home and history pages. The sky follows the real sun over the Gold Coast, with gentle passing showers, drifting mist, and candlelit story silhouettes at night — on loop. The original control bar and wake-lock were removed for site use. `prefers-reduced-motion` renders a single still frame, the hero's **Pause motion** chip freezes the loop on demand, and WebGL failure falls back to a charcoal ground.
- **Section backgrounds:** `assets/siapo.js` weaves the supplied siapo (tapa) cloth off-screen from `assets/siapo/siapo-sprite.webp`, bakes one draped frame, and publishes four crops as CSS variables (`--siapo-main/-left/-right/-centre`). Site sections layer the cloth under translucent white scrims (`--panel-alpha`), so typography always sits on a guaranteed-contrast surface while the pattern shows at the edges. The comparison band uses the dark variant.
- **Bible reader:** loads neither backdrop. It stays on a clean white/cool-grey (or charcoal night) surface with no imagery behind Scripture.

### Official Logo

The site keeps the supplied Tusi Paʻia emblem — an open Bible, a tapa-patterned cross and a vivid red frond — unchanged in the header, home masthead, footer cream-line companion, favicons, app icons, and share preview (`assets/brand/tusi-paia-official-logo.png`, `assets/brand/tusi-paia-logo-linen.png`). Keep its proportions and colours intact; the committed icon PNGs are exports of this artwork. The `assets/motifs/` library remains available as a heritage asset set (the history cover uses the linen compass rosette).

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

Board pairings as implemented: Charcoal on White (16.7:1) and on Cool Grey (14.2:1) for body text; Mid Grey derivatives (`--grey-text`, 5.5:1+) for secondary text; Advent Blue on White (7.4:1) for links; Charcoal on Advent Orange (6.2:1) for primary buttons; deepened orange (`--orange-text`, 4.6:1) for small orange text on light grounds. Verify contrast when introducing new pairings; decorative backdrops never carry text directly — always under a scrimmed surface.

`assets/site-header.js` handles behaviour (language, text size, service worker), not visual design. The reader uses the device's light or dark preference initially; its night-mode button saves an override for the reader only. The home and history pages sit over the motion wallpaper in both day and night frames.

## Run Locally

This is a static site built with HTML, CSS, and JavaScript. There is no build step to serve it and no runtime dependency: everything in `assets/` is committed.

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
  <em>Scripture in two languages. A history carried forward.</em><br />
  <em>Read · Study · Grow</em>
</p>
