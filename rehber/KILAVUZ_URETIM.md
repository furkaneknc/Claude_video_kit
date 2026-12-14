# Video Üretim Kılavuzu (Claude için — tüm kanallarda aynı hat)

> Bu kitte eski motor dosyaları `motor/kissa_eski/` altında (engine/ ve araclar/ yerine). Güncel formatlar için `formatlar/` ve `motor/kelime`, `motor/rick` kullan.

Çıktı: 9:16 dikey **1080×1920, 30 fps**, H.264 + AAC, Reels/TikTok/Shorts'a hazır. Her kare saf bir fonksiyondur:
`render(T)` aynı T için hep aynı görüntüyü verir (rastgelelik yalnızca tohumlu `rng()` / `hn()` ile).

## Gerekenler
Node + Playwright (Chrome/Chromium), ffmpeg, Python 3 + numpy. Playwright özel yoldaysa `PLAYWRIGHT=/yol/playwright/index.mjs`,
Chrome yolu `CHROME=/usr/bin/google-chrome` (verilmezse `import('playwright')` ve kendi tarayıcısı denenir). Ağ yoksa paket kurma.

## Kit yapısı
```
engine/core.js   tuval (W,H,ctx), rng/hn/vnoise, seg/ease/lerp/clamp, gökyüzü, yıldız, ay, tepe, sis, su, meşale, kıvılcım,
                 zincir, sıçrama, spacedText, drawCaption (global CAPS, y=1250), cam, shake, GRAIN, VIGNETTE, frameJPEG/ready
engine/fx.js     bloom, dofLayer, heatShimmer, godRays, lightLeak, rings (arcs=true → yan yaylar), motes, sandWind, birds, revealText
engine/art.js    dokular (TEX.paper/blot/fabric/fine), shade/radial/texture, S() eğri, head() yüz sistemi, bust(), person(), elephant(),
                 soldier(), bird(), camel(), kaabaArt(), stoneHouses(), mountains(), cloud(), paperOverlay()
ornekler/hikaye_detayli_fil/       F1 anlatıcılı hikâye, S1 detaylı stil (EN GÜNCEL hikâye şablonu) + ses_miks.py (anlatıcı + ortam + ducking)
ornekler/hikaye_siluet_bilal/      F1, S2 silüet stil (figür, yatan beden, küre, kalabalık, ses dalgası yayları)
ornekler/bulmaca_tahmin_blockluma/ F3 anlatıcısız bulmaca, S3 neon (blok, tepsi, geri sayım, patlama, kombo, özet ve kapanış kartı,
                                   kodla çizilmiş ikonlar, txt() konturlu yazı yardımcısı) + muzik_efekt.py (müzik + efekt sentezi)
araclar/stills.mjs   PAGE=… STILLS=… node stills.mjs 3 7.5 12   → verilen saniyeleri JPEG çizer (hata varsa yazar)
araclar/render.mjs   PAGE=… OUT=… node render.mjs [sahne no…]  → sahne başına MP4 (window.SCENES_T, 2 paralel işçi)
araclar/ses_olc.sh   bash ses_olc.sh vo.mp3                     → süre + sessizlik aralıkları
```
Yeni video: en yakın örneği `uretim/VNN_konu/` klasörüne kopyala, `<script src>` yollarını `engine/`'e göre düzelt.

## A) Anlatıcılı video hattı
1. **Sesi ölç:** `bash araclar/ses_olc.sh vo.mp3`. Sessizlikleri cümlelerle eşle (~5.7 hece/sn). Segment sayısı cümle sayısını tutmalı.
2. **Zaman çizelgesi:** Anlatıcı videoda `T = vo + 0.2` sn'de başlar. Sahne sınırları cümle arası sessizliklerde. Önemli olayları
   kelimeye kilitle. Son kelimeden ~0.3 sn sonra kapanış kartı; toplam = son kelime + ~3 sn.
3. **Sahneler:** `SCENES = [[t0,t1,fn],…]`, `CAPS = [[t0,t1,'metin *vurgu*'],…]`, `DUR`, `SCENES_T` (render parçaları).
   Her sahne `scene(c, lt)` (lt = sahne içi saniye). Sahne başına 1–2 çekim, kamera hareketi, parçacık, ışık, başlık.
4. **Still kontrolü** (render'dan önce mutlaka): her sahnenin en kalabalık anlarını çiz, küçültüp yan yana kontak sayfası yap
   (`ffmpeg … hstack` ya da `tile`), bak, düzelt, tekrar bak. Karmaşık tek elemanı ayrı test sayfasında büyük çiz.
5. **Render:** `PAGE=/tam/yol/video.html OUT=/tam/yol/out node araclar/render.mjs` → birleştir:
   `cd out && for i in $(seq 1 N); do echo "file 'scene$i.mp4'"; done > list.txt && ffmpeg -y -f concat -safe 0 -i list.txt -c copy video.mp4`
   Tek sahne değiştiyse yalnızca onu render et: `node render.mjs 3`.
6. **Ses:** `ffmpeg -y -i vo.mp3 -ar 48000 -ac 1 vo48.wav`; `ses_miks.py`'yi uyarla (ortam katmanları + olay sesleri olay saniyelerine,
   anlatıcı OFF=0.2, konuşurken ortam ~-9 dB ducking, `DUR` = video süresi) → final_mix.wav. Kanal profili müziğe izin veriyorsa
   `muzik_efekt.py`'deki müzik bloğunu ekle ve konuşma altında -12 dB'e kıs.
7. **Ses seviyesi:** `ffmpeg -y -i final_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 mix14.wav` (Reels için ~-14 LUFS).
8. **Birleştir:** `ffmpeg -y -i video.mp4 -i mix14.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 21 -maxrate 12M -bufsize 24M
   -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart cikti.mp4`
9. **Son kontrol:** 7–12 karelik kontak sayfası (`select=eq(n\,X)+…,scale=270:-1,tile=7x1`), `loudnorm=print_format=summary` ile
   ~-14 LUFS, süre. Teslim: video + açıklama + ses adı + AI etiketi notu.

## B) Anlatıcısız video hattı (bulmaca, loop, POV)
1. Zaman çizelgesini **müzik vuruşuna** kur: BPM seç (lo-fi 90–110, enerjik 120–128); önemli olaylar vuruşa denk gelsin
   (beat = 60/BPM). Örnek pilot: 104 BPM, sabitler `T_TRAY, T_CD0, T_ANS, T_FLY0, T_CLR, T_SUM, T_END, DUR`.
2. Sahneleri yaz (tek dosyada `render(T)` + `SCENES_T` parçaları yeterli), still kontrolü, render, birleştir (A4–A5 gibi).
3. `muzik_efekt.py`'yi uyarla: olay sesleri aynı T_* saniyelerine; müzik zarfı cevap anında kısılıp patlamada geri gelsin.
4. A7–A9 ile seviye, birleştirme, kontrol.

## Kalite standardı
- İlk karede ekran boş olmasın (0. saniyede bile başlık/tahta kısmen görünür olsun — kapak ve kaydırma için).
- Üst %15 ve alt %15 Instagram arayüzü; önemli yazı 290–1630 px arasında.
- Başlıklar koyu kontur + gölge; aydınlık zeminde okunurluğu still'de kontrol et.
- Altyazı (anlatıcılı) y≈1250, arkasında yumuşak koyu bant, önemli kelime `*vurgu*`. Ana aksiyonu altyazının arkasına koyma.
- Her karede hafif doku/grain + vinyet; bloom stile göre (bkz. `rehber/4_stiller.md`).
- Kapanış kartı kanal profilindeki metinle, her videoda aynı düzende (imza).

## Bilinen tuzaklar
- İç içe çizimde `c.globalAlpha = a` üst katmanın saydamlığını ezer → `c.globalAlpha *= a`.
- `lighter` birleşimle çok sayıda beyaz parlama → ekran beyaza boğulur; alfa 0.1–0.15, renkli parlama.
- Başlığı taşırken altındaki öğelerle (skor, etiket) çakışmayı still'de kontrol et.
- Python ses sentezinde farklı uzunluktaki dizileri toplarken kısa olanı sıfırla doldur; buffer sonunu aşan eklemelerde
  `if i >= N: return` koruması koy (yoksa broadcast hatası).
- `limbPoly` uç yayı ters → `anticlockwise=true`. Bulutta dikdörtgen dolgu kullanma (klip kullan). Beyaz kumaş bloom'da yanar → krem + düşük bloom.
- Kuş/taş gibi küçük çift noktalar "göz" gibi görünebilir → şekle detay ekle.
- Uzun dosyaları heredoc yerine dosyaya yaz; iç içe tırnaklara dikkat.
- Tam render ~2–3 dk; still kontrolü yapmadan render alma.
- Arka planda (`&`) çalışan ffmpeg stdin bekleyip sessizce durur → `ffmpeg -nostdin` ya da komutu `< /dev/null` ile çalıştır. Aynı anda en fazla 2–3 Chromium render (fazlası "browser closed" ile çöker).
