"""Polls Zernio for the recipe reels and shorts.

Writes:
  content/videos.json         slug -> YouTube Short info, once the short is live (used on recipe pages)
  pinterest/video-media.json  slug -> public Zernio video URL + status (used for the Pinterest video CSV)

Reads the queues from the social branch. Env: ZERNIO_API_KEY.
"""
import json, os, re, subprocess, sys
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
import requests

API = "https://zernio.com/api/v1"
KEY = os.environ.get("ZERNIO_API_KEY", "").strip()
if not KEY:
    print("ZERNIO_API_KEY missing"); sys.exit(1)
H = {"Authorization": f"Bearer {KEY}"}

def queue(name):
    try:
        raw = subprocess.check_output(["git", "show", f"origin/social:social/{name}"], text=True)
    except subprocess.CalledProcessError:
        return []
    d = json.loads(raw)
    return d if isinstance(d, list) else next((v for v in d.values() if isinstance(v, list)), [])

YT = re.compile(r"(?:youtube\.com/(?:shorts/|watch\?v=|embed/)|youtu\.be/)([A-Za-z0-9_-]{11})")

def strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from strings(v)
    elif isinstance(o, list):
        for v in o: yield from strings(v)

def load(p):
    try: return json.load(open(p))
    except Exception: return {}

videos = load("content/videos.json")
media = load("pinterest/video-media.json")

def due(q):
    """True once the post's scheduled time has passed."""
    try:
        t = datetime.fromisoformat(f"{q['date']}T{q.get('time', '00:00')}").replace(tzinfo=ZoneInfo(q.get("timezone") or "America/New_York"))
        return t <= datetime.now(timezone.utc)
    except Exception:
        return True

FULL = os.environ.get("FULL_SYNC") == "1"  # manual run: refresh everything (media links for a new Pinterest CSV)
posts = queue("zernio_queue.json") + queue("recipe_reels_queue.json")
for q in posts:
    slug, pid = q.get("slug"), q.get("zernio_id")
    if not slug or not pid:
        continue
    if not FULL and (slug in videos or (slug in media and not due(q))):
        continue  # already embedded, or not published yet: no API call needed
    r = requests.get(f"{API}/posts/{pid}", headers=H, timeout=60)
    if r.status_code != 200:
        print(slug, "HTTP", r.status_code, r.text[:200]); continue
    js = r.json(); p = js.get("post", js) if isinstance(js, dict) else js
    items = p.get("mediaItems") or []
    murl = next((m.get("url") for m in items if isinstance(m, dict) and m.get("url")), q.get("media_url"))
    plats = p.get("platforms") or []
    yt_id = None; fb_url = None; yt_status = None
    for pl in plats:
        if not isinstance(pl, dict): continue
        name = str(pl.get("platform") or pl.get("name") or "").lower()
        if name == "youtube":
            yt_status = pl.get("status")
            m = next((YT.search(s) for s in strings(pl) if YT.search(s)), None)
            if m: yt_id = m.group(1)
        if name == "facebook":
            fb_url = pl.get("platformPostUrl") or fb_url
    if not yt_id:  # some responses put the URL elsewhere
        m = next((YT.search(s) for s in strings(p) if YT.search(s)), None)
        if m: yt_id = m.group(1)
    when = p.get("publishedAt") or p.get("scheduledFor") or q.get("scheduled_for") or f"{q.get('date')}T{q.get('time','12:00')}:00"
    media[slug] = {"media_url": murl, "status": p.get("status"), "youtube_status": yt_status,
                   "youtube_id": yt_id, "facebook_url": fb_url, "scheduled_for": when,
                   "title": q.get("title"), "pinterest_title": q.get("pinterest_title"),
                   "pinterest_description": q.get("pinterest_description"), "description": q.get("description"),
                   "tags": q.get("tags"), "link": q.get("link")}
    ok = None
    if murl:
        try: ok = requests.head(murl, timeout=30, allow_redirects=True).status_code
        except Exception as e: ok = str(e)[:60]
    media[slug]["media_http"] = ok
    print(f"{slug}: status={p.get('status')} yt={yt_id} media_http={ok}")
    if yt_id:
        desc = (q.get("description") or "").split("\n\n")[0]
        videos[slug] = {"youtubeId": yt_id, "title": q.get("youtube_title", q.get("title", slug)).replace(" #shorts", ""),
                        "description": desc, "uploadDate": when if "T" in str(when) else f"{when}T12:00:00+00:00"}

os.makedirs("pinterest", exist_ok=True)
json.dump(dict(sorted(videos.items())), open("content/videos.json", "w"), indent=2); open("content/videos.json", "a").write("\n")
json.dump(dict(sorted(media.items())), open("pinterest/video-media.json", "w"), indent=2); open("pinterest/video-media.json", "a").write("\n")
print(f"{len(videos)} live YouTube shorts mapped, {len(media)} videos tracked")
