"""Turn a photo into ASCII art for the site.

Two outputs:
  1. A transparent ASCII-art WebP (dark characters, no background)  -> static hero image
        make-ascii.py SRC OUT.webp [--cols N] [--invert] [--gamma G] [--crop cx,cy,size] [--mask R] [--equalize]
  2. A small grayscale "density map" WebP (white = full ink)          -> live animated hero
        make-ascii.py SRC OUT.webp --density 400 [same crop/mask/equalize options]

  --invert   bright areas of the photo get the densest characters (bright subject on a dark field)
  --crop     square crop centre (cx,cy as fractions 0-1) and size as a fraction of the short edge
  --mask     circular mask radius (fraction of the crop side); everything outside stays blank
  --equalize spread tones inside the mask so structure (cells, walls) shows

Needs Python + Pillow:  python3 -m venv .venv && .venv/bin/pip install pillow
"""
import argparse
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageEnhance

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("out")
ap.add_argument("--cols", type=int, default=170)
ap.add_argument("--invert", action="store_true")
ap.add_argument("--gamma", type=float, default=1.0)
ap.add_argument("--crop", default="0.5,0.5,1.0")
ap.add_argument("--font-size", type=int, default=15)
ap.add_argument("--preview", default="")
ap.add_argument("--mask", type=float, default=0.0, help="circular mask radius as a fraction of the crop side; outside = blank")
ap.add_argument("--equalize", action="store_true", help="spread tones inside the mask so structure shows")
ap.add_argument("--density", type=int, default=0, help="write an N x N grayscale density map instead of ASCII art")
a = ap.parse_args()

RAMP = " .,:;-=+*#%@"  # light -> dense

img = ImageOps.exif_transpose(Image.open(a.src)).convert("L")
w, h = img.size
cx, cy, size = (float(v) for v in a.crop.split(","))
side = int(min(w, h) * size)
left = max(0, min(w - side, int(cx * w - side / 2)))
top = max(0, min(h - side, int(cy * h - side / 2)))
img = img.crop((left, top, left + side, top + side))

if a.density:
    tw = th = a.density
else:
    font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", a.font_size, index=0)
    cw = font.getlength("M")
    ch = a.font_size * 1.2
    tw, th = a.cols, round(a.cols * cw / ch)  # square source -> square canvas

small = img.resize((tw, th), Image.LANCZOS)

# Optional circular mask (micrographs): equalize inside, make everything outside blank.
mask = None
if a.mask > 0:
    mask = Image.new("L", small.size, 0)
    mx, my = tw / 2, th / 2
    rx, ry = a.mask * tw, a.mask * th
    ImageDraw.Draw(mask).ellipse((mx - rx, my - ry, mx + rx, my + ry), fill=255)
if a.equalize:
    small = ImageOps.equalize(small, mask=mask)
else:
    small = ImageOps.autocontrast(small, cutoff=1)
small = ImageEnhance.Contrast(small).enhance(1.15)
if mask is not None:
    blank = 0 if a.invert else 255  # value that renders as "no ink"
    small = Image.composite(small, Image.new("L", small.size, blank), mask)

if a.density:
    ink = small if a.invert else ImageOps.invert(small)  # white = ink
    ink.save(a.out, "WEBP", quality=88, method=6)
    print(f"{a.out}: density map {tw}x{th}")
    raise SystemExit

W, H = round(a.cols * cw), round(th * ch)
canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(canvas)
px = small.load()
for y in range(th):
    for x in range(tw):
        lum = px[x, y] / 255.0
        ink = lum if a.invert else 1.0 - lum
        ink = ink ** a.gamma
        c = RAMP[int(ink * (len(RAMP) - 1) + 0.5)]
        if c != " ":
            d.text((x * cw, y * ch), c, font=font, fill=(10, 10, 10, 255))

canvas.save(a.out, "WEBP", quality=82, method=6)
if a.preview:
    bg = Image.new("RGB", canvas.size, (255, 255, 255))
    bg.paste(canvas, mask=canvas.split()[3])
    bg.save(a.preview, "PNG")
print(f"{a.out}: {canvas.size[0]}x{canvas.size[1]}, {tw}x{th} chars")
