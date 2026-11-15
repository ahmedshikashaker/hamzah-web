"""Casting helper: resolve Pexels candidates to file URLs and grab review frames.

Usage: python3 resolve.py [candidates.json]
Writes cast/frames/<id>.jpg (mid frame, 480px wide) and cast/resolved.json.
"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "candidates.json")
cands = json.load(open(src))
out_path = os.path.join(HERE, "resolved.json")
resolved = json.load(open(out_path)) if os.path.exists(out_path) else {}
os.makedirs(os.path.join(HERE, "frames"), exist_ok=True)


def head(url):
    r = subprocess.run(["curl", "-sI", "-A", UA, "--max-time", "20", url], capture_output=True, text=True)
    m = re.search(r"^location:\s*(\S+)", r.stdout, re.I | re.M)
    return m.group(1) if m else None


def probe(url):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-user_agent", UA, "-select_streams", "v:0", "-show_entries",
         "stream=width,height,r_frame_rate:format=duration", "-of", "json", url],
        capture_output=True, text=True, timeout=60)
    try:
        j = json.loads(r.stdout)
        s = j["streams"][0]
        return {"w": s["width"], "h": s["height"], "fps": s["r_frame_rate"], "dur": float(j["format"]["duration"])}
    except Exception:
        return None


def work(vid):
    if vid in resolved and resolved[vid].get("ok") is not None:
        return vid, resolved[vid]
    info = dict(cands[vid])
    small = head(f"https://www.pexels.com/download/video/{vid}/?h=360&w=640")
    if not small:
        info["ok"] = False
        return vid, info
    info["small"] = small
    p = probe(small)
    if not p:
        info["ok"] = False
        return vid, info
    info.update(p)
    info["landscape"] = p["w"] > p["h"]
    if info["landscape"]:
        frame = os.path.join(HERE, "frames", f"{vid}.jpg")
        t = max(0.5, p["dur"] * 0.45)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-user_agent", UA, "-ss", f"{t:.2f}", "-i", small,
                        "-frames:v", "1", "-vf", "scale=480:-2", "-q:v", "4", frame], timeout=90)
        info["ok"] = os.path.exists(frame)
    else:
        info["ok"] = False
    return vid, info


with ThreadPoolExecutor(max_workers=8) as ex:
    for i, (vid, info) in enumerate(ex.map(work, list(cands.keys()))):
        resolved[vid] = info
        if i % 40 == 0:
            json.dump(resolved, open(out_path, "w"), indent=1)
            print(i, flush=True)
json.dump(resolved, open(out_path, "w"), indent=1)
ok = [v for v in resolved.values() if v.get("ok")]
print("resolved", len(resolved), "usable landscape", len(ok))
