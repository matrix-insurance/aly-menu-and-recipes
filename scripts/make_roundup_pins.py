"""
Roundup (collection) pins: photo collage with a big number banner, BeCentsational-style listicle pins.

    python3 scripts/make_roundup_pins.py                 # every collection whose title starts with a number
    python3 scripts/make_roundup_pins.py healthy-dinner-ideas

Output: public/pins/collection-<slug>-1.jpg .. -4.jpg
  1, 2 = account 1 (red / green banner)    3, 4 = account 2 (cream card / sage band)
"""
import os, re, sys
from PIL import Image, ImageDraw, ImageOps, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_pins as mp

ROOT, W, H = mp.ROOT, mp.W, mp.H
OUT = mp.OUT
THEMES = {
    "holiday": dict(band=(176, 30, 36), num=(250, 196, 50), sub=(24, 92, 58), text=(255, 255, 255)),
    "healthy": dict(band=(36, 96, 62), num=(250, 214, 92), sub=(232, 120, 52), text=(255, 255, 255)),
}


def load_collections():
    src = open(os.path.join(ROOT, "lib/collections.ts")).read()
    out = []
    for blk in src.split('    slug: "')[1:]:
        slug = blk.split('"')[0]
        title = re.search(r'title: "([^"]+)"', blk).group(1)
        seo = re.search(r'seoTitle: "([^"]+)"', blk).group(1)
        recs = [x for g in re.findall(r"recipes: \[([^\]]*)\]", blk) for x in re.findall(r'"([^"]+)"', g)]
        out.append(dict(slug=slug, title=title, seo=seo, recipes=recs))
    return out


def photo(slug):
    p = os.path.join(ROOT, "assets/photos", f"{slug}.jpg")
    if not os.path.exists(p):
        p = os.path.join(ROOT, "public/images", slug, "hero.webp")
    return Image.open(p).convert("RGB")


def fit(slug, size):
    import json
    fy = json.load(open(os.path.join(ROOT, "content/recipes", f"{slug}.json")))["image"].get("focusY", 0.5)
    return ImageOps.fit(photo(slug), size, Image.LANCZOS, centering=(0.5, fy))


def split_title(title):
    m = re.match(r"(\d+)\s+(.*)", title)
    num, rest = m.group(1), m.group(2)
    rest = re.sub(r"^Easy\s+", "", rest)
    return num, rest.upper()


def tcase(s):
    small = {"and", "or", "for", "the", "a", "of", "to", "with"}
    return " ".join(w.lower() if i and w.lower() in small else w.capitalize() for i, w in enumerate(s.split()))


def heavy(size):
    return mp.sans(size, 800)


def stroke_center(d, y, text, fnt, fill, stroke, sw, width=W):
    w = d.textlength(text, font=fnt)
    d.text(((width - w) / 2, y), text, font=fnt, fill=fill, stroke_width=sw, stroke_fill=stroke)


def fit_lines(d, text, max_w, start, max_lines=2, minimum=50):
    size = start
    while size >= minimum:
        f = heavy(size)
        lines = mp.wrap(d, text, f, max_w)
        if len(lines) <= max_lines:
            return f, lines
        size -= 4
    return heavy(minimum), mp.wrap(d, text, heavy(minimum), max_w)[:max_lines]


def banner(c, top, h, num, words, subtitle, t):
    d = ImageDraw.Draw(c)
    d.rectangle([0, top, W, top + h], fill=t["band"])
    nf = heavy(210)
    stroke_center(d, top + 4, num, nf, t["num"], (40, 20, 10), 8)
    f, lines = fit_lines(d, words, 900, 96)
    y = top + 230
    for ln in lines:
        stroke_center(d, y, ln, f, t["text"], (60, 10, 10), 3)
        y += int(f.size * 1.02)
    # subtitle strip
    sf = mp.sans(40, 700)
    d.rectangle([0, top + h, W, top + h + 74], fill=t["sub"])
    mp.centered(d, top + h + 14, subtitle, sf, (255, 255, 255))
    return top + h + 74


def design_1(col, t, sub):
    """2x2 photos top and bottom, banner in the middle."""
    c = Image.new("RGB", (W, H), (255, 255, 255))
    r = col["recipes"]
    pics = [r[0], r[len(r) // 3], r[len(r) // 2], r[-1]]
    ph = 440
    for i, s in enumerate(pics[:2]):
        c.paste(fit(s, (W // 2 - 3, ph)), (i * (W // 2 + 3), 0))
    num, words = split_title(col["title"])
    bottom = banner(c, ph + 6, 470, num, words, sub, t)
    rest_h = H - bottom - 6 - 70
    for i, s in enumerate(pics[2:]):
        c.paste(fit(s, (W // 2 - 3, rest_h)), (i * (W // 2 + 3), bottom + 6))
    d = ImageDraw.Draw(c)
    d.rectangle([0, H - 70, W, H], fill=(255, 255, 255))
    mp.centered(d, H - 52, "alymenuandrecipes.com", mp.sans(30, 700), t["band"])
    return c


def design_2(col, t, sub):
    """One big photo on top, banner, three small photos below."""
    c = Image.new("RGB", (W, H), (255, 255, 255))
    r = col["recipes"]
    c.paste(fit(r[1], (W, 560)), (0, 0))
    num, words = split_title(col["title"])
    bottom = banner(c, 566, 450, num, words, sub, t)
    small = [r[2], r[len(r) // 2 + 1], r[-2]]
    sw = (W - 12) // 3
    sh = H - bottom - 6 - 70
    for i, s in enumerate(small):
        c.paste(fit(s, (sw, sh)), (i * (sw + 6), bottom + 6))
    d = ImageDraw.Draw(c)
    mp.centered(d, H - 52, "alymenuandrecipes.com", mp.sans(30, 700), t["band"])
    return c


def design_3(col, t, sub):
    """Account 2: 3x3 mosaic with a cream card on top of it."""
    c = Image.new("RGB", (W, H), mp.CREAM)
    r = col["recipes"]
    pics = [r[(i * len(r)) // 9] for i in range(9)]
    cw, ch = (W - 12) // 3, (H - 12) // 3
    for i, s in enumerate(pics):
        c.paste(fit(s, (cw, ch)), ((i % 3) * (cw + 6), (i // 3) * (ch + 6)))
    d = ImageDraw.Draw(c)
    num, words = split_title(col["title"])
    card = [70, 430, W - 70, 1090]
    d.rounded_rectangle(card, radius=40, fill=mp.CREAM)
    mp.centered(d, 455, num, mp.display(230), mp.PLUM)
    f, lines = fit_lines(d, tcase(words), 780, 84)
    f = mp.display(f.size)
    lines = mp.wrap(d, tcase(words), f, 780)[:3]
    y = 740
    for ln in lines:
        mp.centered(d, y, ln, f, mp.PLUM); y += int(f.size * 1.05)
    pf = mp.sans(34, 700)
    pw = d.textlength(sub, font=pf) + 70
    d.rounded_rectangle([(W - pw) / 2, 1100 - 40, (W + pw) / 2, 1100 + 30], radius=35, fill=mp.SAGE)
    mp.centered(d, 1100 - 27, sub, pf, mp.CREAM)
    d.rectangle([0, H - 80, W, H], fill=mp.GOLD)
    mp.centered(d, H - 60, "alymenuandrecipes.com", mp.sans(32, 700), mp.PLUM)
    return c


def design_4(col, t, sub):
    """Account 2: two tall photos side by side, sage band with the number on the left."""
    c = Image.new("RGB", (W, H), mp.SAGE)
    r = col["recipes"]
    c.paste(fit(r[3], (W // 2 - 3, 900)), (0, 0))
    c.paste(fit(r[-3], (W // 2 - 3, 900)), (W // 2 + 3, 0))
    d = ImageDraw.Draw(c)
    num, words = split_title(col["title"])
    nf = mp.display(250)
    d.text((60, 930), num, font=nf, fill=mp.GOLD)
    nx = 60 + d.textlength(num, font=nf) + 40
    f = mp.display(76)
    lines = mp.wrap(d, tcase(words), f, W - nx - 50)
    while len(lines) > 4 and f.size > 50:
        f = mp.display(f.size - 4); lines = mp.wrap(d, tcase(words), f, W - nx - 50)
    y = 960
    for ln in lines[:4]:
        d.text((nx, y), ln, font=f, fill=mp.CREAM); y += int(f.size * 1.08)
    mp.centered(d, 1300, sub, mp.sans(38, 600), mp.GOLD)
    d.rectangle([0, H - 90, W, H], fill=mp.CREAM)
    mp.centered(d, H - 64, "alymenuandrecipes.com", mp.sans(32, 700), mp.SAGE)
    return c


SUBTITLES = {
    "christmas-side-dishes": ("Make-Ahead Holiday Sides for a Crowd", "holiday"),
    "christmas-cookies-and-desserts": ("Easy Holiday Baking Ideas", "holiday"),
    "christmas-breakfast-recipes": ("Make-Ahead Holiday Brunch Ideas", "holiday"),
    "christmas-appetizers": ("Party Dips and Finger Foods", "holiday"),
    "healthy-dinner-ideas": ("Under 500 Calories, High Protein", "healthy"),
    "easy-pasta-recipes": ("Baked, Creamy and Quick Dinners", "holiday"),
    "chicken-dinner-ideas": ("Baked, Creamy and Weeknight Meals", "holiday"),
    "ground-beef-dinners": ("Quick Weeknight Family Meals", "holiday"),
    "new-years-eve-party-food": ("Appetizers, Finger Foods and Sweets", "holiday"),
}


def main():
    want = [a for a in sys.argv[1:] if not a.startswith("--")]
    for col in load_collections():
        if not re.match(r"\d", col["title"]) or (want and col["slug"] not in want):
            continue
        sub, theme = SUBTITLES.get(col["slug"], ("Easy Recipe Ideas", "holiday"))
        for i, fn in enumerate((design_1, design_2, design_3, design_4), 1):
            fn(col, THEMES[theme], sub).convert("RGB").save(
                os.path.join(OUT, f"collection-{col['slug']}-{i}.jpg"), "JPEG", quality=85, optimize=True, progressive=True)
        print("made", col["slug"])


if __name__ == "__main__":
    main()
