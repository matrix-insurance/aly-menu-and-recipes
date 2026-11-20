"""Food-menu trademark track: "Deal Alert". Original funky house groove (124 BPM) with a
cash-register "cha-ching" sting at the start and end. Synthesized from scratch, no samples.
Usage: python3 deal_music.py out.wav seconds"""
import sys, wave, numpy as np
from scipy.signal import butter, lfilter
SR = 44100; BPM = 124; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(24)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def T(d): return np.arange(int(SR * d)) / SR
def lp(x, f, o=2): b, a = butter(o, f / (SR / 2)); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), "high"); return lfilter(b, a, x)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], "band"); return lfilter(b, a, x)
def kick():
    t = T(0.3); f = 150 * np.exp(-t * 30) + 48
    return np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10))
def clap():
    out = np.zeros(int(SR * 0.25))
    for k, off in enumerate((0, 0.009, 0.018, 0.027)):
        t = T(0.25 - off); n = rng.uniform(-1, 1, len(t)) * np.exp(-t * (200 if k < 3 else 25))
        i = int(off * SR); out[i:i + len(n)] += n
    return bp(out, 900, 6000) * 1.6
def hat(open_=False):
    t = T(0.22 if open_ else 0.05); n = rng.uniform(-1, 1, len(t))
    return hp(n, 8000, 4) * np.exp(-t * (14 if open_ else 80))
def bass(m, d):  # plucky funk bass
    t = T(d); f = hz(m)
    s = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * f * t)
    return lp(s * np.exp(-t * 7) * np.minimum(1, t / 0.003), 900)
def stab(notes, d=0.22):  # brassy chord stab
    t = T(d); s = np.zeros(len(t))
    for m in notes:
        for det in (-0.08, 0.08):
            ph = 2 * np.pi * hz(m + det) * t
            s += (2 * ((ph / (2 * np.pi)) % 1) - 1)  # saw
    env = np.minimum(1, t / 0.01) * np.exp(-t * 9)
    return lp(s * env / len(notes), 3500)
def chaching():  # trademark: register drawer "cha" + bell "ching" + coin shimmer
    out = np.zeros(int(SR * 1.4))
    t = T(0.12); cha = bp(rng.uniform(-1, 1, len(t)), 1500, 7000) * np.exp(-t * 35)
    out[:len(cha)] += cha * 0.9
    t2 = T(1.2); bell = np.zeros(len(t2))
    for f, a, dk in ((2093, 1, 3.2), (2637, .7, 3.6), (3136, .55, 4.2), (4186, .35, 5.5), (5274, .2, 7)):
        bell += a * np.sin(2 * np.pi * f * t2) * np.exp(-t2 * dk)
    i = int(0.11 * SR); out[i:i + len(bell)] += bell * 0.55 * np.minimum(1, t2 / 0.002)
    for k in range(10):  # coins
        tt = T(0.08); c = np.sin(2 * np.pi * rng.uniform(5000, 8000) * tt) * np.exp(-tt * 60)
        j = int((0.16 + k * 0.035 + rng.uniform(0, .01)) * SR); out[j:j + len(c)] += c * 0.12
    return out
def render(seconds):
    N = int(SR * (seconds + 2)); dr = np.zeros(N); mu = np.zeros(N); ba = np.zeros(N); fx = np.zeros(N)
    def add(tr, s, at, g):
        i = int(at * SR); j = min(N, i + len(s))
        if 0 <= i < N: tr[i:j] += s[:j - i] * g
    # i - vi - IV - V in F major, funky
    prog = [(41, [65, 69, 72]), (38, [62, 65, 69]), (46, [65, 70, 74]), (48, [67, 72, 76])]
    bass_rhythm = [(0, 0), (0.75, 12), (1.5, 0), (2.5, 7), (3.0, 12), (3.5, 10)]
    hook = [(77, 0), (81, 0.5), (84, 1.0), (82, 1.75), (81, 2.25), (77, 2.75)]  # brass hook
    add(fx, chaching(), 0.0, 0.8)
    start = BEAT * 2  # groove enters after the sting
    nb = int(np.ceil((seconds - start) / BAR))
    for b in range(nb):
        t0 = start + b * BAR; root, ch = prog[b % 4]
        last = t0 + BAR > seconds - 1.5
        for i in range(4): add(dr, kick(), t0 + i * BEAT, 0.85)
        add(dr, clap(), t0 + BEAT, 0.5); add(dr, clap(), t0 + 3 * BEAT, 0.5)
        for i in range(8):
            add(dr, hat(open_=(i % 2 == 1)), t0 + i * BEAT / 2, 0.22 if i % 2 else 0.16)
        for bt, iv in bass_rhythm: add(ba, bass(root + iv, BEAT * 0.45), t0 + bt * BEAT, 0.55)
        for bt in (0.5, 1.5, 2.75):
            add(mu, stab([n + 12 for n in ch]), t0 + bt * BEAT, 0.18)
        if b % 2 == 1:
            for m, bt in hook: add(mu, stab([m], 0.28), t0 + bt * BEAT, 0.22)
        if last: break
    add(fx, chaching(), seconds - 1.45, 0.75)
    mix = dr * 1.0 + mu * 0.9 + ba * 0.9 + fx
    mix = np.tanh(mix * 1.2)[: int(SR * seconds)]
    f = int(SR * 0.4); mix[-f:] *= np.linspace(1, 0, f)
    d = int(SR * 0.011); side = np.concatenate([np.zeros(d), (mu + fx * 0.4)[: len(mix) - d]])
    side = side / (np.max(np.abs(side)) + 1e-9) * 0.07
    st = np.stack([mix + side, mix - side], 1); st /= np.max(np.abs(st)) * 1.03
    return (st * 32767).astype(np.int16)
if __name__ == "__main__":
    out, secs = sys.argv[1], float(sys.argv[2])
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(render(secs).tobytes())
    print("wrote", out)
