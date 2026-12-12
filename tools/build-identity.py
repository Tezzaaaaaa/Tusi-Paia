#!/usr/bin/env python3
"""Regenerate the Tusi Paʻia identity assets from the revival mark and typefaces.

This utility rebuilds typography specimens and legacy vector identity references.
The final website icon, favicon and social-preview exports are always generated
from assets/brand/tusi-paia-official-logo.png, the official full-colour logo.

Requirements
    python3 -m pip install pillow fonttools brotli
    node   +  @resvg/resvg-js   (for SVG rasterisation)

Usage
    python3 tools/build-identity.py [--node-modules /path/to/node_modules]

The -js binding is the only non-Python dependency; if it is missing the script
falls back to ImageMagick's `convert`, which cannot honour the custom ʻokina
subset but will still produce usable plates.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(REPO, "assets")
FONTS = os.path.join(ASSETS, "fonts")
IDENTITY = os.path.join(ASSETS, "identity")
MARK_SVG = os.path.join(IDENTITY, "mark-base.svg")

INK = "#241D17"
TERRA = "#A84F33"
OLIVE = "#5B6C3C"
APRICOT = "#F4B36A"
LINEN = "#EFE6D4"
SAND = "#D8CDB6"

BRAND = {
    "ink": INK,
    "linen": LINEN,
    "terra": TERRA,
    "olive": OLIVE,
    "apricot": APRICOT,
    "sand": SAND,
}

# Font faces loaded by resvg. Latin-ext is listed after latin so macrons resolve.
FONT_FILES = [
    "tp-revival-latin-400-normal.woff2", "tp-revival-latin-ext-400-normal.woff2",
    "tp-revival-latin-600-normal.woff2", "tp-revival-latin-ext-600-normal.woff2",
    "tp-revival-latin-700-normal.woff2", "tp-revival-latin-ext-700-normal.woff2",
    "tp-revival-latin-400-italic.woff2", "tp-revival-latin-ext-400-italic.woff2",
    "tp-display-latin-400-normal.woff2", "tp-display-latin-ext-400-normal.woff2",
    "tp-display-latin-600-normal.woff2", "tp-display-latin-ext-600-normal.woff2",
    "tp-display-latin-700-normal.woff2", "tp-display-latin-ext-700-normal.woff2",
    "tp-display-latin-400-italic.woff2", "tp-display-latin-ext-400-italic.woff2",
    "tp-display-latin-600-italic.woff2", "tp-display-latin-ext-600-italic.woff2",
    "tp-label-latin-400-normal.woff2", "tp-label-latin-ext-400-normal.woff2",
    "tp-label-latin-600-normal.woff2", "tp-label-latin-ext-600-normal.woff2",
    "tp-label-okina-400.woff2",
]

OKINA = "&#699;"          # U+02BB, written as an entity so the source stays ASCII-safe


# --------------------------------------------------------------------------- mark

def read_mark() -> tuple[str, str, float, float, float, float]:
    """Return (path d, inner svg, viewBox x, y, w, h) for the revival mark."""
    svg = open(MARK_SVG, encoding="utf-8").read()
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', svg).group(1).split()]
    d = re.search(r'd="([^"]+)"', svg).group(1)
    inner = re.sub(r"^<svg[^>]*>", "", svg)
    inner = re.sub(r"</svg>\s*$", "", inner)
    return d, inner, vb[0], vb[1], vb[2], vb[3]


MARK_D, MARK_INNER, VBX, VBY, VBW, VBH = read_mark()
ASPECT = VBW / VBH


def mark_at(fill: str, width: float, x: float, y: float) -> str:
    """The mark placed at (x, y) scaled to `width`, filled with `fill`."""
    s = width / VBW
    return (
        f'<g transform="translate({x:.2f} {y:.2f}) scale({s:.6f}) '
        f'translate({-VBX:.2f} {-VBY:.2f})"><path d="{MARK_D}" fill="{fill}"/></g>'
    )


def mark_svg(fill: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VBX} {VBY} {VBW} {VBH}" '
        f'fill="{fill}" role="img" aria-label="Tusi Pa{OKINA}ia"><path d="{MARK_D}"/></svg>'
    )


# --------------------------------------------------------------------------- raster

class Raster:
    """Rasterise SVG strings, preferring @resvg/resvg-js then ImageMagick."""

    def __init__(self, node_modules: str | None):
        self.tmp = tempfile.mkdtemp(prefix="tusi-paia-")
        self.has_resvg = False
        self.module = None
        # NODE_PATH may list several directories; try each for @resvg/resvg-js
        candidates = [p for p in (node_modules or "").split(os.pathsep) if p]
        for cand in candidates:
            for base in (cand, os.path.join(cand, "node_modules")):
                # resvg-js may be installed at <base>/@resvg/resvg-js or be the
                # package root itself (unpacked tarball); require() tells us which.
                for spec in (base, os.path.join(base, "@resvg", "resvg-js")):
                    probe = os.path.join(self.tmp, "probe.js")
                    open(probe, "w").write(
                        "try { const m = require(" + json.dumps(spec) + "); "
                        "if (m && m.Resvg) console.log('ok'); } catch (e) { console.error('no') }"
                    )
                    r = subprocess.run(["node", probe], capture_output=True, text=True)
                    if "ok" in r.stdout:
                        self.has_resvg = True
                        self.module = spec
                        return

    def render(self, svg: str, out: str, width: int) -> None:
        if self.has_resvg:
            self._resvg(svg, out, width)
        else:
            self._magick(svg, out, width)

    def _ttf_fonts(self) -> str:
        """resvg's fontdb mis-reads some WOFF2 encodings, so rasterise from
        decompressed TTF copies. The shipped web fonts are unaffected."""
        if getattr(self, "_ttfs", None) is not None:
            return self._ttfs
        from fontTools.ttLib import TTFont
        paths = []
        for name in FONT_FILES:
            src = os.path.join(FONTS, name)
            dst = os.path.join(self.tmp, name.replace(".woff2", ".ttf"))
            font = TTFont(src)
            font.flavor = None
            font.save(dst)
            paths.append(dst)
        self._ttfs = json.dumps(paths)
        return self._ttfs

    def _resvg(self, svg: str, out: str, width: int) -> None:
        svg_path = os.path.join(self.tmp, "in.svg")
        js_path = os.path.join(self.tmp, "run.js")
        # resvg chokes on HTML comments in some builds; strip them defensively
        open(svg_path, "w", encoding="utf-8").write(re.sub(r"<!--.*?-->", "", svg, flags=re.S))
        fonts = self._ttf_fonts()
        mod = json.dumps(self.module)
        open(js_path, "w").write(f"""
const fs = require('fs');
const {{ Resvg }} = require({mod});
const svg = fs.readFileSync({json.dumps(svg_path)}, 'utf8');
const r = new Resvg(svg, {{
  font: {{ fontFiles: {fonts}, loadSystemFonts: false, defaultFontFamily: 'Tusi Paia Revival' }},
  fitTo: {{ mode: 'width', value: {width} }}
}});
fs.writeFileSync({json.dumps(out)}, r.render().asPng());
""")
        subprocess.run(["node", js_path], check=True, capture_output=True)

    def _magick(self, svg: str, out: str, width: int) -> None:
        svg_path = os.path.join(self.tmp, "in.svg")
        open(svg_path, "w", encoding="utf-8").write(svg)
        subprocess.run(["convert", "-background", "none", svg_path, "-resize", f"{width}x",
                        out], check=True, capture_output=True)


# --------------------------------------------------------------------------- plates

def wordmark_plate(colour: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="240" viewBox="0 0 1040 240">
<text x="6" y="176" font-family="Tusi Paia Revival" font-size="190" font-weight="600" fill="{colour}">Tusi Pa{OKINA}ia</text></svg>'''


def stacked_lockup(colour: str) -> str:
    mw = 620
    mh = mw / ASPECT
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="{int(mh) + 430}" viewBox="0 0 1100 {int(mh) + 430}">
{mark_at(colour, mw, (1100 - mw) / 2, 0)}
<text x="550" y="{int(mh) + 190}" text-anchor="middle" font-family="Tusi Paia Revival" font-size="150" font-weight="600" fill="{colour}">Tusi Pa{OKINA}ia</text>
<text x="550" y="{int(mh) + 262}" text-anchor="middle" font-family="Tusi Paia Label" font-size="28" letter-spacing="17" fill="{colour}">SAMOAN BIBLE</text>
<text x="550" y="{int(mh) + 322}" text-anchor="middle" font-family="Tusi Paia Label" font-size="22" letter-spacing="9.5" fill="{colour}">TUSI PA{OKINA}IA I LE GAGANA SAMOA</text>
</svg>'''


def horizontal_lockup(colour: str) -> str:
    mh = 230
    mw = mh * ASPECT
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="400" viewBox="0 0 1600 400">
{mark_at(colour, mw, 0, (400 - mh) / 2)}
<text x="{mw + 62:.0f}" y="238" font-family="Tusi Paia Revival" font-size="138" font-weight="600" fill="{colour}">Tusi Pa{OKINA}ia</text>
<text x="{mw + 68:.0f}" y="304" font-family="Tusi Paia Label" font-size="26" letter-spacing="13" fill="{colour}">SAMOAN BIBLE</text>
<text x="{mw + 69:.0f}" y="352" font-family="Tusi Paia Label" font-size="20" letter-spacing="7.4" fill="{colour}">TUSI PA{OKINA}IA I LE GAGANA SAMOA</text>
</svg>'''


def specimen_plate(width: int = 1600) -> str:
    pad, cx = 96, width / 2
    total = width - 2 * pad
    rows = []

    def row(chars: str, y: int, size: int, weight: int) -> None:
        step = total / len(chars)
        for i, ch in enumerate(chars):
            x = pad + step * (i + 0.5)
            rows.append(
                f'<text x="{x:.1f}" y="{y}" text-anchor="middle" font-family="Tusi Paia Revival" '
                f'font-size="{size}" font-weight="{weight}" fill="{INK}">{ch}</text>'
            )

    row("ABCDEFGHIJKLM", 430, 120, 600)
    row("NOPQRSTUVWXYZ", 566, 120, 600)
    row("abcdefghijklm", 706, 88, 400)
    row("nopqrstuvwxyz", 800, 88, 400)
    row("0123456789", 936, 94, 400)

    macrons = [("&#256;", "&#257;"), ("&#274;", "&#275;"), ("&#298;", "&#299;"),
               ("&#332;", "&#333;"), ("&#362;", "&#363;")]
    for i, (up, low) in enumerate(macrons):
        x = pad + total * (i + 0.5) / len(macrons)
        rows.append(f'<text x="{x:.1f}" y="1054" text-anchor="middle" font-family="Tusi Paia Revival" '
                    f'font-size="76" font-weight="600" fill="{TERRA}">{up}</text>')
        rows.append(f'<text x="{x:.1f}" y="1136" text-anchor="middle" font-family="Tusi Paia Revival" '
                    f'font-size="76" font-weight="400" fill="{TERRA}">{low}</text>')

    body = "\n".join(rows)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="1300" viewBox="0 0 {width} 1300">
<rect width="{width}" height="1300" fill="{LINEN}"/>
<text x="{cx}" y="158" text-anchor="middle" font-family="Tusi Paia Revival" font-size="106" font-weight="600" letter-spacing="4" fill="{INK}">TUSI PA{OKINA}IA</text>
<text x="{cx}" y="226" text-anchor="middle" font-family="Tusi Paia Label" font-size="26" letter-spacing="15" fill="{INK}">SAMOAN BIBLE  TYPE  REVIVAL</text>
<line x1="{pad}" y1="286" x2="{width - pad}" y2="286" stroke="{INK}" stroke-width="3"/>
{body}
<line x1="{pad}" y1="1186" x2="{width - pad}" y2="1186" stroke="{INK}" stroke-width="3"/>
<text x="{cx}" y="1248" text-anchor="middle" font-family="Tusi Paia Label" font-size="25" letter-spacing="6" fill="{INK}">O LE FEAGAIGA FOU LEA &#183; NA OLA SETU I TAUSAGA E TASI LE SELAU MA LE LIMA</text>
</svg>'''


def text_tagline(text: str, colour: str, size: int, tracking: float) -> str:
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="{int(size * 2.2)}" '
            f'viewBox="0 0 1000 {int(size * 2.2)}">'
            f'<text x="0" y="{int(size * 1.3)}" font-family="Tusi Paia Label" font-size="{size}" '
            f'letter-spacing="{tracking}" fill="{colour}">{text}</text></svg>')


def social_card() -> str:
    mark_w = 300
    mark_h = mark_w / ASPECT
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="{TERRA}"/>
<g opacity="0.13" fill="none" stroke="{LINEN}" stroke-width="1.5" transform="translate(940 300)">
  <circle r="210"/><circle r="168"/><circle r="126"/>
  <path d="M0 -226 L0 226 M-226 0 L226 0 M-160 -160 L160 160 M-160 160 L160 -160"/>
</g>
{mark_at(LINEN, mark_w, (1200 - mark_w) / 2, 56)}
<text x="600" y="472" text-anchor="middle" font-family="Tusi Paia Revival" font-size="92" font-weight="600" fill="{LINEN}">Tusi Pa{OKINA}ia</text>
<text x="600" y="528" text-anchor="middle" font-family="Tusi Paia Label" font-size="22" letter-spacing="14" fill="{LINEN}">SAMOAN BIBLE</text>
<text x="600" y="574" text-anchor="middle" font-family="Tusi Paia Label" font-size="17" letter-spacing="7.2" fill="{APRICOT}">TUSI PA{OKINA}IA I LE GAGANA SAMOA</text>
</svg>'''


# --------------------------------------------------------------------------- icons

def icon_glyph(fill: str, ground: str) -> str:
    """Simplified mark for 16–180 px: open book, cross and wheat knocked out."""
    return (
        f'<path fill="{fill}" d="M50 30 C38 24 22 27 7 33 C4 47 4 66 8 82 C23 77 38 78 50 85 '
        f'C62 78 77 77 92 82 C96 66 96 47 93 33 C78 27 62 24 50 30 Z"/>'
        f'<path d="M50 31 L50 84" stroke="{ground}" stroke-width="2.2" fill="none"/>'
        f'<rect x="26" y="40" width="5.6" height="24" rx="0.5" fill="{ground}"/>'
        f'<rect x="20.4" y="46.6" width="16.8" height="5.4" rx="0.5" fill="{ground}"/>'
        f'<path d="M64 81 C60 70 61.5 60 67 51" stroke="{ground}" stroke-width="2.2" fill="none" '
        f'stroke-linecap="round"/>'
        f'<path fill="{ground}" d="M66.4 62.5 C69.4 58.2 74 58.2 76.8 60.8 C73.2 65 68.8 66 66.4 62.5 Z"/>'
        f'<path fill="{ground}" d="M67.2 54 C70.2 49.7 74.8 49.7 77.6 52.3 C74 56.5 69.6 57.5 67.2 54 Z"/>'
        f'<path fill="{ground}" d="M67.8 69.5 C70.8 65.2 75.4 65.2 78.2 67.8 C74.6 72 70.2 73 67.8 69.5 Z"/>'
    )


def glyph_tile(size: int, radius_frac: float, fill_frac: float,
               ground: str = TERRA, fill: str = LINEN, stroke: str | None = None) -> str:
    r = round(size * radius_frac) if radius_frac else 0
    s = size / 100.0 * fill_frac
    off = (size - 100 * s) / 2
    rx = f'rx="{r}"' if r else ""
    border = ""
    if stroke:
        border = (f'<rect x="0.7" y="0.7" width="{size - 1.4}" height="{size - 1.4}" '
                  f'rx="{max(r - 1, 0)}" fill="none" stroke="{stroke}" '
                  f'stroke-width="{max(size * 0.011, 1):.2f}"/>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
            f'viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" {rx} fill="{ground}"/>'
            f'{border}<g transform="translate({off:.2f} {off:.2f}) scale({s:.5f})">'
            f'{icon_glyph(fill, ground)}</g></svg>')


def mark_tile(size: int, fill_frac: float, ground: str, fill: str,
              radius_frac: float = 0.2237, stroke: str | None = None) -> str:
    r = round(size * radius_frac) if radius_frac else 0
    mw = size * fill_frac
    mh = mw / ASPECT
    rx = f'rx="{r}"' if r else ""
    border = ""
    if stroke:
        border = (f'<rect x="0.7" y="0.7" width="{size - 1.4}" height="{size - 1.4}" '
                  f'rx="{max(r - 1, 0)}" fill="none" stroke="{stroke}" '
                  f'stroke-width="{max(size * 0.008, 1):.2f}"/>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
            f'viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" {rx} fill="{ground}"/>'
            f'{border}{mark_at(fill, mw, (size - mw) / 2, (size - mh) / 2)}</svg>')


# --------------------------------------------------------------------------- main

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--node-modules", default=os.environ.get("NODE_PATH"),
                    help="directory containing @resvg/resvg-js")
    args = ap.parse_args()

    os.makedirs(IDENTITY, exist_ok=True)
    raster = Raster(args.node_modules)
    print("rasteriser:", "resvg" if raster.has_resvg else "imagemagick")

    def out(path: str) -> str:
        return os.path.join(ASSETS, path)

    # 1. marks in every brand colour, vector + raster
    for name, colour in BRAND.items():
        svg = mark_svg(colour)
        open(os.path.join(IDENTITY, f"mark-{name}.svg"), "w", encoding="utf-8").write(svg)
        raster.render(svg, os.path.join(IDENTITY, f"mark-{name}.png"), 1400)
        print("mark", name)
    # lowercase aliases used by the pages and the service worker
    for name, colour in (("ink", INK), ("linen", LINEN), ("terra", TERRA)):
        svg = mark_svg(colour)
        open(out(f"mark-{name}.svg"), "w", encoding="utf-8").write(svg)
        raster.render(svg, out(f"mark-{name}.png"), 1400)

    # 2. wordmark and taglines
    for name, colour in (("ink", INK), ("linen", LINEN)):
        raster.render(wordmark_plate(colour), out(f"wordmark-{name}.png"), 1400)
        raster.render(text_tagline("SAMOAN BIBLE", colour, 58, 28),
                      out(f"tagline-samoan-bible-{name}.png"), 1400)
        raster.render(text_tagline(f"TUSI PA{OKINA}IA I LE GAGANA SAMOA", colour, 46, 22),
                      out(f"tagline-gagana-samoa-{name}.png"), 1400)
        raster.render(text_tagline("WORD &#183; LIGHT &#183; LIFE", colour, 50, 24),
                      out(f"tagline-word-light-life-{name}.png"), 1400)
    print("wordmark + taglines")

    # 3. lockups
    for name, colour in (("ink", INK), ("linen", LINEN)):
        stacked = stacked_lockup(colour)
        open(out(f"lockup-vertical-{name}.svg"), "w", encoding="utf-8").write(stacked)
        raster.render(stacked, out(f"lockup-vertical-{name}.png"), 1100)
        horizontal = horizontal_lockup(colour)
        open(out(f"lockup-horizontal-{name}.svg"), "w", encoding="utf-8").write(horizontal)
        raster.render(horizontal, out(f"lockup-horizontal-{name}.png"), 1600)
    print("lockups")

    # 4. specimen
    specimen = specimen_plate()
    open(out("type-specimen.svg"), "w", encoding="utf-8").write(specimen)
    raster.render(specimen, out("type-specimen.png"), 1600)
    print("specimen")

    # 5. icons
    for size in (192, 512, 1024):
        raster.render(mark_tile(size, 0.70, TERRA, LINEN), out(f"icon-{size}.png"), size)
    for size in (512, 1024):
        raster.render(mark_tile(size, 0.56, TERRA, LINEN, radius_frac=0),
                      out(f"icon-maskable-{size}.png"), size)
    raster.render(mark_tile(512, 0.70, OLIVE, LINEN), out("app-icon-olive-512.png"), 512)
    light = mark_tile(512, 0.70, LINEN, INK, stroke=INK)
    open(out("app-icon-light.svg"), "w", encoding="utf-8").write(light)
    raster.render(light, out("app-icon-light-512.png"), 512)
    open(out("app-icon.svg"), "w", encoding="utf-8").write(mark_tile(512, 0.70, TERRA, LINEN))

    # small glyph icons
    small = {"f16": (16, 0.24, 0.98, None), "f32": (32, 0.22, 0.96, None),
             "f48": (48, 0.20, 0.94, None), "f64": (64, 0.20, 0.94, None),
             "apple": (180, 0.0, 0.80, INK)}
    for name, (size, rad, fill, stroke) in small.items():
        raster.render(glyph_tile(size, rad, fill, stroke=stroke),
                      os.path.join(raster.tmp, f"{name}.png"), size)
    open(out("favicon.svg"), "w", encoding="utf-8").write(glyph_tile(64, 0.20, 0.94))

    from PIL import Image
    Image.open(os.path.join(raster.tmp, "f32.png")).convert("RGBA").save(out("favicon-32.png"))
    Image.open(os.path.join(raster.tmp, "f64.png")).convert("RGBA").save(out("favicon-64.png"))
    Image.open(os.path.join(raster.tmp, "f64.png")).convert("RGBA").save(
        out("favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
    Image.open(os.path.join(raster.tmp, "apple.png")).convert("RGB").save(out("apple-touch-180.png"))
    print("icons + favicons")

    # 6. Preserve the supplied full-colour logo across all public-facing icons.
    # These canonical exports deliberately replace the legacy palette-based mark.
    logo_path = out("brand/tusi-paia-official-logo.png")
    logo = Image.open(logo_path).convert("RGBA")
    ground = (255, 255, 255)

    def logo_icon(size: int, scale: float = 1.0):
        side = round(size * scale)
        mark = logo.resize((side, side), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", (size, size), (*ground, 255))
        canvas.alpha_composite(mark, ((size - side) // 2, (size - side) // 2))
        return canvas.convert("RGB")

    for size in (192, 512, 1024):
        logo_icon(size).save(out(f"icon-{size}.png"), optimize=True)
    for size in (512, 1024):
        logo_icon(size, 0.8).save(out(f"icon-maskable-{size}.png"), optimize=True)
    logo_icon(512).save(out("app-icon-light-512.png"), optimize=True)
    logo_icon(512).save(out("app-icon-olive-512.png"), optimize=True)
    logo_icon(32).save(out("favicon-32.png"), optimize=True)
    logo_icon(64).save(out("favicon-64.png"), optimize=True)
    logo_icon(64).save(out("favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
    logo_icon(180).save(out("apple-touch-180.png"), optimize=True)
    social = Image.new("RGB", (1200, 630), ground)
    social.paste(logo_icon(560), ((1200 - 560) // 2, (630 - 560) // 2))
    social.save(out("social-card.png"), optimize=True)

    # SVG aliases remain available to older integrations without duplicating art.
    image_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><image href="icon-512.png" width="512" height="512"/></svg>'
    open(out("app-icon.svg"), "w", encoding="utf-8").write(image_svg)
    open(out("app-icon-light.svg"), "w", encoding="utf-8").write(image_svg)
    favicon_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><image href="favicon-64.png" width="64" height="64"/></svg>'
    open(out("favicon.svg"), "w", encoding="utf-8").write(favicon_svg)
    mark_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="760" viewBox="0 0 760 760"><image href="brand/tusi-paia-official-logo.png" width="760" height="760"/></svg>'
    open(out("tusi-paia-mark.svg"), "w", encoding="utf-8").write(mark_svg)
    print("official logo app icons, favicons + social card")

    shutil.rmtree(raster.tmp, ignore_errors=True)
    print("ALL DONE")
    return 0


if __name__ == "__main__":
    sys.exit(main())
