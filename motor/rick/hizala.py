# MP3 → sıkıştırılmış hikâye wav + reklam wav + cümle zamanları (rick_data.js için)
# Kullanım: python3 hizala.py <ep> <mp3> <çıkış_klasörü> [hız=1.0] [maxsessizlik=0.22]
import sys, subprocess, re, json, os, numpy as np, wave
ep, mp3, out = int(sys.argv[1]), sys.argv[2], sys.argv[3]; tempo = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0; MAXS = float(sys.argv[5]) if len(sys.argv) > 5 else 0.22
os.makedirs(out, exist_ok=True); SR = 48000
raw = f'{out}/raw{ep}.wav'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', str(SR)] + (['-af', f'atempo={tempo}'] if tempo != 1 else []) + [raw], check=True)
def rd(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
def wr(p, a):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
a = rd(raw)
# konuşma bölgeleri (20 ms RMS)
hop = int(0.02 * SR); n = len(a) // hop; rms = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2)) for i in range(n)]); thr = 10 ** (-38 / 20)
on = rms > thr; segs = []; i = 0
while i < n:
    if on[i]:
        j = i
        while j < n and (on[j] or (j + 1 < n and on[j + 1:j + 8].any())): j += 1   # 140 ms'den kısa boşlukları birleştir
        segs.append([i * hop / SR, j * hop / SR]); i = j
    else: i += 1
# sessizlikleri kısalt
pieces = []; segs2 = []; t = 0.0
for k, (s0, s1) in enumerate(segs):
    pad = 0.04; s0p = max(0, s0 - pad); s1p = min(len(a) / SR, s1 + pad)
    if k: gap = min(MAXS, s0 - segs[k - 1][1]); pieces.append(np.zeros(int(gap * SR))); t += gap
    seg = a[int(s0p * SR):int(s1p * SR)]; segs2.append([t + (s0 - s0p), t + (s0 - s0p) + (s1 - s0)]); pieces.append(seg); t += len(seg) / SR
comp = np.concatenate(pieces)
# veri
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rick_data.js')).read()
blk = src[src.index(f'RK[{ep}]'):]; blk = blk[:blk.index('\n};') + 3]
caps = re.findall(r"\[null, null, (?:'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"), '(\w+)'\]", blk)
caps = [(x or y).replace("\\'", "'") for x, y, _ in caps]
REP = {'240 bin': 'iki yüz kırk bin', '20 bin': 'yirmi bin', '62.500': 'altmış iki bin beş yüz', '45 ile 60': 'kırk beş ile altmış', '45 bin': 'kırk beş bin', '58 bin': 'elli sekiz bin', '13 bin': 'on üç bin', '10 üzerinden 8': 'on üzerinden sekiz', 'yüzde 40': 'yüzde kırk', 'yüzde 30': 'yüzde otuz', '7 saniye': 'yedi saniye', '400': 'dört yüz', '50': 'elli', '8 kişi': 'sekiz kişi', '4 bin': 'dört bin', '54 bin': 'elli dört bin', '54 olur': 'elli dört olur', '58 bine': 'elli sekiz bine', '91': 'doksan bir', 'SGK': 'se ge ka', 'CV': 'sivi', 'İK': 'i ka'}
def syl(s):
    s = s.replace('*', '')
    for k, v in REP.items(): s = s.replace(k, v)
    return max(1, len(re.findall(r'[aeıioöuüâîû]', s.replace('İ', 'i').lower())))
AD_SYL = 0 if os.environ.get('NOAD') else 15   # "Sivi'ni saniyeler içinde hazırla. Link profilde."
w = [syl(c) for c in caps] + ([AD_SYL] if AD_SYL else []); K = len(w); S = len(segs2)
dur = [s[1] - s[0] for s in segs2]; tot = sum(dur); rate = tot / sum(w)
cum = np.concatenate([[0], np.cumsum(dur)])
INF = 1e18; dp = np.full((K + 1, S + 1), INF); bk = np.zeros((K + 1, S + 1), int); dp[0][0] = 0
for k in range(K):
    for i in range(S):
        if dp[k][i] >= INF: continue
        for j in range(i + 1, S + 1):
            d = cum[j] - cum[i]; e = rate * w[k]
            if d > e * 2.5 + 1.5: break
            c_ = dp[k][i] + (d - e) ** 2 / (e + 1.0)
            if c_ < dp[k + 1][j]: dp[k + 1][j] = c_; bk[k + 1][j] = i
bounds = []; j = S
for k in range(K, 0, -1): i = bk[k][j]; bounds.append((i, j)); j = i
bounds = bounds[::-1]
times = [[round(segs2[i][0], 2), round(segs2[j - 1][1], 2)] for i, j in bounds]
if AD_SYL:
    adi = bounds[-1][0]; cut = segs2[adi][0] - 0.05
    story = comp[:int(cut * SR)]; ad = comp[int((segs2[adi][0] - 0.04) * SR):]
    wr(f'{out}/V{ep}.wav', story); wr(f'{out}/R{ep}.wav', ad)
    print(json.dumps({'story': round(len(story) / SR, 2), 'ad': round(len(ad) / SR, 2), 'segs': S, 'times': times[:-1], 'adt': times[-1]}))
else:
    wr(f'{out}/V{ep}.wav', comp); print(json.dumps({'story': round(len(comp) / SR, 2), 'segs': S, 'times': times}))
