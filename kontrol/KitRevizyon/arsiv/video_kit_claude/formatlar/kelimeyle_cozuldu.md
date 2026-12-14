# Kelimeyle Çözüldü · Solitaire Hesap 2

**B75–78 üretim standardı · 14 Aralık 2026**

Önce [kanal kaydına](../kanallar/solitaire.md) bak. Yeni bölüm ve ses numarasını oradan al. Konu seçildiyse aynı seçimi tekrar isteme. Sahneler `motor/kelime/` içindedir. B45–74’ün çizim ve kart dilini sürdür. Kitte B45–69 ve B75–78 sahne dosyaları var. CV+ motorunu ayrı tut.

## 1. Fikir ve ilk üç saniye

Üç öneri hazırlarken her biri için ilk cümleyi, ilk hareketi, tahmin edilecek kelimeyi ve cevaptan sonraki merakı yaz. Kullanıcı seçmek istediğinde seçimden sonra üretime geç. Önceki bölümlerde kullanılan kelimeleri ele. Hikâyeyi seçmeden kritik ayrıntıyı, metni bitirmeden de sonucu güvenilir kaynaklarla kontrol et.

| Referans | İlk görüntü ve soru | Cevaptan sonra |
|---|---|---|
| [B75 · Pul](../ornekler/B75_sahneler.jpg) | Yürüyen paketin altından iki ayak çıkar. Paketin içinde kim var? | Postacıya neden güvendiklerini aile albümü açıklar. |
| [B76 · Grönland](../ornekler/B76_sahneler.jpg) | Buzların arasında yol alan gemi. Buraya taşınır mıydın? | 25 gemiden yalnızca 14’ünün ulaşması yeni bir sonuç verir. |
| [B77 · Mona Lisa](../ornekler/B77_sahneler.jpg) | Kalabalığın baktığı boş duvar ve dört kanca. Ne kayboldu? | Hırsızın koruyucu cam takan ekipte çalıştığı anlaşılır. |
| [B78 · Domates](../ornekler/B78_sahneler.jpg) | Kapalı tabak ve kahvaltı sofrası. Zehir sandıkları neydi? | “Altın elma” ile sarı meyve bağlanır, ilk tabak tamamlanır. |

- İlk kareyi durdur. Ses kapalıyken olağan dışı ayrıntı görülebilmeli. İlk saniyede hareket başlasın. Tarihi ve yeri merak oluştuktan sonra ver.
- Yeni sahnede yeni bir bilgi, karar veya sonuç göster. Yaklaşık iki saniyede bir anlamlı değişim hedefle. Her hikâyeye aynı süreyi, tehlikeyi veya kavgayı dayatma.
- Tahminden önce somut ipucu, ardından “Sence …? Tahminini yorumlara yaz.” gelsin. Taçlı başlık ve kapalı kartlar kullan. Türkçe harfleri tek tek say. Boşlukları kart sayısına katma. Harfler cevap anında sırayla açılsın.
- Kapak, dekor, tabela, altyazı, Instagram açıklaması ve etiketler erken cevap vermesin. Son bilgiyi mümkünse ilk görsele bağla.

## 2. Metin ve ses

Hikâye için yaklaşık 200–225 hece ve 40–44 saniye hedefle. Son kararı gerçek kayıt ve toplam süre belirler. ElevenLabs için `Vxx_konu.txt` yalnızca okunacak hikâyeyi içersin. Sayıları yazıyla, zor yabancı adları okunduğu gibi yaz. Ekranda doğru imlayı kullan. Başlık, kaynak, yapım notu, duraklama etiketi veya hazır reklam metnini bu dosyaya ekleme.

[Örnek ElevenLabs metni](../ornekler/V95_domates.txt) · [Açıklama, sabit yorum ve kaynaklar](../ornekler/B78_Instagram.md)

**Kapanış** için `motor/kelime/solitaire_kapanis.flac` hazırdır. Bu dosya B69’dan gelen ve B78’de kullanılan müzikli, seviyelendirilmiş reklamdır. Üç mağaza görseli `motor/kelime/img/` altında. Reklamdan önceki son sözcüğün duyulması için yaklaşık iki saniye bırak. Kullanıcı reklamı da okuduysa kaydı dinleyip hikâye sınırını belirle. Aynı kapanışı iki kez çalma.

## 3. Bölüm verisi: `motor/kelime/kelime_data.js`
```js
KD[NN] = {
  name: 'konu', mp3: 'Vxx_konu.mp3',
  caps: [                       // [başla, bitir, ekran metni, çekim]  — null = MP3 gelene kadar tahmin
    [null, null, "Sisin içinde bir pilot", 'hook'],
    [null, null, "telsize *bağırıyor.*", 'hook'],
    [null, null, "*1923*, Londra.", 'year'],
    // Ara sahneler
    [null, null, "Sence o kelime *ne?*", 'ask'],
    [null, null, "Tahminini *yorumlara* yaz.", 'ask'],
    [null, null, "Cevap: *MAYDAY!*", 'reveal'],
    [null, null, "Dört yıl sonra", 'final'],
    [null, null, "bütün dünya kabul ediyor.", 'final'],
  ],
};
```
- caps = seslendirme metninin **hikâye kısmı** (reklam cümlesi hariç), sırayla, kısa parçalar (2–5 kelime). Metinle birebir aynı kelimeler
  (ekranda doğru yazılış: "1923", "Mockford"). `*…*` = sarı vurgu.
- 4. eleman çekim adı. Ardışık aynı ad = aynı çekim. Hedef: çekim başına ~2 sn (1–2 caps).
- `NN` ve `xx` yer tutucularını kanal kaydındaki bölüm ve ses numaralarıyla değiştir. 2–5 kelimelik grupları gerçek konuşmada tek tek vurgula.

## 4. Sahneler: `motor/kelime/epNN.js`
Hikâyeye en yakın bölümü (`ep75.js`–`ep78.js`) incele. Yeni mekânları konuya göre çiz. Her çekim bir fonksiyon:
```js
// ===== BNN "Başlık" (KELİME, yer yıl). Mekânlar: … ; palet: … =====
const PNN = { HERO: { shirt:'#2A2A3A', shirtS:'#1E1E2B', hair:'#3A2A1E', style:'tuft', pants:'#2A2A30', hat:['flatcap','#4A3A2A'] } };
SC.hook = (c, lt, s, T) => {          // lt: çekim içi zaman, s.d: çekim süresi, s.bt[i]: çekimdeki i. altyazının başlangıcı, T: genel zaman
  const u = U(lt, s);                  // 0→1 çekim ilerlemesi
  c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60);   // her çekimde kamera hareketi
  bgAirfield(c, T, { fog: 1 });        // DETAYLI mekân arka planı (zorunlu)
  man(c, 540, 1020, 1.05, PNN.HERO, { T, expr: 'shock', arms: 'up' });
  c.restore();
  pillT(c, 540, 230, 'BİR PİLOT', '#F4EEDF', 60);         // üst etiket
};
SC_CAPY.hook = 1720;                   // altyazının y konumu (karakterin üstüne binmesin)
```
- Karakter seçenekleri: `expr` neutral/smile/grin/smug/laugh/proud/focus/determined/worried/sad/shock · `arms` down/hips/cross/hold/point/up/laugh/phone/type ·
  `style` (saç) bald/bun/cap/curly/long/slick/tuft · `hat` beret/fedora/flatcap/helmet/officer · `must:1` bıyık · `tie` kravat rengi.
- Yardımcı fonksiyonları bölüm numarasıyla adlandır (`ovalNN`), diğer bölümlerle çakışmasın.
- **Hazır parçalar** (hepsini kullanabilirsin):
  - `kit.js`: `txt, pillT, bubble, rr, ell, ink, glow, vignette, shaft, motes, heart, person, head, cached, lerp/ease/easeOut/easeOutBack/seg/clamp`
  - `kelime_kit.js`: `cam(c,zoom,x,y,rot)`, `U(lt,s)`, `shake(T)`, `wcard(c,x,y,s,'KELİME',{back,flip,rot})` krem kelime kartı,
    `crownCard(c,x,y,s,'BAŞLIK','3/4')` taçlı kategori kartı, `man(c,x,y,s,P,{T,expr,arms,look})` karakter, `hat(…)` dönem şapkaları,
    `grid(…)` bulmaca ızgarası, `newspaper(…)`, `liveBg(…)`
  - Arka planlar (`bg.js`–`bg4.js`): `bgPalaceE bgHallE bgStudyE bgLab90 bgCampus bgParlor bgWorkshop bgSea bgSpace bgHut bgWarNight bgCoast
    bgMachineRoom bgMoscow bgLibraryW bgMission bgStone bgJungle bgAirfield bgRadioRoom bgIrish bgIrishStreet bgClub bgSalon bgParisStreet
    bgMine bgBattle bgStudio bgTheatre bgZoo bgHarbor bgAtoll bgPool bgAssembly` + nesneler (`biplane, cottage, sheep, chandelier, elephant,
    galley, guillotine, lantern, flag, birds, clouds, pine, books, shelfUnit, rug, curtain, easel…`) + `dimOver(c,a)` (soru sahnesinde mekânı karart).
  - Yeni bir mekân gerekiyorsa `bg5.js` aç, aynı tarzda katmanlı yaz (statik katmanları `cached()` ile önbelleğe al) ve
    `kelime.html`'e `<script src="bg5.js"></script>` ekle. Arka planı tek başına görmek için: `bgtest.html?bg=bgAdı&man=1`.
- **Zorunlu sahneler:** `hook` (ilk kare dolu, hareketli), `ask` (taçlı kart + `?` kartları + "YORUMLARA YAZ"), `reveal` (kart açılır / birleşir), son ters köşe (`final`).
- Ses efektleri: `ses_kelime.py` genel skoru ve çekim geçiş efektlerini her bölüme otomatik uygular. Özel efektler için
  `if EP == NN:` bloğu ekle (örnekler 75–78 blokları: `add(pop(),t)`, `whoosh`, `boom`, `bell`, `heart`, `riser`, `static`, `flip`, `stamp`).

- **Görsel ölçü B76 Grönland.** Derinlik için arka plan, karakter ve ön plandaki nesneleri farklı hızlarda hareket ettir. Paleti gerçek mekândan çıkar. Gün batımı şartı yok. Mavi, mor ve turuncu degrade zeminleri kullanma.
- `cam` B75 ve sonrasında görüntüyü kadrajı dolduracak ölçüde sınırlar. Özel kamera yazarsan dönüş ve kaydırma payını hesaba kat. Bütün köşelerde en az 2 piksel taşma bırak. Mağaza görsellerindeki tam ekran ölçeklemeyi koru.
- Kısa altyazı büyük, beyaz ve siyah konturlu olsun. Ana kelimeyi sarıyla vurgula. Üstteki etiket ve alttaki kelime aynı anda tekrarlanıyorsa birini sadeleştir. 10 saniyede yaklaşık altı anlamlı efekt hedefle. Anlatıcının üstünü örtme.

## 5. Önizleme

Komutları kit kökünden çalıştır. Aşağıdaki B78, yeni kitin çalıştığını görmek için kullanılan örnektir. Yeni bölümde numarayı değiştir. Her denemeye ayrı kontrol klasörü ayır.

```powershell
python -X utf8 araclar/kelime.py 78 kontrol/B78_onizleme --kontrol
python -X utf8 araclar/kelime.py 78 kontrol/B78_onizleme
```

`--kontrol` sahneleri örnekler ve zamanlamayı denetler. Tam çalıştırma, hikâye sesi olmadan müzikli, efektli ve sesli reklamlı önizleme üretir. Yeni sahneler için onaylı videoları değiştirmeden `kontrol.jpg` ve ilk üç saniye klibini aç. Görsel hatayı kaynakta düzelt ve çıktıyı yeniden üret.

## 6. Gerçek MP3 ve final

1. Kaydı sonuna dek dinle. Dosya adı, söylenen cevap ve bölüm kaydı eşleşsin. Hikâye tek başınaysa eski `prep.py` reklam ayrıştırmasını çalıştırma. Son cümleyi reklam sanıp kesebilir. `uret.sh` ile `prep.py` eski birleşik kayıtların yöntemidir.
2. Orijinali koru. Örnekte B78'in ilk iki cümlesinden sonraki sessizliğin yalnızca 3,13–3,45 saniye arası çıkarılmıştır. Başka kayıtta aynı aralığı kullanma. Önce sessizlikleri ölç. Aşağıdaki dönüştürme komutu yalnızca bu B78 kaydına özgü kesintiyi uygular. Yeni kayıtta süre yeterliyse `-af` filtresini çıkar.

```powershell
New-Item -ItemType Directory -Force kontrol/Sesli/78 | Out-Null
ffmpeg -i V95_domates.mp3 -af silencedetect=n=-37dB:d=0.10 -f null -
ffmpeg -n -i V95_domates.mp3 -af "aresample=48000,asplit[l][r];[l]atrim=end=3.13,afade=t=out:st=3.12:d=0.01[a];[r]atrim=start=3.45,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.01[b];[a][b]concat=n=2:v=0:a=1" -ac 1 -ar 48000 -c:a pcm_s16le kontrol/Sesli/78/story.wav
```

3. Son sesli kelimenin bitimine **9,91 saniye** ekle. Bu pay 0,25 sn ses girişi, 2 sn hikâye sonrası ve 7,66 sn reklamı kapsar. Örneğin 44,80 + 9,91 = 54,71 sn. Toplam 55 sn’yi geçiyorsa önce uzun sessizliklerin ortasını kısalt. Soru ve cevap arasındaki düşünme payını, heceleri ve reklamı koru. Sığıyorsa konuşma hızını ve doğal duraklamaları değiştirme.
4. Kesintilerden sonraki `story.wav` üzerinden başlangıçları dinleyip elle işaretle. `motor/kelime/kelime_zaman.js` içinde yalnız bu bölümün `KD_T[NN]` kaydını yaz. `t` her altyazı grubu için başlangıç ve bitiş çiftidir. `words` içinde ekranda boşlukla ayrılan her kelimeye bir başlangıç ver. Sesin 0,25 sn girişini motor ekler. `ad` alanı mevcut motor için 7,06’dır. Motorun eklediği 0,60 sn ile kart 7,66 sn sürer. Yeni araç bu toplamı ayrıca sabitler.
5. Örneğin B78’in ilk iki grubunun verisi aşağıdadır. Tam kayıtta bütün gruplar bulunur. Araç zamanların sırasını ve sayısını kontrol eder. Sözcüklerin gerçekten oturduğunu dinleyerek doğrula.

```js
// “Zehir sandılar!” ve “Sen kahvaltıda yiyorsun.”
const ornek = {t:[[0.02,1.09],[1.46,2.98]], words:[[0.02,0.49],[1.46,1.79,2.47]], ad:7.06};
```

Aşağıdaki örnekteki `story.wav` zamanları işlenmiş B78 kaydına aittir. Kit arşivi kişisel ham kayıtları içermez. Yeni ses geldiğinde o bölüme ait kayıt ve zamanları kullan.

```powershell
python -X utf8 araclar/kelime.py 78 kontrol/B78_final --ses kontrol/Sesli/78/story.wav --kontrol
python -X utf8 araclar/kelime.py 78 kontrol/B78_final --ses kontrol/Sesli/78/story.wav
```

## 7. Kontrol ve teslim

- **Otomatik kontrol** tam üretimde 1080 × 1920, 30 FPS, 55 saniye sınırı, ses ve görüntü süresi ile dört kenarı denetler. `araclar/kenarlar.py` son 0,3 saniyedeki bilinçli kararmayı dışarıda tutar. İşaretlenen anı incele. Dekordaki koyu yatay şerit de siyah boşluk gibi algılanabilir.
- **Göz ve kulak kontrolü** ilk üç saniyeyi, ipucunu, kapalı kartları, açılan son harfi, son cümleyi, reklama geçişi ve üç mağaza görselini kapsar. Karakter yüzlerini kapatan yazıları, taşmaları ve tekrarları düzelt. Finalde ses hedefi yaklaşık −14 LUFS, tepe hedefi −1,5 dBTP.
- **Teslim klasörü** `Hesap2/BNN_Konu/`. Önizleme `H2_NN_konu_onizleme.mp4`, final `H2_NN_konu.mp4`, kapak `H2_NN_konu_kapak.jpg`, açılışlar `_ilk_3_sn.mp4` ve `_ilk_3_sn_sesli.mp4`. Ayrıca `Vxx_konu.txt` ve `Instagram.md`. Kontrol klasöründen yalnız teslim dosyalarını kopyala.
- **Instagram** ilk satırda kanca, kısa olay, ipucu, tahmin çağrısı, Solitaire bağlantı yönlendirmesi ve ilgili etiketler. Cevabı ve son bilgiyi ertesi gün sabitlenecek yoruma sakla. Kaynakları paylaşım metninden ayrı yaz.
- **ZIP** tek bölüm için final, kapak, `aciklama.txt` ve `sabit_yorum.txt`. Yalnız video ve açıklama istenirse her bölümün klasörüne sadece final MP4 ve açıklama TXT koy. Önizlemeleri, kaynakları ve geçici dosyaları final paketinden çıkar. ZIP’i açıp dosyaları ve bütünlüğü doğrula.
- **Kayıt** son durumu, ses dosyasını ve sıradaki numarayı [kanal kaydında](../kanallar/solitaire.md) güncelle. Yayına alınma kararı kullanıcıya aittir.
