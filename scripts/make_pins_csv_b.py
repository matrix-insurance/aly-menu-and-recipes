"""
Pinterest CSV for the SECOND Pinterest account (designs 4 and 5 from `make_pins.py --set=b`).

    python3 scripts/make_pins_csv_b.py --start=2026-11-28 --days=30

Titles and descriptions are worded differently from account 1. Own log: pinterest/scheduled-account2.json,
so times never clash inside this account and a pin is never scheduled twice.
"""
import csv, datetime as dt, glob, hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://alymenuandrecipes.com"
args = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
start = dt.date.fromisoformat(args.get("start", (dt.date.today() + dt.timedelta(days=1)).isoformat()))
days = int(args.get("days", 30))
SLOTS = ["14:00", "17:30", "20:30", "23:30", "02:00", "15:30"]  # UTC, US daytime/evening
per_day = int(args.get("per-day", 4))

cats = open(os.path.join(ROOT, "lib/categories.ts")).read()
board_of = dict(re.findall(r'slug: "([^"]+)",\s*name: "[^"]+",\s*board: "([^"]+)"', cats))
cols = open(os.path.join(ROOT, "lib/collections.ts")).read()
xm = cols[cols.find('slug: "christmas-recipes"'):]
xm = xm[: xm.find("slug:", 30)] if xm.find("slug:", 30) > 0 else xm
christmas = set(re.findall(r'"([a-z0-9-]+)"', xm[xm.find("recipes:"):]))

log_f = os.path.join(ROOT, "pinterest/scheduled-account2.json")
log = json.load(open(log_f)) if os.path.exists(log_f) else []
done = {l["pin"] for l in log}
taken = {l["date"][:16] for l in log}

def cut(s, n):
    s = re.sub(r"\s+", " ", s).strip()
    return s if len(s) <= n else re.sub(r"\s+\S*$", "", s[: n - 1]) + "…"

def mins(m):
    return f"{m} min" if m < 60 else f"{m // 60} hr" + (f" {m % 60} min" if m % 60 else "")

def tag(k):
    return "#" + re.sub(r"[^a-z0-9]", "", k.lower())

recipes = {}
for f in glob.glob(os.path.join(ROOT, "content/recipes/*.json")):
    r = json.load(open(f))
    if all(os.path.exists(os.path.join(ROOT, f"public/pins/{r['slug']}-{n}.jpg")) for n in (4, 5)):
        recipes[r["slug"]] = r

def title(r, n):
    t, tm = r["title"], mins(r["prepTime"] + r["cookTime"] + r.get("restTime", 0))
    if n == 4:
        return cut(f"How to Make {t} at Home", 100)
    return cut(f"{t}: Simple Step by Step Recipe", 100)

def desc(r, n):
    xmas = r["slug"] in christmas
    why = r.get("whyYoullLove") or [""]
    kw = r["keywords"]
    if n == 4:
        lead = f"{why[1] if len(why) > 1 else why[0]}. {r['description']}"
        tags = [kw[0], kw[-1], r["category"].replace("-", " ")]
    else:
        lead = f"{r['intro'][0]} Get the full ingredient list, tips and storage notes on the recipe page."
        tags = kw[1:4]
    if xmas:
        lead += " A great pick for Christmas and holiday gatherings."
        tags.append("christmas recipes")
    return cut(f"{lead} {' '.join(dict.fromkeys(tag(t) for t in tags))}", 500)

def board(r):
    return "Christmas Recipes" if r["slug"] in christmas else board_of.get(r["category"], "Easy Recipes")

def order_key(r):  # Christmas recipes first, then a stable shuffle so categories mix
    return (r["slug"] not in christmas, hashlib.md5(r["slug"].encode()).hexdigest())

pool = [(r, n) for n in (4, 5) for r in sorted(recipes.values(), key=order_key) if f"{r['slug']}-{n}" not in done]

# Avoid the same category twice in a row.
ordered = []
while pool:
    i = next((k for k, (r, _) in enumerate(pool) if not ordered or r["category"] != ordered[-1][0]["category"]), 0)
    ordered.append(pool.pop(i))

slots = []
for d in range(days):
    day = start + dt.timedelta(days=d)
    for s in SLOTS[:per_day]:
        when = f"{day.isoformat()}T{s}:00"
        if when[:16] not in taken:
            slots.append(when)

rows, today = [], dt.date.today().isoformat()
for (r, n), when in zip(ordered, slots):
    rows.append({
        "Title": title(r, n),
        "Media URL": f"{SITE}/pins/{r['slug']}-{n}.jpg",
        "Pinterest board": board(r),
        "Thumbnail": "",
        "Description": desc(r, n),
        "Link": f"{SITE}/recipe/{r['slug']}/",
        "Publish date": when,
        "Keywords": ", ".join(r["keywords"][:6]),
    })
    log.append({"pin": f"{r['slug']}-{n}", "date": when, "uploaded": today})

out = os.path.join(ROOT, f"pinterest/account2-{start.isoformat()}.csv")
with open(out, "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0]), quoting=csv.QUOTE_ALL)
    w.writeheader(); w.writerows(rows)
json.dump(log, open(log_f, "w"), indent=2); open(log_f, "a").write("\n")
left = len(ordered) - len(rows)
print(f"{out}: {len(rows)} pins, {rows[0]['Publish date']} to {rows[-1]['Publish date']}, {left} not scheduled (no slot)")
