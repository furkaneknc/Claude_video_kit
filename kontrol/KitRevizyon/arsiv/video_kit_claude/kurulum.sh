#!/usr/bin/env bash
# Kit kurulumu (bir kez). Kit kökünde çalıştır: bash kurulum.sh
# Gerekenler: Node 18+, ffmpeg, Python 3 + numpy, Playwright + Chromium. Windows'ta WSL içinde çalıştır.
cd "$(dirname "$0")"; ok=1
need() { command -v $1 >/dev/null 2>&1 && echo "✓ $1" || { echo "✗ $1 yok → $2"; ok=0; }; }
need node   "https://nodejs.org (LTS) | mac: brew install node | linux: apt install nodejs npm"
need ffmpeg "mac: brew install ffmpeg | linux: apt install ffmpeg"
need python3 "https://python.org | mac: brew install python"
python3 -c "import numpy" 2>/dev/null && echo "✓ numpy" || { echo "… numpy kuruluyor"; python3 -m pip install --user numpy 2>/dev/null || python3 -m pip install --break-system-packages numpy || ok=0; }
[ $ok = 0 ] && { echo "Eksikleri kurup tekrar çalıştır."; exit 1; }
source araclar/ortam.sh 2>/dev/null
if [ -z "$PLAYWRIGHT" ] || [ ! -f "$PLAYWRIGHT" ]; then
  echo "… playwright kuruluyor (kit klasörüne)"; npm init -y >/dev/null 2>&1; npm install playwright@1 --no-audit --no-fund || exit 1
  unset PLAYWRIGHT; source araclar/ortam.sh
fi
echo "✓ playwright: $PLAYWRIGHT"
if [ -z "$CHROME" ]; then
  echo "… Chromium indiriliyor"; NODE_PATH=$(dirname $(dirname "$PLAYWRIGHT")) node "$(dirname "$PLAYWRIGHT")/cli.js" install chromium || { echo "Chromium indirilemedi. Ağ yoksa Google Chrome kurup CHROME=/yol ver."; exit 1; }
fi
echo "✓ tarayıcı: ${CHROME:-Playwright Chromium}"
echo; echo "Deneme: bash motor/kelime/uret.sh 69 /tmp/deneme69   (seslendirmesiz önizleme, ~3-6 dk)"
