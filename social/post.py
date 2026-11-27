"""Schedules queued recipe videos on Upload-Post (YouTube Shorts, Facebook Reels, Pinterest).
Runs in GitHub Actions. Needs env UPLOAD_POST_API_KEY. Writes results back into social/queue.json
and social/log.md so progress is visible in the repo."""
import json, os, sys, datetime, time
from zoneinfo import ZoneInfo
import requests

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


API = "https://api.upload-post.com/api"
KEY = os.environ.get("UPLOAD_POST_API_KEY", "").strip()
H = {"Authorization": f"Apikey {KEY}"}
QF, LOG = "social/queue.json", "social/log.md"
log_lines = []
def log(msg):
    stamp = datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    print(msg); log_lines.append(f"- {stamp}: {msg}")
def save(q):
    json.dump(q, open(QF, "w"), indent=2, ensure_ascii=False)
    old = open(LOG).read() if os.path.exists(LOG) else "# Social posting log\n"
    open(LOG, "w").write(old.rstrip() + "\n" + "\n".join(log_lines) + "\n")

if not KEY:
    log("UPLOAD_POST_API_KEY secret is missing, nothing posted."); save(json.load(open(QF))); sys.exit(1)
q = json.load(open(QF))

# 1) profile
r = requests.get(f"{API}/uploadposts/users", headers=H, timeout=60)
if r.status_code != 200:
    log(f"Could not read profiles: HTTP {r.status_code} {r.text[:300]}"); save(q); sys.exit(1)
data = r.json()
profiles = data.get("profiles") or data.get("users") or []
summary = []
for p in profiles:
    accts = p.get("social_accounts") or {}
    connected = [k for k, v in accts.items() if v] if isinstance(accts, dict) else accts
    summary.append({"username": p.get("username") or p.get("user") or p.get("name"), "connected": connected})
log(f"Profiles: {json.dumps(summary)}")
if not q.get("profile"):
    good = [s for s in summary if s["username"]]
    if not good: log("No profile found in Upload-Post."); save(q); sys.exit(1)
    best = max(good, key=lambda s: len(s["connected"] or []))
    q["profile"] = best["username"]
    log(f"Using profile '{q['profile']}'")
prof = next((s for s in summary if s["username"] == q["profile"]), {"connected": []})
plats = [p for p in q["platforms"] if not prof["connected"] or p in prof["connected"]]
missing = [p for p in q["platforms"] if p not in plats]
if missing: log(f"Not connected on this profile, skipping: {missing}")

# 2) pinterest board
if "pinterest" in plats and not q.get("pinterest_board_id"):
    r = requests.get(f"{API}/uploadposts/pinterest/boards", headers=H, params={"profile": q["profile"], "user": q["profile"]}, timeout=60)
    boards = []
    if r.ok:
        js = r.json(); boards = js.get("boards") or js.get("data") or js.get("items") or []
    log(f"Pinterest boards: {[ (b.get('id'), b.get('name')) for b in boards ]} (HTTP {r.status_code})")
    want = q.get("pinterest_board_name", "Thanksgiving Recipes").lower()
    match = next((b for b in boards if (b.get("name") or "").lower() == want), None)
    if not match:
        c = requests.post(f"{API}/uploadposts/pinterest/boards", headers=H, json={"user": q["profile"], "name": q.get("pinterest_board_name", "Thanksgiving Recipes"),
                          "description": "Easy Thanksgiving recipes: turkey, sides, pies and leftovers from Aly's Menu and Recipes.", "privacy": "PUBLIC"}, timeout=60)
        log(f"Create board: HTTP {c.status_code} {c.text[:300]}")
        if c.ok:
            js = c.json(); match = js.get("board") or js
    if match and match.get("id"):
        q["pinterest_board_id"] = str(match["id"])
    elif boards:
        q["pinterest_board_id"] = str(boards[0]["id"]); log("Falling back to first board")
    else:
        plats = [p for p in plats if p != "pinterest"]; log("No Pinterest board available, skipping Pinterest")

# 3) schedule
now = datetime.datetime.now(datetime.timezone.utc)
for post in q["posts"]:
    if post.get("status") in ("scheduled", "hold"): continue
    plats_all = plats
    plats = [p for p in plats_all if p in post.get("only_platforms", plats_all)]
    tz = ZoneInfo(post["timezone"])
    when = datetime.datetime.fromisoformat(f"{post['date']}T{post['time']}:00").replace(tzinfo=tz)
    if when < now + datetime.timedelta(minutes=20):
        when = (now + datetime.timedelta(minutes=30)).astimezone(tz).replace(second=0, microsecond=0)
        log(f"{post['slug']}: original time passed, moved to {when.isoformat()}")
    form = [("user", q["profile"]), ("title", post["title"]), ("description", no_links(post["description"])),
            ("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", post["timezone"]),
            ("youtube_title", post["youtube_title"]), ("privacyStatus", "public"), ("selfDeclaredMadeForKids", "false"),
            ("categoryId", "26"), ("facebook_title", post["facebook_title"]), ("facebook_media_type", "REELS")]
    form += [("platform[]", p) for p in plats]
    form += [("tags[]", t) for t in post["tags"]]
    if "pinterest" in plats:
        form += [("pinterest_board_id", q["pinterest_board_id"]), ("pinterest_title", post["pinterest_title"]),
                 ("pinterest_description", no_links(post["pinterest_description"])),
                 ("pinterest_cover_image_key_frame_time", "1")]
    with open(post["video"], "rb") as fh:
        r = requests.post(f"{API}/upload", headers=H, data=form, files={"video": (os.path.basename(post["video"]), fh, "video/mp4")}, timeout=600)
    body = r.text[:500]
    if r.status_code in (200, 202) and r.json().get("success", True):
        js = r.json(); post["status"] = "scheduled"; post["job_id"] = js.get("job_id") or js.get("request_id")
        post["scheduled_for"] = when.isoformat(); post["platforms"] = plats
        log(f"{post['slug']}: scheduled for {when.strftime('%b %d %I:%M %p')} ET on {plats} (job {post['job_id']})")
    else:
        post["status"] = "error"; post["error"] = body
        log(f"{post['slug']}: FAILED HTTP {r.status_code} {body}")
        save(q); sys.exit(1)  # stop so the monthly quota is not burnt on repeated failures
    plats = plats_all
    time.sleep(2)
save(q)
log("All done.")
save(q)
