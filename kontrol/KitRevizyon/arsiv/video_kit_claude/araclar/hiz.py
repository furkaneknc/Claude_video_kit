# Kelimeyle Çözüldü: video 55 sn'yi geçerse hikâye (ve istenirse reklam) sesini hızlandırır, altyazı zamanlarını da ölçekler.
# Kullanım: python3 araclar/hiz.py <bölüm_no> <prep_klasörü> <hikâye_hızı ör. 1.04> [reklam_hızı ör. 1.04]
# Sonra: bash motor/kelime/uret.sh <no> <çıkış> <prep>/story.wav <prep>/ad.wav
# Hız hesabı: gereken = (final_süre - 55 + 0.3) sn kısalma; hikâye_hızı = hikâye_süresi / (hikâye_süresi - kısalma). 1.12'yi geçme.
import sys, os, re, json, subprocess, shutil
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ZP = K + '/motor/kelime/kelime_zaman.js'
NO = int(sys.argv[1]); D = sys.argv[2]; f = float(sys.argv[3]); fa = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
def tempo(name, x):
    src = f'{D}/{name}_orig.wav'
    if not os.path.exists(src): shutil.copy(f'{D}/{name}.wav', src)   # ilk seferde orijinali sakla, hız hep orijinalden uygulanır
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-af', f'atempo={x:.4f}', f'{D}/{name}.wav'], check=True)
txt = open(ZP).read(); m = re.search(rf'\nKD_T\[{NO}\] = (.*);', txt); z = json.loads(m.group(1))
orig = z.get('orig') or {'t': z['t'], 'ad': z['ad']}
tempo('story', f)
if fa != 1.0 or os.path.exists(f'{D}/ad_orig.wav'): tempo('ad', fa)
z = {'t': [[round(a / f, 3), round(b / f, 3)] for a, b in orig['t']], 'ad': round(orig['ad'] / fa, 2), 'orig': orig, 'hiz': [f, fa]}
open(ZP, 'w').write(txt.replace(m.group(0), f'\nKD_T[{NO}] = {json.dumps(z)};'))
print(f'tamam: hikâye x{f}, reklam x{fa}. Şimdi uret.sh ile yeniden üret.')
