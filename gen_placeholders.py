#!/usr/bin/env python3
"""
Generates placeholder stills + a rotation frame sequence so the ZENX site
is fully wireable/scrubbable before real Higgsfield/Kling assets exist.
Every placeholder is clearly labeled — swap 1:1 with real output later,
same filenames, same aspect ratios.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

BG = (5, 5, 5)
GOLD = (201, 160, 80)
GOLD_BRIGHT = (232, 196, 136)
DIM = (120, 112, 98)

ROOT = "/home/claude/zenx/public"
IMG_DIR = f"{ROOT}/img"
ROT_DIR = f"{ROOT}/frames/rotation"
os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(ROT_DIR, exist_ok=True)


def font(size):
    try:
        return ImageFont.truetype(
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", size
        )
    except Exception:
        return ImageFont.load_default()


def base_canvas(w, h):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    # vignette-ish radial gradient
    cx, cy = w / 2, h / 2
    maxr = math.hypot(cx, cy)
    grad = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(grad)
    for r in range(int(maxr), 0, -4):
        v = int(255 * (1 - r / maxr) * 0.15)
        gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=v)
    glow = Image.new("RGB", (w, h), GOLD)
    img = Image.composite(glow, img, grad)
    return img, ImageDraw.Draw(img)


def draw_bottle(d, cx, cy, bw, bh, angle_deg, color=GOLD):
    """A stylised perfume-bottle silhouette, faked with primitives,
    'rotated' by simply squeezing width with cos(angle) — cheap parallax
    stand-in for a real turntable render."""
    squeeze = max(0.18, abs(math.cos(math.radians(angle_deg))))
    w = bw * squeeze
    # body
    d.rounded_rectangle(
        [cx - w / 2, cy - bh * 0.32, cx + w / 2, cy + bh * 0.5],
        radius=w * 0.18,
        outline=color,
        width=3,
    )
    # shoulder + neck
    d.rounded_rectangle(
        [cx - w * 0.22, cy - bh * 0.46, cx + w * 0.22, cy - bh * 0.30],
        radius=w * 0.08,
        outline=color,
        width=3,
    )
    # cap
    d.rectangle(
        [cx - w * 0.28, cy - bh * 0.58, cx + w * 0.28, cy - bh * 0.44],
        outline=GOLD_BRIGHT,
        width=3,
    )
    # highlight line
    d.line([cx - w * 0.15, cy - bh * 0.28, cx - w * 0.15, cy + bh * 0.42],
           fill=GOLD_BRIGHT, width=1)


def label(img, text, sub=None):
    d = ImageDraw.Draw(img)
    w, h = img.size
    f1 = font(max(14, w // 40))
    f2 = font(max(11, w // 60))
    tw = d.textlength(text, font=f1)
    d.text((w / 2 - tw / 2, h - h // 6), text, font=f1, fill=GOLD_BRIGHT)
    if sub:
        tw2 = d.textlength(sub, font=f2)
        d.text((w / 2 - tw2 / 2, h - h // 6 + 26), sub, font=f2, fill=DIM)
    return img


def save(img, path, quality=82):
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    img.save(path, "WEBP", quality=quality)
    print("wrote", path)


# ── hero still (16:9, matches Kling pro aspect) ──
W, H = 1920, 1080
img, d = base_canvas(W, H)
draw_bottle(d, W / 2, H / 2, 420, 680, 0)
label(img, "ZENX — HERO STILL PLACEHOLDER", "swap: scripts/hf.py image (soul/standard)")
save(img, f"{IMG_DIR}/hero.webp")

# ── macro crop placeholders (reuse hero framing, tighter crops) ──
crops = [("cap", 0.30, 0.55), ("nozzle", 0.55, 0.62), ("engraving", 0.60, 0.75), ("glass", 0.60, 0.85)]
for name, cx_f, cy_f in crops:
    cw, ch = 900, 900
    cimg, cd = base_canvas(cw, ch)
    draw_bottle(cd, cw * 0.5, ch * 0.55, 700, 1100, 0)
    label(cimg, f"MACRO — {name.upper()}", "crop from hero, no new generation")
    save(cimg, f"{IMG_DIR}/macro-{name}.webp")

# ── ingredient stills (1:1) ──
ingredients = ["bergamot", "amber", "oud", "vanilla", "sandalwood", "leather"]
for i, name in enumerate(ingredients):
    S = 900
    iimg, idraw = base_canvas(S, S)
    angle = i * 37
    r = 140
    cx, cy = S / 2 + math.cos(math.radians(angle)) * 60, S / 2 + math.sin(math.radians(angle)) * 60
    idraw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=GOLD, width=4)
    idraw.ellipse([cx - r * 0.5, cy - r * 0.5, cx + r * 0.5, cy + r * 0.5], outline=GOLD_BRIGHT, width=2)
    label(iimg, f"INGREDIENT — {name.upper()}", "swap: hf.py image (t2i, no product-consistency needed)")
    save(iimg, f"{IMG_DIR}/ingredient-{name}.webp")

# ── explosion hero-moment still (16:9) ──
eimg, ed = base_canvas(W, H)
for k in range(24):
    ang = k * (360 / 24)
    rad = 260 + (k % 5) * 40
    x = W / 2 + math.cos(math.radians(ang)) * rad
    y = H / 2 + math.sin(math.radians(ang)) * rad * 0.6
    s = 14 + (k % 4) * 6
    ed.ellipse([x - s, y - s, x + s, y + s], outline=GOLD_BRIGHT, width=2)
draw_bottle(ed, W / 2, H / 2, 260, 420, 0, color=DIM)
label(eimg, "BOTTLE EXPLOSION — HERO MOMENT", "swap: hf.py image, cfg 0.7, explicit exploded end-state")
save(eimg, f"{IMG_DIR}/explosion.webp")

# ── collection variants (4:5) ──
variants = [("noir", (30, 28, 26)), ("aura", (235, 230, 220)), ("midnight", (15, 20, 40))]
for name, tint in variants:
    cw, ch = 1200, 1500
    vimg, vd = base_canvas(cw, ch)
    overlay = Image.new("RGB", (cw, ch), tint)
    vimg = Image.blend(vimg, overlay, 0.18)
    vd = ImageDraw.Draw(vimg)
    draw_bottle(vd, cw / 2, ch / 2, 340, 620, 0)
    label(vimg, f"ZENX {name.upper()}", "swap: hf.py image, variant lighting/tint")
    save(vimg, f"{IMG_DIR}/collection-{name}.webp")

# ── mood / emotion stills (16:9, atmospheric, no figures) ──
moods = ["skyline", "corridor", "silhouette"]
for name in moods:
    mimg, md = base_canvas(W, H)
    for k in range(40):
        x = (k * 53) % W
        h = 80 + (k * 37) % 500
        md.line([x, H, x, H - h], fill=(20, 20, 20), width=6)
    md.ellipse([W * 0.7, H * 0.15, W * 0.7 + 120, H * 0.15 + 120], outline=GOLD_BRIGHT, width=2)
    label(mimg, f"MOOD — {name.upper()}", "swap: hf.py image, atmospheric/silhouette only")
    save(mimg, f"{IMG_DIR}/mood-{name}.webp")

# ── rotation frame sequence (60 frames, faked turntable) ──
COUNT = 60
for i in range(COUNT):
    angle = (i / COUNT) * 360
    fw, fh = 1280, 720
    fimg, fd = base_canvas(fw, fh)
    draw_bottle(fd, fw / 2, fh / 2, 300, 520, angle)
    fimg.save(f"{ROT_DIR}/frame_{i+1:03d}.webp", "WEBP", quality=80)
import json
with open(f"{ROT_DIR}/manifest.json", "w") as f:
    json.dump({"count": COUNT, "pattern": "frames/rotation/frame_%03d.webp"}, f)
print(f"wrote {COUNT} rotation frames + manifest")

print("\nAll placeholders generated under", ROOT)
