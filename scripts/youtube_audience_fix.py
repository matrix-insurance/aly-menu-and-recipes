"""Sets every YouTube video published through Zernio to "not made for kids".

Why: posts published right away keep madeForKids=false, but posts scheduled on Zernio come out
on YouTube as "made for kids" (the scheduled path does not pass the flag on, so the channel
default is used). This script runs after each publish slot (see video-sync.yml) and calls
Zernio's update-metadata endpoint with madeForKids=false for every published YouTube post
it has not fixed yet. Fixed post ids are saved in scripts/social/youtube-audience-fixed.json,
so each video is updated only once.

Env: ZERNIO_API_KEY. Optional: FIX_LIMIT (max updates per run, default 60).
"""
import json, os, sys, time
import requests

API = "https://zernio.com/api/v1"
KEY = os.environ.get("ZERNIO_API_KEY", "").strip()
if not KEY:
    print("ZERNIO_API_KEY missing"); sys.exit(1)
H = {"Authorization": f"Bearer {KEY}"}
STATE = "scripts/social/youtube-audience-fixed.json"
LIMIT = int(os.environ.get("FIX_LIMIT", "60"))

try:
    fixed = json.load(open(STATE))
except Exception:
    fixed = {}


def youtube_posts():
    """Every Zernio post that went to YouTube, newest first."""
    page = 1
    while True:
        r = requests.get(f"{API}/posts", headers=H, params={"platform": "youtube", "limit": 50, "page": page}, timeout=60)
        if r.status_code != 200:
            print("list HTTP", r.status_code, r.text[:300]); return
        js = r.json()
        posts = js.get("posts", [])
        yield from posts
        pg = js.get("pagination") or {}
        if not posts or page >= int(pg.get("pages") or 1):
            return
        page += 1


done = skipped = failed = 0
for p in youtube_posts():
    pid = p.get("_id") or p.get("id")
    if not pid:
        continue
    for pl in p.get("platforms") or []:
        if str(pl.get("platform", "")).lower() != "youtube":
            continue
        acc = pl.get("accountId")
        acc = acc.get("_id") if isinstance(acc, dict) else acc
        key = f"{pid}:{acc}"
        if key in fixed:
            continue
        if pl.get("status") != "published":
            skipped += 1  # still scheduled or processing: next run picks it up
            continue
        if done >= LIMIT:
            continue
        body = {"platform": "youtube", "madeForKids": False}
        r = requests.post(f"{API}/posts/{pid}/update-metadata", headers={**H, "Content-Type": "application/json"}, json=body, timeout=120)
        if r.status_code == 409 and acc:  # post went to several YouTube accounts
            r = requests.post(f"{API}/posts/{pid}/update-metadata", headers={**H, "Content-Type": "application/json"},
                              json={**body, "accountId": acc}, timeout=120)
        url = pl.get("platformPostUrl") or ""
        if r.status_code == 200:
            fixed[key] = {"url": url, "fixed_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
            done += 1
            print(f"fixed {pid} {url}")
        else:
            failed += 1
            print(f"FAILED {pid} {url} HTTP {r.status_code} {r.text[:300]}")
        time.sleep(1)

os.makedirs(os.path.dirname(STATE), exist_ok=True)
json.dump(fixed, open(STATE, "w"), indent=2, sort_keys=True)
open(STATE, "a").write("\n")
print(f"madeForKids=false set on {done} videos this run, {skipped} not published yet, {failed} failed, {len(fixed)} fixed in total")
