# 1 — Uygulama Analizi → Uygulama Kartı

Amaç: Uygulamayı kullanıcının kendisinden daha net anlatabilmek. Konsept bu karttan doğar.

## Nereden okunur
1. **Mağaza sayfası** (WebFetch): ad, alt başlık, kategori, açıklama, "Yenilikler", fiyat / uygulama içi satın alma, puan,
   dil desteği, yaş sınırı. App Store linki `apps.apple.com/.../id123` biçimindedir; Google Play `play.google.com/store/apps/details?id=…`.
2. **Geliştirici sayfası** verildiyse (`/developer/...`): tüm uygulamaları listele. Kanal için en uygun olanı şu ölçütle öner:
   güçlü bir "izlenen içerik dünyası" var mı (din, oyun, sağlık, para, dil, tarih…) ve kitle Instagram'da mı?
3. Web sitesi / gizlilik sayfası varsa kısa bak (bazen özellikleri daha iyi anlatır).
4. **Ekran görüntüleri:** WebFetch görselleri göstermeyebilir. Renk ve görsel dil için kullanıcıdan 2–3 ekran görüntüsü iste
   (zorunlu değil). Gelirse ana renk, vurgu rengi, arka plan, köşe yuvarlaklığı, yazı karakteri hissini not et.
5. Okuyamazsan (sayfa engelli vb.): kullanıcıya 3 kısa soru sor — "Uygulama ne yapıyor? En sevilen 3 özelliği? Kim kullanıyor?"

## Uygulama Kartı (profilin ilk bölümü)
```
Ad / link:
Kategori:
Tek cümle: (ne işe yarar — kullanıcının diliyle)
Ana özellikler: (3–6 madde)
Hedef kitle: (yaş, ilgi, ülke/dil)
Kullanım anı: (günün ne zamanı, hangi durumda açılır — ör. "namaz vaktinde", "otobüste 5 dakika boşken")
Karşıladığı ihtiyaç/duygu: (ör. "ibadeti kaçırmama huzuru", "kafayı boşaltma + küçük başarı hissi")
İçerik dünyası: (bu kitlenin sosyal medyada zaten izlediği konular — konseptin hammaddesi)
Görsel dil: (renkler HEX, his: neon/oyunsu, sade/huzurlu, kurumsal…)
Gelir modeli: (ücretsiz + reklam / abonelik / tek seferlik) — CTA'yı etkiler
```

## İçerik dünyasını bulma soruları (kendine sor)
- Bu uygulamayı kullanan biri Instagram'da hangi hesapları takip eder?
- Bu alanın **tarihi**, **rekorları**, **şaşırtıcı gerçekleri**, **efsaneleri**, **kahramanları** neler?
- Kitle hangi soruya yorum yazmaya bayılır? (tahmin, tartışma, "ben de!" anı)
- Uygulamanın çözdüğü sorunun arkasında ilginç bir bilim/astronomi/psikoloji var mı?
  (ör. namaz vakitleri neden her gün değişir → güneşin açısı animasyonu)

## Kullanıcıya gösterim
Kartı en fazla 8 satırda, madde işaretiyle göster. Sonuna tek cümle "içerik dünyası" tespitini ekle:
"Bu kitle bulmaca ve zekâ oyunlarının hikâyelerini, rekorlarını ve 'bulabilir misin?' testlerini seviyor." Sonra onay iste.
