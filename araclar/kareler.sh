#!/usr/bin/env bash
# Kontrol kareleri (render'dan önce sahnelere bak): bash araclar/kareler.sh <kelime|rick> <bölüm_no> <çıkış.jpg> [t1 t2 ...]
# Zaman verilmezse her çekimin ortasından kare alır. Sayfa hatası varsa ekrana basar.
set -e; A=$(cd "$(dirname "$0")" && pwd); source "$A/ortam.sh"; M=$1; EP=$2; OUTJ=$3; shift 3
H=$KIT/motor/$M/$M.html; TMP=$(mktemp -d)
if [ $# -eq 0 ]; then set -- $(PAGE="$H?ep=$EP" node --input-type=module -e "
const { chromium } = await import(process.env.PLAYWRIGHT);
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox','--allow-file-access-from-files'] });
const p = await b.newPage(); await p.goto('file://' + process.env.PAGE); await p.evaluate(() => window.ready);
const s = await p.evaluate(() => (window.SHOTS_T || []).map(x => x[1] !== undefined ? (x[1] + x[2]) / 2 : 0));
const d = await p.evaluate(() => window.DURATION); if (s.length < 3) { s.length = 0; for (let x = 0.5; x < d - 2; x += 3.5) s.push(x); } console.log([...s.filter((v,i,a)=>a.indexOf(v)===i), d - 2].map(v => v.toFixed(2)).join(' ')); await b.close();"); fi
PAGE="$H?ep=$EP" STILLS=$TMP node "$A/stills.mjs" "$@"
N=$(ls $TMP/*.jpg | wc -l); C=6; [ $N -lt 6 ] && C=$N; R=$(( (N + C - 1) / C ))
ffmpeg -loglevel error -y -pattern_type glob -i "$TMP/*.jpg" -vf "scale=270:480,tile=${C}x${R}:padding=6" -frames:v 1 "$OUTJ"
echo "kareler: $OUTJ ($N kare)"; rm -rf $TMP
