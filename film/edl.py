"""Edit decision list for "One Day" — the Hamzah brand film.

Timeline is 24 fps. The score runs at 96 BPM, so one beat is exactly 15 frames
and every cut below lands on a beat. Durations are in frames.

Shot fields:
  src    raw clip id (film/raw/<id>.mp4)
  at     in-point in the source, seconds
  dur    length on the timeline, frames
  speed  playback speed relative to real time (0.4 on a 60 fps source = every
         source frame shown once at 24 fps, i.e. true slow motion)
  zoom   extra scale after fitting the frame (1 = fit), cx/cy = crop centre 0..1
  exp    brightness offset, sat = saturation multiplier, flip = mirror
"""

FPS = 24
BEAT = 15  # frames

OPEN = [
    dict(src="18338777", at=2.0, dur=105, speed=0.8),
    dict(src="10794810", at=1.0, dur=60, speed=0.8, sat=0.9),
    dict(src="34617039", at=4.6, dur=75, speed=0.8, sat=0.85),
]

# Ten moments, two bars each (120 frames).
MOMENTS = [
    dict(id="wasal", time="06:40", shots=[
        dict(src="5184346", at=0.6, dur=45, speed=0.8, sat=0.9),
        dict(src="5183521", at=1.2, dur=30, speed=0.8, sat=0.9),
        dict(src="34786893", at=2.8, dur=45, speed=0.48),
    ]),
    dict(id="bambini", time="07:30", shots=[
        dict(src="bambini-hero", at=0.4, dur=75, speed=1.0, sat=0.92),
        dict(src="3677022", at=3.0, dur=45, speed=0.96, zoom=1.45, cx=0.52, cy=0.62, exp=-0.05, sat=0.85),
    ]),
    dict(id="hrms", time="08:00", shots=[
        dict(src="40097080", at=1.0, dur=60, speed=0.8, sat=0.72, exp=-0.03),
        dict(src="39617498", at=7.0, dur=60, speed=0.8, sat=0.7, zoom=1.14, cx=0.5, cy=0.85),
    ]),
    dict(id="crm", time="10:15", shots=[
        dict(src="7975468", at=3.0, dur=60, speed=0.96, sat=0.8),
        dict(src="8921925", at=0.4, dur=60, speed=0.96),
    ]),
    dict(id="zacircle", time="11:40", shots=[
        dict(src="8572177", at=8.0, dur=75, speed=0.96, sat=0.8),
        dict(src="34504411", at=5.0, dur=45, speed=0.48),
    ]),
    dict(id="sarj", time="13:00", shots=[
        dict(src="13217151", at=2.0, dur=45, speed=0.5, sat=0.78, exp=-0.04),
        dict(src="39425747", at=4.0, dur=75, speed=0.8),
    ]),
    dict(id="loyalty-cards", time="16:10", shots=[
        dict(src="8430960", at=27.0, dur=60, speed=0.96),
        dict(src="6602062", at=1.2, dur=60, speed=0.8),
    ]),
    dict(id="lms", time="17:30", shots=[
        dict(src="28174743", at=4.0, dur=60, speed=0.8),
        dict(src="10396265", at=3.2, dur=60, speed=0.96, sat=0.85, exp=-0.04),
    ]),
    dict(id="kingwash", time="18:20", shots=[
        dict(src="13643113", at=9.0, dur=45, speed=1.0),
        dict(src="6159207", at=1.0, dur=30, speed=0.8),
        dict(src="16818471", at=0.4, dur=45, speed=1.0),
    ]),
    dict(id="petlife", time="19:10", shots=[
        dict(src="4152442", at=10.6, dur=75, speed=0.8),
        dict(src="4196647", at=2.0, dur=45, speed=0.8),
    ]),
]

DUSK = [
    dict(src="16062907", at=0.2, dur=60, speed=0.48),
    dict(src="29813315", at=1.0, dur=60, speed=0.8),
    dict(src="28615172", at=6.0, dur=45, speed=0.96),
    dict(src="13522169", at=1.0, dur=75, speed=0.96),
    dict(src="5495781", at=3.0, dur=60, speed=0.8),
]

END = [
    dict(src="4190835", at=20.0, dur=60, speed=0.8),
    dict(src="18338776", at=1.0, dur=90, speed=0.8),
]

END_CARD = 126  # frames of end card (fades in over the sunrise, holds, fades out)


def timeline():
    """Flat list of shots with absolute start frames, plus section markers."""
    shots, marks, f = [], {}, 0
    for name, group in (("open", OPEN),):
        marks[name] = f
        for s in group:
            shots.append({**s, "start": f, "section": name}); f += s["dur"]
    for m in MOMENTS:
        marks[m["id"]] = f
        for s in m["shots"]:
            shots.append({**s, "start": f, "section": m["id"]}); f += s["dur"]
    marks["dusk"] = f
    for s in DUSK:
        shots.append({**s, "start": f, "section": "dusk"}); f += s["dur"]
    marks["end"] = f
    for s in END:
        shots.append({**s, "start": f, "section": "end"}); f += s["dur"]
    marks["card"] = f
    f += END_CARD
    marks["total"] = f
    return shots, marks


if __name__ == "__main__":
    shots, marks = timeline()
    for k, v in marks.items():
        print(f"{k:14s} {v:5d}f  {v / FPS:6.2f}s")
