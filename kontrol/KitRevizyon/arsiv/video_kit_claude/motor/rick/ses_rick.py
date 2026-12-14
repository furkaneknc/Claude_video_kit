# Rick tarzı miks: meraklı pizzicato müzik → ATS'de gerilim → skor → final; çekim bazlı efektler; (varsa) anlatıcı + reklam sesi
# Kullanım: python3 ses_rick.py <zaman.json> <out.wav> [vo.wav|-] [reklam.wav]
import numpy as np, wave, sys, json
Z = json.load(open(sys.argv[1])); OUT = sys.argv[2]; VO = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None; AD = sys.argv[4] if len(sys.argv) > 4 else None
SR = 48000; DUR = Z['dur']; N = int(SR * DUR); t = np.arange(N) / SR; TAD = Z['tad']; OFF = 0.25
SH = {s[0]: (s[1], s[2]) for s in Z['shots']}; rng = np.random.default_rng(7)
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
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a=0.005, d=8.0): tt = np.arange(n) / SR; return np.minimum(1, tt / a) * np.exp(-tt * d)
def pizz(f, d=0.28):
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * k * tt) * w for k, w in ((1, 1), (2, .5), (3, .25), (4, .12))); return x * env(n, 0.002, 16)
def bass(f, d=0.4):
    n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * env(n, 0.004, 6)
def bell(f, d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt)) * env(n, 0.002, 4)
def pad(f, d):
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * m * tt + m) for m in (1, 1.004, 0.996, 2.002)) / 4; return x * np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.4))
mus = np.zeros(N)
def put(x, at, g):
    i = int(at * SR)
    if i >= N: return
    j = min(N, i + len(x)); mus[i:j] += x[:j - i] * g
T_EYE = SH.get('eye', (TAD * 0.55, 0))[0]; T_SC = SH.get('score', (TAD * 0.7, 0))[0]; T_S2 = SH.get('score2', (TAD * 0.75, 0))[0]; T_FIN = SH.get('final', (TAD - 4, 0))[0]
# 1) meraklı bölüm: Cm, 112 bpm, pizzicato + bas
b8 = 60 / 112 / 2; prog = [[48, 51, 55], [44, 48, 51], [46, 50, 53], [43, 47, 50]]   # Cm Ab Bb G
mel = [72, 75, 74, 72, 70, 72, 67, 0, 68, 72, 70, 68, 67, 0, 70, 74]
k = 0; x = 0.0
while x < T_EYE - 0.1:
    ch = prog[(k // 8) % 4]
    put(pizz(m2f(ch[k % 3] + 12)), x, 0.12)
    if k % 4 == 0: put(bass(m2f(ch[0] - 12)), x, 0.35)
    m = mel[k % 16]
    if m and k % 2 == 0: put(pizz(m2f(m), 0.35), x, 0.10)
    k += 1; x += b8
# 2) ATS gerilimi: düşük nabız + tik tak + yükselen pad
x = T_EYE
while x < T_SC - 0.05:
    put(bass(m2f(36), 0.3), x, 0.45); put(pizz(m2f(60 + (7 if int((x - T_EYE) / b8) % 4 == 3 else 0)), 0.15), x + b8, 0.07); x += b8 * 2
put(pad(m2f(48), T_SC - T_EYE) + pad(m2f(55), T_SC - T_EYE) * 0.6 + pad(m2f(51), T_SC - T_EYE) * 0.6, T_EYE, 0.12)
# 3) skor: düşük akor (Kaan) → majör (Deniz)
put(pad(m2f(37), T_S2 - T_SC) + pad(m2f(43), T_S2 - T_SC), T_SC, 0.14)
for i, f in enumerate([60, 64, 67, 72]): put(bell(m2f(f + 12)), T_S2 + 1.25 + i * 0.08, 0.10)
x = T_S2
while x < T_FIN - 0.05:
    ch = [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]][int((x - T_S2) / (b8 * 8)) % 4]
    put(pizz(m2f(ch[int((x - T_S2) / b8) % 3] + 12)), x, 0.11)
    if int((x - T_S2) / b8) % 4 == 0: put(bass(m2f(ch[0] - 12)), x, 0.3)
    x += b8
# 4) final: alçak drone; 5) reklam: yumuşak majör yatak
put(pad(m2f(36), TAD - T_FIN) + pad(m2f(43), TAD - T_FIN) * 0.5, T_FIN, 0.16)
x = TAD
while x < DUR:
    for f in (60, 64, 67): put(bell(m2f(f), 1.6), x, 0.05)
    x += b8 * 4
menv = np.interp(t, [0, 0.3, TAD - 0.6, TAD, DUR - 0.5, DUR], [0.7, 1, 1, 0.7, 0.7, 0])
# --- anlatıcı ---
vs = np.zeros(N)
if VO:
    vo = readwav(VO); vo = vo / (np.abs(vo).max() + 1e-9) * 0.9; i0 = int(OFF * SR); vs[i0:i0 + len(vo)] = vo[:N - i0]
    win = int(0.25 * SR); cs = np.concatenate([[0], np.cumsum(np.abs(vs))]); idx = np.arange(N); a_ = np.clip(idx - win // 2, 0, N); b_ = np.clip(idx + win // 2, 0, N); ev = np.clip((cs[b_] - cs[a_]) / win / 0.06, 0, 1)
    menv = menv * (1 - 0.55 * ev)
if AD:
    ad = readwav(AD); ad = ad / (np.abs(ad).max() + 1e-9) * 0.9; add(ad, TAD + 0.35, 1.0)
L += mus * menv * 0.6; R += np.roll(mus, 240) * menv * 0.6
L += vs; R += vs
# --- efektler ---
def noise(n, k=6): return lp(rng.standard_normal(n), k)
def whoosh(d=0.35): n = int(d * SR); return noise(n, 12) * np.sin(np.pi * np.arange(n) / n) ** 2 * 1.3
def click(f=2200, d=0.03): n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + noise(n, 2) * 0.6) * np.exp(-tt * 180)
def key(): return click(1500 + rng.random() * 900, 0.04) * 0.8
def pop(f=600): n = int(0.12 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(f + 900 * np.exp(-tt * 40)) / SR) * np.exp(-tt * 30)
def boom(d=1.4): n = int(d * SR); tt = np.arange(n) / SR; f = 60 * np.exp(-tt * 3) + 30; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3) + noise(n, 4) * np.exp(-tt * 25) * 0.4
def buzz(d=0.55): n = int(d * SR); tt = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 110 * tt)) * 0.5 * np.minimum(1, (d - tt) / 0.05)
def chime(): return sum(bell(m2f(f), 0.9) for f in (84, 88, 91)) / 2
def sweep(d, f0, f1): n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * tt / d; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) * 0.5
def hum(d): n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 60 * tt) + 0.5 * np.sin(2 * np.pi * 120 * tt)) * 0.3 * np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 0.3))
def glitch(d=0.12): n = int(d * SR); return np.sign(noise(n, 1)) * 0.4 * (np.arange(n) % 400 < 200)
def tickt(): n = int(0.03 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 200)
for i, (sid, a, b) in enumerate(Z['shots']):
    if i: add(whoosh(), a - 0.25, 0.14, (-1) ** i * 0.4)
    known = ('hook','tower','kaan','fancy','plain','friends','phone','chips','send','eye','scan','parse','score','score2','list','bottom','final')
    if sid not in known:
        add(pop(500 + (i % 5) * 120), a + 0.35, 0.2, (-1) ** i * 0.3)
        if 'call' in sid:
            for k in range(6): add(bell(m2f(88), 0.25), a + 0.5 + k * 0.18, 0.15)
        if 'send' in sid: add(click(1800, 0.05), a + 0.75, 0.6); add(whoosh(0.8), a + 1.0, 0.25)
        if 'anchor' in sid: add(boom(1.4), a + 0.75, 0.6)
        if 'offerE' in sid or 'one' in sid: add(chime(), a + 0.8, 0.3)
        if 'offerB' in sid: add(buzz(), a + 1.3, 0.2)
    if sid == 'hook':
        for k in range(10): add(key(), a + 0.35 + k * 0.11 * (1 + 0.3 * rng.random()), 0.35, rng.uniform(-.3, .3))
        add(pop(900), a + 0.35, 0.25); add(pop(1100), a + 0.5, 0.25); add(pop(1000), a + 1.0, 0.25)
        for k in range(14): add(key(), a + 1.7 + k * 0.13, 0.25, 0.2)
    if sid == 'tower': add(sweep(2.5, 200, 500), a + 0.2, 0.12); add(bell(m2f(79)), a + 1.2, 0.12)
    if sid == 'kaan':
        for d in range(3): add(bell(m2f(84 - d * 2), 0.6), a + (b - a) * d / 3 + 0.05, 0.12)
        for k in range(16): add(key(), a + k * (b - a) / 16, 0.2)
    if sid == 'fancy':
        for k in range(8): add(pop(500 + k * 90), a + 0.1 + k * 0.28, 0.22, rng.uniform(-.4, .4))
    if sid == 'plain': add(click(900, 0.05), a + 1.25, 0.4)
    if sid == 'friends':
        for k in range(10): add(pop(300 + rng.random() * 200) * 0.6, a + 0.2 + k * 0.22, 0.18, rng.uniform(-.5, .5))
        add(sweep(0.6, 400, 1200), a + 1.3, 0.12)
    if sid == 'phone':
        for k in range(14): add(pop(1200 + rng.random() * 600), a + 0.1 + k * (b - a) / 15, 0.15, rng.uniform(-.5, .5))
    if sid == 'chips':
        for k in range(5): add(whoosh(0.25), a + 0.6 + k * 0.32, 0.1); add(pop(800 + k * 100), a + 1.1 + k * 0.32, 0.2)
    if sid == 'send': add(click(1800, 0.05), a + 0.75, 0.6); add(click(1600, 0.05), a + 0.8, 0.6); add(whoosh(0.8), a + 1.0, 0.25)
    if sid == 'eye': add(hum(b - a), a, 0.35); add(sweep(0.5, 150, 900), a + (Z['caps'][[c[2] for c in Z['caps']].index('eye')][0] - a) + 1.1, 0.3); add(boom(), a + 1.9, 0.3)
    if sid == 'scan': add(sweep(b - a - 0.4, 300, 1400), a + 0.15, 0.12); add(hum(b - a), a, 0.2); [add(pop(400), a + x_, 0.3) for x_ in (0.4, 0.9, 1.3)]
    if sid == 'parse':
        for k in range(8): add(glitch(), a + 0.3 + k * 0.33, 0.2, rng.uniform(-.5, .5))
        for k in range(30): add(tickt(), a + 0.7 + k * 0.07, 0.12)
    if sid == 'score': add(sweep(0.9, 200, 260), a + 0.2, 0.15); add(buzz(), a + 1.3, 0.25)
    if sid == 'score2': add(sweep(1.0, 300, 1200), a + 0.2, 0.15); add(chime(), a + 1.3, 0.3)
    if sid == 'list': add(click(1400, 0.04), a + 1.2, 0.4); add(click(1400, 0.04), a + 1.35, 0.4)
    if sid == 'bottom': add(noise(int(1.3 * SR), 3) * np.linspace(0.5, 1, int(1.3 * SR)), a, 0.08); add(boom(1.0), a + 1.3, 0.5)
    if sid == 'final': add(boom(1.6), a + 0.35, 0.45); add(click(300, 0.08), b - 0.4, 0.5)
mx = np.stack([L, R], 1); mx = mx / (np.abs(mx).max() + 1e-9) * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx * 32767).astype(np.int16).tobytes())
print('ok', OUT, DUR)
