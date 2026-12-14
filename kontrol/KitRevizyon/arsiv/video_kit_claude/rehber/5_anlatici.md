# 5 — Anlatıcı (ElevenLabs) ve Seslendirme Metni

## Anlatıcı olsun mu?
- **Şart:** hikâye (F1), "nasıl çalışır" (F10).  **Önerilir:** bilgi (F2), mit-gerçek (F4), sıralama (F5).
- **Gereksiz:** tahmin/bulmaca (F3 — izleyici düşünürken ses onu böler), loop/ASMR (F7), POV (F12).
- Karışık kanallarda profilde "formata göre" yaz.

## Arketipler (kullanıcıya bunlardan konsepte uyan 3'ünü sor)
ElevenLabs'te **Voice Library**'de Türkçe filtreleyip aşağıdaki tarife uyan sesi ara; ses adlarını kullanıcıya örnek olarak ver,
seçimi kullanıcı yapar. Model: kullanıcının kullandığı güncel çok dilli model (ör. Eleven v4). Ayarlar başlangıç noktasıdır.

| Arketip | Ne zaman | Tarif | Stability / Similarity / Style / Hız |
|---|---|---|---|
| Sıcak hikâyeci | dini, tarihî, duygusal | orta-tok erkek, yumuşak, kitap okur gibi (Kıssa Vakti: "Fatih – Warm Turkish Audiobook") | %60 / %75 / 0 / 1.0 |
| Gizemli belgesel | sırlar, Soğuk Savaş, şifreler | derin erkek, gerilim kuran duraklamalar | %40 / %75 / %30 / 0.95–1.0 |
| Enerjik genç | oyun, rekor, bilgi | hızlı, gülümseyen ton, genç erkek/kadın | %35 / %70 / %45 / 1.05–1.1 |
| Sakin bilge (kadın) | sağlık, psikoloji, eğitim | net, güven veren kadın sesi | %55 / %75 / %15 / 1.0 |
| Samimi arkadaş | mizah, günlük hayat | konuşur gibi, doğal | %35 / %70 / %35 / 1.05 |
| Haber spikeri | rekor, son dakika tadında bilgi | net diksiyon, tempolu | %55 / %80 / %10 / 1.05 |

Kanal boyunca **aynı ses** kullanılır (tanınırlık). Kullanıcının başka kanalı varsa farklı ses seç ki kanallar karışmasın.

## Metin uzunluğu (Türkçe, ~2.1–2.4 kelime/sn, duraklamalar dahil)
20 sn ≈ 45 kelime · 30 sn ≈ 65 · 45 sn ≈ 100 · 55 sn ≈ 120 · 60 sn ≈ 130.

## Yazım kuralları (ElevenLabs doğru okusun)
- Sayılar yazıyla: "bin dokuz yüz seksen dört", "otuz beş milyon". Kısaltmalar açık: "Hz." → "Hazreti", "vb." → "ve benzeri".
- Duraklama: "..." (kısa), yeni paragraf (orta). Tırnak işareti kullanma; alıntı "dedi ki: …".
- Yabancı isimler yanlış okunursa okunuşla yaz ve kullanıcıya not düş (ör. "Pajitnov" sorun olursa "Pajitnof").
- Kısa cümleler. İlk cümle kanca; son cümle ibret, bugüne köprü ya da yorum sorusu ("Sen bu oyunu ilk nerede oynamıştın?").
- Kullanıcıya **tek bir kopyala-yapıştır kod bloğu** ver; sahne başlığı, zaman damgası, emoji koyma.
- Dosya adı iste: `V07_konu.mp3`. 2–3 kez üretip en iyisini seçmesini söyle.

## Anlatıcısız videolarda ses
- Müzik + efekt koddan sentezlenir (`ornekler/bulmaca_tahmin_blockluma/muzik_efekt.py`): akor pad, vuruş, arpej + olay sesleri
  (tık, whoosh, ding, patlama, parıltı). Olaylar müziğin vuruşlarına denk gelirse daha tatmin edici olur.
- Ekran yazısı büyük ve kısa olsun (en fazla 6–7 kelime/satır).

## Instagram AI etiketi
Gerçekçi yapay zekâ sesi kullanılan videolarda yüklerken **"AI etiketi ekle" AÇIK**. Anlatıcısız, tamamen çizim/animasyon videolarda gerekmez.
