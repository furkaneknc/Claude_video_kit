# CV+ "Sen Seç" Dizisi: Bölüm 1 üretim paketi
Süre: toplam en fazla 55 sn (taha kuralı: 60 sn üstü keşfete düşmüyor).
Format: mahallepictures / saveo.house tarzı oylamalı hikâye dizisi (analiz: /mnt/project-files/arastirma/viral_secimli_hikaye_analizi.md).
**7 Aralık güncellemesi (taha kararı): Görselleri de Claude kodla çiziyor (sahne.js). Senin tek işin seslendirmeyi okuyup MP3'ü yüklemek.** Aşağıdaki görsel prompt'ları yalnızca arşiv için duruyor.
Üretim: `bash uret.sh 1 <çıkış> <vo.wav> [reklam.wav]` (secim.html + sahne.js + ses_secim.py).

---

## 1. Görseller
**Araç:** Karakter tutarlılığı için referans görsel kabul eden bir araç kullan: ChatGPT (görsel oluştur), Gemini (Nano Banana), Midjourney (`--cref`) ya da Higgsfield. Hangisini kullanacağın sana kalmış.
**Oran:** 9:16 dikey. **Yazı yok:** Görsellerde hiçbir yazı, logo ya da harf olmasın; ekrandaki tüm yazıları ben ekliyorum (AI araçları Türkçe yazıyı bozuyor).

### Adım 0: Karakter kartı (önce bunu üret, sonraki her görsele referans olarak ekle)
Bizim kahramanımız. Onların kasketli yuvarlak yüzlü adamına benzemesin diye bilerek farklı tasarlandı. Hardal kapüşonlu, yuvarlak gözlüklü, dağınık saçlı.

```
Character reference sheet of one original cartoon character, front view, 3/4 view and side view, full body, plain warm grey background. A young Turkish man in his mid-twenties, slim, slightly oversized head with simple expressive features, messy dark-brown hair falling on the forehead, round thin wire glasses, small stubble, mustard-yellow hoodie, dark navy jeans, white sneakers, a navy backpack. Graphic-novel illustration style, bold clean ink outlines, flat cel shading with soft cinematic light, warm amber and deep navy color palette. No text, no letters, no logos. 9:16.
```
Kaydet: `R0_karakter.png`

### Sabit stil cümlesi (her prompt'un sonuna eklenir)
`Same character as the reference image (mustard hoodie, round wire glasses, messy dark hair). Graphic-novel illustration, bold ink outlines, cinematic lighting, amber and navy palette, Istanbul setting. Vertical 9:16. No text, no letters, no logos, no watermark.`

### Sahne görselleri (8 adet)
Dosya adlarını aynen böyle kaydet; videoda bu sırayla kullanılıyor.

| Dosya | Ne anlatıyor | Prompt (sonuna sabit stil cümlesini ekle) |
|---|---|---|
| `01.png` | Kanca: iki teklif aynı anda | `Extreme close-up of the character's hands holding a smartphone in a dark room, the screen glowing brightly and lighting his face from below, his surprised eyes visible above the phone.` |
| `02.png` | Küçük kiralık oda, gece | `The character sitting on the edge of a narrow bed in a tiny rented room at night, staring at his phone, a single warm desk lamp, peeling wallpaper, a stack of unpaid bills on a small table, rain on the window.` |
| `03.png` | Plaza | `Dramatic low-angle shot of a giant glass skyscraper in Levent, Istanbul at golden hour, the character standing very small at the bottom looking up in awe.` |
| `04.png` | İlandaki küçük not | `Over-the-shoulder shot of the character reading a job listing on a laptop late at night, the screen a soft blur of glowing lines, his face reflected faintly in the dark window, eyes narrowed suspiciously.` |
| `05.png` | Girişim ofisi | `A small cozy startup loft in Kadıköy, Istanbul: five young people on beanbags and mismatched chairs, a whiteboard full of doodles, plants, string lights, pizza boxes; the character standing in the doorway with his backpack, smiling curiously.` |
| `06.png` | Patron senin yaşında | `A young startup founder of the same age, curly hair, black hoodie, enthusiastic grin, reaching across a messy table to shake hands with the character, laptops and coffee cups on the table.` |
| `07.png` | Hisse: ya batar ya ev olur | `The character holding a small glowing paper certificate in both hands; above it a dream-like translucent image splits in two: on the left a collapsing house of cards, on the right a warm small apartment with lights on.` |
| `08.png` | Son: hangisini seçiyorsun | `Extreme close-up of the character's face lit by the phone screen, determined but nervous, a single bead of sweat, his thumb hovering just above the screen.` |

İstersen her sahneden 2 varyasyon üret, en iyisini seçeriz.

---

## 2. Seslendirme (ElevenLabs)
Ses: CV kanalındaki anlatıcı, sakin ve samimi. Ayarlar: Stability 45 · Similarity 75 · Style 20 · hız 1.0.
Dosya adı: `CV_S01_teklif.mp3`. Metnin sonundaki reklam cümlesinden önce ~2 sn boşluk bırakman yeterli (bırakmazsan ben ayırırım).
Not: Metinde "POV" yok. "CV" seste "Sivi" diye yazıldı.

```
Aynı gün, iki iş teklifi aldın.
Hesabında on iki bin lira var, kira on beş bin. Ödemeye on sekiz gün kaldı.

Birincisi dev bir plaza. Ayda seksen beş bin.
İlanda küçük bir not var: "Mesai saatleri esnektir."
İK'ya soruyorsun: Bu rakam brüt mü, net mi? Cevap: Brüt. Yani eline geçen daha az.

İkincisi beş kişilik bir girişim. Ayda kırk bin.
Kurucusu senin yaşında. Maaşa ek hisse veriyor.
Şirket batarsa, hisse kâğıt olur. Tutarsa, bir gün bir ev eder.

İkisi de cevabı yarın sabah dokuzda istiyor.
Gece yarısı. İki mail de hazır.
Hangisini gönderiyorsun?

Yorumlara yaz: PLAZA ya da GİRİŞİM. Çoğunluk ne seçerse, ikinci bölüm onunla devam edecek.

Sivi'ni saniyeler içinde hazırla. Link profilde.
```
**Süre hedefi:** Hikâye kısmı en fazla ~46 sn olmalı. Reklam kartıyla birlikte video toplam **55 sn'nin altında** kalıyor (tahminim ~54 sn). Okuma 46 sn'yi geçerse ElevenLabs'te hızı 1.05–1.1 yap.

Doğruluk notu: Brüt ücretten gelir vergisi, damga vergisi ve SGK/işsizlik primi kesilir; net her zaman brütten azdır.

---

## 3. Ekranda benim ekleyeceklerim
- **Üst gösterge (HUD):** Bölüm noktaları · `BAKİYE 12.000 ₺` (kiradan az olduğu için kırmızıya döner) · `KİRA · 18 GÜN 15.000 ₺` · `STRES` göstergesi her gerilimde artar.
- **Altyazı:** Ortada, kelime kelime, anahtar kelime kehribar rengi.
- **Bilgi kartı:** Plaza İK ile yazışma: "Bu rakam brüt mü, net mi?" → "Brüt." → "ELİNE GEÇEN DAHA AZ" damgası.
- **Bölünmüş ekran (karar öncesi özet):** A · PLAZA 85.000 ₺ brüt / B · GİRİŞİM 40.000 ₺ + hisse.
- **Oylama kartı:** Siyah zemin, "PLAZA mı GİRİŞİM mi?", "Yorumlara tek kelime yaz", "Çoğunluk ne seçerse 2. bölüm onunla devam edecek".
- **Reklam kartı:** sonda, her zamanki CV+ reklam görseli.

## 4. Instagram açıklaması
```
İki iş teklifi aldın. Biri 85 bin, biri 40 bin. 💼

Plaza mı, girişim mi? Yorumlara tek kelime yaz:
PLAZA ya da GİRİŞİM

Çoğunluk ne seçerse 2. bölüm onunla devam edecek. 👇

#senseç #kariyer #işteklifi #maaş #interaktifhikaye
```
