"""
Builds Pinterest pin images (1000x1500) for every recipe.

    python3 scripts/make_pins.py            # all recipes, skips pins that already exist
    python3 scripts/make_pins.py --force    # rebuild everything
    python3 scripts/make_pins.py slug-one slug-two

Source photo: assets/photos/<slug>.jpg (falls back to public/images/<slug>/hero.webp).
Output: public/pins/<slug>-1.jpg, -2.jpg, -3.jpg  (three designs per recipe)
        --set=b  second Pinterest account designs: <slug>-4.jpg, -5.jpg
"""
import glob, json, os, sys, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, "scripts", "fonts")
OUT = os.path.join(ROOT, "public", "pins")
W, H = 1000, 1500

PAPER = (251, 247, 240)
INK = (43, 42, 39)
APRICOT = (238, 143, 78)
APRICOT_SOFT = (251, 226, 205)
SAGE = (76, 92, 62)
CATEGORY_NAMES = {}


def font(name, size, weight=None):
    f = ImageFont.truetype(os.path.join(FONTS, name), size)
    if weight:
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
    return f


def display(size):
    return font("Gloock-Regular.ttf", size)


def sans(size, weight=600):
    return font("InstrumentSans-Variable.ttf", size, weight)


def mins(m):
    if m < 60:
        return f"{m} min"
    h, r = divmod(m, 60)
    return f"{h} hr {r} min" if r else f"{h} hr"


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = f"{cur} {w}".strip()
        if draw.textlength(test, font=fnt) <= max_w:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def fit_title(draw, text, max_w, max_lines, start, minimum=56):
    size = start
    while size >= minimum:
        f = display(size)
        lines = wrap(draw, text, f, max_w)
        if len(lines) <= max_lines:
            return f, lines
        size -= 4
    f = display(minimum)
    return f, wrap(draw, text, f, max_w)[:max_lines]


def centered(draw, y, text, fnt, fill, width=W):
    w = draw.textlength(text, font=fnt)
    draw.text(((width - w) / 2, y), text, font=fnt, fill=fill)


def rounded(im, radius):
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, im.size[0], im.size[1]], radius=radius, fill=255)
    out = Image.new("RGBA", im.size)
    out.paste(im, (0, 0), mask)
    return out


def total(r):
    return r["prepTime"] + r["cookTime"] + r.get("restTime", 0)


def brand(draw, y, color):
    centered(draw, y, "alymenuandrecipes.com", sans(30, 600), color)


def design_1(photo, r):
    """Photo on top, cream panel with title below."""
    c = Image.new("RGB", (W, H), PAPER)
    c.paste(ImageOps.fit(photo, (W, 930), Image.LANCZOS, centering=(0.5, r.get("_fy", 0.5))), (0, 0))
    d = ImageDraw.Draw(c)
    # apricot tab with category
    cat = CATEGORY_NAMES.get(r["category"], "Recipe")
    tf = sans(30, 700)
    tw = d.textlength(cat, font=tf) + 56
    d.rounded_rectangle([(W - tw) / 2, 900, (W + tw) / 2, 960], radius=30, fill=APRICOT)
    centered(d, 910, cat, tf, INK)
    f, lines = fit_title(d, r["title"], 860, 3, 104)
    lh = int(f.size * 1.08)
    block = lh * len(lines) + 70          # title lines + time line
    y = 975 + max(0, (1410 - 975 - block) // 2)
    for ln in lines:
        centered(d, y, ln, f, INK)
        y += lh
    centered(d, y + 18, f"Ready in {mins(total(r))}, {r['difficulty'].lower()}", sans(38, 500), SAGE)
    brand(d, 1430, (110, 102, 92))
    return c


def design_2(photo, r):
    """Full photo with a charcoal title card in the middle."""
    c = ImageOps.fit(photo, (W, H), Image.LANCZOS, centering=(0.5, r.get("_fy", 0.5))).convert("RGB")
    d = ImageDraw.Draw(c)
    f, lines = fit_title(d, r["title"], 780, 3, 100)
    lh = int(f.size * 1.08)
    box_h = 120 + lh * len(lines) + 70
    top = H - 96 - 60 - box_h   # sit in the lower part so the food stays visible
    card = Image.new("RGBA", (880, box_h), (*INK, 238))
    c.paste(card, (60, top), card)
    d = ImageDraw.Draw(c)
    d.rectangle([60, top, 940, top + 10], fill=APRICOT)
    centered(d, top + 46, "Easy homemade recipe", sans(32, 600), (246, 195, 156))
    y = top + 104
    for ln in lines:
        centered(d, y, ln, f, PAPER)
        y += lh
    centered(d, y + 14, mins(total(r)), sans(34, 500), (230, 222, 210))
    # brand strip at bottom
    d.rectangle([0, H - 96, W, H], fill=PAPER)
    brand(d, H - 70, INK)
    return c


def design_3(photo, r):
    """Cream page, rounded photo, menu-card style ingredients count."""
    c = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(c)
    f, lines = fit_title(d, r["title"], 860, 2, 96, 60)
    lh = int(f.size * 1.08)
    y = 80
    for ln in lines:
        centered(d, y, ln, f, INK)
        y += lh
    why = r.get("whyYoullLove", [""])[0]
    for ln in wrap(d, why, sans(36, 500), 820)[:2]:
        centered(d, y + 14, ln, sans(36, 500), SAGE)
        y += 46
    ph_top = y + 50
    ph_h = H - ph_top - 230
    ph = rounded(ImageOps.fit(photo, (880, ph_h), Image.LANCZOS, centering=(0.5, r.get("_fy", 0.5))), 40)
    c.paste(ph, (60, ph_top), ph)
    # menu-style footer line: Prep ....... 10 min
    n = sum(len(g["items"]) for g in r["ingredients"])
    rows = [("Total time", mins(total(r))), ("Ingredients", str(n))]
    yy = H - 200
    lf, vf = sans(36, 600), sans(36, 500)
    for label, val in rows:
        d.text((90, yy), label, font=lf, fill=INK)
        vw = d.textlength(val, font=vf)
        d.text((W - 90 - vw, yy), val, font=vf, fill=INK)
        lw = d.textlength(label, font=lf)
        x = 90 + lw + 18
        while x < W - 90 - vw - 18:
            d.ellipse([x, yy + 26, x + 5, yy + 31], fill=(205, 187, 161))
            x += 14
        yy += 56
    brand(d, H - 72, (110, 102, 92))
    return c


def design_season(photo, r, label):
    """Event pin: photo with a ribbon label (e.g. Thanksgiving 2026) and the title below."""
    c = Image.new("RGB", (W, H), INK)
    c.paste(ImageOps.fit(photo, (W, 1000), Image.LANCZOS, centering=(0.5, r.get("_fy", 0.5))), (0, 0))
    d = ImageDraw.Draw(c)
    lf = sans(40, 700)
    lw = d.textlength(label, font=lf) + 80
    d.rounded_rectangle([(W - lw) / 2, 50, (W + lw) / 2, 124], radius=37, fill=APRICOT)
    centered(d, 64, label, lf, INK)
    f, lines = fit_title(d, r["title"], 880, 3, 96)
    lh = int(f.size * 1.08)
    block = lh * len(lines) + 66
    y = 1000 + max(30, (H - 1000 - 90 - block) // 2)
    for ln in lines:
        centered(d, y, ln, f, PAPER)
        y += lh
    centered(d, y + 12, f"Easy recipe, ready in {mins(total(r))}", sans(36, 500), (246, 195, 156))
    centered(d, H - 70, "alymenuandrecipes.com", sans(30, 600), (230, 222, 210))
    return c


# ---- Second Pinterest account (set b): two extra designs with different layouts, crops and colors ----
CREAM = (255, 252, 246)
PLUM = (74, 44, 58)
GOLD = (233, 180, 76)


def zoom_crop(photo, size, fy, zoom=1.22, fx=0.5):
    """Tighter crop than sets 1 to 3 so the pin image itself is different."""
    w, h = photo.size
    cw, ch = int(w / zoom), int(h / zoom)
    left = int((w - cw) * fx)
    top = int((h - ch) * fy)
    return ImageOps.fit(photo.crop((left, top, left + cw, top + ch)), size, Image.LANCZOS, centering=(0.5, 0.5))


def design_4(photo, r):
    """Sage title band on top, zoomed photo below, round time badge, gold footer."""
    c = Image.new("RGB", (W, H), SAGE)
    d = ImageDraw.Draw(c)
    f, lines = fit_title(d, r["title"], 880, 3, 92, 58)
    lh = int(f.size * 1.1)
    head_h = 70 + 50 + lh * len(lines) + 60
    centered(d, 62, "Homemade and easy", sans(32, 600), GOLD)
    y = 120
    for ln in lines:
        centered(d, y, ln, f, CREAM)
        y += lh
    ph_h = H - head_h - 110
    c.paste(zoom_crop(photo, (W, ph_h), r.get("_fy", 0.5), 1.22, 0.42), (0, head_h))
    d = ImageDraw.Draw(c)
    # time badge
    cx, cy, rad = W - 150, head_h + ph_h - 150, 105
    d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=CREAM, outline=GOLD, width=8)
    tm = total(r)
    if tm < 60:
        num, unit = str(tm), "min"
    else:
        h, m = divmod(tm, 60)
        num, unit = f"{h} hr", (f"{m} min" if m else "total")
    centered_at = lambda yy, txt, fnt: d.text((cx - d.textlength(txt, font=fnt) / 2, yy), txt, font=fnt, fill=PLUM)
    centered_at(cy - 58, num, display(60 if len(num) > 3 else 64))
    centered_at(cy + 14, unit, sans(30, 600))
    d.rectangle([0, H - 110, W, H], fill=GOLD)
    centered(d, H - 78, "alymenuandrecipes.com", sans(34, 700), PLUM)
    return c


def design_5(photo, r):
    """Mirrored full-bleed photo, cream card on top with title, plum pill with time and ingredient count."""
    c = zoom_crop(ImageOps.mirror(photo), (W, H), r.get("_fy", 0.5), 1.1, 0.5).convert("RGB")
    d = ImageDraw.Draw(c)
    f, lines = fit_title(d, r["title"], 780, 3, 88, 56)
    lh = int(f.size * 1.1)
    cat = CATEGORY_NAMES.get(r["category"], "Recipe")
    card_h = 60 + 50 + lh * len(lines) + 50
    card = Image.new("RGBA", (860, card_h), (*CREAM, 244))
    card = rounded(card.convert("RGB"), 36)
    c.paste(card, (70, 70), card)
    d = ImageDraw.Draw(c)
    centered(d, 110, cat, sans(30, 700), SAGE)
    y = 160
    for ln in lines:
        centered(d, y, ln, f, PLUM)
        y += lh
    n = sum(len(g["items"]) for g in r["ingredients"])
    pill = f"{mins(total(r))}, {n} ingredients"
    pf = sans(38, 700)
    pw = d.textlength(pill, font=pf) + 90
    d.rounded_rectangle([(W - pw) / 2, H - 230, (W + pw) / 2, H - 150], radius=40, fill=PLUM)
    centered(d, H - 211, pill, pf, CREAM)
    d.rectangle([0, H - 90, W, H], fill=CREAM)
    centered(d, H - 64, "alymenuandrecipes.com", sans(30, 600), PLUM)
    return c


def main():
    global CATEGORY_NAMES
    src = open(os.path.join(ROOT, "lib", "categories.ts")).read()
    import re
    for slug, name in re.findall(r'slug: "([^"]+)",\s*name: "([^"]+)"', src):
        CATEGORY_NAMES[slug] = name
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    season = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--season=")), "")
    suffix = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--suffix=")), "s")
    force = "--force" in sys.argv
    os.makedirs(OUT, exist_ok=True)
    made = 0
    for jf in sorted(glob.glob(os.path.join(ROOT, "content", "recipes", "*.json"))):
        r = json.load(open(jf))
        if args and r["slug"] not in args:
            continue
        r["_fy"] = r["image"].get("focusY", 0.5)
        sp = os.path.join(ROOT, "assets", "photos", f"{r['slug']}.jpg")
        if not os.path.exists(sp):
            sp = os.path.join(ROOT, "public", "images", r["slug"], "hero.webp")
        photo = Image.open(sp).convert("RGB")
        if season:
            out = os.path.join(OUT, f"{r['slug']}-{suffix}.jpg")
            if force or not os.path.exists(out):
                design_season(photo, r, season).save(out, "JPEG", quality=84, optimize=True, progressive=True)
                made += 1
            continue
        set_b = "--set=b" in sys.argv
        for i, fn in (((4, design_4), (5, design_5)) if set_b else enumerate((design_1, design_2, design_3), 1)):
            out = os.path.join(OUT, f"{r['slug']}-{i}.jpg")
            if os.path.exists(out) and not force:
                continue
            fn(photo, r).convert("RGB").save(out, "JPEG", quality=84, optimize=True, progressive=True)
            made += 1
    print(f"pins written: {made}")


if __name__ == "__main__":
    main()
