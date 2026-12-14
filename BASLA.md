# Video üretim kiti

**14 Aralık 2026 · Solitaire / Kelimeyle Çözüldü · B75–78 revizyonu**

Türkçe, kısa ve doğrudan konuş. Kitin ana akışı Solitaire Kelime Eşleştirme, Hesap 2. Diğer kanalların ayrı motorları ve kuralları korunuyor.

## “Kiti başlat” denince

1. [Tercihleri](TERCIHLER.md), [kanal kaydını](kanallar/solitaire.md) ve [üretim rehberini](formatlar/kelimeyle_cozuldu.md) oku. Güncel bölüm ve ses numarasını kanal kaydından al. Eski örneklerdeki numaraları kullanma.
2. Yeni fikir isteniyorsa geçmiş bölümleri ele. **Üç farklı fikir** sun. Her birinde ilk üç saniyede duyulacak cümle, görülecek hareket, tahmin edilecek kelime ve son sürpriz olsun. Önerileri kısa tut. Kullanıcı seçim yapmak istiyorsa seçimini bekle.
3. Konu seçilmişse tekrar sorma. Kaynağı kontrol et, metni ve sahneleri üret, önizlemeyi göster. Bir hikâyeyi fazla kesin anlatmamak için tarihî iddiaların yerini, dönemini ve kimler için geçerli olduğunu doğrula.
4. MP3 gelmişse adıyla birlikte içeriğini de dinle. Mevcut bölümle eşleştir ve sesli finali tamamla. Aynı bölümün yeni kopyasını açma. Çelişkili numaraları kayıtla karşılaştır, gerekirse yalnızca bu farkı sor.
5. Yeni bölüm tamamlanınca kanal kaydına konu, cevap, ses dosyası ve durumu yaz. Kullanıcının geri bildirimini [öğrenilenlere](ogrenilenler.md) geçir. Yayın verisi paylaşılmadıysa izlenme başarısı varsayma.

## Solitaire için hızlı başlangıç

- **Görsel ölçü B76 Grönland.** [B75](ornekler/B75_sahneler.jpg) açılış, [B76](ornekler/B76_sahneler.jpg) doğal renk ve derinlik, [B77](ornekler/B77_sahneler.jpg) cevabı gizleme, [B78](ornekler/B78_sahneler.jpg) ilk sahneye dönüş örnekleridir. Bluetooth taslağı kullanımdan kaldırıldı.
- Sadece `motor/kelime/` kullan. CV+ ofisi, karakterleri ve sunum düzenini bu seriye taşıma. Mavi, mor ve turuncu degrade zeminlerden kaçın. Her bölümün doğal paletini mekândan seç.
- **İlk üç saniye ayrı bir çıktı.** Cevap kapakta, dekorlarda ve tahminden önceki altyazılarda görünmesin. Sonucu açılan harflerden sonra göster.
- **Kullanıcının ElevenLabs kaydı hikâyeyi içerir.** Sesli Solitaire kapanışı kitte hazırdır. Gelen dosyada reklam da varsa ikinci kez ekleme. Konuşma hızını koru. Gerektiğinde sessizlikleri kısalt.
- 1080 × 1920, 30 FPS, reklamla en fazla 55 saniye. Hem önizlemeyi hem finali dört kenarda tara. Soru, cevap, ses geçişi ve son mağaza görselini ayrıca incele.

## Ortam ve ilk test

Kit kökünde Node.js 18+, Playwright, Chromium veya Edge, FFmpeg, FFprobe ve NumPy yüklü Python 3 kullan. Windows’ta PowerShell yeterli. macOS ve Linux’ta Python komutu `python3` olabilir. Eksik bağımlılıkları kurulumdan önce kontrol et. Windows'ta Python için `python -m pip install numpy`, Node için `npm install playwright` kullanılabilir. Kurulu tarayıcı yoksa `npx playwright install chromium` komutunu kullan.

```powershell
python -X utf8 araclar/kelime.py 78 kontrol/deneme --kontrol
```

Bu test B78’in sahnelerini, sürelerini ve mağaza görsellerini denetler. Yeni araç Playwright’ı kitte veya Node kurulumunun yanında, Windows’ta Edge’i ve gerekirse Streamlabs OBS’nin FFmpeg araçlarını arar. Gerekirse `PLAYWRIGHT` değişkenine Playwright’ın `index.mjs` yolunu, `CHROME` değişkenine tarayıcının yolunu ver. Hazırlık ve final komutları [üretim rehberinde](formatlar/kelimeyle_cozuldu.md).

## Diğer kanallar

- CV+ için [format](formatlar/rick_cv.md) ve [kanal](kanallar/cv_plus.md).
- Oylamalı hikâye için [Sen seç](formatlar/secimli_hikaye.md).
- Yeni uygulama için [kanal kurma rehberi](rehber/0_YENI_KANAL_KURMA.md) ve `rehber/1–7`.
- Diğer motorların Bash komutları için macOS, Linux veya WSL kullanılabilir. Toplu üretimde istenen adedi koru, büyük partileri beşerli gruplara ayır.

## Klasör haritası
```
BASLA.md              ← bu dosya
TERCIHLER.md          ← taha'nın kesin kuralları
ogrenilenler.md       ← istatistik dersleri
formatlar/            ← her video formatının tarifi (kalıp, kurgu kuralları, komutlar)
kanallar/             ← uygulama/kanal bilgileri, yapılan bölümler, numaralar
motor/kelime/         ← "Kelimeyle Çözüldü" motoru (Solitaire Hesap 2, B45–69 ve B75–78 sahneleri dahil)
motor/rick/           ← CV+ Rick Clips tarzı motor (B34–45 sahneleri dahil)
araclar/              ← kelime.py ve kenarlar.py, diğer formatların yardımcı araçları
rehber/               ← genel kanal kurma rehberleri (eski kit, yeni uygulama için)
ornekler/             ← gerçek seslendirme metinleri, açıklamalar, kontrol karesi örneği
arastirma/            ← viral format analizleri (Rick Clips, seçimli hikâye)
kurulum.sh
```
