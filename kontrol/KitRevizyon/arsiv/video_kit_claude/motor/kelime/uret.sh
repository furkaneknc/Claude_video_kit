#!/usr/bin/env bash
# Kullanım: bash uret.sh <bölüm_no> <çıkış_klasörü> [hikâye_vo.wav|-] [reklam.wav]
set -e; S=$(cd $(dirname $0) && pwd); EP=$1; O=$2; VO=${3:--}; AD=$4; mkdir -p $O
source "$S/../../araclar/ortam.sh"
PAGE="$S/kelime.html?ep=$EP" OUT=$O node $S/render.mjs 2>&1 | grep -v ERR_FILE || true
(cd $O && for i in 1 2 3 4; do echo "file 'scene$i.mp4'"; done > list.txt && ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -c copy video.mp4)
node $S/zaman.mjs "$S/kelime.html?ep=$EP" $O/zaman.json
python3 $S/ses_kelime.py $EP $O/zaman.json $O/mix.wav $VO $AD
ffmpeg -loglevel error -y -i $O/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 $O/mix14.wav
ffmpeg -loglevel error -y -i $O/video.mp4 -i $O/mix14.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/final.mp4
echo "bitti: $O/final.mp4  (kapak: $O/kapak.jpg)"
ffmpeg -loglevel error -y -ss 0.8 -i $O/final.mp4 -frames:v 1 -q:v 2 $O/kapak.jpg
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/final.mp4); echo "süre: $D sn"
python3 -c "import sys; d=float('$D'); sys.exit(0 if d<=55 else print('UYARI: 55 sn üstü! araclar/hiz.py ile hızlandır (bkz. formatlar/kelimeyle_cozuldu.md)'))" || true
