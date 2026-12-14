# Format: "Sen seç" oylamalı hikâye dizisi (deneme aşamasında, CV+ için)

Analiz: `arastirma/viral_secimli_hikaye_analizi.md` (mahallepictures / saveo.house tarzı). Motor: `motor/secim/`.
- 2. tekil şahıs kahraman, büyük para/ikilem, üstte oyun HUD'u (bölüm noktaları + bakiye/kira/stres sayaçları), bilgi kartları
  ("Bilmen gereken"), kelime kelime vurgulu altyazı, 1,5–3 sn'de kesme.
- Sonda "SEN SEÇ: A ya da B — yorumlara tek kelime yaz, çoğunluk 2. bölümü belirler" + reklam.
- Toplam ≤ 55 sn (hikâye sesi ~46 sn).
- Görseller tamamen kodla (taha AI görsellerini "hareketsiz" buldu, "her şeyi kendin tasarla" dedi): `sahne.js` ART['01'..'08'],
  kahraman hardal kapüşonlu yuvarlak gözlüklü (kendi maskotumuz; referans kanalın karakterini kopyalama).
- Veri `secim_data.js` SEC[ep]; ses `ses_secim.py` (gerilim müziği, whoosh/boom, yağmur, kalp, saat, riser).
- B01 "Plaza ya da Girişim" önizlemesi yapıldı, paket `motor/secim/B01_uretim_paketi.md`; MP3 (CV_S01_teklif.mp3) bekleniyordu.
```bash
bash araclar/kareler.sh secim 1 /tmp/s1.jpg
bash motor/secim/uret.sh 1 /tmp/o1 [vo.wav|-] [reklam.wav]
```
MP3 geldiğinde caps zamanları `motor/kelime/prep.py` mantığıyla (sessizlik + hece çekirdeği DP) doldurulmalı; bu motorda hazır hizalayıcı yok,
prep.py'yi uyarlayarak yaz.
