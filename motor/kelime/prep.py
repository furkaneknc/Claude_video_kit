# MP3 → (1) hikâye sesi: 0,3 sn üstü sessizlikler 0,2 sn'ye iner, (2) reklam sesi ayrı, (3) altyazı zamanları (hece çekirdeği + sessizlik oturtma)
# Kullanım: python3 prep.py <no> <ses.wav|mp3> <çıkış_klasörü>   → <out>/story.wav, <out>/ad.wav, kelime_zaman.js güncellenir
import sys, os, re, json, subprocess, wave, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); NO = int(sys.argv[1]); SRC = sys.argv[2]; OUT = sys.argv[3]; os.makedirs(OUT, exist_ok=True); SR = 48000
caps = json.loads(subprocess.run(['node', '-e', f"global.window={{}};const KD=window.KD={{}};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(KD[{NO}].caps.map(c=>c[2])))", os.path.join(S, 'kelime_data.js')], capture_output=True, encoding='utf-8', check=True).stdout)
SP = {'1944': 'bin dokuz yüz kırk dört', '1942': 'bin dokuz yüz kırk iki', '1930': 'bin dokuz yüz otuz', '1952': 'bin dokuz yüz elli iki', '1822': 'bin sekiz yüz yirmi iki', '1400': 'bin dört yüz', 'Daily Telegraph': 'deyli telegraf', 'Dawe': 'do', 'UTAH': 'yuta', 'MULBERRY': 'malberi', 'NEPTUNE': 'neptün', 'Kieyoomia': 'kiyoomia', 'New York Times': 'nevyork tayms', 'Butts': 'bats', "Macy's": 'meysiz', 'SCRABBLE': 'skrebıl', 'Jean-François': 'jan fransuva', 'Champollion': 'şampolyon', 'Thomas Young': 'tomas yang', 'P. O. L. E.': 'pe o le e', 'Joe': 'co', 'PTOLEMAIOS': 'ptolemaios', 'KLEOPATRA': 'kleopatra', '1934': 'bin dokuz yüz otuz dört', '771.': 'yedi yüz yetmiş birinci', 'D or d': 'di or di', 'D ya da küçük d': 'de ya da küçük de', 'DORD': 'dord', '1839': 'bin sekiz yüz otuz dokuz', 'OLL KORRECT': 'oll korekt', 'O ve K': 'o ve ke', 'O.K.': 'o ke', 'OK kulüpleri': 'o ke kulüpleri', '1913': 'bin dokuz yüz on üç', 'New York': 'nevyork', 'Arthur Wynne': 'artur vayn', 'F, U, N': 'ef u en', 'WORD-CROSS': 'vörd kros', 'CROSS-WORD': 'kros vörd', 'CROSSWORD': 'krosvörd', '14 yaşında': 'on dört yaşında', '1936': 'bin dokuz yüz otuz altı', 'Arthur Evans': 'artur evans', 'Linear B': 'lineer be', 'Michael Ventris': 'maykıl ventris', '200 farklı': 'iki yüz farklı', 'WALSINGHAM': 'volsingım', 'Mary Stuart': 'meri stuart', '19 yıl': 'on dokuz yıl', '400 yıldan': 'dört yüz yıldan', '2023': 'iki bin yirmi üç', '1997': 'bin dokuz yüz doksan yedi', 'BACKRUB': 'bekrab', 'Larry Page': 'lari peyç', 'Larry': 'lari', 'GOOGOL': 'gugıl', '1 rakamının': 'bir rakamının', '100 sıfır': 'yüz sıfır', 'G-O-O-G-O-L': 'ge o o ge o le', '1877': 'bin sekiz yüz yetmiş yedi', 'Graham Bell': 'graham bel', 'Bell': 'bel', 'AHOY! AHOY!': 'ahoy ahoy', 'HELLO': 'helo', 'ENIGMA': 'enigma', 'WETTER': 'vetter', '1443': 'bin dört yüz kırk üç', 'Sejong': 'secong', '28 harflik': 'yirmi sekiz harflik', 'HANGUL': 'hangıl', 'Eric Thompson': 'erik tompsın', '1923': 'bin dokuz yüz yirmi üç', "Frederick Mockford'a": "frederik mokford'a", 'Mockford': 'mokford', 'MAYDAY!': 'meydey', "m'aider": 'medey', '1880': 'bin sekiz yüz seksen', 'BOYKOT.': 'boykot', 'Charles Boycott.': 'çarls boykot', "1760'lar": 'bin yedi yüz altmışlar', '24 saattir': 'yirmi dört saattir', 'Sandwich Kontu.': 'sendviç kontu', 'John Montagu.': 'con montegü', 'SANDVİÇ.': 'sendviç', '1759.': 'bin yedi yüz elli dokuz', 'SİLÜET.': 'silüet', 'Étienne de Silhouette.': 'etyen dö silüet', '1888': 'bin sekiz yüz seksen sekiz', 'NOBEL.': 'nobel', "1920": "bin dokuz yüz yirmi", "Josef": "yozef", "1882": "bin sekiz yüz seksen iki", "2000 sterline": "iki bin sterline", "JUMBO.": "cambo", "Jumbo Jet": "cambo cet", "1946.": "bin dokuz yüz kırk altı", "Louis Réard": "luis rear", "Réard'ın": "rear'in", "50.000": "elli bin", "1377": "bin üç yüz yetmiş yedi", "30 gün": "otuz gün", "40 gün.": "kırk gün", "\"quaranta\"": "kuaranta", "1789": "bin yedi yüz seksen dokuz", "Dr. Joseph-Ignace Guillotin.": "doktor jozef ignas giyotin"}
if NO == 75:
    SP.update({'1914': 'bin dokuz yüz on dört', 'May': 'Mey', '680': 'altı yüz seksen', '53': 'elli üç'})
if NO == 76:
    SP.update({'982': 'dokuz yüz seksen iki'})
def syl(s):
    s = s.replace('*', '')
    for k in sorted(SP, key=len, reverse=True): s = s.replace(k, SP[k])
    return max(1, len(re.findall(r'[aeıioöuüâîû]', s.lower().replace('İ', 'i').replace('I', 'ı'))))
AD_SYL = syl('Kelimelerle oynamayı seviyorsan, Solitér: Kelime Eşleştirme Bulmacası şimdi yayında! Biyografideki linkten hemen indir.')
def load(p):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', p, '-ac', '1', '-ar', str(SR), OUT + '/_src.wav'], check=True)
    with wave.open(OUT + '/_src.wav') as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
def save(p, x):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
def silences(p, d=0.14):
    log = subprocess.run(['ffmpeg', '-i', p, '-af', f'silencedetect=noise=-38dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    a = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; b = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    return list(zip(a, b))
def nuclei(p): subprocess.run([sys.executable, S + '/nuc.py', p, OUT + '/_n.npy'], check=True); return np.load(OUT + '/_n.npy')
x = load(SRC); dur = len(x) / SR; sil = silences(OUT + '/_src.wav'); NU = nuclei(OUT + '/_src.wav')
# reklam başlangıcı: hece oranına göre beklenen noktaya en yakın ≥0,25 sn sessizlik
tot = len(NU) + 1e-9; story_syl = sum(syl(c) for c in caps); exp_t = NU[int(len(NU) * story_syl / (story_syl + AD_SYL))] if len(NU) else dur * 0.85
cand = [s for s in sil if s[1] - s[0] >= 0.25 and s[0] > dur * 0.6]; ad_s = min(cand, key=lambda s: abs((s[0] + s[1]) / 2 - exp_t))
# sessizlik sıkıştırma: her sessizlik en fazla keep sn
def squeeze(x0, t0, t1, keep, lead=0.05):
    seg = x0[int(t0 * SR):int(t1 * SR)]; ss = [(max(0, a - t0), min(t1, b) - t0) for a, b in sil if b > t0 and a < t1]
    parts, cur, mp = [], 0.0, []   # mp: (eski, yeni) zaman eşleme
    newt = 0.0
    for a, b in ss:
        if a <= 0.001: cur = max(cur, b - lead); continue   # baştaki sessizlik
        parts.append(seg[int(cur * SR):int(a * SR)]); mp.append((cur, newt)); newt += a - cur
        k = min(keep, b - a) if b < t1 - t0 - 0.01 else 0.12; parts.append(np.zeros(int(k * SR))); mp.append((a, newt)); newt += k; cur = b
    if cur < t1 - t0: parts.append(seg[int(cur * SR):]); mp.append((cur, newt))
    return np.concatenate(parts), mp
story, mp = squeeze(x, 0, ad_s[0], 0.2)
ad, _ = squeeze(x, ad_s[1] - 0.03, dur, 0.12)
ad_len = len(ad) / SR
if ad_len > 5.4:   # reklam kartı ≥6 sn: uzunsa hafif hızlandır (en çok %6), kalan fark kartı uzatır
    tempo = min(1.06, ad_len / 5.4); save(OUT + '/_ad.wav', ad); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', OUT + '/_ad.wav', '-af', f'atempo={tempo:.3f}', OUT + '/ad.wav'], check=True)
else: save(OUT + '/ad.wav', ad); tempo = 1
save(OUT + '/story.wav', story)
# altyazı zamanları: yeni dosyada sessizlik + hece çekirdeği
sil2 = silences(OUT + '/story.wav', 0.1); NU2 = nuclei(OUT + '/story.wav'); D2 = len(story) / SR
w = [syl(c) for c in caps]; cum = np.cumsum([0] + w); n = len(NU2)
# DP: her cümle sınırını ya bir sessizliğe (tercihen noktalama sonrası) ya da hece oranındaki sanal noktaya oturt
SL = [(a, b, float((NU2 < (a + b) / 2).sum())) for a, b in sil2 if a > 0.05 and b < D2 - 0.05]
E = [cum[i] / cum[-1] * n for i in range(len(caps) + 1)]
punct = [bool(re.search(r'[.,:?!"]\*?"?$', c.strip())) for c in caps]
m = len(caps); layers = [{-1: (0.0, None, None)}]   # k(son sessizlik) -> (maliyet, önceki k, seçim)
for bi in range(1, m):
    prev = layers[-1]; nb = {}
    for k, (cost, _, _) in prev.items():
        c2 = cost + 4.0 + (2.0 if punct[bi - 1] else 0)
        if c2 < nb.get(('v', k), (1e9,))[0]: nb[('v', k)] = (c2, k, 'v')
        for kk in range(k + 1, len(SL)):
            d = SL[kk][2] - E[bi]
            if d < -14: continue
            if d > 14: break
            c2 = cost + abs(d) * 0.6 + (0 if punct[bi - 1] else 2.5)
            if c2 < nb.get(('s', kk), (1e9,))[0]: nb[('s', kk)] = (c2, k, kk)
    # durumları son sessizlik indeksine indir
    red = {}
    for (typ, kk), v in nb.items():
        key = kk
        if v[0] < red.get(key, (1e9,))[0]: red[key] = (v[0], v[1], v[2])
    layers.append(red)
k = min(layers[-1], key=lambda q: layers[-1][q][0]); choice = [None] * m
for bi in range(m - 1, 0, -1):
    cost, pk, ch = layers[bi][k]; choice[bi] = ch; k = pk
def ntime(e):   # e. hece çekirdeğinin zamanı (kesirli)
    e = max(0, min(n - 1, e)); i0 = int(e); return float(NU2[i0])
starts = [max(0.0, float(NU2[0]) - 0.12) if n else 0.0]
for bi in range(1, m):
    ch = choice[bi]
    if ch == 'v' or ch is None: kq = int(round(E[bi])); starts.append(float((NU2[max(0, kq - 1)] + NU2[min(n - 1, kq)]) / 2) if n else 0)
    else: starts.append(SL[ch][1] - 0.04)
starts = [max(starts[i], starts[i - 1] + 0.3) if i else max(0, starts[0]) for i in range(len(starts))]
ends = []
for i in range(len(caps)):
    nxt = starts[i + 1] if i + 1 < len(caps) else D2
    pre = [a for a, b in sil2 if starts[i] + 0.6 * (nxt - starts[i]) < a < nxt + 0.05]; ends.append(min(nxt - 0.02, max(pre) + 0.02) if pre else nxt - 0.02)
T = [[round(a, 3), round(max(a + 0.25, b), 3)] for a, b in zip(starts, ends)]
zp = S + '/kelime_zaman.js'; txt = open(zp).read() if os.path.exists(zp) else '// prep.py ile üretilir: KD_T[no] = [[başla, bitir], ...] (hikâye sesi story.wav zamanları)\nwindow.KD_T = window.KD_T || {};\n'
AD_OUT = ad_len / tempo
txt = re.sub(rf'\nKD_T\[{NO}\] = .*', '', txt) + f'\nKD_T[{NO}] = {json.dumps({"t": T, "ad": round(AD_OUT, 2)})};'
open(zp, 'w').write(txt)
print(json.dumps({'no': NO, 'kaynak': round(dur, 2), 'hikaye': round(D2, 2), 'reklam': round(len(ad) / SR, 2), 'tempo': round(tempo, 3), 'ad_kesim': ad_s, 'cekirdek': n, 'hece': int(cum[-1])}))
