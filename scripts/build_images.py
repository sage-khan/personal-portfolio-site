#!/usr/bin/env python3
"""Build the site's photos, brand marks and Open Graph cards.

Inputs (not in this repo):
  --photos  folder holding Dan's chosen photos (downscaled copies, names as in PHOTOS below)
  --brand   the SageQuest brand folder (logo strip, horse mark, Antonio font)
  --montserrat  Montserrat-Regular.ttf (any open copy)

Outputs go to public/images/ and src/app/ (icon). Every photo is cropped, resized and saved as WebP
under 400 KB. Run from the repo root:

  python3 scripts/build_images.py --photos <dir> --brand <dir> --montserrat <ttf>
"""
import argparse
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")

# name in public/images -> (source file, crop box as fractions (l, t, r, b), max long side)
PHOTOS = {
    # Dan's choice of 2026-12-27: photoshoot and older pictures only, no recent photos, no wind-farm shots.
    "hero-portrait": ("2021-04-05-studio-suit-to-camera-IMG_0858.jpg", (0.03, 0.02, 0.97, 0.80), 1100),
    "headshot": ("2021-04-05-studio-smiling-headshot-01.jpg", (0.34, 0.0, 0.94, 0.9), 800),
    "headshot-white": ("2021-04-05-studio-linkedin-portrait-white-tee-cv.jpg", (0.16, 0.0, 0.84, 1.0), 900),
    "portrait-bw": ("xxxx-xx-bw-portrait-01.jpg", (0.0, 0.08, 1.0, 0.86), 1000),
    "arms-wide": ("2021-04-xx-studio-arms-wide-01.jpg", (0.0, 0.0, 0.88, 1.0), 1400),
    "speaking-podium": ("2015-11-12-muninp-ii-podium-02.jpg", (0.05, 0.0, 0.95, 0.86), 1400),
    "teaching-lectern": ("2015-xx-bahria-college-counselling-session-01.jpg", (0.0, 0.0, 1.0, 1.0), 1400),
    "naval-dress": ("2018-07-20-portsmouth-museum-ship-uniform-01.jpg", (0.31, 0.30, 0.72, 0.97), 900),
    "research-thinking": ("2021-04-05-studio-thinking-IMG_0927-2.jpg", (0.38, 0.0, 0.90, 0.92), 1100),
    "looking-up": ("2021-04-05-studio-long-coat-looking-up-IMG_0945-2.jpg", (0.0, 0.04, 1.0, 0.66), 1400),
    "looking-back": ("2021-04-05-studio-long-coat-looking-back-IMG_0940-2.jpg", (0.06, 0.20, 1.0, 0.90), 1100),
    # Dan's choice of 2026-12-28 for Contact; the crop leaves out the event strip at the bottom
    "contact-talk": ("11102968_10203868561049909_6542458067281562666_o.jpg", (0.085, 0.006, 0.992, 0.872), 1200),
    "writing-laptop": ("2015-xx-laptop-whiteboard-11173413.jpg", (0.0, 0.0, 1.0, 0.94), 960),
}

GROUND = [(16, 57, 69), (22, 62, 67), (17, 48, 52)]  # #103945 #163E43 #113034
ACCENT = (88, 184, 208)  # #58B8D0
WHITE = (255, 255, 255)
SOFT = (216, 216, 216)

# Open Graph cards: file -> (kicker, title lines)
OG = {
    "default": ("AI & CyS Professional", ["AI and security", "you can audit,", "on infrastructure you own"]),
    "work-with-me": ("Work with me", ["Packages for", "AI, security", "and private infrastructure"]),
    "sovereign-stack": ("Sovereign stack", ["Run the company", "on open source.", "Keep data and AI at home."]),
    "ai-security-review": ("AI security review", ["Threat-model your", "agents before", "someone else does"]),
    "iso-27001": ("ISO 27001", ["From gap", "assessment to", "certification audit"]),
    "training": ("Training", ["Corporate training", "in AI, security", "and incident response"]),
    "courses": ("Courses", ["Video courses", "and free", "learning material"]),
    "speaking": ("Speaking and media", ["Talks, panels", "and interviews"]),
    "writing": ("Writing", ["Essays on AI,", "security and", "open source"]),
    "books": ("Books", ["Open for Business", "and the books", "that follow it"]),
    "podcast": ("The SageQuest Podcast", ["Exploring and", "understanding the digital", "and physical world"]),
    "research": ("Research", ["Secure AI for", "autonomous", "wind farms"]),
    "open-source": ("Open source", ["Built", "in the open"]),
    "about": ("About", ["AI & CyS professional,", "researcher, author,", "rhetorician, podcaster"]),
    "support": ("Support", ["Keep the", "free work", "coming"]),
    "contact": ("Contact", ["Get in touch"]),
    "partners": ("Partners", ["The private AI", "and security layer", "for your deal"]),
    "thesis": ("The thesis", ["Own your stack.", "Own your data.", "Own your AI."]),
    "es": ("Ingeniero de IA y ciberseguridad", ["IA y seguridad", "auditables, en", "infraestructura propia"]),
}


def ground(w, h):
    img = Image.new("RGB", (w, h))
    px = img.load()
    for y in range(h):
        t = y / max(h - 1, 1)
        if t < 0.5:
            a, b, k = GROUND[0], GROUND[1], t / 0.5
        else:
            a, b, k = GROUND[1], GROUND[2], (t - 0.5) / 0.5
        c = tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
        for x in range(w):
            px[x, y] = c
    return img


def save_webp(img, name, max_side, limit=400_000):
    img = img.convert("RGB")
    img.thumbnail((max_side, max_side), Image.LANCZOS)
    path = os.path.join(OUT, f"{name}.webp")
    q = 82
    while True:
        img.save(path, "WEBP", quality=q, method=6)
        if os.path.getsize(path) < limit or q <= 50:
            break
        q -= 6
    print(f"{path} {img.size} {os.path.getsize(path)//1024} KB q{q}")


def antonio(brand, size):
    f = ImageFont.truetype(os.path.join(brand, "fonts", "Antonio-wght.ttf"), size)
    try:
        f.set_variation_by_name("Bold")
    except Exception:
        pass
    return f


def build_photos(photos):
    for name, (src, box, side) in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(photos, src)))
        im.info.pop("exif", None)
        w, h = im.size
        l, t, r, b = box
        im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
        save_webp(im, name, side)


def build_brand(brand):
    strip = Image.open(os.path.join(brand, "sageforce-sagequest-dark.png")).convert("RGBA")
    strip.thumbnail((560, 560), Image.LANCZOS)
    strip.save(os.path.join(OUT, "brand", "sagequest-strip.png"), optimize=True)
    horse = Image.open(os.path.join(brand, "sageforce-horse-light.png")).convert("RGBA")
    horse.thumbnail((240, 240), Image.LANCZOS)
    horse.save(os.path.join(OUT, "brand", "horse-light.png"), optimize=True)
    # App icon: horse on the dark ground
    for size, path in ((512, os.path.join(ROOT, "src", "app", "icon.png")),
                       (180, os.path.join(ROOT, "src", "app", "apple-icon.png"))):
        tile = ground(size, size).convert("RGBA")
        h = Image.open(os.path.join(brand, "sageforce-horse-light.png")).convert("RGBA")
        h.thumbnail((int(size * 0.86), int(size * 0.86)), Image.LANCZOS)
        tile.alpha_composite(h, ((size - h.width) // 2, (size - h.height) // 2))
        tile.convert("RGB").save(path, optimize=True)
        print(path)
    # favicon.ico for browsers that ask for it before reading the page head
    fav = os.path.join(ROOT, "src", "app", "favicon.ico")
    Image.open(os.path.join(ROOT, "src", "app", "icon.png")).save(fav, sizes=[(16, 16), (32, 32), (48, 48)])
    print(fav)


def build_og(brand, montserrat, headshot_src):
    os.makedirs(os.path.join(OUT, "og"), exist_ok=True)
    W, H = 1200, 630
    face = Image.open(headshot_src).convert("RGB")
    fw, fh = face.size
    face = face.crop((int(0.34 * fw), 0, int(0.94 * fw), int(0.92 * fh)))
    face.thumbnail((440, 560), Image.LANCZOS)
    strip = Image.open(os.path.join(brand, "sageforce-sagequest-dark.png")).convert("RGBA")
    strip.thumbnail((250, 90), Image.LANCZOS)
    small = ImageFont.truetype(montserrat, 26)
    for key, (kicker, lines) in OG.items():
        img = ground(W, H).convert("RGBA")
        d = ImageDraw.Draw(img)
        # portrait in a framed panel on the right
        px, py = W - face.width - 60, (H - face.height) // 2
        d.rectangle((px - 6, py - 6, px + face.width + 6, py + face.height + 6), outline=ACCENT, width=3)
        img.paste(face, (px, py))
        d.text((64, 70), kicker.upper(), font=small, fill=ACCENT)
        d.line((64, 112, 160, 112), fill=ACCENT, width=4)
        size = 80
        f = antonio(brand, size)
        while size > 36 and max(d.textlength(x.upper(), font=f) for x in lines) > px - 64 - 40:
            size -= 2
            f = antonio(brand, size)
        y = 140
        for ln in lines:
            d.text((64, y), ln.upper(), font=f, fill=WHITE)
            y += int(size * 1.18)
        d.text((64, H - 70), "SAGE KHAN", font=antonio(brand, 34), fill=SOFT)
        img.alpha_composite(strip, (64 + 200, H - 92))
        out = os.path.join(OUT, "og", f"{key}.jpg")
        img.convert("RGB").save(out, "JPEG", quality=86, optimize=True)
        print(out, os.path.getsize(out) // 1024, "KB")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--photos", required=True)
    ap.add_argument("--brand", required=True)
    ap.add_argument("--montserrat", required=True)
    ap.add_argument("--skip-brand", action="store_true", help="leave the logo files and icons as they are")
    a = ap.parse_args()
    os.makedirs(os.path.join(OUT, "brand"), exist_ok=True)
    build_photos(a.photos)
    if not a.skip_brand:
        build_brand(a.brand)
    build_og(a.brand, a.montserrat, os.path.join(a.photos, "2021-04-05-studio-smiling-headshot-01.jpg"))
