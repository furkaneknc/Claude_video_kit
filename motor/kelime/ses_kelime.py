# "Kelimeyle Çözüldü" ses miksi: bölüme özel skor + çekim bazlı yoğun efekt (~6+/10 sn) + (varsa) anlatıcı ve reklam sesi
# Kullanım: python3 ses_kelime.py <ep> <zaman.json> <out.wav> [vo.wav|-] [reklam.wav]
import numpy as np, wave, sys, json
EP = int(sys.argv[1]); Z = json.load(open(sys.argv[2])); OUT = sys.argv[3]
VO = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] != '-' else None; AD = sys.argv[5] if len(sys.argv) > 5 else None
SR = 48000; DUR = Z['dur']; N = int(SR * DUR); t = np.arange(N) / SR; TAD = Z['tad']; OFF = 0.25
SH = {}; [SH.setdefault(s[0], (s[1], s[2])) for s in Z['shots']]
CAPS = Z['caps']; rng = np.random.default_rng(EP)
L = np.zeros(N); R = np.zeros(N); mus = np.zeros(N)
def add(x, at, g=1.0, pan=0.0, buf=None):
    i = int(at * SR)
    if i >= N or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x))
    if buf is not None: buf[i:j] += x[:j - i] * g; return
    L[i:j] += x[:j - i] * g * (1 - pan); R[i:j] += x[:j - i] * g * (1 + pan)
put = lambda x, at, g: add(x, at, g, buf=mus)
def lp(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def readwav(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; ch = w.getnchannels(); sr = w.getframerate()
    if ch == 2: a = a.reshape(-1, 2).mean(1)
    if sr != SR: a = np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
    return a
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a=0.005, d=8.0): tt = np.arange(n) / SR; return np.minimum(1, tt / a) * np.exp(-tt * d)
def tone(f, d, h=((1, 1), (2, .4), (3, .15)), a=0.004, dec=6): n = int(d * SR); tt = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * k * tt) * w for k, w in h) * env(n, a, dec)
def pad(f, d):
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * m * tt + m) for m in (1, 1.005, 0.995, 2.003, 1.5)) / 5; return x * np.minimum(1, np.minimum(tt / 0.6, (d - tt) / 0.5))
def noise(n, k=6): return lp(rng.standard_normal(n), k)
def whoosh(d=0.35): n = int(d * SR); return noise(n, 12) * np.sin(np.pi * np.arange(n) / n) ** 2 * 1.3
def click(f=2200, d=0.03): n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + noise(n, 2) * 0.6) * np.exp(-tt * 180)
def pop(f=600): n = int(0.12 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(f + 900 * np.exp(-tt * 40)) / SR) * np.exp(-tt * 30)
def boom(d=1.4): n = int(d * SR); tt = np.arange(n) / SR; f = 60 * np.exp(-tt * 3) + 30; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3) + noise(n, 4) * np.exp(-tt * 25) * 0.4
def thud(): n = int(0.25 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(90 * np.exp(-tt * 8) + 50) / SR) * np.exp(-tt * 18) + noise(n, 3) * np.exp(-tt * 60) * 0.5
def mixs(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o
def knock(): return mixs(thud() * 0.9, click(700, 0.04) * 0.4)
def snare(): n = int(0.18 * SR); tt = np.arange(n) / SR; return noise(n, 2) * np.exp(-tt * 28) * 0.7 + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 40) * 0.5
def tick(): n = int(0.03 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 3000 * tt) * np.exp(-tt * 220)
def shutter(): return mixs(click(3000, 0.02) * 0.8, np.concatenate([np.zeros(int(0.05 * SR)), click(2200, 0.03) * 0.6]))
def heart(): return np.concatenate([thud(), np.zeros(int(0.12 * SR)), thud() * 0.7])
def riser(d, f0=150, f1=900): n = int(d * SR); tt = np.arange(n) / SR; f = f0 * (f1 / f0) ** (tt / d); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + noise(n, 6) * 0.3) * (tt / d) ** 2
def bell(f, d=1.2): return tone(f, d, ((1, 1), (2.76, .4), (5.4, .1)), 0.002, 4)
def scribble(d): n = int(d * SR); x = noise(n, 3) * (0.5 + 0.5 * np.abs(np.sin(np.arange(n) / SR * 2 * np.pi * 7))); return x * 0.35
def train(d): n = int(d * SR); tt = np.arange(n) / SR; ch = (np.sin(2 * np.pi * 2.2 * tt) > 0.95) * 1.0; return noise(n, 30) * 0.4 + lp(ch * noise(n, 1), 200) * 6
def chord(ms, d, g=1.0): return sum(pad(m2f(m), d) for m in ms) / len(ms) * g
shot = lambda k: SH.get(k, (None, None))[0]
cap_t = lambda sid, j=0: [c[0] for c in CAPS if c[2] == sid][j]

# ---------------- skor ----------------
if EP == 45:   # D-Day: Re minör gerilim, askerî trampet + saat; yorum anında kalp; ortaya çıkışta yükselen; finalde patlama + çözülme
    T_ASK, T_40, T_FIN = shot('ask'), shot('forty'), shot('final'); bpm = 104; b = 60 / bpm
    x = 0.0; k = 0
    while x < T_ASK - 0.05:   # trampet + bas nabız + pizz ostinato
        put(snare() * (1 if k % 4 == 0 else 0.45), x, 0.25 if k % 2 == 0 else 0.12)
        if k % 2 == 0: put(tone(m2f(38), 0.4, dec=7), x, 0.45)
        put(tone(m2f([62, 65, 69, 65, 62, 65, 70, 69][k % 8]), 0.22, dec=14), x + b / 2, 0.08)
        k += 1; x += b / 2 if k % 2 else b / 2
    for a_, d_, ms in ((0, T_ASK, (50, 57, 62)),): put(chord(ms, d_), a_, 0.15)
    x = T_ASK
    while x < T_40 - 0.1: put(heart(), x, 0.5); [put(tick(), x + j * 0.5, 0.25) for j in range(2)]; x += 1.0
    put(riser(T_40 - T_ASK, 120, 500), T_ASK, 0.12)
    put(chord((53, 57, 60, 65), T_FIN - T_40), T_40, 0.18)
    x = T_40
    while x < T_FIN - 0.05: put(tone(m2f([65, 69, 72, 77][int((x - T_40) / b) % 4]), 0.3, dec=10), x, 0.09); x += b / 2
    put(riser(T_FIN - T_40, 200, 1200), T_40, 0.1)
    put(boom(2.0), T_FIN + 0.05, 0.6); put(chord((50, 57, 62, 65), TAD - T_FIN + 0.5), T_FIN, 0.22)
if EP != 45:   # genel skor: merak ostinatosu → yorum anında kalp + saat → ortaya çıkışta yükselen → finalde patlama + çözülme
    ROOT = {46: 40, 47: 43, 48: 45, 49: 38, 50: 41, 51: 46, 52: 43, 53: 39, 54: 37}.get(EP, 40); bpm = {46: 98, 47: 112, 48: 108, 49: 92, 50: 96, 51: 116, 52: 110, 53: 100, 54: 94}.get(EP, 100); b = 60 / bpm
    T_ASK, T_FIN = shot('ask'), shot('final'); T_REV = next((s_[1] for s_ in Z['shots'] if s_[1] > T_ASK + 0.5 and s_[0] != 'ask'), T_ASK + 3)
    mel = [0, 3, 7, 3, 0, 3, 8, 7, 0, 3, 7, 10, 8, 7, 3, 2]; x = 0.0; k = 0
    while x < T_ASK - 0.05:
        if k % 4 == 0: put(tone(m2f(ROOT), 0.45, dec=6), x, 0.45)
        if EP in (46, 47) and k % 2 == 0: put(snare() * (1 if k % 8 == 4 else 0.4), x, 0.12)
        if EP in (48, 51, 52) and k % 2 == 1: put(click(4000, 0.02), x, 0.12)
        if EP in (53, 54) and k % 4 == 2: put(snare() * 0.5, x, 0.1)
        put(tone(m2f(ROOT + 24 + mel[k % 16]), 0.22, dec=14), x, 0.08); k += 1; x += b / 2
    put(chord((ROOT + 12, ROOT + 19, ROOT + 24), T_ASK), 0, 0.12)
    x = T_ASK
    while x < T_REV - 0.1: put(heart(), x, 0.5); put(tick(), x + 0.5, 0.25); x += 1.0
    put(riser(T_REV - T_ASK, 120, 500), T_ASK, 0.1)
    put(chord((ROOT + 15, ROOT + 19, ROOT + 22, ROOT + 27), T_FIN - T_REV), T_REV, 0.16); x = T_REV
    while x < T_FIN - 0.05: put(tone(m2f(ROOT + 27 + [0, 4, 7, 12][int((x - T_REV) / b) % 4]), 0.3, dec=10), x, 0.09); x += b / 2
    put(riser(T_FIN - T_REV, 200, 1200), T_REV, 0.08); put(boom(2.0), T_FIN + 0.05, 0.55); put(chord((ROOT + 12, ROOT + 19, ROOT + 24, ROOT + 28), TAD - T_FIN + 0.5), T_FIN, 0.22)
def static(d): n = int(d * SR); return noise(n, 1) * 0.25 * (0.6 + 0.4 * np.sin(np.arange(n) / SR * 2 * np.pi * 3))
def flip(): return mixs(whoosh(0.15) * 0.8, pop(1400) * 0.6)
def stamp(): return mixs(thud() * 1.2, click(500, 0.05) * 0.6)
def typer(d, r=11): out = np.zeros(int(d * SR) + SR // 10); [None for _ in ()]; return out
def keys(a, d, g=0.3, r=10):
    for k in range(int(d * r)): add(click(1500 + rng.random() * 900, 0.04) * 0.8, a + k / r * (1 + 0.2 * rng.random()), g, rng.uniform(-.3, .3))
def ring(a, n=2): [add(bell(m2f(93), 0.12) + 0, a + j * 0.08 + (j // 6) * 0.4, 0.12) for j in range(n * 6)]
def steps(a, d, r=5): [add(thud(), a + k / r, 0.35, (-1) ** k * 0.2) for k in range(int(d * r))]
x = TAD   # reklam yatağı: yumuşak majör
while x < DUR:
    for f in (60, 64, 67): put(bell(m2f(f), 1.6), x, 0.05)
    x += 1.2
menv = np.interp(t, [0, 0.2, TAD - 0.5, TAD, DUR - 0.5, DUR], [0.8, 1, 1, 0.7, 0.7, 0])

# ---------------- efektler (çekim bazlı) ----------------
for i, (sid, a, b) in enumerate(Z['shots']):
    if i: add(whoosh(0.3), a - 0.2, 0.16, (-1) ** i * 0.4); add(thud(), a, 0.18)
    if EP == 78:
        d = b-a
        if sid == 'hook':
            add(boom(.82), a+.01, .45)
            for j in range(3): add(bell(565+j*12,.36),a+.17+.38*j,.17)
        if sid == 'breakfast': add(bell(932,.76),a+.24*d,.22)
        if sid in ('england','garden','pot'):
            for j in range(3):
                add(riser(.116,1350+150*j,2050),a+.24+j*.19,.065,(-1)**j*.55)
            if sid=='england': steps(a+.42,1.65,3)
            if sid=='garden': add(pop(759),a+.34*d,.26)
            if sid=='pot':
                for j in range(5): add(bell(m2f(74+j*2),.49),a+.19*j,.13)
        if sid in ('doubt','twins','fear'):
            add(heart(),a+.27*d,.4)
            if sid=='twins': add(flip(),a+.08,.36)
            if sid=='fear': add(whoosh(.44),a+.1*d,.36)
        if sid=='spain':
            add(knock(),a+.07,.31)
            add(pop(850),cap_t('spain',1)+.03,.26)
        if sid=='oil':
            for j in range(6): add(pop(235+45*j),a+(.31+.08*j)*d,.12)
        if sid=='salt':
            n=int(d*SR)
            add(noise(n,3)*np.sin(np.linspace(0,np.pi,n))**.5,a,.057)
            for j in range(46):
                add(click(1350+rng.random()*1900),a+rng.random()*d,.1,rng.uniform(-.6,.6))
        if sid in ('hint','book'): add(flip(),a+.08,.34)
        if sid=='pan': add(bell(644,.75),a+.34*d,.21)
        if sid in ('ask','reveal'):
            for j in range(7):
                pos=.075+.031*j if sid=='ask' else .172+.079*j
                add(flip(),a+d*pos,.163,(j-3)*.12)
            if sid=='reveal': add(bell(m2f(81),1.07),a+.69*d,.22)
        if sid=='fruit': add(pop(860),cap_t(sid,1),.26)
        if sid=='final':
            q=cap_t(sid,2)
            add(whoosh(.63),q-.39,.39)
            for j in range(3): add(bell(m2f(76+j*4),1.04),q+.09+.16*j,.21)
            add(knock(),q+1.65,.28)
    if EP == 77:
        d = b-a
        if sid in ('hook','city','queue','crowd'):
            for j in range(12):
                add(thud(),a+d*j/12,.095,(-1)**j*.64)
            add(whoosh(.67*d),a+.08,.17)
        if sid == 'museum':
            add(whoosh(.52*d),a+.26*d,.32)
            add(stamp(),a+.58*d,.41)
        if sid == 'time':
            for j in range(16): add(tick(),a+j*d/16,.29,(-1)**j*.28)
            add(bell(720,1),a+.8*d,.26)
        if sid=='press':
            for j in range(3): add(flip(),a+.21*j*d,.51)
        if sid in ('hooks','clue','who'): add(pop(735),a+.14,.32)
        if sid=='iron':
            for j in range(4): add(bell(516+j*117,.42),a+(.23+.132*j)*d,.28)
        if sid=='smile': add(scribble(.39*d),a+.47*d,.22)
        if sid in ('ask','reveal'):
            for j in range(8): add(flip(),a+d*(.09+.031*j if sid=='ask' else .16+.071*j),.17)
            if sid=='reveal': add(bell(920,1.2),a+.68*d,.24)
        if sid=='trunk': add(click(780),a+.1,.41); add(whoosh(.8),a+.25,.2)
        if sid=='final':
            add(whoosh(.74),cap_t(sid,1)-.39,.22)
            for j in range(3): add(bell(m2f(76+j*3),1.2),cap_t(sid,1)+.24+j*.108,.21)
    if EP == 76:
        d = b - a
        if sid in ('hook','exile','bergs','valley','fleet','storm','final'):
            # Dalganın yükselmesi ve geri çekilmesi
            loud = sid == 'storm'
            for j in range(2):
                swash = whoosh(.76*d)
                add(lp(swash, 32), a+j*.34*d, .23 if loud else .065, (-1)**j*.45)
            if loud: add(boom(.86), a+.09, .34)
        if sid in ('hook', 'valley', 'home', 'final'):
            for j,m in enumerate((71, 76, 79)):
                add(bell(m2f(m),1.15),a+.12+j*.21,.115)
        if sid in ('word','name'):
            add(flip(),a+(.05 if sid=='word' else .23)*d,.29)
            add(pop(744),cap_t(sid,1),.23)
        if sid == 'date': add(thud(),a+.13,.35)
        if sid == 'exile': add(stamp(),cap_t(sid,1)+.12,.47)
        if sid in ('west','home','saga'):
            add(scribble(d*.64),a+.11,.2)
            for j in range(4): add(click(1020+50*j),a+d*(.18+.19*j),.16)
        if sid in ('doubt','test','clue'):
            add(pop(650),a+.13,.24); add(pop(956),cap_t(sid,1)+.06,.22)
            if sid=='clue': add(flip(),cap_t(sid,1)+.41,.38)
        if sid in ('ask','reveal'):
            for j in range(8):
                pos = .045+.022*j if sid=='ask' else .07+.07*j
                add(flip(),a+pos*d,.145,(j-3.5)*.1)
            if sid=='ask': add(pop(1140),cap_t(sid,1),.28)
            else: add(bell(m2f(79),1),a+.65*d,.27)
        if sid == 'island':
            for j in range(5): add(click(970+150*j),cap_t(sid,1)-.27+.17*j,.22)
        if sid == 'fleet':
            for j in range(5): add(pop(470+j*92),a+.61*d*(1-(1-(j+1)/5)**(1/3)),.16)
        if sid == 'final': add(stamp(),a+.26*d,.32)
    if EP == 75:
        d = b-a
        if sid == 'hook':
            for j in range(3):
                add(stamp(), a+.13+j*.306, .47, (-1)**j*.2)
            add(whoosh(.51),a+.54,.29)
            add(stamp(),a+1.12,.51)
        if sid == 'may':
            add(stamp(),a+.02,.42); add(bell(m2f(79),.74),a+d*.42,.21)
        if sid in ('year','rail'):
            add(train(d),a,.18)
            for j in range(6): add(thud(),a+j*.24,.16)
            for f in (395,496,590): add(tone(f,.68,a=.09,dec=3),a+.19,.085)
        if sid == 'visit':
            for j in range(2): add(bell(m2f(74+5*j)),a+.11+j*.22,.12)
        if sid == 'fare': add(flip(),a,.3); add(stamp(),a+d*.44,.45)
        if sid == 'idea': add(pop(823),a+.18,.27)
        if sid == 'cheap':
            for j in range(6): add(bell(m2f(77+j),.3),a+d*(.07+.041*j),.13)
            add(pop(880),cap_t(sid,1),.27)
        if sid in ('doubt','trust'):
            if sid == 'doubt': add(pop(665),a+.13,.2)
            add(pop(907),cap_t(sid,1)+.06,.24)
        if sid == 'weigh':
            for j in range(10): add(click(820+j*83),a+d*(1-(1-j/10)**.4),.24)
            add(bell(m2f(83),.62),a+d*.72,.19)
        if sid == 'limit':
            add(tick(),a,.38); add(tick(),a+.66,.38); add(stamp(),cap_t(sid,1)+.07,.38)
        if sid == 'coat': add(flip(),a+.2,.32)
        if sid == 'letter':
            add(scribble(.59),a+.06,.24); add(stamp(),cap_t(sid,1)+.08,.5)
        if sid in ('ask','reveal'):
            for j in range(3):
                pos=.1+.055*j if sid=='ask' else .12+.18*j
                add(flip(),a+pos*d,.29,.35*(j-1))
            if sid=='ask': add(pop(1200),cap_t(sid,1),.27)
            else: add(bell(m2f(83)),a+.64*d,.23)
        if sid == 'price': add(stamp(),a+.18,.45)
        if sid == 'door':
            steps(a,.97,3); add(stamp(),cap_t(sid,1)+.12,.43)
        if sid == 'final':
            add(flip(),cap_t(sid,1)-.19,.32)
            for j,m in enumerate((72,76,79)): add(bell(m2f(m),1.46),cap_t(sid,1)+.13*j,.13)
    if EP == 45:
        if sid == 'paper': add(whoosh(0.5), 0.0, 0.3); add(thud(), 0.42, 0.5); [add(pop(700 + k * 120), 0.8 + k * 0.18, 0.22, (k - 2) * 0.15) for k in range(5)]; add(scribble(1.2), 1.6, 0.3)
        if sid == 'door':
            t2 = cap_t('door', 1)
            for k in range(3): add(knock(), t2 + 0.05 + k * 0.17, 0.8)
            add(noise(int((b - a) * SR), 40) * 0.25, a, 0.4)   # gece rüzgârı
        if sid == 'map': add(boom(1.0), a + 0.1, 0.35); [add(tone(m2f(45), 0.15, dec=20), a + 0.3 + k * 0.12, 0.2) for k in range(10)]; add(click(1200, 0.05), cap_t('map', 1), 0.5); [add(click(1500, 0.03), cap_t('map', 1) + 0.3 + k * 0.33, 0.35) for k in range(4)]
        if sid == 'secret': add(noise(int(0.5 * SR), 2) * np.linspace(1, 0, int(0.5 * SR)) * 0.4, a + 0.05, 0.5); add(thud(), a + 0.45, 0.9)
        if sid == 'reader': add(train(b - a), a, 0.35); add(scribble(1.0), cap_t('reader', 1) + 0.1, 0.4)
        if sid == 'words':
            for j, c in enumerate([c for c in CAPS if c[2] == 'words']): add(whoosh(0.2), c[0] - 0.15, 0.15, (j - 2) * 0.2); add(thud(), c[0] + 0.1, 0.55, (j - 2) * 0.2); add(pop(900 + j * 150), c[0] + 0.12, 0.2)
        if sid == 'category':
            for k in range(5): add(pop(800 + k * 160), a + 0.55 + k * 0.24, 0.3); add(tick(), a + 0.55 + k * 0.24, 0.4)
            for f in (74, 78, 81, 86): add(bell(m2f(f), 1.0), a + 1.75, 0.12)
            add(boom(0.8), a + 1.75, 0.25)
        if sid == 'dawe': add(scribble(b - a - 0.3), a + 0.2, 0.3); add(click(2500, 0.02), a + 0.6, 0.3)
        if sid == 'arrest':
            for k_ in (0.15, 0.55, 0.9): add(shutter(), a + k_, 0.7, rng.uniform(-.5, .5))
            add(boom(0.9), a + 0.05, 0.4)
        if sid == 'interro': add(thud(), a + 0.32, 1.6); add(boom(0.6), a + 0.32, 0.3); add(tone(m2f(41), 1.4, dec=1.2), a, 0.15)
        if sid == 'swear': add(tone(m2f(40), b - a, dec=0.6), a, 0.12); [add(tick(), a + k * 0.5, 0.3) for k in range(int((b - a) * 2))]
        if sid == 'ask':
            for k in range(3): add(pop(500 + k * 100), a + 0.3 + k * 0.2, 0.3)
            for k in range(3): add(click(900, 0.04), a + 0.9 + k * 0.12, 0.4)
            add(pop(1300), cap_t('ask', 1), 0.4); add(bell(m2f(88), 0.6), cap_t('ask', 1) + 0.05, 0.15)
        if sid == 'forty': [add(click(1800 + k * 30, 0.02), a + k * 0.022, 0.25) for k in range(40)]; add(boom(0.7), a + 0.85, 0.35); [add(shutter(), a + 1.2 + k * 0.45, 0.4, (-1) ** k * 0.5) for k in range(4)]
        if sid == 'class': add(noise(int(1.2 * SR), 20) * 0.5, a, 0.25); [add(pop(400 + k * 80), cap_t('class', 1) + 0.1 + k * 0.15, 0.25, (k - 1) * 0.4) for k in range(3)]
        if sid == 'camp': [add(snare() * 0.6, a + k * 0.29, 0.15) for k in range(int((b - a) / 0.29))]; add(noise(int((b - a) * SR), 30) * 0.4, a, 0.3)
        if sid == 'kid': add(heart(), a + 0.2, 0.5); add(heart(), a + 1.2, 0.5); add(pop(1100), a + 0.3, 0.3)
        if sid == 'final':
            for k in range(5): add(whoosh(0.25), a + 0.1 + k * 0.22, 0.12, (k - 2) * 0.2); add(scribble(0.25), a + 0.5 + k * 0.22, 0.4)
            add(riser(b - a - 0.4, 300, 1500), a + 0.2, 0.2); add(boom(1.6), b - 0.35, 0.6)

    if EP == 46:
        if sid in ('radio', 'talkers', 'confused', 'final', 'listen'): add(static(b - a), a, 0.35)
        if sid == 'demand': add(thud(), b - 0.8, 1.5); add(boom(0.6), b - 0.8, 0.3)
        if sid == 'joe': add(boom(0.8), a + 0.05, 0.3); add(pop(900), a + 0.8, 0.3); add(pop(1100), cap_t('joe', 1), 0.3)
        if sid == 'confused': [add(pop(500 + k * 90), a + 0.3 + k * 0.25, 0.2) for k in range(5)]
        if sid == 'listen': [add(pop(1300), cap_t('listen', 1) + k * 0.15, 0.25) for k in range(3)]
        if sid == 'nonsense': add(riser(b - a, 300, 900), a, 0.15)
        if sid == 'cards': [add(thud(), c[0] + 0.1, 0.55) or add(whoosh(0.2), c[0] - 0.15, 0.15) for c in CAPS if c[2] == 'cards']
        if sid == 'angry': add(thud(), a + 0.4, 1.2); add(boom(0.6), a + 0.4, 0.3)
        if sid == 'snow': add(noise(int((b - a) * SR), 60) * 0.8, a, 0.5); add(pop(700), cap_t('snow', 1), 0.3)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(3)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'secret': add(whoosh(0.6), a + 0.3, 0.25); add(stamp(), cap_t('secret', 1), 0.8)
        if sid == 'reveal':
            for j, c in enumerate([c for c in CAPS if c[2] == 'reveal']): add(flip(), c[0] + 0.15, 0.5); add(bell(m2f(79 + j * 4), 0.8), c[0] + 0.45, 0.15); add(boom(0.5), c[0] + 0.45, 0.2)
        if sid == 'team': steps(a, b - a, 3)
    if EP == 47:
        if sid == 'paper': add(whoosh(0.5), 0, 0.3); add(thud(), 0.4, 0.5); add(scribble(1.0), cap_t('paper', 1) + 0.2, 0.3)
        if sid in ('letter', 'ministry'): add(whoosh(0.4), a + 0.2, 0.2); add(click(800, 0.06), a + 0.8, 0.4); keys(a + 1.0, min(1.5, b - a - 1.1), 0.25)
        if sid == 'ministry': add(stamp(), cap_t('ministry', 1) + 0.2, 0.8)
        if sid == 'london': add(bell(m2f(55), 2.5), a + 0.1, 0.25); add(bell(m2f(52), 2.5), a + 0.9, 0.2); add(noise(int((b - a) * SR), 30) * 0.4, a, 0.3)
        if sid == 'reader': add(scribble(b - a - 0.3), a + 0.2, 0.3)
        if sid == 'editor': add(stamp(), a + 0.5, 0.6)
        if sid == 'hall': steps(a, b - a, 7); add(noise(int((b - a) * SR), 20) * 0.6, a, 0.25)
        if sid == 'clock': [add(tick(), a + k * 0.25, 0.45) for k in range(int((b - a) * 4))]; add(bell(m2f(84), 0.4), a + 0.1, 0.3)
        if sid in ('five', 'wrong'): [add(scribble(0.4), a + 0.2 + k * 0.45, 0.25) for k in range(3)]
        if sid == 'five': [add(pop(800 + k * 120), a + 0.6 + k * 0.2, 0.3) for k in range(5)]
        if sid == 'wrong': add(tone(110, 0.5, ((1, 1), (2, .5), (3, .3)), dec=3), a + 0.7, 0.3)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(4)]; add(pop(1300), cap_t('ask', 2), 0.4)
        if sid == 'bletchley': add(noise(int((b - a) * SR), 5) * 0.08, a, 0.5); [add(click(2600, 0.02), a + k * 0.09, 0.2) for k in range(int((b - a) / 0.09))]
    if EP == 48:
        if sid in ('hook', 'count', 'tally'): [add(click(2400, 0.02), a + 0.3 + k * 0.18, 0.25) for k in range(int((b - a - 0.4) / 0.18))]
        if sid == 'depr': add(noise(int((b - a) * SR), 40) * 0.6, a, 0.3); add(bell(m2f(57), 1.5), a + 0.2, 0.15)
        if sid == 'idea': add(bell(m2f(84), 1.0), a + 0.2, 0.25); add(pop(1200), a + 0.25, 0.3)
        if sid == 'pitch': [add(stamp(), c[0] + 0.15, 0.6) for c in CAPS if c[2] == 'pitch'][-1:]; [add(stamp(), cap_t('pitch', 1) + 0.1 + k * 0.35, 0.6) for k in range(3)]
        if sid == 'years': [add(click(1800, 0.02), a + k * 0.03, 0.2) for k in range(int((b - a) / 0.03))]
        if sid == 'loss': add(tone(98, 0.8, ((1, 1), (2, .4)), dec=2), cap_t('loss', 1), 0.35)
        if sid == 'beach': add(noise(int((b - a) * SR), 80) * (0.6 + 0.4 * np.sin(np.arange(int((b - a) * SR)) / SR * 2 * np.pi * 0.25)), a, 0.5); [add(pop(1000 + k * 100), a + 1.5 + k * 0.4, 0.2) for k in range(4)]
        if sid == 'office': ring(a + 0.2)
        if sid == 'order': add(stamp(), a + 0.5, 0.8); add(bell(m2f(88), 0.6), a + 0.6, 0.2)
        if sid == 'boom': [add(pop(600 + k * 70), a + 0.2 + k * 0.08, 0.15, rng.uniform(-.5, .5)) for k in range(25)]; add(bell(m2f(91), 0.8), a + 0.3, 0.25)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(3)]; add(pop(1300), cap_t('ask', 1), 0.4)
    if EP == 49:
        if sid in ('hook', 'glyphs', 'final'): add(noise(int((b - a) * SR), 50) * 0.6, a, 0.3)
        if sid == 'glyphs': [add(click(900 + k * 50, 0.05), a + 0.3 + k * 0.35, 0.4) for k in range(int((b - a) / 0.35))]
        if sid == 'scholars': add(noise(int((b - a) * SR), 20) * 0.5, a, 0.2)
        if sid in ('champ', 'search'): add(scribble(b - a - 0.4), a + 0.2, 0.25)
        if sid == 'rival': add(tone(m2f(45), 1.0, dec=2), a + 0.1, 0.3)
        if sid in ('names', 'cartouche'): [add(thud(), c[0] + 0.1, 0.5) for c in CAPS if c[2] == sid]; add(bell(m2f(81), 0.8), a + 0.3, 0.15)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(2)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'reveal': [add(pop(900 + k * 150), a + 0.15 + k * 0.3, 0.4) for k in range(4)]; [add(bell(m2f(76 + k * 3), 0.6), a + 0.2 + k * 0.3, 0.12) for k in range(4)]
        if sid == 'letters': add(riser(b - a, 300, 1200), a, 0.15)
        if sid == 'run': steps(a, b - a, 6); add(bell(m2f(88), 0.6), cap_t('run', 1), 0.25)
        if sid == 'faint': add(whoosh(0.6), a + 0.1, 0.3); add(thud(), a + 0.6, 1.2); add(boom(0.8), a + 0.6, 0.3)

    if EP == 50:
        if sid in ('hook', 'final'): add(riser(b - a, 200, 700) * 0.6, a, 0.12); add(bell(m2f(83), 1.6), a + 0.3, 0.12)
        if sid == 'print': [add(thud(), a + k / 5 * 1.0, 0.5) for k in range(int((b - a) * 5 / 1.0))]; [add(stamp(), a + 0.1 + k * 0.63, 0.35) for k in range(int((b - a) / 0.63))]
        if sid == 'page': add(flip(), a + 0.1, 0.5); add(pop(1300), cap_t('page', 1), 0.4)
        if sid == 'meaning': add(flip(), a + 0.05, 0.4); add(flip(), a + 0.4, 0.4)
        if sid == 'years': [add(flip(), a + k * 0.25, 0.2) for k in range(int((b - a) / 0.25))]
        if sid == 'editor': add(pop(700), cap_t('editor', 1), 0.35)
        if sid == 'noroot': add(tone(98, 0.8, ((1, 1), (2, .4)), dec=2), a + 0.1, 0.35)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(3)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'notes': add(whoosh(0.5), a + 0.1, 0.4); [add(click(1800 + k * 40, 0.03), a + 0.5 + k * 0.08, 0.2) for k in range(int((b - a - 0.6) / 0.08))]
        if sid == 'card': add(scribble(1.0), a + 0.1, 0.3); add(bell(m2f(79), 0.6), cap_t('card', 1), 0.2)
        if sid == 'merge': [add(pop(900 + k * 200), a + 0.4 + k * 0.25, 0.4) for k in range(3)]; add(bell(m2f(84), 0.8), cap_t('merge', 1), 0.3)
    if EP == 51:
        if sid in ('hook', 'final'): [add(pop(700 + k * 90), a + 0.1 + k * 0.14, 0.3, rng.uniform(-.5, .5)) for k in range(int((b - a) / 0.14))]
        if sid == 'boston': add(noise(int((b - a) * SR), 80) * 0.6, a, 0.4); add(bell(m2f(67), 1.2), a + 0.2, 0.15)
        if sid == 'fashion': add(noise(int((b - a) * SR), 20) * 0.4, a, 0.2); [add(pop(800 + k * 150), a + 0.3 + k * 0.5, 0.35) for k in range(3)]; add(stamp(), cap_t('fashion', 2), 0.4)
        if sid == 'kiss': [add(flip(), a + 0.2 + k * 0.12, 0.3) for k in range(6)]; add(bell(m2f(88), 0.8), cap_t('kiss', 1), 0.3)
        if sid in ('ok', 'answer'): [add(flip(), a + 0.2 + k * 0.3, 0.5) for k in range(2)]; add(bell(m2f(81), 0.6), a + 0.6, 0.2)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(2)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'wrong': add(scribble(0.8), cap_t('wrong', 1) + 0.3, 0.35)
        if sid == 'election': add(snare(), a + 0.1, 0.3); add(scribble(0.6), cap_t('election', 1), 0.3)
        if sid == 'clubs': add(noise(int((b - a) * SR), 10) * 0.6, a, 0.35); [add(snare(), a + k * 0.27, 0.25) for k in range(int((b - a) / 0.27))]
    if EP == 52:
        if sid in ('hook', 'nyc'): ring(a + 0.1, 1) if sid == 'nyc' else add(thud(), cap_t('hook', 1), 0.8)
        if sid == 'nyc': add(noise(int((b - a) * SR), 60) * 0.4, a, 0.3)
        if sid == 'draw': add(scribble(b - a - 0.3), a + 0.1, 0.35)
        if sid == 'fun': [add(pop(900 + k * 200), a + 0.6 + k * 0.3, 0.45) for k in range(3)]
        if sid == 'name': [add(flip(), a + 0.8 + k * 0.25, 0.4) for k in range(2)]
        if sid == 'love': add(train(b - a), a, 0.25)
        if sid == 'tease': [add(flip(), a + k * 0.27, 0.2) for k in range(5)]; add(heart(), a + 1.4, 0.5)
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.15 + k * 0.15, 0.3) for k in range(2)]; add(pop(1300), a + 0.9, 0.4)
        if sid == 'press': [add(click(1200 + k * 30, 0.04), a + 0.1 + k * 0.12, 0.3) for k in range(int((b - a) / 0.12))]; add(stamp(), a + 0.4, 0.6)
        if sid == 'swap': add(whoosh(0.8), a + 0.3, 0.6); add(bell(m2f(84), 0.8), a + 1.2, 0.3)
    if EP == 53:
        if sid == 'hook': add(noise(int((b - a) * SR), 40) * 0.4, a, 0.25); add(heart(), a + 0.8, 0.4)
        if sid == 'decide': add(boom(1.0), a + 0.05, 0.35); add(bell(m2f(86), 0.8), a + 0.2, 0.25)
        if sid == 'london': ring(a + 0.1, 1)
        if sid in ('evans', 'tablet'): [add(click(900 + k * 40, 0.05), a + 0.3 + k * 0.3, 0.35) for k in range(int((b - a - 0.4) / 0.3))]
        if sid == 'sure': add(stamp(), cap_t('sure', 1) + 0.6, 0.7)
        if sid == 'boy': add(riser(b - a, 200, 900), a, 0.15)
        if sid == 'architect': add(scribble(b - a - 0.3), a + 0.1, 0.3)
        if sid == 'places': [add(pop(800 + k * 200), a + 0.45 + k * 0.4, 0.4) for k in range(2)]; [add(flip(), cap_t('places', 1) + k * 0.25, 0.4) for k in range(2)]
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.15, 0.3) for k in range(3)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'fit': [add(pop(900 + k * 150), a + 0.4 + k * 0.35, 0.4) for k in range(3)]
        if sid == 'radio': add(static(b - a), a, 0.3)
    if EP == 54:
        if sid == 'hook': [add(tone(m2f(60 + k * 4), 0.5, dec=4), a + 0.05 + k * 0.35, 0.25) for k in range(3)]
        if sid == 'archive': add(whoosh(0.6), a + 0.2, 0.4); add(flip(), a + 0.8, 0.4)
        if sid == 'symbols': [add(click(1400 + k * 30, 0.03), a + k * 0.04, 0.15) for k in range(int((b - a) / 0.04))]
        if sid == 'crack': [add(click(3000, 0.02), a + k * 0.07, 0.15) for k in range(int((b - a) / 0.07))]; add(riser(b - a, 300, 1300), a, 0.15)
        if sid == 'french': add(pop(900), a + 0.1, 0.3); add(heart(), cap_t('french', 1), 0.5)
        if sid == 'clues': [add(flip(), c_[0] + 0.1, 0.45) for c_ in CAPS if c_[2] == 'clues']
        if sid == 'ask': [add(pop(500 + k * 100), a + 0.3 + k * 0.12, 0.3) for k in range(3)]; add(pop(1300), cap_t('ask', 1), 0.4)
        if sid == 'reveal': add(whoosh(0.9), a, 0.5); add(bell(m2f(76), 1.5), a + 0.5, 0.3); add(bell(m2f(83), 1.5), a + 0.6, 0.2)
        if sid == 'queen': add(tone(98, 1.2, ((1, 1), (2, .4)), dec=1.5), a + 0.1, 0.3); add(boom(1.0), cap_t('queen', 1), 0.35)
        if sid == 'letters': [add(flip(), a + k * 0.07, 0.15) for k in range(int(min(1.1, b - a) / 0.07))]

# ---------------- anlatıcı / reklam ----------------
if VO and EP >= 75:
    L *= .62
    R *= .62
vs = np.zeros(N)
if VO:
    vo = readwav(VO); vo = vo / (np.abs(vo).max() + 1e-9) * 0.9; i0 = int(OFF * SR); vs[i0:i0 + len(vo)] = vo[:N - i0]
    win = int(0.25 * SR); cs = np.concatenate([[0], np.cumsum(np.abs(vs))]); idx = np.arange(N); a_ = np.clip(idx - win // 2, 0, N); b_ = np.clip(idx + win // 2, 0, N); ev = np.clip((cs[b_] - cs[a_]) / win / 0.06, 0, 1)
    menv = menv * (1 - 0.5 * ev)
if AD:
    ad = readwav(AD); ad = ad / (np.abs(ad).max() + 1e-9) * 0.9; add(ad, TAD + 0.3, 1.0)
L += mus * menv * 0.6; R += np.roll(mus, 240) * menv * 0.6
L += vs; R += vs
mx = np.stack([L, R], 1); mx = mx / (np.abs(mx).max() + 1e-9) * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx * 32767).astype(np.int16).tobytes())
print('ok', OUT, round(DUR, 2))
