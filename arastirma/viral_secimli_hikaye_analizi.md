# "Sen Seç" tarzı viral hikâye videoları: mahallepictures + saveo.house analizi
7 Aralık 2026. Instagram'a girişsiz bakıldı; 2 videonun kareleri tek tek incelendi.

## 1. Rakamlar
| Hesap | Takipçi | Örnek video | Beğeni / yorum |
|---|---|---|---|
| saveo.house (İngilizce, orijinal format) | 237 B | "You just stole $10 million" (Day 1), 87 sn | 1 Mn beğeni / 13,5 B yorum |
| mahallepictures (Türkçe uyarlama) | 26 B | "Yılbaşı biletin tuttu, 800 milyon" (Bölüm 1), 94 sn | 38,5 B beğeni / 4,6 B yorum |

mahallepictures dizisinin izlenmeleri (kendi özet videosundan): B1 1,4 Mn → B2 715 B → B3 428 B → B4 387 B → B5–6 ~160 B → Final 28 B. Yani **izlenmenin çoğunu 1. bölüm getiriyor**, sonraki bölümler hızla düşüyor. Yeni dizi = yeni 1. bölüm = yeni patlama şansı.

mahallepictures açıkça saveo.house'u Türkçeye uyarlamış (aynı tip yuvarlak yüzlü kasketli karakter, aynı oylama mekaniği). Gelirini de "AI dizi rehberi" PDF'i satarak yapıyor. Bir yorumcuya göre araçları: Claude (senaryo) + Higgsfield (görsel) + ElevenLabs (ses).

## 2. Format (neden tutuyor)
1. **İkinci tekil şahıs, sen kahramansın:** "Yılbaşı biletin tuttu." / "You just stole $10 million." İzleyici kendini koyuyor.
2. **Büyük para + ahlaki ikilem:** 800 milyon ama salonda sevmediğin 9 akraba var. Söyle mi, sakla mı?
3. **Oylama = yorum makinesi:** Açıklama: "Yorumlara tek kelime yaz: SÖYLE ya da SAKLA. Çoğunluk hangisini yazarsa 2. bölüm oradan devam eder." Tek kelimelik yorum çok kolay → binlerce yorum → algoritma iter. Bio: "Ne olacağına sen karar ver."
4. **Oyun HUD'u:** Ekranın üstünde sabit bir durum çubuğu: bölüm noktaları (1-2-3-4-5-F), bilet / bakiye / borç sayaçları (800 M → 640 M). saveo'da: Cash $10.000.000 · Spent $0 · Suspicion %35 (kırmızı bar). Video bir oyun gibi hissettiriyor, sayı değişince heyecan.
5. **Bilgi kartları (saveo):** Hikâyenin içinde gerçek bilgi: "10 M$ yüzlük = 100.000 banknot", "10.000 $ üstü nakit bankaya bildirilir", "Structuring = federal suç". Kurgu + öğrenme. mahalle'de de vergi hesabı kartı (%20 → 640 M).
6. **Kurgu ritmi:** Her 1,5–3 sn'de yeni görsel. Görseller çoğunlukla **hareketsiz AI illüstrasyonu** + hafif zoom/kayma. Gerçek AI video neredeyse yok.
7. **Altyazı:** Ortada, kelime kelime çıkan, anahtar kelime turuncu/pembe vurgulu, kalın sans-serif.
8. **Ses:** Sakin, samimi tek anlatıcı + gerilim müziği (mahalle: Trent Reznor tarzı sinematik).
9. **Bitiş:** "PART 2 TOMORROW · Comment HIDE or SPEND" kartı. Seri bağımlılığı.
10. **Süre:** 85–95 sn. Uzun ama her saniye bir bilgi ya da karar var.

## 3. Bizim üretim hattımız ne kadarını yapabilir (dürüst)
**Kodla birebir yapabildiklerimiz (zaten elimizde):** HUD/sayaçlar, kelime kelime vurgulu altyazı, saveo tarzı bilgi kartları ve sayı animasyonları, zoom/kayma/geçişler, ElevenLabs sesine senkron, müzik/efekt, oylama kapanış kartı, sondaki uygulama reklam kartı.

**Yapamadığımız:** O sinematik, ışıklı, tutarlı karakterli **AI illüstrasyonlarını** üretmek. Elimde görsel üreten bir yapay zekâ modeli yok; karakterleri ve mekânları kodla (canvas) çiziyorum. Kodla çizim CV+/Solitaire videolarımızdaki seviyede kalır: temiz ve renkli ama o "çizgi roman + film ışığı" kalitesine ulaşmaz.

**Çözüm, hibrit:** Ben senaryoyu, sahne listesini ve her sahne için hazır görsel prompt'unu (karakter tarifi sabit) yazarım. Sen görselleri bir AI görsel aracında üretip (ChatGPT görsel, Gemini, Midjourney ya da Higgsfield) yüklersin, sesi ElevenLabs'te okursun. Geri kalan her şeyi (HUD, altyazı, bilgi kartları, kamera hareketi, ses, oylama kartı, reklam) ben birleştiririm. Bölüm başına ~15–25 görsel.

Not: Karakteri kopyalamayalım (yuvarlak yüzlü kasketli adam onların kimliği). Kendi maskotumuzu tasarlayalım.

## 4. Kanallarımıza uyumu
- **CV+ (en uygun):** "Sınıf atlatan" duygusu doğrudan iş/maaş/kariyer. HUD: Maaş · Birikim · Elenme riski. Bilgi kartları gerçek işe alım bilgisi (ATS, 6 saniye kuralı, maaş pazarlığı). Sonda CV+ reklamı doğal.
- **Solitaire:** Hesap 2 Kartopu serisine kilitli; bu format yeni bir 3. hesap gerektirir. Şimdilik önermiyorum.
- **Kıssa Vakti:** Dinî içerikte "çoğunluk karar versin" oylaması uygun değil. Önermiyorum.

## 5. Deneme: CV+ "Seç Bakalım" Bölüm 1 (taslak)
**Başlık kancası:** "İki iş teklifi aldın. Biri 85 bin, biri 40 bin."
**HUD:** Bölüm ●○○○○ · Maaş: — · Birikim: 12.000 TL · Kira: 18 gün kaldı

Seslendirme taslağı (~85 sn):
> İki iş teklifi aldın. Aynı gün. Biri ayda 85 bin lira. Diğeri 40 bin.
> 85 binlik iş, büyük bir şirket. Plaza, kartvizit, unvan. Ama ilanda küçük bir not var: "Mesai saati esnektir." Herkes bunun ne demek olduğunu biliyor.
> 40 binlik iş, küçük bir girişim. Beş kişilik ekip. Patron senin yaşında. Hisse teklif ediyor. Şirket batarsa elinde hiçbir şey kalmaz.
> (Bilgi kartı) Türkiye'de yeni mezunların ilk işte ortalama kalma süresi bir buçuk yıl civarında. Yani bu karar bir ömür değil, ama ilk basamak.
> Hesabında 12 bin lira var. Kiraya 18 gün kaldı.
> 85 bin dersen kiran dert olmaz. Ama ilk hafta gece yarısı maili gelecek.
> 40 bin dersen kemer sıkacaksın. Ama şirket tutarsa... o hisse bir gün bir ev eder.
> İki şirket de cevabını yarın sabah dokuzda bekliyor.
> Hangisi? Yorumlara tek kelime yaz: PLAZA ya da GİRİŞİM. Çoğunluk ne derse 2. bölüm oradan devam eder.
> (Reklam) Ve o başvurulara giden CV... CV+ ile birkaç dakikada hazır. Biyografideki linkten indir.

(Bilgi kartındaki istatistik yayından önce doğrulanmalı; doğrulanmazsa çıkarılır.)
