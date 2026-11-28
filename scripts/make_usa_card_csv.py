"""
CSV for the USA Food Menu Pinterest account (pins <slug>-usa.jpg). No link, branding only.
Pinterest bulk upload takes at most 99 rows per file here, so the output is split into parts.

    python3 scripts/make_usa_card_csv.py --start=2026-11-29

Log: pinterest/scheduled-usafoodmenu.json. Slots 13:30, 18:30, 21:00, 01:30 UTC.
"""
import csv, datetime as dt, glob, hashlib, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_recipe_card_pins import ing_line, nowine

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://alymenuandrecipes.com"
MAX_ROWS = 99
args = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
start = dt.date.fromisoformat(args.get("start", (dt.date.today() + dt.timedelta(days=1)).isoformat()))
SLOTS = ["13:30", "18:30", "21:00", "01:30"][: int(args.get("per-day", 4))]

cats = open(os.path.join(ROOT, "lib/categories.ts")).read()
board_of = dict(re.findall(r'slug: "([^"]+)",\s*name: "[^"]+",\s*board: "([^"]+)"', cats))
cols = open(os.path.join(ROOT, "lib/collections.ts")).read()
xm = cols[cols.find('slug: "christmas-recipes"'):]
xm = xm[: xm.find("    slug:", 30)] if xm.find("    slug:", 30) > 0 else xm
christmas = set(re.findall(r'"([a-z0-9-]+)"', xm[xm.find("recipes:"):]))

log_f = os.path.join(ROOT, "pinterest/scheduled-usafoodmenu.json")
log = json.load(open(log_f)) if os.path.exists(log_f) else []
done = {l["pin"] for l in log}
taken = {l["date"][:16] for l in log}


def mins(m):
    return f"{m} minutes" if m < 60 else f"{m // 60} hr" + (f" {m % 60} min" if m % 60 else "")


def kws(r):
    return [k for k in r["keywords"] if "wine" not in k]


def title(r):
    t = nowine(r["title"])
    for cand in (f"{t}: Easy Homemade Recipe Card", f"{t} (Easy Recipe Card)", t):
        if len(cand) <= 100:
            return cand


def desc(r):
    t = r["prepTime"] + r["cookTime"] + r.get("restTime", 0)
    head = f"Make {nowine(r['title']).lower()} at home in {mins(t)}, serves {r['servings']}."
    k = kws(r)
    tags = " ".join("#" + re.sub(r"[^a-z0-9]", "", x.lower()) for x in (k[2:4] or k[:2]))
    if r["slug"] in christmas:
        tags += " #holidayrecipes"
    tail = f" Every step is on the recipe card, save it for dinner. USA Food Menu {tags} #usafoodmenu"
    items = [re.sub(r"\s+", " ", re.sub(r",.*$", "", ing_line(i))).strip() for g in r["ingredients"] for i in g["items"]]
    room = 500 - len(head) - len(tail) - len(" You'll need: ")
    out = []
    for it in items:
        if len(", ".join(out + [it])) + 12 > room:
            out.append("plus a few more"); break
        out.append(it)
    return nowine(f"{head} You'll need: {', '.join(out)}.{tail}")[:500]


recipes = []
for f in glob.glob(os.path.join(ROOT, "content/recipes/*.json")):
    r = json.load(open(f))
    if os.path.exists(os.path.join(ROOT, f"public/pins/{r['slug']}-usa.jpg")) and f"{r['slug']}-usa" not in done:
        recipes.append(r)
# different order from the other accounts
recipes.sort(key=lambda r: (r["slug"] not in christmas, hashlib.sha1(("usa" + r["slug"]).encode()).hexdigest()))
ordered = []
while recipes:
    i = next((k for k, r in enumerate(recipes) if not ordered or r["category"] != ordered[-1]["category"]), 0)
    ordered.append(recipes.pop(i))

slots, day = [], start
while len(slots) < len(ordered):
    for s in SLOTS:
        w = f"{day.isoformat()}T{s}:00"
        if w[:16] not in taken:
            slots.append(w)
    day += dt.timedelta(days=1)

rows, today = [], dt.date.today().isoformat()
for r, when in zip(ordered, slots):
    board = "Holiday Recipes" if r["slug"] in christmas else board_of.get(r["category"], "Easy Recipes")
    rows.append([title(r), f"{SITE}/pins/{r['slug']}-usa.jpg", board, "", desc(r), "", when, ", ".join(kws(r)[:6])])
    log.append({"pin": f"{r['slug']}-usa", "date": when, "uploaded": today})

head = ["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"]
for n in range(0, len(rows), MAX_ROWS):
    part = rows[n:n + MAX_ROWS]
    out = os.path.join(ROOT, f"pinterest/usafoodmenu-{start.isoformat()}-part{n // MAX_ROWS + 1}.csv")
    with open(out, "w", newline="") as fh:
        w = csv.writer(fh, quoting=csv.QUOTE_ALL); w.writerow(head); w.writerows(part)
    print(f"{out}: {len(part)} pins, {part[0][6]} to {part[-1][6]}")
json.dump(log, open(log_f, "w"), indent=2); open(log_f, "a").write("\n")
