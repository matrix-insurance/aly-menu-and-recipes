"""Render a short video for every recipe in social/recipe_reels_queue.json and schedule it on Zernio
(YouTube Shorts + Facebook Reels). Env: ZERNIO_API_KEY. Site content is read from ./site (main branch).
Progress is committed after every recipe so a rerun never posts the same recipe twice."""
import json, os, sys, datetime, time, subprocess, shutil, requests

def no_links(t):
    """Captions carry no links: brand name and brand hashtag only."""
    import re
    out = []
    for line in (t or "").split("\n"):
        if re.search(r"(?i)^full recipe", line.strip()): continue
        if re.search(r"https?://|www\.", line):
            line = re.sub(r"\s*(https?://|www\.)\S+", "", line).rstrip(" :-")
            if not line.strip(): continue
        out.append(line)
    t = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip()
    if "#alysmenuandrecipes" not in t.lower(): t += "\n\nAly's Menu and Recipes\n#AlysMenuAndRecipes"
    return t

API = "https://zernio.com/api/v1"
KEY = os.environ.get("ZERNIO_API_KEY", "").strip()
H = {"Authorization": f"Bearer {KEY}"}
QF, LOG = "social/recipe_reels_queue.json", "social/log.md"
SITE = os.path.abspath("site")
MAKE = os.path.abspath("scripts/social/make_video.py")
LIMIT = int(os.environ.get("LIMIT", "999"))

def log(m):
    print(m, flush=True)
    old = open(LOG).read() if os.path.exists(LOG) else "# Social posting log\n"
    open(LOG, "w").write(old.rstrip() + "\n" + f"- {datetime.datetime.utcnow():%Y-%m-%d %H:%M} UTC [recipe-reels]: {m}\n")

def commit(q, msg):
    json.dump(q, open(QF, "w"), indent=2, ensure_ascii=False)
    subprocess.run(["git", "add", QF, LOG]); subprocess.run(["git", "commit", "-qm", msg + " [skip ci]"])
    for _ in range(3):
        if subprocess.run(["git", "push", "-q", "origin", "HEAD:social"]).returncode == 0: return
        subprocess.run(["git", "pull", "-q", "--rebase", "origin", "social"])

q = json.load(open(QF))
if not KEY: log("ZERNIO_API_KEY missing"); sys.exit(1)
r = requests.get(f"{API}/accounts", headers=H, timeout=60); r.raise_for_status()
js = r.json(); accts = js.get("accounts", js if isinstance(js, list) else [])
amap = {}
for a in accts:
    p = a.get("platform"); aid = a.get("_id") or a.get("id")
    if p in ("youtube", "facebook") and aid and p not in amap: amap[p] = aid
log(f"Accounts: {amap}")
done_now = 0
for post in q["posts"]:
    if post.get("status") == "scheduled" or done_now >= LIMIT: continue
    slug = post["slug"]; out = f"/tmp/{slug}.mp4"
    try:
        if not os.path.exists(os.path.join(SITE, "public", "images", slug, "hero.webp")):
            raise RuntimeError("no hero photo")
        subprocess.check_call(["python3", MAKE, SITE, slug, out], cwd="/tmp", timeout=1200)
        pr = requests.post(f"{API}/media/presign", headers=H, json={"filename": f"{slug}.mp4", "contentType": "video/mp4"}, timeout=60); pr.raise_for_status()
        pj = pr.json()
        with open(out, "rb") as fh:
            requests.put(pj["uploadUrl"], data=fh, headers={"Content-Type": "video/mp4"}, timeout=900).raise_for_status()
        # never schedule in the past: a slot that has gone by moves to 15 minutes from now
        from zoneinfo import ZoneInfo
        tz = ZoneInfo(post["timezone"])
        slot = datetime.datetime.fromisoformat(f"{post['date']}T{post['time']}:00").replace(tzinfo=tz)
        soon = datetime.datetime.now(tz) + datetime.timedelta(minutes=15)
        if slot < soon: slot = soon
        when = slot.strftime("%Y-%m-%dT%H:%M:00")
        psd = {"youtube": {"title": post["youtube_title"][:100], "visibility": "public", "categoryId": "26", "madeForKids": False},
               "facebook": {"contentType": "reel", "title": post["title"][:100]}}
        body = {"title": post["title"], "content": no_links(post["description"]), "mediaItems": [{"type": "video", "url": pj["publicUrl"]}],
                "platforms": [{"platform": p, "accountId": a, "platformSpecificData": psd[p]} for p, a in amap.items()],
                "scheduledFor": when, "timezone": post["timezone"], "tags": post.get("tags", [])}
        cr = requests.post(f"{API}/posts", headers={**H, "Content-Type": "application/json"}, json=body, timeout=180)
        if cr.status_code not in (200, 201): raise RuntimeError(f"Zernio HTTP {cr.status_code} {cr.text[:300]}")
        pjs = cr.json().get("post", {})
        post["status"] = "scheduled"; post["zernio_id"] = pjs.get("_id"); post["scheduled_for"] = when
        post.pop("error", None)
        log(f"{slug}: scheduled {when} ET on {list(amap)}")
        done_now += 1
    except Exception as ex:
        post["status"] = "error"; post["error"] = str(ex)[:400]
        log(f"{slug}: FAILED {str(ex)[:300]}")
    finally:
        shutil.rmtree(f"/tmp/parts_{slug}", ignore_errors=True)
        if os.path.exists(out): os.remove(out)
    commit(q, f"Recipe reels: {slug} {post['status']}")
left = sum(1 for p in q["posts"] if p.get("status") != "scheduled")
log(f"Run finished: {done_now} scheduled this run, {left} not scheduled")
commit(q, "Recipe reels: run finished")
