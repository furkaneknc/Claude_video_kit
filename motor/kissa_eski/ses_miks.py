import numpy as np, wave
SR = 48000; DUR = 54.0; N = int(SR * DUR); t = np.arange(N) / SR
rng = np.random.default_rng(571)
L = np.zeros(N); R = np.zeros(N)
def lp(x, k):
    def ma(v):
        c = np.cumsum(np.concatenate([np.zeros(1), np.pad(v, (k // 2, k - k // 2 - 1), mode='edge')])); return (c[k:] - c[:-k]) / k
    return ma(ma(x))
def env(pts): xs, ys = zip(*pts); return np.interp(t, xs, ys)
def add(sig, at, g=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if i >= N: return
    L[i:j] += sig[:j - i] * g * (1 - pan); R[i:j] += sig[:j - i] * g * (1 + pan)
def boom(dur=1.6, f0=100, f1=38, click=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-tt * 16)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3) + lp(rng.standard_normal(n), 6) * np.exp(-tt * 50) * 1.5 * click) * 0.9
def whoosh(dur=1.0, k=10):
    n = int(dur * SR); tt = np.arange(n) / SR; return lp(rng.standard_normal(n), k) * np.sin(np.pi * tt / dur) ** 2 * 1.3
def clank(dur=2.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) * a for f, d, a in [(331, 3, .5), (547, 4, .4), (901, 5, .3), (1333, 7, .25), (2011, 9, .15), (2790, 12, .1)])
    return (s + lp(rng.standard_normal(n), 3) * np.exp(-tt * 30)) * 0.7
def ting(f=2400, dur=0.5):
    n = int(dur * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 2.7 * tt)) * np.exp(-tt * 9) * 0.35
def shimmer(dur=2.0, base=880):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * base * m * tt + m) for m in (1, 1.5, 2, 3)) / 4
    return s * np.sin(np.pi * tt / dur) ** 2 * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * tt)) * 0.25
def crack(dur=0.25):
    n = int(dur * SR); tt = np.arange(n) / SR; return lp(rng.standard_normal(n), 2) * np.exp(-tt * 40) * 1.2
def tone(f, a=1): return a * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t + 1))
def trumpet(dur=1.4, f0=420):
    n = int(dur * SR); tt = np.arange(n) / SR
    f = f0 * (1 + 0.25 * np.sin(np.pi * tt / dur)) + 12 * np.sin(2 * np.pi * 7 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 9))
    e = np.minimum(1, tt / 0.08) * np.exp(-np.maximum(0, tt - dur * 0.6) * 5)
    return (saw * 0.5 + lp(rng.standard_normal(n), 3) * 0.4) * e * 0.6
def thunder(dur=3.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 400) * 30 + lp(rng.standard_normal(n), 60) * 4
    return x * np.exp(-tt * 1.2) * np.minimum(1, tt / 0.05)
def flutter(dur=3.0, rate=22):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 8) * (0.5 + 0.5 * np.sin(2 * np.pi * rate * tt + 3 * np.sin(2 * np.pi * 1.3 * tt))) ** 2
    return x * np.sin(np.pi * tt / dur) ** 0.7 * 2.2
def chirp(dur=0.18, f0=3200):
    n = int(dur * SR); tt = np.arange(n) / SR; f = f0 + 1500 * np.sin(np.pi * tt / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / dur) * 0.3
def whistle(dur=0.7):
    n = int(dur * SR); tt = np.arange(n) / SR; f = 1800 - 1100 * tt / dur
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 + lp(rng.standard_normal(n), 4) * 0.5) * (tt / dur) ** 2 * 0.6
def rustle(dur=2.5):
    n = int(dur * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n) - lp(rng.standard_normal(n), 30)
    return x * (0.4 + 0.6 * lp(np.abs(rng.standard_normal(n)), 900)) * np.sin(np.pi * tt / dur) * 0.5
# --- ortam ---
wind = lp(rng.standard_normal(N), 50) * 6 * np.clip(lp(rng.standard_normal(N), 40000) * 40 + 0.7, 0.2, 1.6)
we = env([(0, .4), (13.8, .4), (14.0, .05), (24.5, .05), (24.8, .35), (30.7, .35), (31.5, .8), (42, .8), (43.8, .4), (44.1, .08), (54, .05)])
L += wind * we; R += np.roll(wind, 1100) * we
cr = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t)) * 0.05
ce = env([(0, 0), (44.0, 0), (44.6, 1), (54, 1)]); L += cr * ce; R += np.roll(cr, 3000) * ce
dr = tone(55, 1) + tone(82.4, .55) + tone(55.4, .6)
de = env([(0, .05), (13.8, .06), (24.6, .06), (30.7, .09), (43.8, .08), (44.2, .05), (54, .06)]); L += dr * de; R += dr * de
br = tone(110, 1) + tone(138.6, .6) + tone(164.8, .6) + tone(220, .35)
be = env([(0, 0), (22.8, 0), (23.4, .05), (24.5, .04), (24.7, 0), (46.5, 0), (48.0, .07), (54, .05)]); L += br * be; R += br * be
# --- olaylar ---
for k in range(17): add(boom(0.6, 90, 45, .3), 0.1 + k * 0.8, 0.28 if k % 2 == 0 else 0.18)
for k in range(4): add(boom(0.6, 90, 45, .3), 24.8 + k * 0.8, 0.25 if k % 2 == 0 else 0.16)
add(trumpet(1.5, 380), 2.7, .55); add(trumpet(1.8, 340), 11.1, .7)
add(whoosh(0.7), 5.55, .3); add(whoosh(0.7), 9.25, .3); add(boom(1.6, 100, 38, .4), 11.0, .5)
add(whoosh(0.8), 13.65, .3); add(whoosh(0.7), 18.8, .25); add(boom(1.3, 80, 40, .3), 19.0, .35)
add(shimmer(2.6, 660), 22.9, .6); add(whoosh(0.8), 24.4, .3)
add(boom(2.0, 70, 30, .6), 28.2, .9); add(trumpet(1.6, 260), 29.0, .5)
add(thunder(3.8), 30.9, .9); add(thunder(3.0), 36.0, .5)
add(flutter(4.0, 18), 32.6, .45); add(flutter(4.3, 26), 35.0, .8)
for i in range(14): add(chirp(0.16, 2800 + (i % 4) * 400), 35.2 + i * 0.27, .35, (i % 3 - 1) * .5)
r2 = np.random.default_rng(9)
for i in range(16):
    at = 39.3 + r2.random() * 2.6; add(whistle(0.6), at, .35, r2.random() - .5); add(boom(0.9, 110, 45, .8), at + 0.6, .35, r2.random() - .5)
add(rustle(3.0), 41.8, .6)
add(whoosh(0.9), 43.7, .3); add(shimmer(3.2, 550), 44.3, .45); add(shimmer(3.5, 880), 47.1, .55); add(boom(2.0, 90, 34, .3), 47.1, .45)
add(boom(1.6, 100, 36, .5), 51.3, .6)
# --- anlatıcı ---
with wave.open('vo48.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
V = np.zeros(N); OFF = 0.2; i = int(OFF * SR); V[i:i + len(vo)] = vo[:N - i]
V = V / np.max(np.abs(V)) * 0.89
e = lp(np.abs(V), 2400); duck = lp(1 - 0.65 * np.clip(e / 0.04, 0, 1), 4800)
amb = np.stack([L, R], 1); amb /= np.max(np.abs(amb)) / 0.9; amb = np.tanh(amb * 1.15) / np.tanh(1.15)
amb *= 0.55 * duck[:, None]
st = amb + V[:, None]; st /= max(1.0, np.max(np.abs(st)) / 0.95)
st *= np.clip((DUR - t) / 0.8, 0, 1)[:, None]
with wave.open('final_mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32000).astype(np.int16).tobytes())
print('ok')
