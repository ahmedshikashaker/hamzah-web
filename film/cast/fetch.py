"""Download selected Pexels clips at 1080p into film/raw and record provenance.

Usage: python3 fetch.py id1 id2 ...   (or no args: every id in picks.txt)
"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "..", "raw")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
os.makedirs(RAW, exist_ok=True)
resolved = json.load(open(os.path.join(HERE, "resolved.json")))
ledger_path = os.path.join(HERE, "downloaded.json")
ledger = json.load(open(ledger_path)) if os.path.exists(ledger_path) else {}

ids = sys.argv[1:] or [l.split()[0] for l in open(os.path.join(HERE, "picks.txt")) if l.strip() and not l.startswith("#")]


def fetch(vid):
    out = os.path.join(RAW, f"{vid}.mp4")
    if os.path.exists(out) and os.path.getsize(out) > 200_000 and vid in ledger:
        return vid, ledger[vid]
    r = subprocess.run(["curl", "-sI", "-A", UA, "--max-time", "20",
                        f"https://www.pexels.com/download/video/{vid}/?h=1080&w=1920"], capture_output=True, text=True)
    m = re.search(r"^location:\s*(\S+)", r.stdout, re.I | re.M)
    if not m:
        return vid, {"ok": False, "why": "no redirect"}
    url = m.group(1)
    subprocess.run(["curl", "-sL", "-A", UA, "--max-time", "600", "-o", out, url])
    p = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height,r_frame_rate:format=duration", "-of", "json", out],
                       capture_output=True, text=True)
    try:
        j = json.loads(p.stdout)
        s = j["streams"][0]
        meta = {"ok": True, "url": url, "w": s["width"], "h": s["height"], "fps": s["r_frame_rate"],
                "dur": round(float(j["format"]["duration"]), 2), "bytes": os.path.getsize(out)}
    except Exception as e:
        meta = {"ok": False, "why": str(e), "url": url}
    info = resolved.get(vid, {})
    meta["title"] = info.get("title", "")
    meta["page"] = f"https://www.pexels.com/video/{info.get('slug', 'video')}-{vid}/"
    return vid, meta


with ThreadPoolExecutor(max_workers=8) as ex:
    for vid, meta in ex.map(fetch, ids):
        ledger[vid] = meta
        print(vid, meta.get("ok"), meta.get("w"), meta.get("h"), meta.get("fps"), meta.get("dur"), meta.get("bytes"), flush=True)
json.dump(ledger, open(ledger_path, "w"), indent=1)
