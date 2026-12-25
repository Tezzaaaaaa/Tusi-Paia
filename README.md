# Tusi Paʻia

<p align="center">
  <img src="assets/brand/teuila-cross-primary.png" alt="Tusi Paʻia emblem: the teuila (red ginger) wrapping a cross" width="300" />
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

`assets/tusi-paia.css` is the site's single design source. It implements the official **Tusi Paʻia — Visual Design System v2.0** sheet (archived at [`assets/design/tusi-paia-design-system-v2.pdf`](assets/design/tusi-paia-design-system-v2.pdf)) in **Shadcn Space style**: shadcn/ui token architecture and component anatomy (Button, Card, Badge, Tabs, Input, Accordion, Navbar, Footer blocks) with Lucide icons, ported to this static site's one stylesheet — there is no framework build step. Do not add parallel stylesheets; every page loads `assets/tusi-paia.css`, and design changes belong there.

### Colour

| Token | Value | Role |
| --- | --- | --- |
| Teuila Red | `#D4202F` | Primary / action (30–40%) |
| Leaf Green | `#2E7D46` | Accent / links (10–15%) |
| Cream | `#F3EBDD` | Base / scripture background |
| Ink Black | `#0B0B0B` | Text / dark-mode base (with Cream, 40–50%) |
| Mid Grey | `#8A8A86` | Borders / muted (decorative) |
| White | `#FFFFFF` | Surface |

Usage per the sheet: red and green are never placed side by side as text, and every pairing is contrast-checked. Where a sheet colour cannot carry text at AA it is deepened only for text: `--red-text` (`#BE1A28`) for small red text on cream, `--muted-ink` (`#62625D`, 5.2:1 on cream) for secondary text because Mid Grey alone is 3.5:1 on white, and `--red-text-on-dark` (`#FF8A93`) for small red text on ink. Dark derived pairings: white on Teuila Red 5.2:1, Leaf Green on white 5.1:1. The reader's night mode uses the sheet's Ink Black base.

### Typography

| Role | Face | Implementation |
| --- | --- | --- |
| Interface: navigation, buttons, menus, labels, controls, settings | Advent Sans | Static Regular/SemiBold/Bold built from the official source ([adventistchurch/adventsans](https://github.com/adventistchurch/adventsans)), subset to latin + latin-ext WOFF2 (`assets/fonts/advent-sans-*-*.woff2`); Inter remains registered as a fallback |
| Titles: Bible book titles, major headings, section titles, prominent references | Cormorant SC (Google Fonts) | 400/600/700 normal, latin + latin-ext (`assets/fonts/cormorant-sc-*.woff2`) |
| Scripture & verse display | Source Serif 4 (Google Fonts) | Variable 200–900 + genuine italics, latin + latin-ext (`assets/fonts/source-serif-4-*.woff2`) |

Hierarchy follows the sheet: H1 32 bold · H2 24 semibold · H3 18 medium · body 14–16 · verse serif (web default 18px/1.75 in a 62ch measure, scalable with A−/A+). All three families are SIL OFL 1.1 (licences in `assets/fonts/OFL-*.txt`) and were verified to cover Samoan macrons (ā ē ī ō ū) and ʻokina (U+02BB) in both subsets — latin faces carry U+02BB and punctuation, latin-ext faces carry the macrons. `font-synthesis: none` prevents faux bold/italic; only the three essential latin faces are preloaded. Buttons allow ~20% longer Samoan strings.

### Layout, components, principles

- **Grid:** 12 columns desktop / 6 mobile, 24px gutters, 16px margins (container `80rem`). **Spacing:** 4 · 8 · 12 · 16 · 24 · 32. **Radius:** 6 · 8 · 12 · 16. **Elevation:** none · sm · md.
- **Components (shadcn anatomy):** red primary / ink secondary / outline buttons; muted-track Tabs with inverted active segment (the sheet's EN | SM toggle pattern, also used for the reader's language switch); white inputs with a red focus ring; solid white Cards with icon tiles (red/green/ink); cream verse-highlight panels with a Teuila left rule; accordion-style disclosures; segmented progress; labelled badges and notices. The footer is the sheet's Ink Black bar with the bilingual tagline **Faitau · Suesue · Tupu — Read · Study · Grow**.
- **Principles:** reverent, clean and modern · highly readable Scripture · bilingual equality (EN | SM) · culturally rooted (teuila motif) · purposeful colour, consistent spacing. Focus is a 2px Teuila Red ring; motion honours `prefers-reduced-motion` (below).

### Imagery: fale wallpaper + siapo texture

- **Fale wallpaper (motion):** `assets/fale-wallpaper.js` renders the supplied Samoan fale wallpaper on loop — the sky follows the real sun over the Gold Coast, with gentle passing showers, drifting mist, and candlelit story silhouettes at night. On the **homepage it fills the entire page background** (fixed canvas under a barely-there cream veil; welcome wording sits directly on it with transparent backgrounds and a soft halo that carries legibility, home sections are transparent, cards stay solid). On the history page it sits inside the cover media panel. The **Pause motion** toggle freezes the loop on demand; `prefers-reduced-motion` renders a single still frame, and WebGL failure falls back to the cream/ink grounds. The original control bar and wake-lock were removed for site use.
- **Siapo texture:** `assets/siapo.js` weaves the supplied siapo (tapa) cloth off-screen from `assets/siapo/siapo-sprite.webp` and publishes crops as CSS variables (`--siapo-main/-left/-right/-centre`). It sits at very low presence under the history sections (the comparison band uses the dark variant); text always sits on a guaranteed-contrast surface.
- **Bible reader:** loads neither backdrop. Scripture stays on a clean cream/white card (or Ink Black night surface) with no imagery behind the text.

### Official Logo — Teuila & Cross

The official mark is a Samoan teuila (red ginger) wrapping a Latin cross — no open book, never gold (`assets/brand/teuila-cross-*`):

- **Primary** (cream on black tile): app icon (centred, 12% padding on maskable), splash/loading.
- **Black on white**: light surfaces (header on light pages).
- **Monochrome white**: dark surfaces (footer, night header).
- **Full colour** (red & green): on cream/white where contrast passes (hero emblem).

Keep clear space equal to the cross arm width and never render below 24px, stretch, or recolour the mark. The committed PNG icons and share preview are exports of the Primary tile; the `assets/motifs/` library remains as a heritage asset set.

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

Sheet pairings as implemented: Ink on Cream (16.6:1) and on White (19.7:1) for body text; `--muted-ink` (5.2:1 on cream) for secondary text; Leaf Green on White (5.1:1) for links; white on Teuila Red (5.2:1) for primary buttons; deepened `--red-text` for small red text on light grounds. Verify contrast when introducing new pairings; decorative imagery never carries text directly — always inside its own panel or under a scrimmed surface.

`assets/site-header.js` handles behaviour (language, text size, service worker), not visual design. The reader uses the device's light or dark preference initially; its night-mode button saves an override for the reader only. The fale wallpaper fills the homepage background (history keeps its cover panel) in both day and night frames, under only a light cream veil with text halos for legibility.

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
