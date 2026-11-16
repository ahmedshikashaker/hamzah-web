"""Build "One Day" from the EDL.

    python3 film/build.py segs      # cut + retime + grade every shot
    python3 film/build.py master    # join the shots into the clean master
    python3 film/build.py sheet     # contact sheet of the master (review)
    python3 film/build.py film      # titles + score -> public/film/one-day-{en,ar}.mp4
    python3 film/build.py web       # hero loop, per-product moment loops, posters
    python3 film/build.py all

Needs ffmpeg/ffprobe on PATH. Source clips live in film/raw (see SOURCES.md);
title cards are pre-rendered PNGs in film/titles/png (see titles.html).
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import edl  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
RAW = os.path.join(HERE, "raw")
WORK = os.path.join(HERE, "work")
SEGS = os.path.join(WORK, "segs")
PUB = os.path.join(ROOT, "public", "film")
W, H, FPS = 1920, 960, edl.FPS

# The look: blacks lifted towards plum, highlights warmed towards gold, a touch
# less saturation. Applied to every shot so mixed sources read as one film.
GRADE = (
    "curves=master='0/0.035 0.22/0.19 0.5/0.5 0.78/0.82 1/0.985'"
    ":red='0/0.03 0.5/0.515 1/1':blue='0/0.055 0.5/0.49 1/0.93',"
    "colorbalance=rs=0.035:bs=0.06:rm=0.01:bm=-0.01:rh=0.04:bh=-0.07"
)


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        sys.stderr.write(" ".join(str(c) for c in cmd) + "\n" + r.stderr[-1500:] + "\n")
        raise SystemExit(1)
    return r


def probe(path):
    r = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
             "stream=width,height,r_frame_rate", "-of", "json", path])
    s = json.loads(r.stdout)["streams"][0]
    n, d = s["r_frame_rate"].split("/")
    return s["width"], s["height"], float(n) / float(d)


def shot_filter(shot, w=W, h=H):
    speed = shot.get("speed", 1.0)
    zoom = shot.get("zoom", 1.0)
    cx, cy = shot.get("cx", 0.5), shot.get("cy", 0.5)
    sw, sh = int(round(w * zoom / 2) * 2), int(round(h * zoom / 2) * 2)
    chain = [
        f"setpts=PTS/{speed}",
        f"fps={FPS}",
        f"scale={sw}:{sh}:force_original_aspect_ratio=increase:flags=lanczos",
        f"crop={w}:{h}:(iw-{w})*{cx}:(ih-{h})*{cy}",
    ]
    if shot.get("flip"):
        chain.append("hflip")
    chain.append(f"eq=brightness={shot.get('exp', 0)}:saturation={shot.get('sat', 0.94)}:contrast=1.05")
    chain.append(GRADE)
    chain.append("format=yuv420p")
    return ",".join(chain)


def seg_path(i):
    return os.path.join(SEGS, f"{i:03d}.mp4")


def build_segs(only=None):
    os.makedirs(SEGS, exist_ok=True)
    shots, _ = edl.timeline()
    for i, s in enumerate(shots):
        if only is not None and i not in only:
            continue
        src = os.path.join(RAW, f"{s['src']}.mp4")
        need = s["dur"] / FPS * s.get("speed", 1.0) + 0.5
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s['at']:.3f}", "-t", f"{need:.3f}", "-i", src,
             "-an", "-vf", shot_filter(s), "-frames:v", str(s["dur"]),
             "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p", seg_path(i)])
        print(f"seg {i:03d} {s['section']:14s} {s['src']:14s} {s['dur']}f", flush=True)


def build_master():
    shots, marks = edl.timeline()
    lst = os.path.join(WORK, "concat.txt")
    with open(lst, "w") as f:
        for i in range(len(shots)):
            f.write(f"file '{seg_path(i)}'\n")
    joined = os.path.join(WORK, "joined.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined])
    # Tail: hold the last frame under the end card, then finish with fades, vignette and grain.
    total = marks["total"]
    hold = (total - marks["card"]) / FPS
    out = os.path.join(WORK, "master.mp4")
    vf = (f"tpad=stop_mode=clone:stop_duration={hold:.3f},"
          f"fade=t=in:st=0:d=1.6,"
          "vignette=angle=PI/7,"
          "noise=alls=4:allf=t+u,format=yuv420p")
    run(["ffmpeg", "-v", "error", "-y", "-i", joined, "-vf", vf, "-frames:v", str(total),
         "-c:v", "libx264", "-preset", "medium", "-crf", "13", "-pix_fmt", "yuv420p", out])
    print("master", out, f"{total}f {total / FPS:.2f}s")


def build_sheet(step=1.0, cols=8, name="master"):
    src = os.path.join(WORK, f"{name}.mp4")
    out = os.path.join(WORK, f"{name}-sheet.jpg")
    run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf",
         f"fps=1/{step},scale=320:-2,tile={cols}x{int(90 / step / cols) + 1}:padding=4:color=black",
         "-frames:v", "1", "-q:v", "4", out])
    print(out)


def title_events():
    """(card id, first frame, last frame, fade-in frames) for every super."""
    _, marks = edl.timeline()
    ev = [("open", 30, 99, 10), ("title", 172, 236, 10)]
    for m in edl.MOMENTS:
        ev.append((m["id"], marks[m["id"]] + 6, marks[m["id"]] + 112, 8))
    d, e = marks["dusk"], marks["end"]
    ev += [("dusk", d + 66, d + 114, 8), ("night", d + 171, d + 292, 8), ("again", e + 68, e + 142, 10),
           ("end", marks["card"] - 6, marks["total"], 22)]
    return ev, marks


def build_film(langs=("en", "ar")):
    os.makedirs(PUB, exist_ok=True)
    ev, marks = title_events()
    total = marks["total"]
    dur = total / FPS
    master = os.path.join(WORK, "master.mp4")
    score = os.path.join(WORK, "score.wav")
    for lang in langs:
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", master]
        for cid, *_ in ev:
            cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i",
                    os.path.join(HERE, "titles", "png", lang, f"{cid}.png")]
        cmd += ["-i", score]
        fc, prev = [], "0:v"
        for k, (cid, a, b, fin) in enumerate(ev, start=1):
            s, e = a / FPS, b / FPS
            fi, fo = fin / FPS, 6 / FPS
            fc.append(f"[{k}:v]format=rgba,fade=t=in:st={s:.3f}:d={fi:.3f}:alpha=1,"
                      f"fade=t=out:st={e - fo:.3f}:d={fo:.3f}:alpha=1[t{k}]")
            drift = "0" if cid in ("end", "title") else f"if(lt(t,{s + 0.42:.3f}),12*pow(1-(t-{s:.3f})/0.42,2),0)"
            fc.append(f"[{prev}][t{k}]overlay=x=0:y='{drift}':enable='between(t,{s:.3f},{e:.3f})'[v{k}]")
            prev = f"v{k}"
        fc.append(f"[{prev}]fade=t=out:st={(total - 14) / FPS:.3f}:d={14 / FPS:.3f},format=yuv420p[vout]")
        fc.append(f"[{len(ev) + 1}:a]atrim=0:{dur:.3f},afade=t=out:st={dur - 2.2:.3f}:d=2.2,"
                  "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[aout]")
        out = os.path.join(PUB, f"one-day-{lang}.mp4")
        cmd += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "[aout]", "-frames:v", str(total),
                "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-profile:v", "high", "-level", "4.1",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", out]
        run(cmd)
        print(out, f"{os.path.getsize(out) / 1e6:.1f} MB", flush=True)
        # A lighter cut of the same film for phones: half the pixels, a third of the bytes.
        small = os.path.join(PUB, f"one-day-{lang}-sm.mp4")
        run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "scale=1280:640:flags=lanczos", "-c:v", "libx264",
             "-preset", "slow", "-crf", "26", "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "112k",
             "-movflags", "+faststart", small])
        print(small, f"{os.path.getsize(small) / 1e6:.1f} MB", flush=True)
    # poster: the dawn frame the film opens on
    run(["ffmpeg", "-v", "error", "-y", "-ss", "3.2", "-i", master, "-frames:v", "1", "-q:v", "3",
         os.path.join(PUB, "one-day-poster.jpg")])


def cut(shots, out, w, h, crf=27, fade_loop=0.0, grain=3):
    """Join a list of shot dicts into one silent web loop."""
    tmp = []
    for i, s in enumerate(shots):
        src = os.path.join(RAW, f"{s['src']}.mp4")
        need = s["dur"] / FPS * s.get("speed", 1.0) + 0.5
        seg = os.path.join(WORK, f"_cut{i}.mp4")
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s['at']:.3f}", "-t", f"{need:.3f}", "-i", src, "-an",
             "-vf", shot_filter(s, w, h), "-frames:v", str(s["dur"]), "-c:v", "libx264", "-preset", "fast",
             "-crf", "12", seg])
        tmp.append(seg)
    lst = os.path.join(WORK, "_cut.txt")
    with open(lst, "w") as f:
        f.writelines(f"file '{t}'\n" for t in tmp)
    vf = f"noise=alls={grain}:allf=t+u,format=yuv420p" if grain else "format=yuv420p"
    if fade_loop:
        total = sum(s["dur"] for s in shots) / FPS
        vf = f"fade=t=in:st=0:d={fade_loop},fade=t=out:st={total - fade_loop:.3f}:d={fade_loop}," + vf
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-vf", vf, "-an",
         "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-profile:v", "high", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", out])
    for t in tmp:
        os.remove(t)
    return os.path.getsize(out) / 1e6


def poster(video, out, at=0.6, width=None):
    vf = ["-vf", f"scale={width}:-2"] if width else []
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(at), "-i", video, "-frames:v", "1", *vf, "-q:v", "4", out])


def build_web():
    os.makedirs(os.path.join(PUB, "moments"), exist_ok=True)
    # Hero: three slow dawn shots. Long takes, no titles; loops with a dip to black.
    hero = [
        dict(src="18338777", at=1.5, dur=168, speed=0.8),
        dict(src="18338776", at=0.8, dur=144, speed=0.8),
        dict(src="10794810", at=0.8, dur=132, speed=0.8, sat=0.9),
    ]
    for name, w, h, crf in (("dawn", 1920, 1080, 27), ("dawn-720", 1280, 720, 28)):
        mb = cut(hero, os.path.join(PUB, f"{name}.mp4"), w, h, crf=crf, fade_loop=0.7, grain=2)
        print(f"{name}.mp4 {mb:.2f} MB", flush=True)
    poster(os.path.join(PUB, "dawn.mp4"), os.path.join(PUB, "dawn-poster.jpg"), at=1.2)
    # One loop per product moment + dusk and night, 16:9 so the page can crop freely.
    groups = [(m["id"], m["shots"]) for m in edl.MOMENTS]
    groups.append(("dusk", edl.DUSK[:2]))
    groups.append(("night", edl.DUSK[2:]))
    for name, shots in groups:
        out = os.path.join(PUB, "moments", f"{name}.mp4")
        mb = cut(shots, out, 1280, 720, crf=27, grain=2)
        poster(out, os.path.join(PUB, "moments", f"{name}.jpg"), at=0.8)
        print(f"moments/{name}.mp4 {mb:.2f} MB", flush=True)


if __name__ == "__main__":
    step = sys.argv[1] if len(sys.argv) > 1 else "all"
    if step in ("segs", "all"):
        only = [int(x) for x in sys.argv[2:]] or None
        build_segs(only)
    if step in ("master", "all"):
        build_master()
    if step == "sheet":
        build_sheet()
    if step in ("film", "all"):
        build_film()
    if step in ("web", "all"):
        build_web()
