#!/usr/bin/env bash
# Kullanım: bash ses_olc.sh vo.mp3
# Sesin süresini ve cümle aralarındaki sessizlikleri (başlangıç-bitiş) yazar.
f="${1:?ses dosyası ver}"
echo "Süre: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") sn"
echo "Sessizlikler:"
ffmpeg -i "$f" -af silencedetect=noise=-38dB:d=0.22 -f null - 2>&1 \
  | grep -E "silence_start|silence_end" \
  | sed -E 's/.*(silence_start|silence_end): ([0-9.]+).*/\2/' | paste - - \
  | awk '{printf "  %.2f – %.2f\n", $1, $2}'
