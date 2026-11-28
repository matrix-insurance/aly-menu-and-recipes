"""
CSV for the full recipe card pins (<slug>-card.jpg). No link: branding only.

    python3 scripts/make_recipe_card_csv.py --start=2026-11-29 --per-day=4

Times 12:00, 16:30, 19:30, 22:30 UTC are not used by the other CSVs of either account.
Log: pinterest/scheduled-recipecards.json (a pin is never scheduled twice).
"""
import csv, datetime as dt, glob, hashlib, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_recipe_card_pins import ing_line, nowine

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://alymenuandrecipes.com"
args = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
start = dt.date.fromisoformat(args.get("start", (dt.date.today() + dt.timedelta(days=1)).isoformat()))
per_day = int(args.get("per-day", 4))
SLOTS = ["12:00", "16:30", "19:30", "22:30"][:per_day]

cats = open(os.path.join(ROOT, "lib/categories.ts")).read()
board_of = dict(re.findall(r'slug: "([^"]+)",\s*name: "[^"]+",\s*board: "([^"]+)"', cats))
cols = open(os.path.join(ROOT, "lib/collections.ts")).read()
xm = cols[cols.find('slug: "christmas-recipes"'):]
xm = xm[: xm.find("    slug:", 30)] if xm.find("    slug:", 30) > 0 else xm
christmas = set(re.findall(r'"([a-z0-9-]+)"', xm[xm.find("recipes:"):]))

log_f = os.path.join(ROOT, "pinterest/scheduled-recipecards.json")
log = json.load(open(log_f)) if os.path.exists(log_f) else []
done = {l["pin"] for l in log}
taken = {l["date"][:16] for l in log}


def mins(m):
    return f"{m} min" if m < 60 else f"{m // 60} hr" + (f" {m % 60} min" if m % 60 else "")


def clean(s):
    return re.sub(r"\s+", " ", s.replace("  ", " ")).strip()


def desc(r):
    t = r["prepTime"] + r["cookTime"] + r.get("restTime", 0)
    head = f"{r['title']}. Prep {mins(r['prepTime'])}" + (f", cook {mins(r['cookTime'])}" if r["cookTime"] else "") + f", total {mins(t)}. Serves {r['servings']}."
    tags = " ".join("#" + re.sub(r"[^a-z0-9]", "", k.lower()) for k in [k for k in r["keywords"] if "wine" not in k][:3])
    if r["slug"] in christmas:
        tags += " #christmasrecipes"
    tail = f" Full steps are on the pin, save it for later. Aly's Menu and Recipes {tags} #alysmenuandrecipes"
    items = [clean(re.sub(r",.*$", "", ing_line(i))) for g in r["ingredients"] for i in g["items"]]
    room = 500 - len(head) - len(tail) - len(" Ingredients: ")
    out = []
    for it in items:
        if len(", ".join(out + [it])) + 10 > room:
            out.append("and more"); break
        out.append(it)
    return nowine(f"{head} Ingredients: {', '.join(out)}.{tail}")[:500]


def title(r):
    t = nowine(f"{r['title']} Recipe (Ingredients and Steps)")
    return t if len(t) <= 100 else nowine(r["title"])[:100]


recipes = []
for f in glob.glob(os.path.join(ROOT, "content/recipes/*.json")):
    r = json.load(open(f))
    if "wine" in json.dumps(r["ingredients"]).lower().replace("wine-free", "").replace("for wine", ""):
        continue
    if os.path.exists(os.path.join(ROOT, f"public/pins/{r['slug']}-card.jpg")) and f"{r['slug']}-card" not in done:
        recipes.append(r)
recipes.sort(key=lambda r: (r["slug"] not in christmas, hashlib.md5(r["slug"].encode()).hexdigest()))
ordered = []
while recipes:
    i = next((k for k, r in enumerate(recipes) if not ordered or r["category"] != ordered[-1]["category"]), 0)
    ordered.append(recipes.pop(i))

rows, day, today = [], start, dt.date.today().isoformat()
slots = []
while len(slots) < len(ordered):
    for s in SLOTS:
        w = f"{day.isoformat()}T{s}:00"
        if w[:16] not in taken:
            slots.append(w)
    day += dt.timedelta(days=1)
for r, when in zip(ordered, slots):
    board = "Christmas Recipes" if r["slug"] in christmas else board_of.get(r["category"], "Easy Recipes")
    rows.append([title(r), f"{SITE}/pins/{r['slug']}-card.jpg", board, "", desc(r), "", when, ", ".join([k for k in r["keywords"] if "wine" not in k][:6])])
    log.append({"pin": f"{r['slug']}-card", "date": when, "uploaded": today})

out = os.path.join(ROOT, f"pinterest/recipe-cards-{start.isoformat()}.csv")
with open(out, "w", newline="") as fh:
    w = csv.writer(fh, quoting=csv.QUOTE_ALL)
    w.writerow(["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"])
    w.writerows(rows)
json.dump(log, open(log_f, "w"), indent=2); open(log_f, "a").write("\n")
print(f"{out}: {len(rows)} pins, {rows[0][6]} to {rows[-1][6]}")
