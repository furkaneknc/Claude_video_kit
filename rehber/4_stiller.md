# 4 — Görsel Stil Kütüphanesi

Paleti **uygulamanın renklerinden** türet: ana renk (başlık/vurgu), ikincil renk (ikinci vurgu), koyu zemin, açık metin.
Ekran görüntüsü yoksa mağaza ikonunun tarifinden ya da kategoriden tahmin et ve kullanıcıya göster.
Mevcut yazı tipleri (kontrol: `fc-list`): **Archivo Black** (kalın başlık), **Anton** (dar, iri başlık), **Fira Sans** (tüm kalınlıklar, arayüz),
**DejaVu Serif/Sans** (Türkçe karakter garantili yedek). Yoksa sistem yedeğine düşer; Türkçe karakterleri (İ ı ğ ş ç ö ü) still'de kontrol et.
Emoji yazı tipi olmayabilir → ikonları kodla çiz (beyin, alev, onay işareti… pilot dosyasında örnekleri var).

## S1 — Detaylı illüstrasyon (yüzlü, dokulu)   → `ornekler/hikaye_detayli_fil/fil.html`
Ne zaman: tarih, hikâye, karakterli anlatım. `engine/art.js`: `head()` yüz sistemi (göz kırpma, kaş, ağız, sakal, başlık),
`bust()`, `person()`, hayvanlar, mimari, bulut, dağ, `paperOverlay()` kâğıt dokusu. Palet sahneye göre (şafak, çöl, gece…).
Bloom aydınlık sahnede 0.10–0.20, karanlıkta 0.3–0.5; beyaz kumaş/sakal varsa 0.06–0.1.

## S2 — Sinematik silüet   → `ornekler/hikaye_siluet_bilal/bilal.html`
Ne zaman: dramatik, hızlı üretim, yüz göstermenin uygun olmadığı konular. Güçlü gökyüzü gradyanı, siyah figürler, ışık huzmesi (`godRays`),
toz/parçacık (`motes`, `sandWind`), sıcak hava titremesi (`heatShimmer`).

## S3 — Neon oyun / parlak bloklar   → `ornekler/bulmaca_tahmin_blockluma/bulmaca.html`
Ne zaman: oyun, bulmaca, teknoloji, genç kitle. Koyu mor-lacivert zemin + bokeh, şeker gibi parlak bloklar (açık/ana/koyu 3 ton +
üst parlama), `bloom(0.35)`, patlama parçacıkları, halka, sarsıntı, konfeti, sayaç animasyonu, iri konturlu başlık (Archivo Black).
Dikkat: `globalCompositeOperation='lighter'` ile çok sayıda beyaz parlama üst üste binerse ekran beyaza boğulur → parlama alfasını
düşük tut (0.1–0.15), rengi bloğun renginden al. İç içe çizimde `globalAlpha = a` yerine `globalAlpha *= a` kullan.

## S4 — Retro terminal / piksel
Ne zaman: teknoloji/oyun tarihi (1980'ler bilgisayar ekranı, Tetris hikâyesinin açılışı). Yeşil/amber fosfor, tarama çizgileri
(her 4 px'de bir yarı saydam siyah çizgi), hafif ekran bombesi (vinyet), karakter karakter yazılan metin, piksel bloklar
(`imageSmoothingEnabled=false` ile küçük tuvale çizip büyüt). Sonra modern stile geçiş (S3) güçlü bir "o günden bugüne" anı yaratır.

## S5 — Kinetik tipografi / minimal infografik
Ne zaman: bilgi, liste, mit-gerçek, istatistik. Düz renk zemin (uygulama paleti), iri kelimeler (Anton), kelime kelime vurgu,
sayaçlar, çubuk/daire grafikler, ikonlar. Hızlı üretilir; anlatıcıyla senkron kelime vurgusu çok etkili.

## S6 — Kâğıt kolaj / el çizimi (whiteboard)
Ne zaman: açıklayıcı, eğitici, "nasıl çalışır". `paperOverlay`, titrek çizgi (her noktaya küçük `hn()` sapması), çizilerek beliren
şekiller (stroke dash animasyonu), bant/kesik kâğıt kenarları.

## S7 — Harita ve küre
Ne zaman: yolculuk, coğrafya, "kelimenin yolculuğu", tarihî sefer. Basit kıta poligonları ya da stilize harita, kesik çizgiyle akan
rota, nabız atan noktalar. `ornekler/hikaye_siluet_bilal` içinde küre/dünya sahnesi var.

## S8 — Telefon / arayüz mockup  (yalnızca kullanıcı isterse)
Uygulamanın kendi ekranını göstermek dolaylılığı bozar; kullanıcı açıkça isterse ya da "ipucu" formatında genel bir arayüz
gerekiyorsa kullan. Yuvarlak köşeli telefon çerçevesi, uygulama paleti, dokunma halkaları.

## Stil seçerken
- Kanal boyunca 1 ana stil + gerekirse 1 yardımcı stil. Tutarlılık = tanınırlık.
- Kapanış kartı ve başlık tipografisi kanalın imzasıdır; profilde sabitle.
- Gerçek kişileri stilize çiz (fotoğraf/benzerlik kopyası yok); logo, marka karakteri, telifli karakter yok.
