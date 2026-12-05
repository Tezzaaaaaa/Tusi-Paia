#!/usr/bin/env python3
"""Regenerate identity assets: wordmark/tagline extracts, lockups, app icons,
favicons and the social card — all from the official brand board art."""
import os, sys, base64
import pymupdf
from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(REPO, "assets")
MOTIFS = os.path.join(ASSETS, "motifs")

INK = (36, 29, 23); TERRA = (168, 79, 51); OLIVE = (91, 108, 60)
APRICOT = (244, 179, 106); LINEN = (239, 230, 212); SAND = (216, 205, 182)

PDF = sys.argv[1] if len(sys.argv) > 1 else "/tmp/brand-board.pdf"
doc = pymupdf.open(PDF)

def render(page_no, zoom):
    pix = doc[page_no].get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)

def to_alpha(img, bg, fg, lo=0.10):
    """Generic: map a two-tone crop (bg colour -> fg colour) to transparent fg art."""
    L = img.convert("L")
    px = L.load()
    w, h = L.size
    out = Image.new("RGBA", (w, h))
    opx = out.load()
    for y in range(h):
        for x in range(w):
            v = px[x, y]
            al = (v - bg) / float(fg - bg)
            al = 0.0 if al < lo else (1.0 if al > 1 else al)
            opx[x, y] = (INK[0], INK[1], INK[2], int(al * 255))
    return out

def trim(img, pad=4):
    bbox = img.getchannel("A").getbbox()
    if not bbox:
        return img
    x0, y0, x1, y1 = bbox
    return img.crop((max(0, x0 - pad), max(0, y0 - pad),
                     min(img.width, x1 + pad), min(img.height, y1 + pad)))

def tint(img, rgb):
    out = img.copy()
    r, g, b, a = out.split()
    solid = Image.new("RGBA", out.size, (rgb[0], rgb[1], rgb[2], 0))
    solid.putalpha(a)
    return solid

def save(img, path, maxdim=None):
    if maxdim and max(img.size) > maxdim:
        s = maxdim / float(max(img.size))
        img = img.resize((int(img.width * s), int(img.height * s)), Image.LANCZOS)
    img.save(path)
    print("wrote", os.path.relpath(path, REPO), img.size)
    return img

def scaled(img, width=None, height=None):
    w, h = img.size
    if width:
        s = width / float(w); return img.resize((width, int(h * s)), Image.LANCZOS)
    s = height / float(h); return img.resize((int(w * s), height), Image.LANCZOS)

# ---- wordmark + taglines straight off the board (real Fraunces / Space Mono art)
p0 = render(0, 6)                                   # 6480 x 4500
wordmark = trim(to_alpha(p0.crop((int(79 * 6), int(211 * 6), int(489 * 6), int(277 * 6))), 232, 34))
save(wordmark, f"{ASSETS}/wordmark-ink.png", maxdim=1600)
save(tint(wordmark, LINEN), f"{ASSETS}/wordmark-linen.png", maxdim=1600)

tag_samoan = trim(to_alpha(p0.crop((int(79 * 6), int(304 * 6), int(203 * 6), int(315 * 6))), 232, 34))
save(tag_samoan, f"{ASSETS}/tagline-samoan-bible-ink.png", maxdim=800)
save(tint(tag_samoan, LINEN), f"{ASSETS}/tagline-samoan-bible-linen.png", maxdim=800)

p1 = render(1, 6)                                   # 5400 x 3240, terracotta panel
tag_wll = trim(to_alpha(p1.crop((int(154 * 6), int(382 * 6), int(285 * 6), int(393 * 6))), 108, 226))
save(tag_wll, f"{ASSETS}/tagline-word-light-life-linen.png", maxdim=800)
save(tint(tag_wll, INK), f"{ASSETS}/tagline-word-light-life-ink.png", maxdim=800)

MARK = Image.open(f"{ASSETS}/mark-ink.png")
WORD = Image.open(f"{ASSETS}/wordmark-ink.png")
TAG_S = Image.open(f"{ASSETS}/tagline-samoan-bible-ink.png")
TAG_W = Image.open(f"{ASSETS}/tagline-word-light-life-linen.png")

# ---- lockups (vertical + horizontal, ink + linen)
def vertical(rgb):
    mark = scaled(tint(MARK, rgb), width=420)
    word = scaled(tint(WORD, rgb), width=560)
    tag = scaled(tint(TAG_S, rgb), width=250)
    gap1, gap2 = 46, 30
    h = mark.height + gap1 + word.height + gap2 + tag.height
    out = Image.new("RGBA", (560, h), (0, 0, 0, 0))
    y = 0
    for part, w in ((mark, 420), (word, 560), (tag, 250)):
        out.paste(part, ((560 - w) // 2, y), part)
        y += part.height + (gap1 if part is mark else gap2 if part is word else 0)
    return out

def horizontal(rgb):
    mark = scaled(tint(MARK, rgb), height=150)
    word = scaled(tint(WORD, rgb), height=64)
    tag = scaled(tint(TAG_S, rgb), height=20)
    right_w = max(word.width, tag.width)
    gap = 34
    out = Image.new("RGBA", (mark.width + gap + right_w, max(mark.height, word.height + 18 + tag.height)), (0, 0, 0, 0))
    out.paste(mark, (0, (out.height - mark.height) // 2), mark)
    rx = mark.width + gap
    ry = (out.height - (word.height + 18 + tag.height)) // 2
    out.paste(word, (rx, ry), word)
    out.paste(tag, (rx, ry + word.height + 18), tag)
    return out

save(vertical(INK), f"{ASSETS}/lockup-vertical-ink.png")
save(vertical(LINEN), f"{ASSETS}/lockup-vertical-linen.png")
save(horizontal(INK), f"{ASSETS}/lockup-horizontal-ink.png")
save(horizontal(LINEN), f"{ASSETS}/lockup-horizontal-linen.png")

# ---- app icons: rounded squircle, mark centred
def icon(size, ground, mark_frac, radius=None, bg=INK):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    from PIL import ImageDraw
    dr = ImageDraw.Draw(d)
    r = radius if radius else int(size * 0.2237)
    dr.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=ground)
    img = Image.alpha_composite(img, d)
    m = tint(MARK, bg)
    mw = int(size * mark_frac)
    m = scaled(m, width=mw)
    img.paste(m, ((size - m.width) // 2, (size - m.height) // 2), m)
    return img

for name, size in (("icon-192", 192), ("icon-512", 512), ("icon-1024", 1024)):
    save(icon(size, TERRA, 0.62), f"{ASSETS}/{name}.png")
for name, size in (("icon-maskable-512", 512), ("icon-maskable-1024", 1024)):
    save(icon(size, TERRA, 0.50, radius=0), f"{ASSETS}/{name}.png")
save(icon(512, LINEN, 0.62), f"{ASSETS}/app-icon-light-512.png")
save(icon(512, OLIVE, 0.62), f"{ASSETS}/app-icon-olive-512.png")
save(icon(180, LINEN, 0.60, radius=0), f"{ASSETS}/apple-touch-180.png")

# favicons
f32 = icon(32, TERRA, 0.72, radius=7)
f64 = icon(64, TERRA, 0.72, radius=14)
save(f32, f"{ASSETS}/favicon-32.png")
save(f64, f"{ASSETS}/favicon-64.png")
f16 = icon(16, TERRA, 0.78, radius=3)
f16.resize((16, 16)).save(f"{ASSETS}/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("wrote assets/favicon.ico")

def svg_wrap(png_path, size):
    data = base64.b64encode(open(png_path, "rb").read()).decode()
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
            f'role="img" aria-label="Tusi Paʻia — The Samoan Bible"><image '
            f'x="0" y="0" width="{size}" height="{size}" href="data:image/png;base64,{data}"/></svg>')

open(f"{ASSETS}/favicon.svg", "w").write(svg_wrap(f"{ASSETS}/favicon-64.png", 64))
open(f"{ASSETS}/app-icon.svg", "w").write(svg_wrap(f"{ASSETS}/icon-512.png", 512))
open(f"{ASSETS}/app-icon-light.svg", "w").write(svg_wrap(f"{ASSETS}/app-icon-light-512.png", 512))
print("wrote favicon.svg, app-icon.svg, app-icon-light.svg")

# ---- social card 1200x630 on terracotta
card = Image.new("RGBA", (1200, 630), TERRA + (255,))
rose = Image.open(f"{MOTIFS}/compass-rosette-linen.png")
rose = scaled(rose, width=430)
rose.putalpha(rose.getchannel("A").point(lambda v: int(v * 0.14)))
card.paste(rose, (1200 - rose.width + 60, 630 - rose.height + 50), rose)
fern = Image.open(f"{MOTIFS}/fern-linen.png")
fern = scaled(fern, height=250)
fern.putalpha(fern.getchannel("A").point(lambda v: int(v * 0.10)))
card.paste(fern, (-40, 630 - fern.height + 30), fern)
mark = scaled(tint(MARK, LINEN), width=190)
word = scaled(tint(WORD, LINEN), width=470)
tag = scaled(tint(TAG_W, LINEN), width=250)
y = 118
for part in (mark, word, tag):
    card.paste(part, ((1200 - part.width) // 2, y), part)
    y += part.height + (44 if part is mark else 30 if part is word else 0)
card.convert("RGB").save(f"{ASSETS}/social-card.png")
print("wrote assets/social-card.png", card.size)
print("ALL DONE")