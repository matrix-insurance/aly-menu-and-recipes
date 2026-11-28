"""
Full recipe card pins: photo + times + every ingredient + every step on one tall pin (1000x2100).
Branding only (brand name, no link text needed by the viewer).

    python3 scripts/make_recipe_card_pins.py            # every recipe (skips existing)
    python3 scripts/make_recipe_card_pins.py --force slug-one slug-two

Output: public/pins/<slug>-card.jpg
"""
import glob, json, os, re, sys
from fractions import Fraction
from PIL import Image, ImageDraw, ImageOps
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_pins as mp

ROOT, OUT = mp.ROOT, mp.OUT
W, H = 1000, 2100
PAPER, INK, APRICOT, SAGE = mp.PAPER, mp.INK, mp.APRICOT, mp.SAGE
MUTED = (110, 102, 92)
PHOTO_H = 620


def frac(x):
    if x is None:
        return ""
    whole = int(x)
    rest = x - whole
    if rest < 0.02:
        return str(whole)
    f = Fraction(rest).limit_denominator(8)
    if f.numerator == 0:
        return str(whole)
    if f == 1:
        return str(whole + 1)
    s = f"{f.numerator}/{f.denominator}"
    return f"{whole}  {s}" if whole else s


def nowine(s):
    """Pins never mention wine (owner rule)."""
    s = re.sub(r"\s*\(No Wine\)", "", s)
    s = s.replace("wine-free", "alcohol-free").replace("check the label for wine", "check it is alcohol-free")
    return s


def ing_line(i):
    amt = frac(i.get("amount"))
    if i.get("amountMax") is not None:
        amt = f"{amt} to {frac(i['amountMax'])}"
    parts = [p for p in (amt, i.get("unit", ""), i["item"]) if p]
    s = " ".join(parts)
    if i.get("note"):
        s += f", {i['note']}"
    return nowine(s)


def short_step(s):
    t = s["text"]
    first = re.split(r"(?<=[.!?])\s", t)[0]
    if len(first) < 70 and len(t) > len(first):
        two = re.split(r"(?<=[.!?])\s", t)[:2]
        first = " ".join(two)
    return first


def layout(d, r, size):
    """Return list of draw ops and the height used, for a given base font size."""
    body = mp.sans(size, 500)
    bold = mp.sans(size, 700)
    head = mp.display(int(size * 1.6))
    lh = int(size * 1.32)
    ops, y = [], 0
    colw = (W - 120 - 40) // 2
    # ingredients in two columns
    ops.append(("head", 60, y, "Ingredients", head)); y += int(size * 2.2)
    lines = []
    for g in r["ingredients"]:
        if len(r["ingredients"]) > 1 and g.get("title"):
            lines.append(("sub", g["title"]))
        for it in g["items"]:
            for k, ln in enumerate(mp.wrap(d, ing_line(it), body, colw - 30)):
                lines.append(("item" if k == 0 else "cont", ln))
    half = (len(lines) + 1) // 2
    # do not start column 2 with a continuation line
    while half < len(lines) and lines[half][0] == "cont":
        half += 1
    for col, chunk in enumerate((lines[:half], lines[half:])):
        x = 60 + col * (colw + 40)
        yy = y
        for kind, txt in chunk:
            if kind == "sub":
                ops.append(("text", x, yy, txt, bold, SAGE))
            else:
                if kind == "item":
                    ops.append(("dot", x + 6, yy + size * 0.55))
                ops.append(("text", x + 26, yy, txt, body, INK))
            yy += lh
        col_end = yy
        if col == 0:
            c1 = col_end
    y = max(c1, yy) + int(size * 1.2)
    ops.append(("rule", y)); y += int(size * 1.2)
    ops.append(("head", 60, y, "Instructions", head)); y += int(size * 2.2)
    for n, s in enumerate(r["steps"], 1):
        txt = nowine(f"{s['title']}. {short_step(s)}")
        wl = mp.wrap(d, txt, body, W - 120 - 70)
        ops.append(("num", 60, y, str(n), bold))
        for k, ln in enumerate(wl):
            ops.append(("text", 130, y + k * lh, ln, body, INK))
        y += lh * len(wl) + int(size * 0.5)
    return ops, y


def card(r, photo):
    c = Image.new("RGB", (W, H), PAPER)
    c.paste(ImageOps.fit(photo, (W, PHOTO_H), Image.LANCZOS, centering=(0.5, r["image"].get("focusY", 0.5))), (0, 0))
    d = ImageDraw.Draw(c)
    # title
    f, lines = mp.fit_title(d, nowine(r["title"]), 880, 2, 76, 48)
    y = PHOTO_H + 34
    for ln in lines:
        mp.centered(d, y, ln, f, INK); y += int(f.size * 1.08)
    y += 14
    # time row
    stats = [("Prep", mp.mins(r["prepTime"])), ("Cook", mp.mins(r["cookTime"]) if r["cookTime"] else "None"),
             ("Total", mp.mins(mp.total(r))), ("Serves", str(r["servings"]))]
    bw = (W - 120) / 4
    d.rounded_rectangle([60, y, W - 60, y + 110], radius=24, fill=(244, 233, 218))
    for i, (k, v) in enumerate(stats):
        cx = 60 + bw * i + bw / 2
        lf, vf = mp.sans(26, 600), mp.sans(34, 700)
        d.text((cx - d.textlength(k, font=lf) / 2, y + 14), k, font=lf, fill=MUTED)
        d.text((cx - d.textlength(v, font=vf) / 2, y + 52), v, font=vf, fill=INK)
    y += 140
    footer = 110
    avail = H - y - footer - 10
    size = 38
    while size > 17:
        ops, used = layout(d, r, size)
        if used <= avail:
            break
        size -= 1
    else:
        return None  # does not fit
    for op in ops:
        kind = op[0]
        if kind == "head":
            _, x, yy, t, fnt = op; d.text((x, y + yy), t, font=fnt, fill=SAGE)
        elif kind == "text":
            _, x, yy, t, fnt, col = op; d.text((x, y + yy), t, font=fnt, fill=col)
        elif kind == "dot":
            _, x, yy = op; d.ellipse([x - 5, y + yy - 5, x + 5, y + yy + 5], fill=APRICOT)
        elif kind == "num":
            _, x, yy, t, fnt = op
            rr = int(fnt.size * 0.8)
            d.ellipse([x, y + yy - 4, x + 2 * rr, y + yy - 4 + 2 * rr], fill=APRICOT)
            d.text((x + rr - d.textlength(t, font=fnt) / 2, y + yy - 4 + rr - fnt.size * 0.62), t, font=fnt, fill=(255, 255, 255))
        elif kind == "rule":
            _, yy = op; d.line([60, y + yy, W - 60, y + yy], fill=(225, 213, 196), width=2)
    d.rectangle([0, H - footer, W, H], fill=SAGE)
    mp.centered(d, H - footer + 22, "Aly's Menu and Recipes", mp.display(44), (255, 255, 255))
    mp.centered(d, H - footer + 74, "alymenuandrecipes.com", mp.sans(24, 600), (226, 232, 214))
    return c


def main():
    force = "--force" in sys.argv
    want = [a for a in sys.argv[1:] if not a.startswith("--")]
    made, skipped = 0, []
    for f in sorted(glob.glob(os.path.join(ROOT, "content/recipes/*.json"))):
        r = json.load(open(f))
        if "wine" in json.dumps(r["ingredients"]).lower().replace("wine-free", "").replace("for wine", ""):
            continue  # e.g. red wine vinegar: no card pin until the recipe is changed
        if want and r["slug"] not in want:
            continue
        out = os.path.join(OUT, f"{r['slug']}-card.jpg")
        if os.path.exists(out) and not force:
            continue
        p = os.path.join(ROOT, "assets/photos", f"{r['slug']}.jpg")
        if not os.path.exists(p):
            p = os.path.join(ROOT, "public/images", r["slug"], "hero.webp")
        im = card(r, Image.open(p).convert("RGB"))
        if im is None:
            skipped.append(r["slug"]); continue
        im.save(out, "JPEG", quality=84, optimize=True, progressive=True); made += 1
    print(f"made {made}", "too long:" if skipped else "", " ".join(skipped))


if __name__ == "__main__":
    main()
