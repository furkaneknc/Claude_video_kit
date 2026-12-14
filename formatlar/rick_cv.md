# Format: CV+ "Rick Clips tarzı" anlatıcılı hikâye (CV B34+)

İlham: YouTube'daki Rick Clips ("herkes aptal sandı ama haklıydı") anlatım kalıbı; karakterler ve tasarım **bizim** (yuvarlak beyaz kafalı
düz çizim karakterler). Analiz: `arastirma/rick_clips_analizi.md`. Motor: `motor/rick/`. Kanal: `kanallar/cv_plus.md`.
Gerçek metinler: `ornekler/rick_metinleri_B34-45.md`.

## Neyi tuttu, neyi tutmadı (taha'nın geri bildirimi)
- **Tuttu (B34 süslü CV vs ATS, B35 maaş çapası):** iki rakip + görünmeyen bir kural + sonda rakamlı ödeme ("yüzde on iki" vs "yüzde doksan dört").
- **Tutmadı (B36, B37, B41–43):** sonu belli, ders veriyor, soru cevaptan sonra geliyor, kahraman izleyici değil, ödül küçük, tartışma yok.
- Kural: **sonu verme, ders cümlesi yok, iki tarafı da haklı ikilem, izleyici karar verir.** İlk cümlede sır + alay/haksızlık + ters köşe.
- Dönüşümlü iki deneme alt formatı:
  1. **"Sen olsan?"** — 2. tekil şahıs, üstte HUD (maaş/teklif/karar sayacı, `window.OVERLAY`), sonda iki seçenekli kart (`ask`, `askNote`).
     Ör. B44 KAL mı GİT mi.
  2. **Sonu yorumda Rick hikâyesi** — "Sence işi kim aldı? Cevap bir sonraki videoda." Ör. B45 erken gelen aday.

## Metin kuralları
- ≤ ~435–480 harf (taha'nın ElevenLabs limiti harf sayıyor). Hikâye ~35–45 sn.
- Reklam cümlesini seslendirtme; motor hazır reklam sesini kullanır (`motor/rick/vo/R37.wav`, "Sivi'ni saniyeler içinde hazırla. Link profilde.").
- "CV" → "Sivi", "ATS" → "Ey Ti Es", "İK" → "İ Ka" (ekranda doğru yazılış).
- Her metnin altında: ekrandaki soru kartı metni + Instagram açıklaması + hashtag'ler.

## Bölüm verisi ve sahneler
- `motor/rick/rick_data.js`: `RK[46] = { name:'konu', ask:['Sence kim aldı?','EMRE','ZEYNEP'], askNote:'Cevap bir sonraki videoda', caps:[[null,null,'Metin *vurgu*','çekim'], …] }`
- `motor/rick/ep46.js`: çekim fonksiyonları `SC.<çekim> = (c, lt, s, T) => {…}`, altyazı y: `SC_CAPY.<çekim>`.
  Hazır dekorlar `sahneler.js` (nightRoom, cafe, office, interviewRoom, chat, busInside, busCity), karakterler `kit.js` (`PP.*`, `person`, `pillT`).
  Benzer eski bölümü (`ep44.js`, `ep45.js`) kopyalayıp başla.
- Her bölüm hikâyesine göre kendi görünümü (gece ofisi, sabah, kafe…), art arda aynı görünüm yok.

## Üretim
```bash
bash araclar/kareler.sh rick 46 /tmp/r46.jpg                       # kontrol kareleri (bak!)
NOAD=1 python3 motor/rick/hizala.py 46 CV_46_konu.mp3 /tmp/v46 [hız=1.0] [maxsessizlik=0.22]
#   → /tmp/v46/V46.wav (+ R46.wav reklam varsa), rick_data.js'e zamanlar yazılır. NOAD=1: MP3'te reklam cümlesi yok.
bash motor/rick/uret.sh 46 /tmp/o46 /tmp/v46/V46.wav motor/rick/vo/R37.wav
```
55 sn'yi aşarsa `hizala.py`'yi hız parametresiyle (ör. 1.03) tekrar çalıştır.
Ad: `CV_46_konu.mp4` + `_kapak.jpg`; açıklama `cv/aciklamalar.md` düzeninde.
