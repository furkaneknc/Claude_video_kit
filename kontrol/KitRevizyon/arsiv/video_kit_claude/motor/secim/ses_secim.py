# "Sen Seç" miks: gerilim müziği + kesme efektleri + ortam (yağmur, kalp, saat) + (varsa) anlatıcı + reklam sesi
# Kullanım: python3 ses_secim.py <zaman.json> <out.wav> [vo.wav] [reklam.wav]
import numpy as np, wave, sys, json
Z = json.load(open(sys.argv[1])); OUT = sys.argv[2]; VO = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None; AD = sys.argv[4] if len(sys.argv) > 4 else None
SR = 48000; DUR = Z['dur']; N = int(SR * DUR); t = np.arange(N) / SR; TAD = Z['tad']; OFF = 0.25
caps = Z['caps']; rng = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)
def add(x, at, g=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x)); L[i:j] += x[:j - i] * g * (1 - pan); R[i:j] += x[:j - i] * g * (1 + pan)
def lp(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def readwav(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; ch = w.getnchannels(); sr = w.getframerate()
    if ch == 2: a = a.reshape(-1, 2).mean(1)
    if sr != SR: a = np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
    return a
# --- müzik ---
bpm = 96; b16 = 60 / bpm / 4; mus = np.zeros(N)
root = 38  # D
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
prog = [0, 0, -2, -4]   # Dm Dm C Bb (gerilim)
drone = (np.sin(2 * np.pi * m2f(root) * t) + 0.5 * np.sin(2 * np.pi * m2f(root + 7) * t) + 0.3 * np.sin(2 * np.pi * m2f(root - 12) * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t))
mus += drone * 0.18
def pluck(f, d=0.22):
    n = int(d * SR); tt = np.arange(n) / SR; saw = 2 * ((f * tt) % 1) - 1; return lp(saw, 18) * np.exp(-tt * 14)
def piano(f, d=2.5):
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * k * tt) * w * np.exp(-tt * (1.5 + k)) for k, w in ((1, 1), (2, .4), (3, .2), (4, .1))); return x * np.minimum(1, tt / 0.005)
bar = b16 * 16; nb = int(DUR / bar) + 1
for b in range(nb):
    st = b * bar; ch = root + prog[b % 4]
    if st > TAD - 0.2: break
    for k in range(16):
        if k % 4 == 3 and b % 2: continue
        x = pluck(m2f(ch + (12 if k % 8 == 6 else 0))); i = int((st + k * b16) * SR)
        if i < N: j = min(N, i + len(x)); mus[i:j] += x[:j - i] * 0.16
    for k, n_ in enumerate([62, 65, 69, 67] if b % 2 == 0 else [62, 65, 64, 60]):
        if (b + k) % 3 == 0:
            x = piano(m2f(n_ + prog[b % 4])); i = int((st + k * bar / 4) * SR)
            if i < N: j = min(N, i + len(x)); mus[i:j] += x[:j - i] * 0.09
# yumuşak reklam yatağı (majör)
for b in range(int(TAD / (bar / 2)), int(DUR / (bar / 2)) + 1):
    st = b * bar / 2
    for f in (m2f(62), m2f(66), m2f(69)):
        x = piano(f, 2.0); i = int(st * SR)
        if i < N: j = min(N, i + len(x)); mus[i:j] += x[:j - i] * 0.06
menv = np.interp(t, [0, 0.3, TAD - 1.6, TAD - 0.3, TAD, DUR - 0.5, DUR], [0.6, 1, 1, 1.25, 0.55, 0.55, 0])
# --- anlatıcı ---
vs = np.zeros(N)
if VO:
    vo = readwav(VO); vo = vo / (np.abs(vo).max() + 1e-9) * 0.9; i0 = int(OFF * SR); vs[i0:i0 + len(vo)] = vo[:N - i0]
    win = int(0.25 * SR); cs = np.concatenate([[0], np.cumsum(np.abs(vs))]); idx = np.arange(N); a_ = np.clip(idx - win // 2, 0, N); b_ = np.clip(idx + win // 2, 0, N); ev = np.clip((cs[b_] - cs[a_]) / win / 0.06, 0, 1)
    menv = menv * (1 - 0.6 * ev)
if AD:
    ad = readwav(AD); ad = ad / (np.abs(ad).max() + 1e-9) * 0.9; add(ad, TAD + 0.35, 1.0)
L += mus * menv * 0.55; R += np.roll(mus, 300) * menv * 0.55
L += vs; R += vs
# --- efektler ---
def whoosh(d=0.45):
    n = int(d * SR); x = lp(rng.standard_normal(n), 14); return x * np.sin(np.pi * np.arange(n) / n) ** 2 * 1.4
def boom(d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR; f = 70 * np.exp(-tt * 3) + 32; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2) + lp(rng.standard_normal(n), 4) * np.exp(-tt * 30) * 0.4
def heart():
    n = int(0.18 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * (55 * np.exp(-tt * 10) + 40) * tt) * np.exp(-tt * 22)
def tick():
    n = int(0.04 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 150) * 0.6
def riser(d):
    n = int(d * SR); tt = np.arange(n) / SR; x = lp(rng.standard_normal(n), 6) * (tt / d) ** 2; return x + np.sin(2 * np.pi * np.cumsum(200 + 900 * (tt / d) ** 2) / SR) * (tt / d) ** 2 * 0.3
def ding():
    n = int(0.6 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 1320 * tt) + 0.5 * np.sin(2 * np.pi * 1980 * tt)) * np.exp(-tt * 7)
add(boom(), 0.0, 0.5)
add(ding(), 0.3 + OFF, 0.25, 0.3); add(ding(), 0.75 + OFF, 0.25, -0.3)   # bildirimler
prev = None; starts = {}
for i, (a, b, sh) in enumerate(caps):
    if sh != prev:
        starts[sh] = a
        if i: add(whoosh(), a - 0.32, 0.16, (-1) ** i * 0.4)
        if sh in ('brut', 'deneme', 'vote', 'split'): add(boom(0.9), a - 0.05, 0.35)
    prev = sh
ends = {}
for a, b, sh in caps: ends[sh] = b
def span(sh): return starts.get(sh, 0), ends.get(sh, 0) + 0.5
# yağmur (oda)
a, b = span('s02')
if b > a:
    n = int((b - a) * SR); x = lp(rng.standard_normal(n), 3) * 0.12 * np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.3 * SR)); add(x, a - 0.1, 0.5, 0.2)
# kalp atışı + saat (final)
a, b = starts.get('s08', TAD - 6), starts.get('vote', TAD - 2)
k = a
while k < b: add(heart(), k, 0.55); add(heart(), k + 0.22, 0.4); k += 60 / 66
k = a
while k < b: add(tick(), k, 0.25, 0.5); k += 0.5
add(riser(b - a), a, 0.12)
add(whoosh(0.7), TAD - 0.25, 0.22)
mx = np.stack([L, R], 1); mx = mx / (np.abs(mx).max() + 1e-9) * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx * 32767).astype(np.int16).tobytes())
print('ok', OUT, DUR)
