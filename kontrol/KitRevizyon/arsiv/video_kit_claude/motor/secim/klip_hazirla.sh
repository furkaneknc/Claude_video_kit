#!/usr/bin/env bash
# Hareketli klipleri (img/BXX/01.mp4 gibi) 30 fps karelere ayırır ve clips.js yazar.
# Kullanım: bash klip_hazirla.sh 1
set -e; S=$(cd $(dirname $0) && pwd); EP=$(printf "%02d" $1); D=$S/img/B$EP
echo "window.CLIPS = window.CLIPS || {}; CLIPS[$1] = {" > $D/clips.js
for f in $D/*.mp4 $D/*.mov; do [ -f "$f" ] || continue; n=$(basename "${f%.*}"); rm -rf $D/k$n; mkdir -p $D/k$n
  ffmpeg -loglevel error -y -i "$f" -vf "fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -q:v 3 $D/k$n/%04d.jpg
  echo "  '$n': $(ls $D/k$n | wc -l)," >> $D/clips.js; done
echo "};" >> $D/clips.js; cat $D/clips.js
