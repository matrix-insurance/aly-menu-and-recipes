"""Recipe short video (1080x1920, 30fps) from a recipe JSON.
Usage: python3 make_video.py <repo_root> <slug> <out.mp4>"""
import sys, os, json, re, subprocess, math, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT, SLUG, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
HERE = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
PAPER = (251, 247, 240); INK = (43, 42, 39); APRICOT = (238, 143, 78)
APRICOT_SOFT = (251, 226, 205); SAGE = (76, 92, 62); WHITE = (255, 255, 255)
FONTS = os.path.join(ROOT, "scripts", "fonts")
def serif(s): return ImageFont.truetype(os.path.join(FONTS, "Gloock-Regular.ttf"), s)
def sans(s, w=600):
    f = ImageFont.truetype(os.path.join(FONTS, "InstrumentSans-Variable.ttf"), s)
    try: f.set_variation_by_axes([w, 100])
    except Exception:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f
R = json.load(open(os.path.join(ROOT, "content", "recipes", SLUG + ".json")))
imgdir = os.path.join(ROOT, "public", "images", SLUG)
photos = [Image.open(os.path.join(imgdir, f)).convert("RGB") for f in ("hero.webp", "card.webp") if os.path.exists(os.path.join(imgdir, f))]
HERO = photos[0]
focusY = R.get("image", {}).get("focusY", 0.5)

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines
def cover(img, w, h, zoom=1.0, fx=0.5, fy=0.5):
    s = max(w / img.width, h / img.height) * zoom
    nw, nh = img.width * s, img.height * s
    x = (nw - w) * fx; y = (nh - h) * fy
    box = (x / s, y / s, (x + w) / s, (y + h) / s)
    return img.resize((w, h), Image.LANCZOS, box=box)
def text_layer(base, xy, text, f, fill, alpha=1.0, dy=0, anchor="la"):
    if alpha <= 0: return
    lay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(lay).text((xy[0], xy[1] + dy), text, font=f, fill=fill + (int(255 * alpha),), anchor=anchor)
    base.alpha_composite(lay)
def pill(base, cx, y, text, f, bg, fg, alpha=1.0):
    d = ImageDraw.Draw(base); tw = d.textlength(text, font=f)
    lay = Image.new("RGBA", base.size, (0,0,0,0)); ld = ImageDraw.Draw(lay)
    ld.rounded_rectangle((cx - tw/2 - 34, y, cx + tw/2 + 34, y + 76), 38, fill=bg + (int(255*alpha),))
    ld.text((cx, y + 38), text, font=f, fill=fg + (int(255*alpha),), anchor="mm")
    base.alpha_composite(lay)

def fmt_amount(a):
    if a is None: return ""
    fr = {0.12: "1/8", 0.13: "1/8", 0.25: "1/4", 0.33: "1/3", 0.38: "3/8", 0.5: "1/2", 0.62: "5/8", 0.63: "5/8", 0.66: "2/3", 0.67: "2/3", 0.75: "3/4", 0.88: "7/8"}
    whole = int(a); rest = round(a - whole, 2)
    s = ((str(whole) + " ") if whole and rest else (str(whole) if whole else "")) + fr.get(rest, "" if rest == 0 else str(rest))
    return s or str(a)
def short_step(text, limit=200):
    if len(text) <= 240: return text
    sents = re.split(r"(?<=[.!?])\s+", text)
    pick = [x for x in sents if re.search(r"\d", x)] or sents
    out = ""
    for x in (pick + [y for y in sents if y not in pick]):
        if not out or len(out) + len(x) + 1 <= limit: out = (out + " " + x).strip() if x in pick or not out else out
    if len(out) < 60:
        out = ""
        for x in sents:
            if not out or len(out) + len(x) + 1 <= limit: out = (out + " " + x).strip()
            else: break
    return out

total_min = (R.get("prepTime") or 0) + (R.get("cookTime") or 0)
def fmt_time(m):
    if m < 60: return f"{m} MIN"
    h, r = divmod(m, 60); return f"{h} HR" + (f" {r} MIN" if r else "")
chips = [fmt_time(total_min), R.get("difficulty", "Easy").upper(), f"SERVES {R.get('servings', '')}"]
ings = []
for g in R["ingredients"]:
    for it in g["items"]:
        amt = fmt_amount(it.get("amount")); unit = it.get("unit", "")
        ings.append(((amt + " " + unit).strip(), it["item"]))
ings = ings[:9]
steps = R["steps"][:5]

# ---------- scenes: each is (duration, draw(t) -> RGB Image) ----------
def scene_hook(t, dur):
    z = 1.08 + 0.10 * (t / dur)
    im = cover(HERO, W, H, z, 0.5, focusY).convert("RGBA")
    grad = Image.new("L", (1, H)); 
    for y in range(H): grad.putpixel((0, y), int(235 * max(0, (y - H * 0.38) / (H * 0.62)) ** 1.3))
    shade = Image.new("RGBA", (W, H), (20, 16, 12, 0)); shade.putalpha(grad.resize((W, H)))
    im.alpha_composite(shade)
    a = ease(t / 0.6)
    pill(im, W/2, 1130 + (1-a)*40, R.get("category","").replace("-"," ").upper() or "RECIPE", sans(34, 700), APRICOT, WHITE, a)
    f = serif(118); d = ImageDraw.Draw(im)
    lines = wrap(d, R["title"], f, W - 140)
    y = 1250
    for i, ln in enumerate(lines):
        a2 = ease((t - 0.25 - i*0.12) / 0.6)
        text_layer(im, (W/2, y), ln, f, WHITE, a2, (1-a2)*50, "ma"); y += 128
    a3 = ease((t - 0.9) / 0.6)
    text_layer(im, (W/2, y + 30), "  ·  ".join(chips), sans(40, 700), APRICOT_SOFT, a3, (1-a3)*30, "ma")
    return im
def paper_bg():
    return Image.new("RGBA", (W, H), PAPER + (255,))
def scene_ings(t, dur):
    im = paper_bg()
    ph = cover(HERO, W, 520, 1.15 + 0.08*t/dur, 0.5, 0.5).convert("RGBA")
    im.alpha_composite(ph, (0, 0))
    a = ease(t / 0.5)
    text_layer(im, (90, 600), "You'll need", serif(96), INK, a, (1-a)*30)
    ImageDraw.Draw(im).rectangle((90, 728, 90 + 160*a, 736), fill=APRICOT)
    y = 790; step = min(118, 1000 // max(1, len(ings)))
    for i, (amt, item) in enumerate(ings):
        ai = ease((t - 0.35 - i * 0.22) / 0.45)
        if ai <= 0: break
        lay = Image.new("RGBA", im.size, (0,0,0,0)); ld = ImageDraw.Draw(lay)
        x0 = 90 + (1-ai)*60
        ld.ellipse((x0, y+14, x0+22, y+36), fill=APRICOT + (int(255*ai),))
        fa = sans(44, 700); ld.text((x0 + 50, y), amt, font=fa, fill=SAGE + (int(255*ai),))
        aw = ld.textlength(amt, font=fa) + (22 if amt else 0)
        name = item if len(item) < 34 else item[:32] + "…"
        ld.text((x0 + 50 + aw, y), name, font=sans(44, 500), fill=INK + (int(255*ai),))
        im.alpha_composite(lay); y += step
    return im
def make_step_scene(i, s):
    fx = [0.2, 0.8, 0.5, 0.35, 0.65][i % 5]
    src = photos[i % len(photos)]
    def draw(t, dur):
        im = paper_bg()
        z0, z1 = (1.25, 1.12) if i % 2 == 0 else (1.12, 1.25)
        ph = cover(src, W, 1060, z0 + (z1 - z0) * t / dur, fx + (0.5 - fx) * t / dur, focusY).convert("RGBA")
        im.alpha_composite(ph)
        ImageDraw.Draw(im).rectangle((0, 1060, W, 1072), fill=APRICOT)
        a = ease(t / 0.45)
        # step number badge
        lay = Image.new("RGBA", im.size, (0,0,0,0)); ld = ImageDraw.Draw(lay)
        r = 78; cx, cy = W - 150, 1060
        ld.ellipse((cx-r, cy-r, cx+r, cy+r), fill=INK + (int(255*a),))
        ld.text((cx, cy), str(i+1), font=serif(84), fill=PAPER + (int(255*a),), anchor="mm")
        im.alpha_composite(lay)
        text_layer(im, (90, 1130), f"STEP {i+1} OF {len(steps)}", sans(36, 700), APRICOT, a, (1-a)*20)
        a2 = ease((t - 0.15) / 0.5)
        tsz = 92
        while tsz > 56 and ImageDraw.Draw(im).textlength(s["title"], font=serif(tsz)) > W - 180: tsz -= 4
        text_layer(im, (90, 1185 + (92 - tsz)), s["title"], serif(tsz), INK, a2, (1-a2)*30)
        d = ImageDraw.Draw(im); f = sans(48, 500)
        y = 1320
        for j, ln in enumerate(wrap(d, short_step(s["text"]), f, W - 180)[:8]):
            a3 = ease((t - 0.4 - j*0.1) / 0.5)
            text_layer(im, (90, y), ln, f, INK, a3, (1-a3)*20); y += 66
        text_layer(im, (W/2, 1830), "alymenuandrecipes.com", sans(32, 600), SAGE, 0.8, 0, "ma")
        return im
    return draw
def scene_why(t, dur):
    im = paper_bg()
    ph = cover(HERO, W, 700, 1.3 - 0.1*t/dur, 0.3 + 0.3*t/dur, focusY).convert("RGBA")
    im.alpha_composite(ph)
    ImageDraw.Draw(im).rectangle((0, 700, W, 712), fill=APRICOT)
    a = ease(t / 0.4)
    text_layer(im, (90, 780), "Why you'll love it", serif(92), INK, a, (1-a)*30)
    y = 940
    for i, line in enumerate(R.get("whyYoullLove", [])[:5]):
        ai = ease((t - 0.3 - i*0.35) / 0.4)
        if ai <= 0: break
        lay = Image.new("RGBA", im.size, (0,0,0,0)); ld = ImageDraw.Draw(lay)
        x0 = 90 + (1-ai)*60
        ld.rounded_rectangle((x0, y, x0+64, y+64), 18, fill=APRICOT + (int(255*ai),))
        ld.line((x0+16, y+33, x0+28, y+46, x0+49, y+20), fill=WHITE + (int(255*ai),), width=8, joint="curve")
        f = sans(50, 600); d = ImageDraw.Draw(im)
        lines = wrap(d, line, f, W - 300)
        for j, ln in enumerate(lines[:2]):
            ld.text((x0 + 95, y + 2 + j*62), ln, font=f, fill=INK + (int(255*ai),))
        im.alpha_composite(lay); y += 70 + 62 * len(lines[:2])
    return im
TIPS = R.get("tips") or []
def scene_tip(t, dur):
    im = Image.new("RGBA", (W, H), INK + (255,))
    ph = cover(HERO, W, H, 1.2 + 0.05*t/dur, 0.5, focusY).filter(ImageFilter.GaussianBlur(18)).convert("RGBA")
    ph.putalpha(70); im.alpha_composite(ph)
    a = ease(t / 0.4)
    pill(im, W/2, 560 + (1-a)*30, "PRO TIP", sans(40, 700), APRICOT, WHITE, a)
    a2 = ease((t - 0.25) / 0.5)
    text_layer(im, (W/2, 700), "\u201c", serif(220), APRICOT, a2, 0, "ma")
    d = ImageDraw.Draw(im); f = serif(70)
    y = 930
    for j, ln in enumerate(wrap(d, TIPS[0], f, W - 200)[:7]):
        aj = ease((t - 0.4 - j*0.12) / 0.5)
        text_layer(im, (W/2, y), ln, f, PAPER, aj, (1-aj)*25, "ma"); y += 88
    return im
def scene_end(t, dur):
    im = paper_bg()
    ph = cover(HERO, W, 760, 1.05 + 0.06*t/dur, 0.5, focusY).convert("RGBA")
    mask = Image.new("L", (W-160, 760-0), 0); ImageDraw.Draw(mask).rounded_rectangle((0,0,W-160,760), 44, fill=255)
    ph = ph.crop((80, 0, W-80, 760)); im.paste(ph, (80, 170), mask)
    a = ease(t / 0.5)
    text_layer(im, (W/2, 1000), "Full recipe on", sans(46, 500), INK, a, (1-a)*20, "ma")
    text_layer(im, (W/2, 1065), "alymenuandrecipes.com", serif(76), INK, a, (1-a)*20, "ma")
    n = R.get("nutrition", {})
    stats = [(f"{n.get('calories','–')}", "calories"), (f"{n.get('protein','–')}g", "protein"), ((f"{total_min}", "minutes") if total_min < 100 else (fmt_time(total_min).replace(" HR","h").replace(" MIN","m").replace(" ",""), "total time"))]
    for k, (v, lab) in enumerate(stats):
        ak = ease((t - 0.35 - k*0.15) / 0.45); cx = W/2 + (k-1)*300
        lay = Image.new("RGBA", im.size, (0,0,0,0)); ld = ImageDraw.Draw(lay)
        ld.rounded_rectangle((cx-130, 1220, cx+130, 1420), 32, fill=APRICOT_SOFT + (int(255*ak),))
        ld.text((cx, 1290), v, font=serif(72), fill=INK + (int(255*ak),), anchor="mm")
        ld.text((cx, 1370), lab, font=sans(34, 600), fill=SAGE + (int(255*ak),), anchor="mm")
        im.alpha_composite(lay)
    a4 = ease((t - 0.9) / 0.5)
    pill(im, W/2, 1530 + (1-a4)*30, "Save it & follow for more recipes", sans(40, 700), INK, PAPER, a4)
    text_layer(im, (W/2, 1700), "Aly's", serif(64), APRICOT, a4, 0, "ma")
    return im

BAR = 4 * 60 / 140  # cuts land on the beat of the 140 BPM track
def bars(n): return round(n * BAR, 3)
scenes = [(bars(2), scene_hook)]
if R.get("whyYoullLove"): scenes.append((bars(3), scene_why))
scenes.append((bars(3 if len(ings) <= 6 else 4), scene_ings))
for i, s in enumerate(steps):
    L = len(short_step(s["text"]))
    scenes.append((bars(2 + (L > 100) + (L > 190)), make_step_scene(i, s)))
if TIPS: scenes.append((bars(2 + (len(TIPS[0]) > 90)), scene_tip))
scenes.append((bars(3), scene_end))
while sum(d for d, _ in scenes) > 58:
    idx = max(range(len(scenes)), key=lambda k: scenes[k][0] if k not in (0, len(scenes) - 1) else 0)
    if scenes[idx][0] <= bars(2): break
    scenes[idx] = (round(scenes[idx][0] - BAR, 3), scenes[idx][1])
XF = 0.2
os.makedirs(f"parts_{SLUG}", exist_ok=True)
files = []
for k, (dur, fn) in enumerate(scenes):
    if len(sys.argv) > 4:  # preview mode: dump stills
        continue
    tmp = f"parts_{SLUG}/s{k:02d}.tmp.mp4"; final = f"parts_{SLUG}/s{k:02d}.mp4"
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
    prev_last = scenes[k-1][1](scenes[k-1][0], scenes[k-1][0]).convert("RGB") if k else None
    for fr in range(int(round(dur * FPS))):
        t = fr / FPS
        img = fn(t, dur).convert("RGB")
        if prev_last is not None and t < XF:
            img = Image.blend(prev_last, img, ease(t / XF))
        p.stdin.write(img.tobytes())
    p.stdin.close()
    if p.wait() == 0: os.replace(tmp, final); files.append(final)
    else: sys.exit("render failed scene %d" % k)
if len(sys.argv) > 4:
    for k, (dur, fn) in enumerate(scenes):
        fn(min(dur, 2.4), dur).convert("RGB").save(f"preview_{k:02d}.jpg", quality=88)
    sys.exit(0)
with open(f"parts_{SLUG}/list.txt", "w") as f:
    for x in files: f.write(f"file '{os.path.basename(x)}'\n")
total = sum(d for d, _ in scenes)
subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"parts_{SLUG}/list.txt", "-c", "copy", f"parts_{SLUG}/video.mp4"])
subprocess.check_call(["python3", os.path.join(HERE, "music.py"), f"parts_{SLUG}/music.wav", str(total)])
subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", f"parts_{SLUG}/video.mp4", "-i", f"parts_{SLUG}/music.wav", "-map", "0:v", "-map", "1:a",
                       "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", OUT])
print("done", OUT, total, "sec")
