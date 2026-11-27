"""Weekly deal reels for usafoodmenu.com and menu-info.com (every language section).

Every weekend (GitHub Actions cron) this script:
  1. reads the deals each site updated in the last 7 days
     - menu-info.com: the public /deals-index.json of each language section
     - usafoodmenu.com: sitemap lastmod, then the Deals table on each updated chain page
  2. renders vertical reels (1080x1920) with the "Deal Alert" trademark track
  3. schedules them across the coming week on Zernio (YouTube Shorts + Facebook Reels)

Local preview without network:  python3 deal_reels.py --local /path/menu-info /path/usafoodmenu
Real run (needs ZERNIO_API_KEY):  python3 deal_reels.py --run
Post the first reel + photo post now, schedule the rest:  python3 deal_reels.py --now
"""
import os, re, sys, json, html, math, datetime, subprocess, shutil, time
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
W, H, FPS = 1080, 1920, 30
BAR = 4 * 60 / 124
DAYS = 7

# ------------------------------------------------------------------ sources
SOURCES = [
    {"id": "ufm-en", "brand": "ufm", "lang": "en", "site": "https://usafoodmenu.com", "path": "/menu/", "tz": "America/New_York", "time": "12:00", "reels": 2},
    {"id": "ufm-es", "brand": "ufm", "lang": "es", "site": "https://usafoodmenu.com", "path": "/es/menu/", "tz": "America/New_York", "time": "19:00", "reels": 1},
    {"id": "mi-en", "brand": "mi", "lang": "en", "site": "https://menu-info.com", "path": "", "tz": "America/New_York", "time": "15:00", "reels": 2},
    {"id": "mi-es", "brand": "mi", "lang": "es", "site": "https://menu-info.com", "path": "/es", "tz": "America/New_York", "time": "20:00", "reels": 1},
    {"id": "mi-de", "brand": "mi", "lang": "de", "site": "https://menu-info.com", "path": "/germany", "tz": "Europe/Berlin", "time": "18:00", "reels": 1},
    {"id": "mi-pl", "brand": "mi", "lang": "pl", "site": "https://menu-info.com", "path": "/poland", "tz": "Europe/Warsaw", "time": "18:30", "reels": 1},
    {"id": "mi-fi", "brand": "mi", "lang": "fi", "site": "https://menu-info.com", "path": "/finland", "tz": "Europe/Helsinki", "time": "18:00", "reels": 1},
    {"id": "mi-au", "brand": "mi", "lang": "au", "site": "https://menu-info.com", "path": "/australia", "tz": "Australia/Sydney", "time": "18:00", "reels": 1},
]
CHAINS_PER_REEL = 4
ROWS_PER_CHAIN = 3

TXT = {
    "en": {"alert": "DEAL ALERT", "head": "This week's best fast food deals", "full": "All deals and prices at", "vary": "Prices and availability vary by location", "follow": "Follow for new deals every week", "week": "Week of", "more": "and more deals inside",
           "tags": "#fastfooddeals #fastfood #deals #foodDeals #savemoney #menuprices", "cap": "This week's best fast food deals"},
    "au": {"alert": "DEAL ALERT", "head": "This week's best fast food deals in Australia", "full": "All deals and prices at", "vary": "Prices and availability vary by store", "follow": "Follow for new deals every week", "week": "Week of", "more": "and more deals inside",
           "tags": "#fastfooddealsaustralia #australia #fastfood #deals #cheapeats #aussiefood", "cap": "This week's best fast food deals in Australia"},
    "es": {"alert": "OFERTAS", "head": "Las mejores ofertas de comida rápida de la semana", "full": "Todas las ofertas y precios en", "vary": "Precios y disponibilidad varían según el local", "follow": "Síguenos para nuevas ofertas cada semana", "week": "Semana del", "more": "y más ofertas en la web",
           "tags": "#ofertas #comidarapida #promociones #ahorrar #menu #comida", "cap": "Las mejores ofertas de comida rápida de esta semana"},
    "de": {"alert": "DEAL ALARM", "head": "Die besten Fast-Food-Angebote der Woche", "full": "Alle Angebote und Preise auf", "vary": "Preise und Verfügbarkeit je nach Filiale", "follow": "Folge uns für neue Deals jede Woche", "week": "Woche vom", "more": "und weitere Angebote online",
           "tags": "#angebote #fastfood #gutscheine #sparen #deutschland #essen", "cap": "Die besten Fast-Food-Angebote dieser Woche"},
    "pl": {"alert": "PROMOCJE", "head": "Najlepsze promocje fast food tego tygodnia", "full": "Wszystkie promocje i ceny na", "vary": "Ceny i dostępność zależą od lokalu", "follow": "Obserwuj, by nie przegapić promocji", "week": "Tydzień od", "more": "i więcej promocji na stronie",
           "tags": "#promocje #fastfood #kupony #oszczedzanie #polska #jedzenie", "cap": "Najlepsze promocje fast food w tym tygodniu"},
    "fi": {"alert": "TARJOUS", "head": "Viikon parhaat pikaruokatarjoukset", "full": "Kaikki tarjoukset ja hinnat:", "vary": "Hinnat ja saatavuus vaihtelevat ravintoloittain", "follow": "Seuraa, niin näet uudet tarjoukset joka viikko", "week": "Viikko alkaen", "more": "ja lisää tarjouksia sivulla",
           "tags": "#tarjoukset #pikaruoka #ruoka #säästä #suomi #kupongit", "cap": "Viikon parhaat pikaruokatarjoukset"},
}
THEME = {
    "ufm": {"name": "USA Food Menu", "tag": "#USAFoodMenu", "domain": "usafoodmenu.com", "bg": (11, 31, 58), "bg2": (20, 52, 92), "accent": (230, 57, 70), "accent2": (255, 209, 102), "ink": (255, 255, 255)},
    "mi": {"name": "Menu Info", "tag": "#MenuInfo", "domain": "menu-info.com", "bg": (42, 26, 18), "bg2": (74, 44, 28), "accent": (242, 107, 29), "accent2": (255, 214, 160), "ink": (255, 246, 236)},
}

# ------------------------------------------------------------------ helpers
def clean(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    s = html.unescape(s).replace("—", "-").replace("–", "-")
    return re.sub(r"\s+", " ", s).strip()
def hex2rgb(h):
    h = (h or "#444444").lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    try: return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    except ValueError: return (68, 68, 68)
def pick_rows(rows):
    rows = [r for r in rows if r.get("name") and r.get("price")]
    tagged = [r for r in rows if r.get("tag")]
    rest = [r for r in rows if not r.get("tag")]
    return (tagged + rest)[:ROWS_PER_CHAIN]

def parse_ufm_page(page_html, url):
    m = re.search(r"<h1[^>]*>(.*?)</h1>", page_html, re.S)
    title = clean(m.group(1)) if m else ""
    name = re.split(r"\s+(Menu|Menú|Precios)\b", title)[0].strip() or title
    name = re.sub(r"^(Menú de|Menu de)\s+", "", name).strip()
    name = re.sub(r"\s+con$", "", name).strip()
    col = re.search(r"--b2:\s*(#[0-9a-fA-F]{3,6})", page_html)
    tm = (re.search(r"Ofertas y Promociones Actuales.*?</table>", page_html, re.S)
          or re.search(r"Current [^<]{0,60}Deals and Offers</h2>.*?</table>", page_html, re.S)
          or re.search(r"Deals and Value Menu</h2>.*?</table>", page_html, re.S)
          or re.search(r'id="deals"[^>]*>.*?</table>', page_html, re.S))
    rows = []
    if tm:
        body = re.search(r"<tbody>(.*?)</tbody>", tm.group(0), re.S)
        for tr in re.findall(r"<tr>(.*?)</tr>", body.group(1) if body else "", re.S):
            tds = [clean(x) for x in re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)]
            if len(tds) >= 2:
                rows.append({"name": tds[0], "price": tds[1], "details": tds[2] if len(tds) > 2 else "", "tag": ""})
    return {"name": name, "color": col.group(1) if col else "#C8102E", "rows": rows, "url": url}

# ------------------------------------------------------------------ collecting deals
def collect_network(src, since):
    import requests
    UA = {"User-Agent": "Mozilla/5.0 (deal-reels bot; +https://github.com)"}
    if src["brand"] == "mi":
        r = requests.get(f"{src['site']}{src['path']}/deals-index.json", headers=UA, timeout=60); r.raise_for_status()
        chains = r.json()["chains"]
        out = []
        for c in chains:
            if not c.get("rows"): continue
            out.append({"name": c["name"], "color": c.get("color"), "rows": c["rows"], "updated": c.get("updated", ""),
                        "url": f"{src['site']}{src['path']}/{c['slug']}/"})
        return out
    r = requests.get(f"{src['site']}/sitemap.xml", headers=UA, timeout=60); r.raise_for_status()
    out = []
    for loc, lm in re.findall(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>", r.text):
        path = loc.replace(src["site"], "")
        if not path.startswith(src["path"]) or path.count("/") != src["path"].count("/") + 1 or not path.rstrip("/").endswith("-menu"): continue
        out.append({"url": loc, "updated": lm[:10]})
    out.sort(key=lambda x: x["updated"], reverse=True)
    res = []
    for e in out[: CHAINS_PER_REEL * src["reels"] * 3]:
        try:
            p = requests.get(e["url"], headers=UA, timeout=60)
            if p.ok:
                d = parse_ufm_page(p.text, e["url"]); d["updated"] = e["updated"]
                if d["rows"]: res.append(d)
        except Exception as ex:
            print("skip", e["url"], ex)
        time.sleep(0.5)
    return res

def collect_local(src, mi_root, ufm_root):
    if src["brand"] == "mi":
        lang_dir = {"en": "", "es": "es", "de": "de", "pl": "pl", "fi": "fi", "au": "au"}[src["lang"]]
        base = os.path.join(mi_root, "content", lang_dir) if lang_dir else os.path.join(mi_root, "content")
        chains = json.load(open(os.path.join(base, "chains.json")))
        out = []
        for c in chains:
            f = os.path.join(base, "deals", c["slug"] + ".json")
            if not os.path.exists(f): continue
            d = json.load(open(f))
            if d.get("rows"):
                out.append({"name": c["name"], "color": c.get("color"), "rows": d["rows"], "updated": d.get("updated", ""), "url": f"{src['site']}{src['path']}/{c['slug']}/"})
        return out
    import glob
    pre = "es__menu__" if src["lang"] == "es" else "menu__"
    out = []
    for f in glob.glob(os.path.join(ufm_root, "content", "pages", pre + "*-menu.json")):
        j = json.load(open(f))
        d = parse_ufm_page(j["content"]["rendered"], j["link"]); d["updated"] = j.get("modified", "")[:10]
        if d["rows"]: out.append(d)
    return out

def select(chains, since, n):
    fresh = [c for c in chains if c.get("updated", "") >= since]
    import hashlib
    wk = datetime.date.today().isocalendar()[1]
    shuffle = lambda c: hashlib.md5(f"{c['name']}-{wk}".encode()).hexdigest()  # new mix every week when dates tie
    pool = sorted(fresh, key=lambda c: (c.get("updated", ""), shuffle(c)), reverse=True)
    if len(pool) < n:  # quiet week: top up with the most recently updated chains
        rest = sorted([c for c in chains if c not in pool], key=lambda c: c.get("updated", ""), reverse=True)
        pool += rest[: n - len(pool)]
    for c in pool: c["rows"] = pick_rows(c["rows"])
    return [c for c in pool if c["rows"]][:n]

# ------------------------------------------------------------------ rendering
def F(name, size, wght=None):
    path = os.path.join(FONTS, name)
    f = ImageFont.truetype(path, size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f
def anton(s): return F("Anton-Regular.ttf", s)
def mont(s, w=700): return F("Montserrat[wght].ttf", s, w)
def ease(x): x = max(0.0, min(1.0, x)); return 1 - (1 - x) ** 3
def fit(d, text, maker, size, maxw, minsize=30):
    while size > minsize and d.textlength(text, font=maker(size)) > maxw: size -= 2
    return maker(size)
def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = w_
    if cur: lines.append(cur)
    return lines
def layer(): return Image.new("RGBA", (W, H), (0, 0, 0, 0))
def put(base, lay, a):
    if a <= 0: return
    if a < 1:
        al = lay.getchannel("A").point(lambda v: int(v * a)); lay.putalpha(al)
    base.alpha_composite(lay)
def gradient(c1, c2):
    g = Image.new("RGB", (1, 256))
    for y in range(256):
        k = y / 255; g.putpixel((0, y), tuple(int(c1[i] * (1 - k) + c2[i] * k) for i in range(3)))
    return g.resize((W, H)).convert("RGBA")
def darken(c, k): return tuple(int(v * k) for v in c)
def lum(c): return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]

def make_scenes(reel):
    th, tx = THEME[reel["brand"]], TXT[reel["lang"]]
    BG = gradient(th["bg"], th["bg2"])
    dots = layer(); dd = ImageDraw.Draw(dots)
    for y in range(0, H, 54):
        for x in range(0, W, 54): dd.ellipse((x, y, x + 4, y + 4), fill=th["ink"] + (18,))
    def hook(t, dur):
        im = BG.copy(); im.alpha_composite(dots); d = ImageDraw.Draw(im)
        a = ease(t / 0.35); L = layer(); ld = ImageDraw.Draw(L)
        f = anton(64); tw = ld.textlength(tx["alert"], font=f)
        pulse = 1 + 0.04 * math.sin(t * 2 * math.pi * 124 / 60)
        bw, bh = (tw + 90) * pulse, 120 * pulse
        ld.rounded_rectangle((W/2 - bw/2, 330 - bh/2, W/2 + bw/2, 330 + bh/2), 60, fill=th["accent"] + (255,))
        ld.text((W/2, 330), tx["alert"], font=f, fill=(255, 255, 255, 255), anchor="mm"); put(im, L, a)
        f2 = anton(132); lines = wrap(d, tx["head"].upper(), f2, W - 140)
        if len(lines) > 4: f2 = anton(108); lines = wrap(d, tx["head"].upper(), f2, W - 140)
        block = 140 + len(lines) * (f2.size + 14) + 150 + len(reel["chains"]) * 132
        y = max(470, (H - block) // 2 + 140)
        ld0 = ImageDraw.Draw(im)
        for i, ln in enumerate(lines):
            ai = ease((t - 0.2 - i * 0.1) / 0.4); L = layer()
            ImageDraw.Draw(L).text((W/2, y + (1 - ai) * 40), ln, font=f2, fill=th["ink"] + (255,), anchor="ma"); put(im, L, ai)
            y += f2.size + 14
        a3 = ease((t - 0.7) / 0.4); L = layer()
        ImageDraw.Draw(L).text((W/2, y + 30), f"{tx['week']} {reel['week']}", font=mont(48, 600), fill=th["accent2"] + (255,), anchor="ma"); put(im, L, a3)
        y += 160
        for i, c in enumerate(reel["chains"]):
            ai = ease((t - 1.0 - i * 0.15) / 0.35); L = layer(); ld = ImageDraw.Draw(L)
            col = hex2rgb(c["color"]); f3 = mont(58, 800); tw = ld.textlength(c["name"], font=f3)
            x0 = W/2 - tw/2 - 48 + (1 - ai) * (80 if i % 2 else -80)
            ld.rounded_rectangle((x0, y, x0 + tw + 96, y + 108), 54, fill=col + (255,))
            ld.text((x0 + 48 + tw/2, y + 54), c["name"], font=f3, fill=(255, 255, 255, 255) if lum(col) < 170 else (20, 20, 20, 255), anchor="mm")
            put(im, L, ai); y += 132
        ImageDraw.Draw(im).text((W/2, H - 120), th["name"], font=mont(40, 700), fill=th["ink"] + (190,), anchor="mm")
        return im
    def chain_scene(c, idx):
        col = hex2rgb(c["color"]); cbg = gradient(darken(col, 0.85), darken(col, 0.45))
        def draw(t, dur):
            im = cbg.copy(); im.alpha_composite(dots); d = ImageDraw.Draw(im)
            # header
            a = ease(t / 0.3); L = layer(); ld = ImageDraw.Draw(L)
            ld.text((80, 150), f"{idx + 1}/{len(reel['chains'])}", font=mont(40, 700), fill=(255, 255, 255, 200))
            f = fit(ld, c["name"].upper(), anton, 150, W - 160, 70)
            ld.text((80, 210 + (1 - a) * 30), c["name"].upper(), font=f, fill=(255, 255, 255, 255))
            ld.rectangle((80, 230 + f.size + 30, 80 + 220 * a, 242 + f.size + 30), fill=th["accent2"] + (255,))
            put(im, L, a)
            y = 330 + f.size
            card_h = int((H - 260 - y) / ROWS_PER_CHAIN) - 26
            card_h = min(card_h, 330)
            for i, r in enumerate(c["rows"]):
                ai = ease((t - 0.35 - i * 0.45) / 0.4)
                if ai <= 0: break
                L = layer(); ld = ImageDraw.Draw(L)
                x0 = 60 + (1 - ai) * 120
                ld.rounded_rectangle((x0, y, x0 + W - 120, y + card_h), 36, fill=(255, 255, 255, 245))
                pf = fit(ld, r["price"], anton, 96, 380, 44)
                pw = ld.textlength(r["price"], font=pf)
                ld.rounded_rectangle((x0 + W - 120 - pw - 80, y + 30, x0 + W - 150, y + 30 + pf.size + 34), 26, fill=th["accent"] + (255,))
                ld.text((x0 + W - 150 - (pw + 50) / 2, y + 30 + (pf.size + 34) / 2), r["price"], font=pf, fill=(255, 255, 255, 255), anchor="mm")
                textw = W - 120 - pw - 170
                ty = y + 32
                if r.get("tag"):
                    tf = mont(30, 800); tw = ld.textlength(r["tag"].upper(), font=tf)
                    ld.rounded_rectangle((x0 + 36, ty, x0 + 36 + tw + 36, ty + 48), 24, fill=col + (255,))
                    ld.text((x0 + 54 + tw / 2, ty + 24), r["tag"].upper(), font=tf, fill=(255, 255, 255, 255) if lum(col) < 170 else (20, 20, 20, 255), anchor="mm")
                    ty += 64
                nf = mont(52, 800)
                for ln in wrap(ld, r["name"], nf, textw)[:2]:
                    ld.text((x0 + 36, ty), ln, font=nf, fill=(25, 25, 25, 255)); ty += 62
                df = mont(38, 500)
                maxl = max(1, int((y + card_h - 24 - ty) / 48))
                dl = wrap(ld, r.get("details", ""), df, textw)
                if len(dl) > maxl: dl = dl[:maxl]; dl[-1] = dl[-1].rstrip(".,") + "..."
                for ln in dl:
                    ld.text((x0 + 36, ty + 6), ln, font=df, fill=(80, 80, 80, 255)); ty += 48
                put(im, L, ai); y += card_h + 26
            ImageDraw.Draw(im).text((W/2, H - 110), tx["vary"], font=mont(32, 600), fill=(255, 255, 255, 200), anchor="mm")
            return im
        return draw
    def end(t, dur):
        im = BG.copy(); im.alpha_composite(dots)
        a = ease(t / 0.4); L = layer(); ld = ImageDraw.Draw(L)
        ld.text((W/2, 640), tx["full"], font=mont(54, 600), fill=th["ink"] + (255,), anchor="mm")
        f = fit(ld, th["name"], anton, 150, W - 120)
        ld.text((W/2, 790), th["name"], font=f, fill=th["accent2"] + (255,), anchor="mm")
        put(im, L, a)
        a2 = ease((t - 0.5) / 0.4); L = layer(); ld = ImageDraw.Draw(L)
        ff = mont(46, 800); lines = wrap(ld, tx["follow"], ff, W - 260); y = 1010
        hh = 70 * len(lines) + 60
        ld.rounded_rectangle((110, y, W - 110, y + hh), 50, fill=th["accent"] + (255,))
        for i, ln in enumerate(lines): ld.text((W/2, y + 30 + 35 + i * 70), ln, font=ff, fill=(255, 255, 255, 255), anchor="mm")
        put(im, L, a2)
        a3 = ease((t - 0.8) / 0.4); L = layer()
        ImageDraw.Draw(L).text((W/2, 1400), tx["vary"], font=mont(34, 500), fill=th["ink"] + (200,), anchor="mm"); put(im, L, a3)
        ImageDraw.Draw(im).text((W/2, H - 160), th["name"], font=anton(70), fill=th["ink"] + (230,), anchor="mm")
        return im
    scenes = [(round(2 * BAR, 3), hook)]
    for i, c in enumerate(reel["chains"]): scenes.append((round(3 * BAR, 3), chain_scene(c, i)))
    scenes.append((round(2 * BAR, 3), end))
    return scenes

def render_reel(reel, out, workdir, preview=False):
    os.makedirs(workdir, exist_ok=True)
    scenes = make_scenes(reel)
    if preview:
        for k, (dur, fn) in enumerate(scenes): fn(dur * 0.9, dur).convert("RGB").save(os.path.join(workdir, f"p{k}.jpg"), quality=85)
        return
    files, XF = [], 0.18
    for k, (dur, fn) in enumerate(scenes):
        tmp, fin = os.path.join(workdir, f"s{k}.tmp.mp4"), os.path.join(workdir, f"s{k}.mp4")
        p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
        prev = scenes[k - 1][1](scenes[k - 1][0], scenes[k - 1][0]).convert("RGB") if k else None
        for fr in range(int(round(dur * FPS))):
            t = fr / FPS; img = fn(t, dur).convert("RGB")
            if prev is not None and t < XF: img = Image.blend(prev, img, ease(t / XF))
            p.stdin.write(img.tobytes())
        p.stdin.close()
        if p.wait() != 0: raise RuntimeError("ffmpeg failed")
        os.replace(tmp, fin); files.append(fin)
    lst = os.path.join(workdir, "list.txt")
    open(lst, "w").write("".join(f"file '{os.path.abspath(f)}'\n" for f in files))
    total = sum(d for d, _ in scenes)
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(workdir, "v.mp4")])
    subprocess.check_call([sys.executable, os.path.join(HERE, "deal_music.py"), os.path.join(workdir, "m.wav"), str(total)])
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(workdir, "v.mp4"), "-i", os.path.join(workdir, "m.wav"), "-map", "0:v", "-map", "1:a",
                           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out])
    return total

# ------------------------------------------------------------------ captions + scheduling
def caption(reel):
    tx, th = TXT[reel["lang"]], THEME[reel["brand"]]
    names = ", ".join(c["name"] for c in reel["chains"])
    lines = [f"{tx['cap']}: {names}.", ""]
    for c in reel["chains"]:
        best = c["rows"][0]
        lines.append(f"{c['name']}: {best['name']} {best['price']}")
    lines += ["", f"{tx['full']} {th['name']}", tx["vary"] + ".", "", f"{th['tag']} {tx['tags']}"]
    title = f"{tx['cap']}: {names}"
    if len(title) > 92: title = title[:89].rsplit(",", 1)[0] + "..."
    return title + " #shorts", "\n".join(lines), title

def strip_links(text, brand_tag):
    """Remove every URL (and lines that only point at one) from a caption; make sure the brand hashtag is there."""
    out = []
    for line in text.split("\n"):
        if re.search(r"(?i)^full recipe", line.strip()): continue
        if re.search(r"https?://|www\.", line):
            line = re.sub(r"\s*(https?://|www\.)\S+", "", line).rstrip(" :👉-")
            if not line.strip() or re.search(r"(?i)full recipe|all deals|todas las|alle angebote|wszystkie|kaikki", line): continue
        out.append(line)
    t = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip()
    if brand_tag.lower() not in t.lower(): t += "\n\n" + brand_tag
    return t

ZAPI = "https://zernio.com/api/v1"
def zh():
    return {"Authorization": "Bearer " + os.environ["ZERNIO_API_KEY"].strip()}

_AMAP = {}
def zaccounts():
    import requests
    if not _AMAP:
        r = requests.get(f"{ZAPI}/accounts", headers=zh(), timeout=60); r.raise_for_status()
        js = r.json(); accts = js.get("accounts", js if isinstance(js, list) else [])
        for a in accts:
            if a.get("platform") in ("youtube", "facebook") and a.get("platform") not in _AMAP: _AMAP[a["platform"]] = a.get("_id") or a.get("id")
    return _AMAP

def zupload(path, ctype):
    import requests
    pr = requests.post(f"{ZAPI}/media/presign", headers=zh(), json={"filename": os.path.basename(path), "contentType": ctype}, timeout=60); pr.raise_for_status()
    pj = pr.json()
    with open(path, "rb") as fh:
        requests.put(pj["uploadUrl"], data=fh, headers={"Content-Type": ctype}, timeout=600).raise_for_status()
    return pj["publicUrl"]

def zpost(body, when_local, tz):
    import requests
    if when_local: body.update({"scheduledFor": when_local, "timezone": tz})
    else: body["publishNow"] = True
    cr = requests.post(f"{ZAPI}/posts", headers={**zh(), "Content-Type": "application/json"}, json=body, timeout=300)
    if cr.status_code not in (200, 201): raise RuntimeError(f"Zernio HTTP {cr.status_code} {cr.text[:300]}")
    post = cr.json().get("post", {})
    urls = [p.get("platformPostUrl") for p in post.get("platforms", []) if p.get("platformPostUrl")]
    return post, urls

def zernio_schedule(path, reel, when_local, tz, log):
    """Reel on YouTube Shorts + Facebook Reels. when_local=None publishes right away."""
    amap = zaccounts()
    url = zupload(path, "video/mp4")
    yt_title, desc, fb_title = caption(reel)
    body = {"title": fb_title, "content": desc, "mediaItems": [{"type": "video", "url": url}],
            "platforms": [{"platform": p, "accountId": a, "platformSpecificData": ({"title": yt_title[:100], "visibility": "public", "categoryId": "26", "madeForKids": False} if p == "youtube" else {"contentType": "reel", "title": fb_title[:100]})} for p, a in amap.items()]}
    post, urls = zpost(body, when_local, tz)
    what = "PUBLISHED NOW" if not when_local else f"scheduled {when_local} {tz}"
    log(f"{reel['id']} reel: {what} on {list(amap)} (utc {post.get('scheduledFor')}) {' '.join(urls)} chains: {', '.join(c['name'] for c in reel['chains'])}")

def image_caption(reel):
    tx, th = TXT[reel["lang"]], THEME[reel["brand"]]
    lines = [f"{tx['cap']} ({th['name']})", ""]
    for c in reel["chains"]:
        lines.append(f"🍔 {c['name']}")
        for r in c["rows"]:
            det = f" ({r['details']})" if r.get("details") else ""
            lines.append(f"• {r['name']}: {r['price']}{det}")
        lines.append("")
    lines += [f"{tx['full']} {th['name']}", tx["vary"] + ".", "", f"{th['tag']} {tx['tags']}"]
    return "\n".join(lines)

def render_deal_images(reel, workdir):
    """One still card per chain (the finished frame of its reel scene) as JPEG."""
    os.makedirs(workdir, exist_ok=True)
    scenes = make_scenes(reel)[1:-1]
    out = []
    for k, (dur, fn) in enumerate(scenes):
        f = os.path.join(workdir, f"{reel['id']}-{k + 1}.jpg")
        im = fn(dur, dur)
        ImageDraw.Draw(im).text((W / 2, H - 50), THEME[reel["brand"]]["name"], font=mont(40, 800), fill=(255, 255, 255, 235), anchor="mm")
        im.convert("RGB").save(f, quality=86, optimize=True)
        out.append(f)
    return out

def zernio_image_post(reel, when_local, tz, workdir, log):
    """Facebook photo post: one card per chain and every deal in the text. No links, brand name and brand hashtag only."""
    amap = zaccounts()
    if "facebook" not in amap: raise RuntimeError("no Facebook account on Zernio")
    imgs = [zupload(f, "image/jpeg") for f in render_deal_images(reel, workdir)]
    body = {"content": image_caption(reel), "mediaItems": [{"type": "image", "url": u} for u in imgs],
            "platforms": [{"platform": "facebook", "accountId": amap["facebook"]}]}
    post, urls = zpost(body, when_local, tz)
    what = "PUBLISHED NOW" if not when_local else f"scheduled {when_local} {tz}"
    log(f"{reel['id']} image post: {what} on ['facebook'] {' '.join(urls)}")

def build_reels(collect):
    today = datetime.date.today()
    since = os.environ.get("DEALS_SINCE") or today.isoformat()  # deals refreshed by today's (Saturday) deals runs
    nxt = today + datetime.timedelta(days=1)
    reels = []
    for src in SOURCES:
        try:
            chains = collect(src)
        except Exception as ex:
            print("source failed", src["id"], ex); continue
        chosen = select(chains, since, CHAINS_PER_REEL * src["reels"])
        for k in range(src["reels"]):
            part = chosen[k * CHAINS_PER_REEL:(k + 1) * CHAINS_PER_REEL]
            if len(part) < 2: continue
            reels.append({"id": f"{src['id']}-{k + 1}", "brand": src["brand"], "lang": src["lang"], "chains": part, "week": (nxt.strftime("%b ") + str(nxt.day)) if src["lang"] in ("en", "au") else (f"{nxt.day} de {['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][nxt.month-1]}." if src["lang"] == "es" else f"{nxt.day}.{nxt.month}."),
                          "site_link": f"{src['site']}{src['path'] if src['brand'] == 'mi' else src['path']}".rstrip("/") + "/", "src": src})
    return reels

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "--local"
    out_dir = os.path.join(HERE, "out"); os.makedirs(out_dir, exist_ok=True)
    logs = []
    def log(m): print(m); logs.append(f"- {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M} UTC: {m}")
    if mode == "--local":
        mi_root, ufm_root = sys.argv[2], sys.argv[3]
        reels = build_reels(lambda s: collect_local(s, mi_root, ufm_root))
        only = sys.argv[4] if len(sys.argv) > 4 else None
        for r in reels:
            if only and not r["id"].startswith(only): continue
            print(r["id"], [c["name"] for c in r["chains"]])
            if "--preview" in sys.argv: render_reel(r, None, os.path.join(out_dir, "prev_" + r["id"]), preview=True)
            else: render_reel(r, os.path.join(out_dir, r["id"] + ".mp4"), os.path.join(out_dir, "w_" + r["id"]))
        return
    since = (datetime.date.today() - datetime.timedelta(days=7)).isoformat()
    reels = build_reels(lambda s: collect_network(s, since))
    if mode == "--strip-scheduled":
        import requests
        r = requests.get(f"{ZAPI}/posts", headers=zh(), params={"status": "scheduled", "limit": 100}, timeout=60)
        js = r.json() if r.ok else {}
        posts = js.get("posts", js.get("data", [])) if isinstance(js, dict) else js
        log(f"STRIP: {len(posts or [])} scheduled posts (HTTP {r.status_code})")
        for p in posts or []:
            c = p.get("content") or ""
            if "http" not in c: continue
            brand = "#AlysMenuAndRecipes" if "alymenuandrecipes" in c else ("#USAFoodMenu" if "usafoodmenu" in c else "#MenuInfo")
            new = strip_links(c, brand)
            pid = p.get("_id") or p.get("id")
            u = requests.put(f"{ZAPI}/posts/{pid}", headers={**zh(), "Content-Type": "application/json"}, json={"content": new}, timeout=60)
            log(f"STRIP {pid} ({p.get('scheduledFor')}): HTTP {u.status_code} {u.text[:150] if not u.ok else ''}")
        open(os.path.join(HERE, "last_run.md"), "w").write("\n".join(logs) + "\n")
        return
    if mode == "--check":  # dry run: read every source, render one reel, check Zernio accounts, post nothing
        for r in reels: log(f"CHECK {r['id']}: {', '.join(c['name'] + ' (' + str(len(c['rows'])) + ' deals, upd ' + c.get('updated', '') + ')' for c in r['chains'])}")
        if reels:
            secs = render_reel(reels[0], os.path.join(out_dir, "check.mp4"), os.path.join(out_dir, "w_check"))
            log(f"CHECK render ok: {reels[0]['id']} {secs:.1f}s")
        import requests
        r = requests.get("https://zernio.com/api/v1/accounts", headers={"Authorization": "Bearer " + os.environ.get("ZERNIO_API_KEY", "").strip()}, timeout=60)
        js = r.json() if r.ok else {}
        log(f"CHECK zernio accounts HTTP {r.status_code}: {[a.get('platform') for a in js.get('accounts', [])]}")
        open(os.path.join(HERE, "last_run.md"), "w").write("\n".join(logs) + "\n")
        return
    # spread over the next 7 days: alternate sources so each day gets a mix.
    # Every section gets a reel (YouTube + Facebook) and a Facebook photo post with every deal and the links.
    # --now: the usafoodmenu English reel and the menu-info English photo post go out right away.
    now_reel = {"ufm-en-1"} if mode == "--now" else set()
    now_img = {"mi-en-1"} if mode == "--now" else set()
    reels.sort(key=lambda r: (r["id"].endswith("-2"), SOURCES.index(r["src"])))
    queue = [r for r in reels if r["id"] not in now_reel]
    start = datetime.date.today() + datetime.timedelta(days=1)
    day_of = {r["id"]: start + datetime.timedelta(days=i % DAYS) for i, r in enumerate(queue)}
    for r in reels:
        tz = r["src"]["tz"]
        hh, mm = map(int, r["src"]["time"].split(":"))
        day = day_of.get(r["id"], start)
        reel_when = None if r["id"] in now_reel else f"{day.isoformat()}T{hh:02d}:{mm:02d}:00"
        img_when = None if r["id"] in now_img else f"{day.isoformat()}T{(hh + 3) % 24:02d}:{mm:02d}:00"
        path = os.path.join(out_dir, r["id"] + ".mp4")
        try:
            render_reel(r, path, os.path.join(out_dir, "w_" + r["id"]))
            zernio_schedule(path, r, reel_when, tz, log)
        except Exception as ex:
            log(f"{r['id']} reel: FAILED {ex}")
        try:
            zernio_image_post(r, img_when, tz, os.path.join(out_dir, "img_" + r["id"]), log)
        except Exception as ex:
            log(f"{r['id']} image post: FAILED {ex}")
        shutil.rmtree(os.path.join(out_dir, "w_" + r["id"]), ignore_errors=True)
    open(os.path.join(HERE, "last_run.md"), "w").write("\n".join(logs) + "\n")

if __name__ == "__main__":
    main()
