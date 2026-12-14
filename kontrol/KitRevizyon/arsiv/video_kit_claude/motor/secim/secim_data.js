// "Sen Seç" dizisi bölüm verisi.
// caps: [başlangıç, bitiş, ekrandaki altyazı (*vurgulu*), çekim]  (saniye, MP3'e göre; null ise tahmini)
// shots: çekim adı -> {img:'01', move:'in'|'out'|'left'|'right'|'up'} | {card:'brut'|'deneme'} | {split:['03','07']} | {vote:1}
// hud: zamana bağlı gösterge olayları (cümle sırası ile)
window.SEC = window.SEC || {};
SEC[1] = {
  name: 'teklif', bolum: 1, vote: ['PLAZA', 'GİRİŞİM'],
  caps: [
    [null, null, 'Aynı gün, *iki* iş teklifi aldın.', 's01'],
    [null, null, 'Hesabında *12 bin* lira var, kira *15 bin.*', 's02'],
    [null, null, 'Ödemeye *18 gün* kaldı.', 's02'],
    [null, null, 'Birincisi dev bir *plaza.* Ayda *85 bin.*', 's03'],
    [null, null, 'İlanda küçük bir *not* var:', 's04'],
    [null, null, '"Mesai saatleri *esnektir.*"', 's04'],
    [null, null, 'İK\'ya soruyorsun: Bu rakam *brüt* mü, *net* mi?', 'brut'],
    [null, null, 'Cevap: *Brüt.* Yani eline geçen *daha az.*', 'brut'],
    [null, null, 'İkincisi beş kişilik bir *girişim.* Ayda *40 bin.*', 's05'],
    [null, null, 'Kurucusu senin *yaşında.* Maaşa ek *hisse* veriyor.', 's06'],
    [null, null, 'Şirket *batarsa,* hisse kâğıt olur.', 's07'],
    [null, null, '*Tutarsa,* bir gün bir *ev* eder.', 's07'],
    [null, null, 'İkisi de cevabı *yarın sabah 9\'da* istiyor.', 'split'],
    [null, null, 'Gece yarısı. İki mail de *hazır.*', 's08'],
    [null, null, '*Hangisini* gönderiyorsun?', 's08b'],
    [null, null, 'Yorumlara yaz: *PLAZA* ya da *GİRİŞİM.*', 'vote'],
    [null, null, 'Çoğunluk ne seçerse, *2. bölüm* onunla devam edecek.', 'vote'],
  ],
  shots: {
    s01: { img: '01', move: 'in' }, s02: { img: '02', move: 'left' }, s03: { img: '03', move: 'up' },
    s04: { img: '04', move: 'in', note: 'Mesai saatleri esnektir.' },
    brut: { card: 'brut' },
    s05: { img: '05', move: 'right' }, s06: { img: '06', move: 'in' }, s07: { img: '07', move: 'up' },
    split: { split: ['03', '05'], labels: ['85.000 ₺ brüt', '40.000 ₺ + hisse'] },
    s08: { img: '08', move: 'in' }, s08b: { img: '08', move: 'in2', buttons: 1 }, vote: { vote: 1 },
  },
  // gösterge: [cümle no (0'dan), alan, değer]
  hud: [[0, 'bakiye', 12000], [0, 'kira', 15000], [0, 'stres', 0.1], [1, 'stres', 0.35], [5, 'stres', 0.5], [7, 'stres', 0.6], [10, 'stres', 0.7], [13, 'stres', 0.85], [14, 'stres', 0.95]],
  // HUD'da teklif kutuları hangi cümlede belirsin
  offers: 1,
  desc: {
    '01': 'Eller + parlayan telefon (kanca)', '02': 'Kiralık oda, gece', '03': 'Plaza dışı, alttan', '04': 'Laptopta ilan, gece',
    '05': 'Girişim ofisi', '06': 'Genç patron, el sıkışma', '07': 'Hisse: iskambil ev / sıcak ev', '08': 'Yakın yüz, başparmak'
  }
};
