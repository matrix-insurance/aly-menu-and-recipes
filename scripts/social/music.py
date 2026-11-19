"""Aly's trademark beat: original upbeat trap / hip-hop loop, synthesized from scratch.
Usage: python3 music.py out.wav seconds"""
import sys, wave, numpy as np
from scipy.signal import butter, lfilter
SR = 44100
BPM = 140
BEAT = 60 / BPM
BAR = BEAT * 4
rng = np.random.default_rng(11)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env_t(d): return np.arange(int(SR * d)) / SR
def lp(x, f, o=2): b, a = butter(o, f / (SR / 2)); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), "high"); return lfilter(b, a, x)
def kick():
    t = env_t(0.32); f = 160 * np.exp(-t * 35) + 50
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11))
def b808(m, d):
    t = env_t(d); f = hz(m) * (1 + 1.2 * np.exp(-t * 40))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6) * np.minimum(1, t / 0.004)
    return np.tanh(1.8 * s) * 0.9
def clap():
    out = np.zeros(int(SR * 0.3))
    for k, off in enumerate((0, 0.011, 0.022)):
        t = env_t(0.3 - off); n = rng.uniform(-1, 1, len(t)) * np.exp(-t * (180 if k < 2 else 22))
        i = int(off * SR); out[i:i + len(n)] += n
    return hp(lp(out, 5000), 900) * 1.4
def hat(d=0.045, open_=False):
    t = env_t(0.18 if open_ else d); n = rng.uniform(-1, 1, len(t))
    return hp(n, 7500, 4) * np.exp(-t * (18 if open_ else 90))
def dhum():  # heavy kick + dhol-style low tom
    t = env_t(0.45); f = 120 * np.exp(-t * 22) + 58
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
    tom = np.sin(2 * np.pi * np.cumsum(95 * np.exp(-t * 6) + 70) / SR) * np.exp(-t * 9) * 0.5
    click = hp(rng.uniform(-1, 1, len(t)), 2000) * np.exp(-t * 300) * 0.4
    return np.tanh(2.6 * (body + tom + click))
def chik():  # tight snappy snare + hat
    t = env_t(0.14)
    n = rng.uniform(-1, 1, len(t))
    sn = lp(hp(n, 1800), 9000) * np.exp(-t * 38)
    tone = np.sin(2 * np.pi * 210 * t) * np.exp(-t * 45) * 0.4
    return (sn + tone) * 2.4
def keys(m, d):  # soft electric-piano style chord tone
    t = env_t(d)
    s = np.sin(2*np.pi*hz(m)*t + 0.6*np.sin(2*np.pi*hz(m)*2*t)*np.exp(-t*4))
    return s * np.exp(-t * 1.1) * np.minimum(1, t / 0.008)
def bell(m, d=0.9):
    t = env_t(d)
    s = np.sin(2*np.pi*hz(m)*t) + 0.4*np.sin(2*np.pi*hz(m)*3.01*t)*np.exp(-t*7)
    return s * np.exp(-t * 4) * np.minimum(1, t / 0.003)
def render(seconds):
    N = int(SR * (seconds + 2)); drums = np.zeros(N); music = np.zeros(N); bass = np.zeros(N)
    def add(tr, sig, at, g):
        i = int(at * SR); j = min(N, i + len(sig))
        if 0 <= i < N: tr[i:j] += sig[:j - i] * g
    # Am - F - C - G  (bright minor, catchy)
    prog = [(57, [69, 72, 76]), (53, [65, 69, 72]), (48, [64, 67, 72]), (55, [67, 71, 74])]
    motif = [(81, 0), (84, .5), (88, 1), (86, 1.5), (84, 2), (81, 2.75), (84, 3.25)]  # trademark hook
    hook2 = [(76, 0), (79, .75), (81, 1.5), (79, 2.5), (76, 3)]
    nbars = int(np.ceil(seconds / BAR))
    for b in range(nbars):
        t0 = b * BAR; root, ch = prog[b % 4]
        intro = b == 0; outro = t0 > seconds - BAR * 1.01
        for n in ch:  # chord stabs on 1 and the "and" of 2
            add(music, keys(n, BAR * 0.9), t0, 0.10)
            add(music, keys(n + 12, 0.35), t0 + BEAT * 1.5, 0.05)
        mel = motif if b % 4 in (0, 2) else hook2
        for m, bt in mel:
            add(music, bell(m), t0 + bt * BEAT, 0.16 if not intro else 0.2)
        if intro:
            for i in range(8): add(drums, chik() if i % 2 else hat(), t0 + i * BEAT / 2, 0.3)
            add(drums, clap(), t0 + 3.5 * BEAT, 0.4); add(drums, clap(), t0 + 3.75 * BEAT, 0.5)
            continue
        # groove: DHUM chik chik DHUM chik DHUM chik chik  (8ths)
        groove = "DccDcDcc"
        for i, ch_ in enumerate(groove):
            at = t0 + i * BEAT / 2
            if ch_ == "D":
                add(drums, dhum(), at, 0.95)
                add(bass, b808(root - 12, BEAT * 0.9), at, 0.45)
            else:
                acc = 0.62 if i in (2, 6) else 0.42   # accent the backbeat chik
                add(drums, chik(), at, acc)
        if not outro and b % 4 == 3:  # small fill into next phrase
            for r in range(4): add(drums, chik(), t0 + 3.5 * BEAT + r * BEAT / 8, 0.3 + 0.08 * r)
    # final hit
    end = seconds - BEAT * 2.2
    add(music, bell(93, 1.5), end, 0.2); add(bass, b808(45, 1.5), end, 0.5); add(drums, kick(), end, 0.7)
    mix = drums * 1.15 + lp(music, 6000) * 0.7 + lp(bass, 400) * 0.9
    mix = np.tanh(mix * 1.3)[: int(SR * seconds)]
    f = int(SR * 0.8); mix[-f:] *= np.linspace(1, 0, f)
    mix /= np.max(np.abs(mix)) * 1.05
    # light stereo: music/hats slightly wider
    d = int(SR * 0.009); side = np.concatenate([np.zeros(d), (lp(music, 6000) + drums * 0.3)[: int(SR * seconds) - d]])
    side = side / (np.max(np.abs(side)) + 1e-9) * 0.08
    L, R = mix + side, mix - side
    st = np.stack([L, R], 1); st /= np.max(np.abs(st)) * 1.02
    return (st * 32767).astype(np.int16)
if __name__ == "__main__":
    out, secs = sys.argv[1], float(sys.argv[2])
    data = render(secs)
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
    print("wrote", out)
