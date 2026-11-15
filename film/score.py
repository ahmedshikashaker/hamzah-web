"""Original score for "One Day", synthesised from scratch (numpy + scipy).

96 BPM, D major. One beat = 0.625 s = 15 frames at 24 fps, so the picture cuts
on the beat. Each product moment in the film is two bars and gets its own chord.

    python3 film/score.py            -> film/work/score.wav (48 kHz stereo)
"""
import os

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
BPM = 96
BEAT = 60 / BPM            # 0.625 s
BAR = 4 * BEAT             # 2.5 s
TOTAL = 84.0 + 3.0         # picture is 84 s; leave a reverb tail to trim/fade
N = int(TOTAL * SR)
rng = np.random.default_rng(7)

L = np.zeros(N)
R = np.zeros(N)
SEND_L = np.zeros(N)       # reverb send
SEND_R = np.zeros(N)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def add(buf_l, buf_r, sig, at, pan=0.0, gain=1.0, send=0.0):
    i = int(at * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    gl = gain * np.cos((pan + 1) * np.pi / 4)
    gr = gain * np.sin((pan + 1) * np.pi / 4)
    buf_l[i:i + len(sig)] += sig * gl
    buf_r[i:i + len(sig)] += sig * gr
    if send:
        SEND_L[i:i + len(sig)] += sig * gl * send
        SEND_R[i:i + len(sig)] += sig * gr * send


def add_stereo(sl, sr, at, gain=1.0, send=0.0):
    i = int(at * SR)
    n = min(len(sl), N - i)
    if n <= 0:
        return
    L[i:i + n] += sl[:n] * gain
    R[i:i + n] += sr[:n] * gain
    if send:
        SEND_L[i:i + n] += sl[:n] * gain * send
        SEND_R[i:i + n] += sr[:n] * gain * send


def lp(sig, cutoff, order=2):
    return sosfilt(butter(order, cutoff, "low", fs=SR, output="sos"), sig)


def hp(sig, cutoff, order=2):
    return sosfilt(butter(order, cutoff, "high", fs=SR, output="sos"), sig)


def bp(sig, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "band", fs=SR, output="sos"), sig)


# ---------------------------------------------------------------- instruments
def keys(m, dur=2.2, vel=1.0):
    """Soft FM electric piano: warm, fast attack, long decay."""
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    index = (1.7 + 1.3 * vel) * np.exp(-t / 0.3) + 0.22
    body = np.sin(2 * np.pi * f * t + index * np.sin(2 * np.pi * f * t))
    octave = 0.18 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.5) + 0.1 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.14)
    env = (1 - np.exp(-t / 0.005)) * np.exp(-t / (0.95 if m < 72 else 0.7))
    trem = 1 + 0.035 * np.sin(2 * np.pi * 4.2 * t)
    tail = np.clip((dur - t) / 0.08, 0, 1)
    return (body + octave) * env * trem * tail * (0.55 + 0.45 * vel)


def pad(notes, dur, bright=1.0):
    """Slow string-like pad: detuned sines with a breathing upper partial."""
    t = np.arange(int(dur * SR)) / SR
    out_l = np.zeros_like(t)
    out_r = np.zeros_like(t)
    for k, m in enumerate(notes):
        f = hz(m)
        for det, pan in ((-0.0035, -0.7), (0.0, 0.0), (0.004, 0.7)):
            ph = rng.uniform(0, 2 * np.pi)
            v = np.sin(2 * np.pi * f * (1 + det) * t + ph)
            v += 0.22 * bright * np.sin(2 * np.pi * 2 * f * (1 + det) * t + ph * 1.7) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t + k))
            v += 0.07 * bright * np.sin(2 * np.pi * 3 * f * (1 + det) * t + ph * 0.6)
            out_l += v * np.cos((pan + 1) * np.pi / 4)
            out_r += v * np.sin((pan + 1) * np.pi / 4)
    atk, rel = min(1.4, dur * 0.4), min(1.8, dur * 0.4)
    env = np.clip(t / atk, 0, 1) ** 1.5 * np.clip((dur - t) / rel, 0, 1) ** 1.5
    scale = 0.62 / (3 * len(notes))
    return hp(out_l * env, 190) * scale, hp(out_r * env, 190) * scale


def bass(m, dur):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    v = np.sin(2 * np.pi * f * t) + 0.28 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.4)
    env = (1 - np.exp(-t / 0.012)) * np.exp(-t / 1.3) * np.clip((dur - t) / 0.06, 0, 1)
    return v * env


def kick():
    t = np.arange(int(0.34 * SR)) / SR
    f = 46 + 70 * np.exp(-t / 0.035)
    phase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(phase) * np.exp(-t / 0.13) * (1 - np.exp(-t / 0.002))


def tick(high=True):
    """The second hand: a small wooden click."""
    t = np.arange(int(0.09 * SR)) / SR
    f = 2300 if high else 1750
    click = bp(rng.standard_normal(len(t)), f * 0.7, f * 1.5) * np.exp(-t / 0.0045)
    body = 0.5 * np.sin(2 * np.pi * f * t) * np.exp(-t / 0.011)
    return click + body


def shaker(vel=1.0):
    t = np.arange(int(0.11 * SR)) / SR
    n = hp(rng.standard_normal(len(t)), 6500)
    return n * (1 - np.exp(-t / 0.006)) * np.exp(-t / 0.028) * vel


def glass(m, dur, vel=1.0):
    """Top line: a soft sine lead with slow vibrato."""
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    vib = 1 + 0.0028 * np.sin(2 * np.pi * 4.6 * t) * np.clip(t / 0.5, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    v = np.sin(ph) + 0.16 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)
    env = np.clip(t / 0.09, 0, 1) * np.exp(-t / (dur * 1.1)) * np.clip((dur - t) / 0.25, 0, 1)
    return v * env * vel


def swell(dur, lo=300, hi=5200):
    t = np.arange(int(dur * SR)) / SR
    n = bp(rng.standard_normal(len(t)), lo, hi)
    return n * (t / dur) ** 3


def boom():
    t = np.arange(int(2.6 * SR)) / SR
    f = 36 + 26 * np.exp(-t / 0.18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.75) * (1 - np.exp(-t / 0.004))


# ---------------------------------------------------------------- harmony
CH = {
    "D":     dict(pad=[50, 57, 62, 66], bass=38, ost=[62, 69, 74, 69, 78, 69, 74, 69]),
    "Bm7":   dict(pad=[47, 57, 62, 66], bass=35, ost=[59, 66, 71, 66, 74, 66, 71, 69]),
    "Gmaj7": dict(pad=[43, 55, 62, 66], bass=43, ost=[55, 62, 67, 62, 71, 62, 67, 66]),
    "A":     dict(pad=[45, 57, 61, 64], bass=33, ost=[57, 64, 69, 64, 73, 64, 69, 64]),
    "D/F#":  dict(pad=[42, 57, 62, 69], bass=42, ost=[66, 69, 74, 69, 78, 69, 74, 69]),
    "Em7":   dict(pad=[40, 55, 59, 62], bass=40, ost=[52, 59, 64, 59, 67, 59, 64, 62]),
    "Asus4": dict(pad=[45, 57, 62, 64], bass=33, ost=[57, 64, 69, 64, 74, 64, 69, 64]),
    "Bm":    dict(pad=[47, 54, 59, 62], bass=35),
    "G":     dict(pad=[43, 55, 59, 62], bass=43),
    "G/A":   dict(pad=[45, 55, 59, 62], bass=33),
    "Dend":  dict(pad=[38, 50, 57, 62, 66, 69], bass=38),
}
MOMENTS = ["D", "Bm7", "Gmaj7", "A", "D/F#", "Bm7", "Gmaj7", "Em7", "A", "Asus4"]
MELODY = {  # bar (absolute) -> [(beat, midi, beats)]
    12: [(0, 78, 2), (2, 81, 2)], 13: [(0, 81, 2.5), (2.5, 78, 1.5)],
    14: [(0, 74, 2), (2, 78, 2)], 15: [(0, 76, 2), (2, 74, 2)],
    16: [(0, 71, 2), (2, 74, 2)], 17: [(0, 79, 2.5), (2.5, 78, 1.5)],
    18: [(0, 76, 2), (2, 79, 2)], 19: [(0, 78, 2), (2, 76, 2)],
    20: [(0, 73, 2), (2, 76, 2)], 21: [(0, 81, 2.5), (2.5, 76, 1.5)],
    22: [(0, 74, 2), (2, 76, 2)], 23: [(0, 76, 4)],
}

# ---------------------------------------------------------------- arrangement
# Intro, bars 0-3: a D pad opens with the sunrise, three keys notes, the clock starts.
pl, pr = pad([50, 57, 62, 64], 4 * BAR + 1.2, bright=0.7)
add_stereo(pl, pr, 0, gain=0.9, send=0.5)
for beat, m, v in ((4, 81, 0.5), (8, 78, 0.55), (10, 74, 0.5), (12, 81, 0.6), (13, 78, 0.55), (14, 74, 0.6), (15, 69, 0.55)):
    add(L, R, keys(m, 3.0, v), beat * BEAT, pan=rng.uniform(-0.3, 0.3), gain=0.3, send=0.7)
add(L, R, swell(BAR), 3 * BAR, pan=-0.2, gain=0.05, send=0.3)

# Ten moments, bars 4-23.
for i, name in enumerate(MOMENTS):
    c = CH[name]
    bar0 = 4 + 2 * i
    t0 = bar0 * BAR
    build = i / 9                                   # 0 -> 1 across the day
    pl, pr = pad(c["pad"], 2 * BAR + 1.0, bright=0.8 + 0.5 * build)
    add_stereo(pl, pr, t0, gain=0.6 + 0.25 * build, send=0.45)
    for bar in range(2):
        for k in range(8):                           # eighth-note figure
            if i == 0 and k % 2 == 1:
                continue                             # first moment: quarters only
            t = t0 + bar * BAR + k * BEAT / 2
            accent = 1.0 if k in (0, 4) else (0.72 if k % 2 == 0 else 0.5)
            add(L, R, keys(c["ost"][k], 1.6, accent * (0.75 + 0.25 * build)), t,
                pan=(-0.35 if k % 2 == 0 else 0.35), gain=0.3 + 0.06 * build, send=0.45)
        if i >= 2:                                   # bass enters with the third moment
            t = t0 + bar * BAR
            add(L, R, bass(c["bass"] + (12 if c["bass"] < 36 else 0), 1.5), t, gain=0.17)
            add(L, R, bass(c["bass"] + (12 if c["bass"] < 36 else 0), 0.9), t + 2.5 * BEAT, gain=0.12)
        if i >= 4:                                   # pulse enters half way
            for b in (0, 2):
                add(L, R, kick(), t0 + bar * BAR + b * BEAT, gain=0.2 + 0.06 * build)
        if i >= 6:                                   # shaker for the afternoon
            for s in range(16):
                v = (0.9 if s % 4 == 2 else 0.45) * (0.6 + 0.4 * build)
                add(L, R, shaker(v), t0 + bar * BAR + s * BEAT / 4, pan=0.25, gain=0.075)
    for bar in (bar0, bar0 + 1):
        for beat, m, beats in MELODY.get(bar, []):
            add(L, R, glass(m, beats * BEAT + 0.5, 0.9), bar * BAR + beat * BEAT, pan=-0.1, gain=0.15, send=0.8)
add(L, R, swell(BAR, 400, 6500), 23 * BAR, pan=0.2, gain=0.07, send=0.4)

# Dusk and night, bars 24-28: everything drops away; pad, sparse keys, the clock.
t24 = 24 * BAR
add(L, R, boom(), t24, gain=0.2, send=0.2)
for name, bar, bars in (("Bm", 24, 2), ("G", 26, 1), ("Em7", 27, 1), ("G/A", 28, 1)):
    pl, pr = pad(CH[name]["pad"], bars * BAR + 1.3, bright=0.6)
    add_stereo(pl, pr, bar * BAR, gain=0.85, send=0.6)
    add(L, R, bass(CH[name]["bass"] + (12 if CH[name]["bass"] < 36 else 0), 2.2), bar * BAR, gain=0.13)
for beat, m, v in ((0, 71, 0.6), (2, 74, 0.5), (4, 78, 0.6), (6, 74, 0.45), (8, 71, 0.55), (10, 67, 0.5),
                   (12, 76, 0.55), (14, 71, 0.5), (16, 73, 0.6), (18, 69, 0.5)):
    add(L, R, keys(m, 3.2, v), t24 + beat * BEAT, pan=rng.uniform(-0.4, 0.4), gain=0.32, send=0.85)
add(L, R, swell(BAR, 300, 4200), 28 * BAR, gain=0.06, send=0.4)

# End, bars 29-33: home. A long D chord, a rising figure, then the tail.
t29 = 29 * BAR
pl, pr = pad(CH["Dend"]["pad"], 4.4 * BAR + 2.0, bright=1.1)
add_stereo(pl, pr, t29, gain=1.0, send=0.5)
add(L, R, bass(50, 4.0), t29, gain=0.16)
add(L, R, bass(50, 4.0), t29 + 2 * BAR, gain=0.12)
rise = [(0, 62), (1, 69), (2, 74), (3, 78), (4, 81), (6, 86), (8, 81), (9, 78), (10, 74), (12, 86)]
for beat, m in rise:
    add(L, R, keys(m, 3.6, 0.7), t29 + beat * BEAT, pan=rng.uniform(-0.4, 0.4), gain=0.32, send=0.8)
for beat, m, beats in ((0, 78, 4), (4, 81, 4), (8, 86, 6)):
    add(L, R, glass(m, beats * BEAT + 0.8, 0.8), t29 + beat * BEAT, gain=0.09, send=0.9)

# The clock: one tick per beat from bar 2 to the end, quieter at night's edges.
beats_total = int(84.0 / BEAT)
for b in range(8, beats_total - 6):
    lvl = 0.085
    if 96 <= b < 116:        # night: the clock is alone in the room
        lvl = 0.12
    if b >= beats_total - 14:
        lvl *= max(0.0, (beats_total - 6 - b) / 8)
    add(L, R, tick(high=(b % 2 == 0)), b * BEAT, pan=(-0.15 if b % 2 == 0 else 0.15), gain=lvl, send=0.25)

# ---------------------------------------------------------------- reverb + master
ir_t = np.arange(int(3.2 * SR)) / SR
ir_l = lp(rng.standard_normal(len(ir_t)), 5200) * np.exp(-ir_t / 0.85)
ir_r = lp(rng.standard_normal(len(ir_t)), 5200) * np.exp(-ir_t / 0.85)
pre = int(0.022 * SR)
ir_l[:pre] = 0
ir_r[:pre] = 0
ir_l /= np.sqrt(np.sum(ir_l ** 2))
ir_r /= np.sqrt(np.sum(ir_r ** 2))
wet_l = hp(fftconvolve(SEND_L, ir_l)[:N], 180)
wet_r = hp(fftconvolve(SEND_R, ir_r)[:N], 180)
mix_l = L + 0.5 * wet_l
mix_r = R + 0.5 * wet_r

# gentle high shelf-down, sub cleanup, soft clip
mix_l = hp(lp(mix_l, 12000), 42)
mix_r = hp(lp(mix_r, 12000), 42)
mix_l = mix_l + 0.9 * hp(mix_l, 2600, order=1)   # air
mix_r = mix_r + 0.9 * hp(mix_r, 2600, order=1)
peak = max(np.max(np.abs(mix_l)), np.max(np.abs(mix_r)))
mix_l, mix_r = mix_l / peak * 1.05, mix_r / peak * 1.05
mix_l, mix_r = np.tanh(mix_l), np.tanh(mix_r)

t = np.arange(N) / SR
fade = np.clip(t / 0.6, 0, 1) * np.clip((85.6 - t) / 2.4, 0, 1)
out = np.stack([mix_l * fade, mix_r * fade], axis=1)
out = out / np.max(np.abs(out)) * 0.89

os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), "work"), exist_ok=True)
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work", "score.wav")
wavfile.write(path, SR, (out * 32767).astype(np.int16))
rms = np.sqrt(np.mean(out ** 2))
mono = out.mean(axis=1)
for lo_f, hi_f in ((40, 120), (120, 300), (300, 800), (800, 2000), (2000, 5000), (5000, 11000)):
    band = bp(mono, lo_f, hi_f, order=4)
    print(f"  {lo_f:5d}-{hi_f:5d} Hz  {20 * np.log10(np.sqrt(np.mean(band ** 2)) + 1e-9):6.1f} dB")
print(path, f"{TOTAL:.1f}s peak={np.max(np.abs(out)):.2f} rms={20 * np.log10(rms):.1f} dBFS")
