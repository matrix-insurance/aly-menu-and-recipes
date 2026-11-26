"""Black Friday 2026: one short video per chain deal (usafoodmenu.com), each posted on its own
to YouTube Shorts and Facebook Reels through Zernio at the time in posts.json (America/New_York).

  python3 bf_reels.py --check   render the first video and list the Zernio accounts, post nothing
  python3 bf_reels.py --run     render every video and schedule them (skips slugs already in done.txt)
"""
import os, sys, json, subprocess, datetime
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dealreels"))
import deal_reels as dr  # Zernio helpers and the Deal Alert music

HERE = os.path.dirname(os.path.abspath(__file__))
TZ = "America/New_York"
SECS = 9
mode = sys.argv[1] if len(sys.argv) > 1 else "--check"
posts = json.load(open(os.path.join(HERE, "posts.json")))
done_f = os.path.join(HERE, "done.txt")
done = set(open(done_f).read().split()) if os.path.exists(done_f) else set()
work = os.path.join(HERE, "out"); os.makedirs(work, exist_ok=True)
music = os.path.join(work, "music.wav")
subprocess.check_call([sys.executable, os.path.join(HERE, "..", "dealreels", "deal_music.py"), music, str(SECS)])
log = []
def say(m): print(m); log.append(f"- {datetime.datetime.utcnow():%Y-%m-%d %H:%M} UTC: {m}")

def render(p):
    out = os.path.join(work, p["slug"] + ".mp4")
    frames = SECS * 30
    vf = (f"scale=2160:3840,zoompan=z='min(1+0.0002*on,1.05)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s=1080x1920:fps=30,"
          f"fade=t=in:st=0:d=0.4,fade=t=out:st={SECS-0.5}:d=0.5,format=yuv420p")
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", os.path.join(HERE, p["card"]), "-i", music,
                           "-vf", vf, "-t", str(SECS), "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-c:a", "aac", "-b:a", "160k",
                           "-af", f"afade=t=out:st={SECS-1}:d=1", "-shortest", "-movflags", "+faststart", out + ".tmp.mp4"])
    os.replace(out + ".tmp.mp4", out)
    return out

if mode == "--check":
    path = render(posts[0]); say(f"CHECK rendered {path} {os.path.getsize(path)} bytes")
    say(f"CHECK zernio accounts: {dr.zaccounts()}")
else:
    amap = dr.zaccounts()
    if not {"youtube", "facebook"} <= set(amap): raise SystemExit(f"missing accounts: {amap}")
    for p in posts:
        if p["slug"] in done: say(f"{p['slug']}: already scheduled, skipped"); continue
        try:
            url = dr.zupload(render(p), "video/mp4")
            body = {"title": p["fb_title"], "content": p["caption"], "mediaItems": [{"type": "video", "url": url}],
                    "platforms": [
                        {"platform": "youtube", "accountId": amap["youtube"], "platformSpecificData": {"title": p["yt_title"], "visibility": "public", "categoryId": "26", "madeForKids": False}},
                        {"platform": "facebook", "accountId": amap["facebook"], "platformSpecificData": {"contentType": "reel", "title": p["fb_title"]}}]}
            post, urls = dr.zpost(body, p["when"], TZ)
            say(f"{p['slug']}: scheduled {p['when']} {TZ} (utc {post.get('scheduledFor')}) on youtube + facebook {' '.join(urls)}")
            done.add(p["slug"]); open(done_f, "w").write("\n".join(sorted(done)) + "\n")
        except Exception as e:
            say(f"{p['slug']}: FAILED {e}")
open(os.path.join(HERE, "last_run.md"), "w").write("\n".join(log) + "\n")
