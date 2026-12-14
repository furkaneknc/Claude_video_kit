# taha'nın kesin kuralları (her videoda uy)

Bunlar aylarca süren geri bildirimlerden çıktı. Bir kural formatın kendi dosyasıyla çelişirse **buradaki kazanır**;
taha sohbette yeni bir şey söylerse **o kazanır** (ve buraya not edilmesi gerekir).

## Süre ve yapı
- **Reels toplam ≤ 55 sn, reklam kartı dahil.** Hikâye sesi ~40–42 sn hedefle.
- **Sondaki uygulama reklamı (sesli cümle + mağaza kartı) her zaman kalır.** Solitaire'de kart en az **6 sn** (CV+ Rick motorunda 4,5 sn olarak teslim edildi; taha istemedikçe değiştirme). Son hikâye kelimesinden
  ~1,6–2 sn sonra başlar (doğrudan bağlanınca anlam kayıyor). taha sormadan asla kaldırma ya da kısaltma.
- Videoda **bölüm numarası ve seri adı yazılmaz** (ilk karede "BÖLÜM 12" gibi ders görünümü kaydırılıyor).
- İlk kare = kanca. İlk saniyede hareket ve büyük, tek cümlelik merak. Tarih/yer ilk cümlede olmaz.

## Seslendirme
- Sesi **taha ElevenLabs'te kendisi üretir** (API anahtarı yok). Sen metni yazarsın, o MP3 yükler.
- Metni tek parça yaz. `[pause]` koyma. Solitaire’de varsayılan kayıt yalnızca hikâyedir. Kitteki 7,66 saniyelik sesli reklam bir kez eklenir. Doğal duraklamalar sığıyorsa kalsın. Süre aşımında sessizliğin ortasından gereken kadar al ve zamanları yeniden eşleştir.
- Seste **"POV" kelimesi söylenmez** (saçma duruyor). Ekranda yazı olarak olabilir.
- ElevenLabs okunuşu: yabancı adları okunduğu gibi yaz (Champollion → "Şampolyon", Daily Telegraph → "Deyli Telegraf"),
  sayıları yazıyla yaz ("bin dokuz yüz kırk dört"). Ekrandaki altyazıda doğru yazılış çıkar.
  CV+ için: "CV" → metinde "Sivi", "ATS" → "Ey Ti Es".
- ElevenLabs limiti harfle sayılıyor; taha "kısa metin" isterse reklam cümlesini seslendirtme, eski reklam sesini kullan.

## Görsel
- **Solitaire · Kelimeyle Çözüldü için ana görsel kalite referansı B76 Grönland** (`motor/kelime/ep76.js`). Ayrıntılı mekânları, bağımsız hareket eden katmanları ve doğal renk uyumunu koru. B75 Pul’un açılışını, B77’nin merak kurgusunu ve B78’in açılışa dönüşünü incele. Eski Bluetooth taslağının 23–26. saniyelerinde beğenilen özellikler renk uyumu ve görüntü kalitesiydi. Paleti hikâyenin mekânına göre seç. Gün batımı zorunlu değil. Mavi, mor ve turuncu degrade zeminlerden kaçın.
- Kamera hareketi ve reklam geçişleri boyunca görüntü dört kenarı da doldursun. Render sonrasında tüm karelerde siyah şerit kontrolü yap.
- **Solitaire · Kelimeyle Çözüldü** için B45–74'ü referans al. CV+ karakterlerini ve ofis düzenini karıştırma. Karakterleri her bölümün dönemine göre tasarla. Teknoloji hikâyelerinde B55'in laboratuvarı, tam boy karakterleri ve bej ekranı örnek alınır. Soru ve cevaplarda serinin taçlı kategorisi, kapalı harfleri ve krem kartları kullanılır.
- **Bir şey anlatan, animasyonla görsel olarak zengin videolar** en çok beğeniliyor. Basit beyin testi/quiz videoları zayıf bulunuyor.
- **Arka planlar detaylı olmalı**: düz renk zemin + ışık huzmesi YOK. Her sahnede mekânı anlatan katmanlı dekor
  (saray, liman, meclis, laboratuvar…). Kart/soru sahnelerinde mekân kararır ama kaybolmaz (`dimOver`).
- Karakterler: yuvarlak beyaz kafalı, ifadeli, döneme uygun şapka/kıyafet (kendi tasarımımız; başka kanalın karakterini kopyalama).
- Altyazı: 1–2 kelime, büyük, beyaz + siyah kontur, vurgulu kelime sarı (`*vurgu*`).
- Görüntü ~2 sn'de bir değişir; 10 sn'de en az 6 efekt (whoosh, pop, kart çevirme vb.).
- Anlatıcılı Solitaire videolarında uygulamanın oyun tahtası/arka planı kullanılmaz; ama **uygulamanın kart dili**
  (krem kelime kartları, taçlı kategori kartı) hikâyenin düğümünde kullanılır.
- Art arda tıpatıp aynı görünüm olmasın: her bölümün mekânı/paleti hikâyesine göre değişir (seri kimliği aynı kalır).

## Hikâye / kurgu
- Kelimeyle Çözüldü'de izleyiciyi olayın içine çeken konulara öncelik ver. B76'daki “Buraya taşınır mıydın?” gibi kişisel bir karar veya ilk bakışta şaşırtan bir çelişki iyi bir başlangıç olabilir. Kelime ortaya çıktıktan sonra izleyicinin merak ettiği sonucu da göster.
- İlk üç saniyede izleyicinin aklına bir soru düşür. Şaşırtıcı bir hareket, kişisel bir karar veya gündelik bir alışkanlıkla başla. Tarih ve yeri sonraya bırak.
- Şüpheyi karakterin tepkisi, kısa bir konuşma balonu veya iki farklı davranışla göster. Belgelenmemiş bir repliği tarihî alıntı gibi sunma.
- Baskı olsun: süre, sayı, tehlike.
- Sorudan hemen önce ipucu ver; izleyici tahmin edebilmeli. Soru: "Sence … ne? Tahminini yorumlara yaz."
- Cevaptan sonra bir son ters köşe (videoyu başa saran şaşırtıcı bilgi).
- Her cümle bir olay; kuru bilgi cümlesi en fazla bir tane. **Ders cümlesi yok.**
- Gerçek olaylar doğru olmalı; her metnin altına kaynağı yaz. Emin olunmayan ayrıntıyı doğrula, anlatıysa kaynağına atfet veya çıkar. Kaynakları seslendirme metninden ayrı tut.

## Solitaire çalışma sırası
- Yeni konu önerirken üç seçenek ver. Kullanıcı önce fikri seçmek istiyorsa seçim gelmeden üretme. Konu seçildiğinde metinden önizlemeye kadar ilerle.
- İlk karede hareket, ilk üç saniyede merak. Kapakta ve tahmin öncesinde cevabın yazısı, silueti veya ayırt edici görseli görünmesin. İpucu tahmin edilebilir olsun.
- Aynı kelime başlıkta ve altyazıda üst üste tekrarlanıyorsa gereksiz etiketi kaldır. Kart sayısını Türkçe yazımla kontrol et. Açılışı, cevap anını ve reklam geçişini sesli dinle.
- Önizleme, final ve ilk üç saniye kliplerini ayrı adlarla sakla. Kullanıcı yalnızca video ve açıklama istediğinde ZIP’e bunları bölüm klasörleri içinde ekle. Açıklama kolay kopyalanan UTF-8 metin olsun.

## Teslim ve düzen
- Dosyalar **düzenli ve kolay bulunur** olmalı: kanal/hesap klasörü, tutarlı adlar (`H2_70_konu.mp4` + `H2_70_konu_kapak.jpg`).
- Her bölüme Instagram açıklaması (+ hashtag) ve **sabit yorum** (cevap; 1 gün sonra sabitlenir) yazılır.
- Her hesabın numaralandırması ayrıdır.
- Çok video birikince parça parça zip'le (tek zip ~1 GB'ı geçmesin).

## Paylaşım
- taha Instagram **Deneme Reels (Trial Reels)** kullanıyor; istatistikleri (izlenme, ort. izlenme süresi, 3 sn kalma, beğeni,
  kaydetme, paylaşım, yorum) paylaşır. Yeni metinleri bu verilere göre ayarla (`ogrenilenler.md`).
- Gerçek yüzlü UGC videolar tutmadı → animasyonda kal.
