"""Schedules queued videos on Zernio (YouTube + Facebook Reels). Env: ZERNIO_API_KEY.
Reads/writes social/zernio_queue.json and appends to social/log.md."""
import json, os, sys, datetime, time, requests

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
QF, LOG = "social/zernio_queue.json", "social/log.md"
lines = []
def log(m):
    print(m); lines.append(f"- {datetime.datetime.utcnow():%Y-%m-%d %H:%M} UTC [zernio]: {m}")
def save(q):
    json.dump(q, open(QF, "w"), indent=2, ensure_ascii=False)
    old = open(LOG).read() if os.path.exists(LOG) else "# Social posting log\n"
    open(LOG, "w").write(old.rstrip() + "\n" + "\n".join(lines) + "\n"); lines.clear()
q = json.load(open(QF))
if not KEY: log("ZERNIO_API_KEY missing"); save(q); sys.exit(1)
r = requests.get(f"{API}/accounts", headers=H, timeout=60)
if not r.ok: log(f"accounts HTTP {r.status_code} {r.text[:300]}"); save(q); sys.exit(1)
js = r.json(); accts = js.get("accounts") if isinstance(js, dict) else js
accts = accts or js.get("data", []) if isinstance(js, dict) else accts
amap = {}
for a in accts or []:
    p = a.get("platform"); aid = a.get("_id") or a.get("id")
    if p and aid and a.get("isActive", True) is not False and p not in amap: amap[p] = aid
log(f"Accounts: { {p: v for p, v in amap.items()} }")
for post in q["posts"]:
    if post.get("status") == "scheduled": continue
    plats = [p for p in post["platforms"] if p in amap]
    if not plats: log(f"{post['slug']}: none of {post['platforms']} connected"); continue
    if not post.get("media_url"):
        pr = requests.post(f"{API}/media/presign", headers=H, json={"filename": os.path.basename(post["video"]), "contentType": "video/mp4"}, timeout=60)
        if not pr.ok: log(f"{post['slug']}: presign HTTP {pr.status_code} {pr.text[:300]}"); save(q); sys.exit(1)
        pj = pr.json()
        with open(post["video"], "rb") as fh:
            up = requests.put(pj["uploadUrl"], data=fh, headers={"Content-Type": "video/mp4"}, timeout=600)
        if not up.ok: log(f"{post['slug']}: upload HTTP {up.status_code} {up.text[:200]}"); save(q); sys.exit(1)
        post["media_url"] = pj["publicUrl"]
    psd = {"youtube": {"title": post["youtube_title"], "visibility": "public", "categoryId": "26", "madeForKids": False},
           "facebook": {"contentType": "reel", "title": post["title"]}}
    body = {"title": post["title"], "content": no_links(post["description"]),
            "mediaItems": [{"type": "video", "url": post["media_url"]}],
            "platforms": [{"platform": p, "accountId": amap[p], "platformSpecificData": psd.get(p, {})} for p in plats],
            "scheduledFor": f"{post['date']}T{post['time']}:00", "timezone": post["timezone"],
            "tags": post.get("tags", [])}
    cr = requests.post(f"{API}/posts", headers={**H, "Content-Type": "application/json"}, json=body, timeout=120)
    if cr.status_code in (200, 201):
        pj = cr.json().get("post", {}); post["status"] = "scheduled"; post["zernio_id"] = pj.get("_id")
        log(f"{post['slug']}: scheduled {post['date']} {post['time']} ET on {plats} (status {pj.get('status')}, utc {pj.get('scheduledFor')})")
    else:
        post["status"] = "error"; post["error"] = cr.text[:500]
        log(f"{post['slug']}: FAILED HTTP {cr.status_code} {cr.text[:400]}"); save(q); sys.exit(1)
    time.sleep(1)
log("All done."); save(q)
