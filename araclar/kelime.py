"""B75 ve sonrası için Solitaire önizlemesi ve sesli final. Kit kökünden çalıştır."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import wave

ROOT = Path(__file__).resolve().parents[1]
MOTOR = ROOT / "motor" / "kelime"
AD = MOTOR / "solitaire_kapanis.flac"


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def environment():
    if os.name == "nt":
        if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
            obs = Path(os.environ.get("ProgramFiles", "C:/Program Files")) / (
                "Streamlabs OBS/resources/app.asar.unpacked/node_modules/obs-studio-node")
            if obs.is_dir():
                os.environ["PATH"] += os.pathsep + str(obs)
        for folder in ("ProgramFiles(x86)", "ProgramFiles"):
            if folder in os.environ:
                edge = Path(os.environ[folder]) / "Microsoft/Edge/Application/msedge.exe"
                if edge.is_file():
                    os.environ.setdefault("CHROME", str(edge))
                    break
    for tool in ("node", "ffmpeg", "ffprobe"):
        require(shutil.which(tool), f"{tool} bulunamadı. PATH ayarını kontrol et.")
    # Windows'ta import() mutlak dosya yolu yerine file URI bekler.
    if os.environ.get("PLAYWRIGHT"):
        path = os.environ["PLAYWRIGHT"]
        if not path.startswith("file:") and Path(path).is_file():
            os.environ["PLAYWRIGHT"] = Path(path).resolve().as_uri()
    else:
        for folder in (ROOT, Path(shutil.which("node")).resolve().parents[1]):
            entry = folder / "node_modules/playwright/index.mjs"
            if entry.is_file():
                os.environ["PLAYWRIGHT"] = entry.as_uri()
                break
    os.environ["PYTHONUTF8"] = "1"


def run(*args):
    subprocess.run([str(x) for x in args], check=True)


def ff(*args):
    run("ffmpeg", "-loglevel", "error", "-y", *args)


def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
    ]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bolum", type=int)
    parser.add_argument("klasor", type=Path, help="Üretim ve kontrol klasörü")
    parser.add_argument("--ses", type=Path, help="Yalnız hikâye, KD_T ile eşleşen story.wav")
    parser.add_argument("--kontrol", action="store_true", help="Süre, sahne, altyazı ve ses testi")
    args = parser.parse_args()
    ep, out, voice = args.bolum, args.klasor.resolve(), args.ses
    require(ep >= 75 and (MOTOR / f"ep{ep}.js").is_file(), "B75+ için bölüm sahne dosyası gerekli.")
    require(out != MOTOR, "Çıktı için ayrı bir klasör seç.")
    environment()
    out.mkdir(parents=True, exist_ok=True)
    length = float(probe(AD)["format"]["duration"])
    require(abs(length - 7.66) < .01, "Solitaire kapanış sesini kontrol et.")
    page = (MOTOR / "kelime.html").as_posix() + f"?ep={ep}&adlen=7.66&kontrol"
    if not voice:
        page += "&tahmin"
    timing = out / "zaman.json"
    run("node", MOTOR / "zaman.mjs", page, timing)
    z = json.loads(timing.read_text(encoding="utf-8"))
    total, tad = z["dur"], z["tad"]
    print(f"B{ep} · {len(z['shots'])} sahne · {len(z['caps'])} altyazı grubu · "
          f"reklam {tad:.3f} sn · toplam {total:.3f} sn", flush=True)
    require(total <= 55.00001, "55 saniye aşılıyor. Duraklamaları ve son altyazı zamanını kontrol et.")
    if voice:
        require(voice.resolve() != out / "mix.wav", "Kaynak ses ile çıktı aynı dosya olamaz.")
        with wave.open(str(voice), "rb") as wav:
            require((wav.getframerate(), wav.getnchannels(), wav.getsampwidth()) == (48000, 1, 2),
                    "Hikâyeyi 48 kHz, mono, 16 bit PCM WAV biçiminde hazırla.")
            end = .25 + wav.getnframes() / 48000
        require(z["caps"][-1][1] - .05 <= end <= tad - .18,
                "Kayıt ve son altyazı uyuşmuyor. Son sözcüğü ve reklam ayrımını kontrol et.")
    if args.kontrol:
        return
    os.environ.update(PAGE=page, OUT=str(out))
    run("node", MOTOR / "render.mjs")
    mix = out / "mix.wav"
    run(sys.executable, MOTOR / "ses_kelime.py", ep, timing, mix, voice or "-")
    # Kapanışın müziği ve ses seviyesi hazır. Hikâye müziğini üstüne bindirme.
    level = "I=-14:TP=-1.5:LRA=11" if voice else "I=-21:TP=-3:LRA=9"
    filters = (f"[1:a]atrim=end={tad},asetpts=PTS-STARTPTS,loudnorm={level},"
               f"aresample=48000,afade=t=out:st={tad-.18}:d=0.18[s];"
               "[s][2:a]concat=n=2:v=0:a=1[a]")
    listing = out / "list.txt"
    listing.write_text("".join(f"file 'scene{i}.mp4'\n" for i in range(1, 5)), encoding="ascii")
    stem = f"H2_{ep}_{z['name']}"
    video = out / (stem + (".mp4" if voice else "_onizleme.mp4"))
    ff("-f", "concat", "-safe", 0, "-i", listing, "-i", mix, "-i", AD,
       "-filter_complex", filters,
       "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
       "-ar", 48000, "-ac", 2, "-movflags", "+faststart", video)
    info = probe(video)
    v, a = info["streams"]
    require((v["width"], v["height"], v["r_frame_rate"]) == (1080, 1920, "30/1")
            and a["codec_name"] == "aac" and float(info["format"]["duration"]) <= 55
            and abs(float(v["duration"]) - float(a["duration"])) < .05
            and abs(float(v["duration"]) - total) < .05, "Süre, biçim veya ses eşleşmesi hatalı.")
    run(sys.executable, ROOT / "araclar/kenarlar.py", video)
    ff("-ss", .2, "-i", video, "-frames:v", 1, "-q:v", 2, out / f"{stem}_kapak.jpg")
    clip = stem + ("_ilk_3_sn_sesli.mp4" if voice else "_ilk_3_sn.mp4")
    ff("-i", video, "-t", 3, "-c:v", "libx264", "-preset", "veryfast", "-crf", 17,
       "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out / clip)
    times = [.2, 1.1, 2.8] + [(start+end)/2 for _, start, end in z["shots"]]
    times += [tad-.35, tad+.6, tad+3.8, tad+6.4]
    select = "+".join(f"eq(n\\,{round(t*30)})" for t in times)
    ff("-i", video, "-vf", f"select='{select}',scale=216:384,tile=5x{(len(times)+4)//5}",
       "-frames:v", 1, "-q:v", 2, out / "kontrol.jpg")
    print(video)


if __name__ == "__main__":
    main()
