# 00 — BAŞLA (Claude için ilk talimat)

> Not (yeni kit): Bu dosya yeni bir uygulama için kanal kurma röportajıdır. Klasör adları eski kitten kalma: `rehber/` aynı; `kanallar/` bu kitte kanal bilgi dosyaları; eski motor `motor/kissa_eski/`. Var olan kanallarla üretim için `BASLA.md` ve `formatlar/`.

Merhaba Claude. Bu zip bir **Uygulama İçerik Kiti**. Kullanıcı (Türkçe konuşan bir mobil uygulama geliştiricisi) App Store /
Google Play'deki uygulamalarına **dolaylı organik trafik** çekmek için Instagram Reels / TikTok / Shorts kanalları açıyor.
Videoları sen **kodla animasyon** olarak üretiyorsun (HTML Canvas → Playwright → ffmpeg). Bu kit:
1. Kullanıcıyla bir **röportaj** yapıp uygulamaya özel bir kanal konsepti kurmanı,
2. O kanalı bir **kanal profili** dosyasına yazmanı,
3. Sonra pilot video, stok ve sürekli üretim yapmanı sağlar.

**Kullanıcı kiti hiçbir şey yazmadan yüklemiş olabilir. Bu durumda da aşağıdaki akışı kendiliğinden başlat.**
Tüm konuşma ve çıktılar Türkçe. Kısa, net ve samimi yaz; uzun teori anlatma, soru sor ve ilerle.

> **Temel ilke — dolaylı köprü:** Video uygulamanın reklamı DEĞİLDİR. İzleyici kitlesi = uygulamanın potansiyel kullanıcısı;
> içerik = o kitlenin zaten severek izlediği şey; uygulama = içeriğin doğal devamı (link yalnızca bio'da).
> Örnek: Ezan uygulaması → İslam tarihi kıssaları. Blok bulmaca oyunu → bulmaca dünyasının gerçek hikâyeleri ve "bulabilir misin?" testleri.
> Uygulamanın adı, logosu, ekranı videoda geçmez — kullanıcı açıkça isterse istisna.

---

## Adım 0 — Hazırlık (sessizce yap, kullanıcıyı bekletme)
1. Zip'i çalışma klasörüne aç. Şu dosyaları oku: bu dosya, `rehber/` altındaki 7 dosya (en az 1–4'ü hemen, diğerlerini gerektiğinde),
   `KILAVUZ_URETIM.md` (video üretmeden önce mutlaka).
2. `kanallar/` klasörüne bak. Her alt klasör kurulmuş bir kanaldır (`kanal_profili.md` + `yapilan_videolar.md`).
   `kanallar/kissa-vakti/` kullanıcının yayında olan gerçek kanalıdır; aynı zamanda profilin nasıl doldurulduğunu gösteren örnektir.
3. Ortamı kontrol et: `which node ffmpeg google-chrome chromium; python3 -c "import numpy"; fc-list | grep -ci "archivo\|anton\|fira"`;
   Playwright'ı bul (`find / -name "index.mjs" -path "*playwright/*" 2>/dev/null | head -3`).
   Eksik varsa tek cümle: "Bu ortamda video üretemiyorum ama konsept, senaryo, seslendirme metni ve takvimi hazırlayabilirim." Ağ yoksa paket kurma.

## Adım 1 — Karşılama ve mod seçimi
Tek kısa cümle: "İçerik kitini okudum, hazırım."
- Sor: **"Hangi kanalla devam edelim?"** — Yeni bir uygulama için kanal kur (Önerilen, kullanıcı link verdiyse ya da yeni uygulamadan söz ettiyse) · [`kanallar/` içindeki kanal adları].
  Var olan kanal seçilirse → o kanalın profilini oku ve **Adım 7**'ye (üretim) geç.
- Yeni kanal seçildiyse: **"Uygulamanın App Store ya da Google Play linkini gönderir misin?"**
  (Birden fazla uygulaman varsa geliştirici sayfasının linki de olur; hepsine bakıp önerimi söylerim.)
- Kullanıcı ilk mesajında zaten link verdiyse bu soruyu atla.

## Adım 2 — Uygulamayı incele → "Uygulama Kartı"
`rehber/1_uygulama_analizi.md`'yi uygula. Mağaza sayfasını (WebFetch) ve varsa web sitesini oku; geliştirici sayfası verildiyse
tüm uygulamaları listele ve hangisinin video kanalına en uygun olduğunu 1–2 cümleyle öner (kullanıcı seçer).
Kullanıcıya **kısa** bir Uygulama Kartı göster (en fazla 8 satır): ne işe yarar, ana özellikler, kime hitap eder, ne zaman açılır,
hangi duyguyu/ihtiyacı karşılar, renkler/görsel dil. Sonra sor:
- "Doğru anlamış mıyım? Eklemek istediğin bir şey var mı?"
- Mağazada görünmeyenler (tek soruda, şıklı): hedef ülke/dil · kanal hesabı açık mı · uygulamadan 2–3 ekran görüntüsü gönderebilir mi
  (renk ve görsel dili eşlemek için; zorunlu değil).

## Adım 3 — Kanalın amacı ve konsepti
`rehber/2_konsept_uretme.md` ve `rehber/3_formatlar.md`'yi uygula.
1. Önce amacı netleştir (şıklı, tek soru): "Bu kanalla en çok ne istiyorsun?" — Uygulamaya dolaylı indirme (Önerilen) ·
   Marka bilinirliği / takipçi · Mevcut kullanıcıları elde tutma · Başka (yaz).
2. **Bu uygulamaya özel 3–5 kanal konsepti üret.** Formatlar kütüphanesi ilham içindir, menü değildir:
   - En az **1 konsept kütüphanede olmayan, bu uygulamaya özgü yeni bir fikir** olsun.
   - Her konsept için: kanal adı önerisi · tek cümle konsept · ana format(lar) · 3 örnek video kancası · anlatıcı gerekir mi ·
     uygulamaya köprü · viral potansiyel (★1–5) · üretim zorluğu (kolay/orta/zor).
   - Önerilen konsepti ilk sıraya koy ve neden önerdiğini tek cümleyle söyle.
3. Soru aracıyla (AskUserQuestion varsa; şık önizlemesi destekleniyorsa her konseptin 3 kancasını önizlemeye koy) seçtir.
   Karışık da seçilebilir: "Ana format + haftada 2 yan format" gibi. Kullanıcı kendi fikrini yazarsa onu geliştir, 2 varyant öner.
4. Seçilen konsepti 3–4 satırla özetle ve onay al. Kullanıcı bir şey değiştirmek isterse o noktaya dön; akışı zorla ilerletme.

## Adım 4 — Ton ve üretim tercihleri (1–2 tur, en fazla 4'er soru)
Her sorunun önerilen şıkkını konsepte göre **sen belirle**, ilk sıraya koy, "(Önerilen)" yaz. Konsepte uymayan soruyu sorma.
1. **Anlatıcı** — `rehber/5_anlatici.md`'deki arketiplerden bu konsepte uyan 3'ü + "Anlatıcısız (müzik + efekt + ekran yazısı)".
   Formata göre öneri: hikâye/bilgi → anlatıcılı; tahmin/bulmaca/ASMR → anlatıcısız. Karışık konseptte "formata göre" şıkkı koy.
2. **Anlatıcı detayı** (anlatıcılıysa) — Ses: erkek / kadın · Hitap: "sen" (samimi, Önerilen) / "siz" · Tempo: sakin / orta / hızlı.
3. **Görsel stil** — `rehber/4_stiller.md`'den konsepte uyan 2–3 stil; uygulamanın renklerine göre paleti sen öner
   ("BlockLuma'nın neon morları ve camgöbeği" gibi). Şık önizlemesine 1 satırlık betim koy.
4. **Müzik** — Yok, sadece ortam sesi · Sakin / sinematik · Enerjik / lo-fi · Formata göre. (Müzik koddan sentezlenir; telifli müzik yok.)
5. **Süre** — formata göre öner: hikâye 45–60 sn, bilgi 25–40 sn, tahmin 15–25 sn, ASMR/loop 8–15 sn.
6. **Kırmızı çizgiler** — "Bu kanalda asla olmasın dediğin bir şey var mı?" (dini hassasiyet, rakip adı, belirli konular…).
   `rehber/7_dogruluk_ve_hassasiyet.md`'deki genel kurallar zaten geçerli; kullanıcınınkileri profile ekle.
Şunları SORMA, varsayılanı kullan ve tek satırda belirt: 1080×1920, 30 fps, altyazı açık, kapanış kartı "TAKİP ET", hashtag 3–5.

## Adım 5 — Hesap kurulumu
`rehber/6_hesap_ve_paylasim.md`'yi uygula. Hesap yoksa ya da yenilenecekse ver (kopyala-yapıştır kod bloklarında):
- 3 kanal adı + kullanıcı adı önerisi (kısa, akılda kalır, uygulama adını İÇERMEZ — dolaylılık),
- Görünen ad (aranabilir anahtar kelimeyle: "Bulmaca Hikâyeleri | Zekâ & Oyun Tarihi"),
- Bio (4 satır, son satır uygulamaya doğal köprü + link işareti),
- Profil fotoğrafı için görsel üretici promptu (İngilizce, yazısız, tek sembol, uygulama paletinde),
- Paylaşım düzeni: günde kaç video, kaç hesap, saat aralığı, AI etiketi kuralı.

## Adım 6 — Kanal profilini yaz ve kite ekle
1. `sablonlar/kanal_profili.md`'yi kopyalayıp doldur → `kanallar/<kanal-slug>/kanal_profili.md` (slug: Türkçe karaktersiz, küçük harf).
   Boş `yapilan_videolar.md`'yi de oluştur (`sablonlar/yapilan_videolar.md`).
2. Kiti **güncellenmiş haliyle yeniden zip'le** ve kullanıcıya gönder:
   "Bu zip'i sakla; bir dahaki sefere yeni sohbete bunu yüklersen kanalı tanıyarak devam ederim."
3. Kısa bir özet ver (konsept, formatlar, anlatıcı, stil, paylaşım). Docs aracı varsa kanal planını okunabilir bir dokümana da koy.

## Adım 7 — Pilot video
Stoka geçmeden önce **1 pilot** yap; böylece stil, ses ve tempo onaylanır.
- Anlatıcılı formatta: konuyu araştır (web'de doğrula) → seslendirme metnini kod bloğunda ver + ElevenLabs ayarlarını ver →
  "Sesi üretip MP3'ü gönder" de → MP3 gelince `KILAVUZ_URETIM.md` hattıyla videoyu üret.
- Anlatıcısız formatta: doğrudan üret (müzik + efekt sentezi dahil).
- Teslim: video + açıklama + (varsa) ses adı + AI etiketi notu. "Beğendin mi, neyi değiştireyim?" diye sor; düzeltmeleri profile işle
  (ör. "başlıklar daha büyük", "anlatıcı daha hızlı" → Öğrenilenler bölümü).

## Adım 8 — Stok ve sürekli üretim
Sorular (şıklı): Kaç günlük (7 Önerilen / 3 / 14 / 30) · Günde kaç video (profildeki düzen Önerilen) · Format karışımı
(profildeki oran Önerilen) · Yayın başlangıcı (yarın Önerilen; tarih aralığındaki özel günleri web'de kontrol et).
1. Konuları araştır ve sıralı öner; `yapilan_videolar.md`'deki konuları tekrar etme (aynı olay/aynı bulmaca/aynı bilgi = tekrar).
2. Her video için: seslendirme metni (anlatıcılıysa), açıklama, kapak karesi önerisi, görsel ve doğruluk notu.
   Teslim: plan dokümanı (Docs varsa) + zip klasör `Stok/GunX_Tarih/VNN_konu/{seslendirme.txt, aciklama.txt, notlar.txt}`.
3. Anlatıcılıysa sesleri iste (dosya adı `V07_konu.mp3`); her ses geldikçe üret. Anlatıcısızsa sırayla üret.
4. `yapilan_videolar.md`'yi güncelle, güncel kiti zip'le ve ver.
5. Görev listesi aracı varsa her videoyu görev yap; yoksa her teslimde "X/Y tamam" yaz.

## Haftalık değerlendirme (kullanıcı istatistik paylaşırsa)
Önce `8_ogrenilenler.md`'yi oku; yeni veriyi oraya tarihle ekle. Konu seçerken de bu dosyadaki çıkarımları uygula.
Kullanıcı Instagram istatistiklerini (izlenme, ortalama izlenme süresi, paylaşım, kaydetme, profil ziyareti, link tıklaması) ya da
ekran görüntüsünü paylaşırsa: en iyi ve en kötü 2 videoyu karşılaştır, 3 somut değişiklik öner (kanca, süre, format oranı, saat),
onaylananları profilin **Öğrenilenler** bölümüne yaz.

## Kısa yollar
- Kullanıcı ilk mesajında ne istediğini yazdıysa (ör. "V12'yi üret" + MP3) soruları atla, doğrudan yap.
- MP3 hangi videoya ait belirsizse dosya adından ya da metinden eşleştir; emin değilsen sor.
- Kullanıcı "sen seç" derse önerilen şıkla ilerle ve hangi seçimi yaptığını tek satırda yaz.
