"""
Recipe card pins for the USA Food Menu Pinterest account (its own style, different from
Aly's Menu and Recipes and The Tasty Edits): navy header, mirrored and zoomed photo,
ingredients and steps side by side, USA Food Menu branding, no link.

    python3 scripts/make_usa_card_pins.py [--force] [slugs]

Output: public/pins/<slug>-usa.jpg (1000x2000)
"""
import glob, json, os, re, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_pins as mp
from make_recipe_card_pins import ing_line, nowine, short_step

ROOT, OUT, FONTS = mp.ROOT, mp.OUT, mp.FONTS
W, H = 1000, 2000
NAVY = (27, 42, 74)
RED = (191, 44, 52)
CREAM = (250, 246, 238)
INK = (33, 37, 46)
SOFT = (226, 222, 212)


def osw(size, bold=True):
    return ImageFont.truetype(os.path.join(FONTS, f"oswald-latin-{700 if bold else 500}-normal.woff"), size)


def lato(size, bold=False):
    return ImageFont.truetype(os.path.join(FONTS, f"lato-latin-{700 if bold else 400}-normal.woff"), size)


def wrap(d, text, f, w):
    return mp.wrap(d, text, f, w)


def body_layout(d, r, size, left_w, right_w):
    fb, fbb = lato(size), lato(size, True)
    lh = int(size * 1.3)
    left, y = [], 0
    for g in r["ingredients"]:
        if len(r["ingredients"]) > 1 and g.get("title"):
            left.append(("sub", 0, y, g["title"].upper(), osw(int(size * 0.95), False))); y += lh
        for it in g["items"]:
            ls = wrap(d, ing_line(it), fb, left_w - 24)
            left.append(("bul", 0, y))
            for k, ln in enumerate(ls):
                left.append(("t", 24, y + k * lh, ln, fb)); 
            y += lh * len(ls) + int(size * 0.25)
    lh_left = y
    right, y = [], 0
    for n, s in enumerate(r["steps"], 1):
        ls = wrap(d, nowine(f"{s['title']}. {short_step(s)}"), fb, right_w - 60)
        right.append(("n", 0, y, f"{n:02d}", osw(int(size * 1.15))))
        for k, ln in enumerate(ls):
            right.append(("t", 60, y + k * lh, ln, fb))
        y += lh * len(ls) + int(size * 0.55)
    return left, right, max(lh_left, y)


def card(r, photo):
    c = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(c)
    # header
    title = nowine(r["title"]).upper()
    size = 74
    while size > 44:
        f = osw(size); lines = wrap(d, title, f, 900)
        if len(lines) <= 2: break
        size -= 2
    head_h = 70 + int(size * 1.15) * len(lines) + 40
    d.rectangle([0, 0, W, head_h], fill=NAVY)
    d.rectangle([0, 0, W, 14], fill=RED)
    mp.centered(d, 34, "EASY HOMEMADE RECIPE", osw(26, False), (196, 205, 226))
    y = 76
    for ln in lines[:2]:
        mp.centered(d, y, ln, f, (255, 255, 255)); y += int(size * 1.15)
    # photo: mirrored and zoomed so it differs from the other accounts
    ph = 600
    src = ImageOps.mirror(photo)
    w0, h0 = src.size
    z = 1.18
    cw, ch = int(w0 / z), int(h0 / z)
    fy = r["image"].get("focusY", 0.5)
    src = src.crop(((w0 - cw) // 2, int((h0 - ch) * fy), (w0 - cw) // 2 + cw, int((h0 - ch) * fy) + ch))
    c.paste(ImageOps.fit(src, (W, ph), Image.LANCZOS, centering=(0.5, 0.5)), (0, head_h))
    d = ImageDraw.Draw(c)
    # ribbon
    t = mp.total(r)
    rib = f"READY IN {mp.mins(t).upper()}"
    rf = osw(34)
    rw = d.textlength(rib, font=rf) + 60
    ry = head_h + ph - 34
    d.rectangle([0, ry - 36, rw, ry + 34], fill=RED)
    d.text((30, ry - 28), rib, font=rf, fill=(255, 255, 255))
    # info strip
    y = head_h + ph + 34
    stats = [f"SERVES {r['servings']}", f"PREP {mp.mins(r['prepTime']).upper()}",
             f"COOK {mp.mins(r['cookTime']).upper()}" if r["cookTime"] else "NO COOKING"]
    sf = osw(32, False)
    total_w = sum(d.textlength(s, font=sf) for s in stats) + 2 * 60
    x = (W - total_w) / 2
    for i, s in enumerate(stats):
        d.text((x, y), s, font=sf, fill=NAVY); x += d.textlength(s, font=sf)
        if i < 2:
            d.ellipse([x + 25, y + 20, x + 35, y + 30], fill=RED); x += 60
    y += 70
    d.line([50, y, W - 50, y], fill=SOFT, width=3)
    y += 30
    # columns: try a few splits and keep the one with the biggest text
    hf = osw(40)
    y += 70
    footer = 120
    avail = H - footer - 20 - y
    best = None
    for left_w in (340, 380, 420, 460):
        right_w = 900 - left_w - 40
        size = 34
        while size >= 17:
            left, right, used = body_layout(d, r, size, left_w, right_w)
            if used <= avail: break
            size -= 1
        else:
            continue
        if not best or size > best[0]:
            best = (size, left_w, left, right, used)
    if not best:
        return None
    size, left_w, left, right, used = best
    gap = 40
    lx, rx = 50, 50 + left_w + gap
    d.text((lx, y - 70), "YOU'LL NEED", font=hf, fill=RED)
    d.text((rx, y - 70), "HOW TO MAKE IT", font=hf, fill=RED)
    d.line([rx - gap / 2, y, rx - gap / 2, y + used], fill=SOFT, width=2)
    for ops, ox in ((left, lx), (right, rx)):
        for op in ops:
            if op[0] == "t":
                d.text((ox + op[1], y + op[2]), op[3], font=op[4], fill=INK)
            elif op[0] == "sub":
                d.text((ox, y + op[2]), op[3], font=op[4], fill=NAVY)
            elif op[0] == "bul":
                s = int(size * 0.32); cy = y + op[2] + size * 0.62
                d.rectangle([ox + 2, cy - s / 2, ox + 2 + s, cy + s / 2], fill=RED)
            elif op[0] == "n":
                d.text((ox, y + op[2] - size * 0.2), op[3], font=op[4], fill=RED)
    d.rectangle([0, H - footer, W, H], fill=NAVY)
    d.rectangle([0, H - footer, W, H - footer + 10], fill=RED)
    mp.centered(d, H - footer + 24, "USA FOOD MENU", osw(50), (255, 255, 255))
    mp.centered(d, H - footer + 84, "Easy American home cooking", lato(24), (196, 205, 226))
    return c


def main():
    force = "--force" in sys.argv
    want = [a for a in sys.argv[1:] if not a.startswith("--")]
    made, skipped = 0, []
    for f in sorted(glob.glob(os.path.join(ROOT, "content/recipes/*.json"))):
        r = json.load(open(f))
        if want and r["slug"] not in want:
            continue
        if "wine" in json.dumps(r["ingredients"]).lower().replace("wine-free", "").replace("for wine", ""):
            continue
        out = os.path.join(OUT, f"{r['slug']}-usa.jpg")
        if os.path.exists(out) and not force:
            continue
        p = os.path.join(ROOT, "assets/photos", f"{r['slug']}.jpg")
        if not os.path.exists(p):
            p = os.path.join(ROOT, "public/images", r["slug"], "hero.webp")
        im = card(r, Image.open(p).convert("RGB"))
        if im is None:
            skipped.append(r["slug"]); continue
        im.save(out, "JPEG", quality=84, optimize=True, progressive=True); made += 1
    print(f"made {made}", ("too long: " + " ".join(skipped)) if skipped else "")


if __name__ == "__main__":
    main()
