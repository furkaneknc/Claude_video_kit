# Ortak ortam bulucu: uret.sh'ler bunu "source" eder. Playwright ve Chromium'u kendiliğinden bulur.
# Elle vermek için: PLAYWRIGHT=/yol/playwright/index.mjs  CHROME=/yol/chrome  bash uret.sh ...
KIT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
if [ -z "$PLAYWRIGHT" ]; then
  for p in "$KIT/node_modules/playwright/index.mjs" /opt/node-tools/node_modules/playwright/index.mjs "$(npm root -g 2>/dev/null)/playwright/index.mjs"; do
    [ -f "$p" ] && { PLAYWRIGHT=$p; break; }
  done
  [ -z "$PLAYWRIGHT" ] && PLAYWRIGHT=$(find / -path '*node_modules/playwright/index.mjs' 2>/dev/null | head -1)
fi
if [ -z "$CHROME" ]; then
  for c in /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
    [ -x "$c" ] && { CHROME=$c; break; }
  done
fi
[ -z "$PLAYWRIGHT" ] && { echo "HATA: playwright bulunamadı. Kit kökünde: bash kurulum.sh"; exit 1; }
export PLAYWRIGHT CHROME   # CHROME boşsa Playwright'ın kendi Chromium'u kullanılır
