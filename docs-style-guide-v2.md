# Tusi Pa'ia — Style Guide v2
*Read. Reflect. Grow.* · shadcn/ui structure · Lucide icons (stroke 1.5)

## What changed
- One accent: Advent Red for actions, verse numbers and focus. Teal, Green and Gold are status and highlight only.
- Samoan pattern appears once per screen (a thin siapo divider or the reader footer). It never sits behind text.
- Flat surfaces, 1px borders, one soft shadow. No gradients or heavy ornament.
- Dark and Sepia themes use the same tokens.

## Colour tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| background | #F8F3E6 Sandstone | #1C1917 | Page |
| foreground | #2E2A26 Charcoal | #F1EBDD | Text |
| primary | #8B1E2D Advent Red | #C0485A | Actions, verse numbers |
| muted / border | #EFE8D6 / #E2D9C4 | #2D2823 / #3A342E | Quiet surfaces, lines |
| success | #4F7F5F | same | Online / synced |
| info | #1F6B7A | same | Notes, links to cross-refs |
| warning / highlight | #D4AF37 | same | Saving, verse highlight, hover accent |

## Typography (locked)
| Role | Font | Where |
|---|---|---|
| Scripture | Davanti | Verses, reader text (18px default, line-height 1.8, 62ch) |
| Headings | Advent Sans Bold | Titles, book names |
| UI and body | Open Sans | Buttons, menus, settings |
| International | Noto Sans / Noto Serif | Other languages and missing glyphs |

Scale: 14 / 16 / 18 (reader) / 20 / 24 / 32.

## Layout
- Spacing: 4, 8, 16, 24, 32.
- Radius: sm 4, md 8, lg 12.
- Reader column max 62ch, centred, 16px side padding on mobile.

## Components
- Buttons: Primary (red), Secondary (charcoal), Outline, Ghost, Icon. Height 40px.
- Book row: BookOpen icon, title, "1 chapter · 50 verses", ChevronRight.
- Reader controls: Menu, Search, chapter selector, prev/next, Aa size slider, theme toggle (Light / Dark / Sepia).
- Verse actions: Bookmark, Share, Highlight, Copy.
- Status: green Online / Synced, gold Saving…, red Error.

## Lucide icons
Home, BookOpen, Search, Bookmark, Settings, Sun, Moon, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Menu, Info, Share2, Type (Aa), Highlighter, Copy, Check, AlertTriangle. Size 20px (16 small, 24 large), stroke 1.5, `currentColor`.

## Logo
- Use the full seal on splash and About only.
- In the app header use the cross, book and hibiscus mark with the "Tusi Pa'ia" wordmark.
- The sandstone version goes on light backgrounds and the black version on dark.
- Keep clear space of at least half the cross width.

## Principles
Readability first · minimal interface · timeless design · Samoan heritage · spiritual focus.

## Setup
```bash
npx shadcn@latest init        # style: new-york, base colour: neutral, CSS variables: yes
npm i lucide-react
```
Replace the generated `globals.css` and `tailwind.config.ts` with the files provided. Place Davanti and Advent Sans WOFF2 files in `/public/fonts`.
