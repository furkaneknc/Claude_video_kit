// ===== B55 "Bir yazım hatası" (Google adı, Stanford 1997). Palet: 90'lar bej bilgisayar + kampüs güneşi + 4 renkli harf vurgusu (kendi renklerimiz) =====
const P55 = {
  LP: { shirt: '#3E6E9E', shirtS: '#2E5478', hair: '#2B211C', style: 'slick', pants: '#3A3A3A' },
  SB: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#3A2A1E', style: 'curly', pants: '#3A3A3A' },
  SA: { shirt: '#3B6E5A', shirtS: '#2A5444', hair: '#C9862E', style: 'tuft', glasses: 1, pants: '#3A3A3A' },
};
const C4 = ['#3F7BD9', '#D8453B', '#F2B53A', '#2F9E5A'];
function crt(c, x, y, s, draw) {   // 90'lar bej monitör; draw(c) ekran içine (ekran 560x420, 0,0 sol üst)
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#D9D0B8'; rr(c, -340, -280, 680, 520, 30); c.fill(); ink(c, 7); c.fillStyle = '#C4BAA0'; c.fillRect(-120, 240, 240, 60); ink(c, 5); c.fillRect(-220, 300, 440, 40); ink(c, 5);
  c.fillStyle = '#10203A'; rr(c, -280, -230, 560, 420, 16); c.fill(); c.save(); c.beginPath(); rr(c, -280, -230, 560, 420, 16); c.clip(); c.translate(-280, -230); draw(c); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 40; i++) c.fillRect(-280, -230 + i * 11, 560, 3); c.restore(); }
function lab(c, T) { bgLab90(c, T); }
function colorWord(c, w, x, y, size, o = {}) { c.save(); c.font = `${size}px ${BIG}`; let tw = c.measureText(w).width, cx = x - tw / 2; c.restore(); w.split('').forEach((ch, i) => { c.save(); c.font = `${size}px ${BIG}`; const cw = c.measureText(ch).width; c.restore(); txt(c, ch, cx + cw / 2, y + (o.jit ? Math.sin(o.T * 12 + i) * o.jit : 0), size, { color: C4[i % 4], stroke: INK, sw: size * 0.08 }); cx += cw; }); }

SC.hook = (c, lt, s, T) => {   // iki öğrenci beyaz tahta önünde; isim yok: "?"
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, lerp(1.15, 1.0, easeOut(u)), 0, 40); lab(c, T);
  c.fillStyle = '#F8F8F4'; rr(c, 160, 260, 760, 520, 12); c.fill(); ink(c, 8); c.strokeStyle = '#5A5A64'; c.lineWidth = 5; ['BackRub ✗', '? ? ?', '? ? ?'].forEach((w, i) => txt(c, w, 540, 380 + i * 130, 70, { font: '"Caveat", cursive', color: i === 2 ? '#D8453B' : '#3A3A44' }));
  man(c, 300, 1050, 0.95, P55.LP, { T, expr: 'focus', arms: 'cross', look: [0.3, -0.6] }); man(c, 780, 1060, 0.92, P55.SB, { T, expr: 'worried', arms: 'hips', look: [-0.3, -0.6], seed: 2 }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1500); c.scale(q, q); pillT(c, 0, 0, 'İSİM LAZIM', '#FFC53D', 70); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.typo = (c, lt, s, T) => {   // klavyede tek tuş; kartlar kapalı, "YAZIM HATASI" damgası
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgLab90(c, T, { night: 1 }); c.restore(); dimOver(c, 0.5); liveBg(c, T, '242,193,78', 0.16);
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.1 + i * 0.08, 0.4 + i * 0.08)); if (p > 0) wcard(c, 170 + i * 148, 820, 0.42 * p, '', { back: 1, rot: Math.sin(T * 3 + i) * 0.04 }); }
  const q = easeOutBack(seg(lt, 0.5, 0.8)); if (q > 0) { c.save(); c.translate(540, 1180); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -330, -80, 660, 160, 14); c.stroke(); txt(c, 'YAZIM HATASI', 0, 6, 78, { color: '#D8453B' }); c.restore(); }
  if (lt > t2) txt(c, 'DÜNYACA ÜNLÜ', 540, 420, 90 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.typo = 1660;
SC.stanford = (c, lt, s, T) => {   // kampüs: palmiyeler, kemerli bina, 1997
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgCampus(c, T); c.restore();
  txt(c, '1997', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'STANFORD', '#8C1515', 56, '#fff'); c.restore(); }
};
SC_CAPY.stanford = 1720;
SC.backrub = (c, lt, s, T) => {   // eski monitörde "BackRub"; sırt masajı ikonu
  const u = U(lt, s), t3 = s.bt[2] ?? 1.6; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); lab(c, T);
  crt(c, 540, 820, 1.2, c2 => { c2.fillStyle = '#F4F4F0'; c2.fillRect(0, 0, 560, 420); txt(c2, 'BackRub', 280, 170, 96 * easeOutBack(seg(lt, 0.1, 0.5)), { font: '"Times New Roman", serif', color: '#8A2E2E' }); c2.strokeStyle = '#999'; c2.lineWidth = 3; c2.strokeRect(80, 260, 400, 50); c2.fillStyle = '#DDD'; c2.fillRect(200, 330, 160, 40); }); c.restore();
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, '= SIRT MASAJI', '#D8453B', 66, '#fff'); c.restore(); }
};
SC_CAPY.backrub = 1660;
SC.board = (c, lt, s, T) => {   // tahtaya isimler yazılıp çiziliyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); lab(c, T); c.fillStyle = '#F8F8F4'; rr(c, 120, 220, 840, 640, 12); c.fill(); ink(c, 8);
  const N = ['isim 1', 'isim 2', 'isim 3', 'isim 4', 'isim 5'];
  N.forEach((w, i) => { const p = seg(lt, 0.1 + i * 0.3, 0.3 + i * 0.3); if (p <= 0) return; txt(c, w, 540, 320 + i * 110, 64, { font: '"Caveat", cursive', color: '#3A3A44', alpha: p }); const x = seg(lt, 0.3 + i * 0.3, 0.45 + i * 0.3); if (x > 0) { c.strokeStyle = '#D8453B'; c.lineWidth = 7; c.beginPath(); c.moveTo(380, 320 + i * 110); c.lineTo(380 + 320 * x, 320 + i * 110); c.stroke(); } });
  man(c, 260, 1080, 0.9, P55.LP, { T, expr: 'focus', arms: 'point', look: [0.5, -0.6] }); man(c, 820, 1090, 0.88, P55.SA, { T, expr: 'neutral', arms: 'cross', look: [-0.5, -0.6], seed: 3 }); c.restore();
};
SC_CAPY.board = 1720;
SC.googol = (c, lt, s, T) => {   // arkadaş el kaldırır; GOOGOL kartı: "dev sayı"
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgLab90(c, T, { night: 1 }); c.restore(); dimOver(c, 0.5); liveBg(c, T, '242,193,78', 0.16);
  if (lt < t2) { man(c, 540, 1000, 1.1, P55.SA, { T, expr: 'grin', arms: 'up', look: [0, -0.3] }); txt(c, 'DEV BİR SAYI', 540, 330, 90 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 }); }
  else { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); glow(c, 540, 860, 500, '242,193,78', 0.4 * q); wcard(c, 540, 860, 1.0 * q, 'GOOGOL', { hl: 1, sub: 'bir sayının adı' }); }
};
SC_CAPY.googol = 1640;
SC.zeros = (c, lt, s, T) => {   // 1 ve arkasından yağan 100 sıfır
  bgSpace(c, T); liveBg(c, T, '80,200,255', 0.12);
  const n = Math.floor(ease(seg(lt, 0.1, s.d * 0.85)) * 100); txt(c, '1', 90, 330, 110, { font: MONO, color: '#FFC53D' });
  for (let i = 0; i < n; i++) { const r = Math.floor((i + 1) / 10), k = (i + 1) % 10; txt(c, '0', 90 + k * 96, 330 + r * 118, 100, { font: MONO, color: '#3DDC84' }); }
  c.save(); c.translate(540, 1620); c.fillStyle = '#1B1A1E'; rr(c, -230, -70, 460, 140, 20); c.fill(); ink(c, 5); txt(c, `${n} SIFIR`, 0, 4, 70, { font: MONO, color: '#3DDC84' }); c.restore();
};
SC_CAPY.zeros = 1800;
SC.check = (c, lt, s, T) => {   // arkadaş bilgisayarda adres arıyor: www.______.com
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, -60); lab(c, T);
  crt(c, 540, 760, 1.15, c2 => { c2.fillStyle = '#F4F4F0'; c2.fillRect(0, 0, 560, 420); txt(c2, 'ADRES SORGULA', 280, 80, 34, { color: '#10203A' }); c2.strokeStyle = '#10203A'; c2.lineWidth = 4; c2.strokeRect(40, 160, 480, 80); const typed = lt > t3 ? 'www.goog' : 'www.'; txt(c2, typed + (Math.sin(T * 10) > 0 ? '|' : ''), 60, 202, 42, { font: MONO, color: INK, align: 'left' }); });
  man(c, 540, 1260, 0.7, P55.SA, { T, expr: 'focus', arms: 'type', look: [0, -0.6] }); c.restore();
  txt(c, 'BOŞ MU?', 540, 230, 100 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#D8453B', stroke: '#F4F4F0', sw: 12 });
};
SC_CAPY.check = 1720;
SC.mix = (c, lt, s, T) => {   // harfler zıplıyor, son iki harf bulanık: GOOG ? ?
  c.save(); cam(c, 1.1, 0, 0); bgLab90(c, T, { night: 1 }); c.restore(); dimOver(c, 0.5); liveBg(c, T, '242,193,78', 0.16); const [sx, sy] = shake(T, 0.6);
  ['G', 'O', 'O', 'G', '?', '?'].forEach((ch, i) => { const p = easeOutBack(seg(lt, i * 0.06, 0.3 + i * 0.06)); if (p > 0) wcard(c, 170 + i * 148 + (i > 3 ? sx : 0), 900 + (i > 3 ? sy + Math.sin(T * 14 + i) * 20 : 0), 0.45 * p, ch, { hl: i > 3, back: i > 3, rot: i > 3 ? Math.sin(T * 9 + i) * 0.15 : 0 }); });
  txt(c, 'HARFLER KARIŞTI', 540, 520, 82 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#FF6B4A', stroke: INK, sw: 12 });
};
SC_CAPY.mix = 1640;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "HATALI İSİM?" + GOOGOL kartı + 6 kapalı kart
  const t2 = s.bt[1] ?? 1.8; c.save(); cam(c, 1.1, 0, 0); bgLab90(c, T, { night: 1 }); c.restore(); dimOver(c, 0.5); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'HATALI İSİM NASIL YAZILDI?', '? / 6', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const a = easeOutBack(seg(lt, 0.2, 0.5)); if (a > 0) wcard(c, 540, 860, 0.7 * a, 'GOOGOL', { sub: 'doğrusu' });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.6 + i * 0.08, 0.9 + i * 0.08)); if (p > 0) wcard(c, 170 + i * 148, 1280, 0.4 * p, '', { back: 1, rot: Math.sin(T * 2 + i) * 0.03 }); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.free = (c, lt, s, T) => {   // ekranda yeşil "MÜSAİT ✓", Larry sevinir
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); lab(c, T);
  crt(c, 540, 700, 1.1, c2 => { c2.fillStyle = '#F4F4F0'; c2.fillRect(0, 0, 560, 420); const q = easeOutBack(seg(lt, 0.1, 0.4)); c2.save(); c2.translate(280, 200); c2.scale(q, q); c2.fillStyle = '#2F9E5A'; rr(c2, -200, -70, 400, 140, 20); c2.fill(); txt(c2, 'MÜSAİT ✓', 0, 6, 64, { color: '#fff' }); c2.restore(); });
  if (lt > t2) man(c, 540, 1300, 0.75, P55.LP, { T, expr: 'grin', arms: 'up', look: [0, -0.5] }); c.restore();
};
SC_CAPY.free = 1700;
SC.register = (c, lt, s, T) => {   // saat hızla döner, takvim: 15 EYLÜL 1997, KAYDEDİLDİ damgası
  bgLab90(c, T, { night: 1 }); dimOver(c, 0.35); liveBg(c, T);
  c.save(); c.translate(540, 620); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 220, 220); c.fill(); ink(c, 10); const a = lt * 8; c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); c.stroke(); c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a / 12) * 100, Math.sin(a / 12) * 100); c.stroke(); c.restore();
  txt(c, 'BİRKAÇ SAAT', 540, 300, 76, { color: '#FFC53D', stroke: INK, sw: 10 });
  const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(540, 1120); c.scale(q, q); c.rotate(-0.06); c.strokeStyle = '#2F9E5A'; c.lineWidth = 12; rr(c, -340, -110, 680, 220, 14); c.stroke(); txt(c, 'KAYDEDİLDİ', 0, -20, 80, { color: '#2F9E5A' }); txt(c, '15 EYLÜL 1997', 0, 60, 44, { font: MONO, color: '#2F9E5A' }); c.restore(); }
};
SC_CAPY.register = 1660;
SC.final = (c, lt, s, T) => {   // GOOGOL kartı ↔ telefondaki arama çubuğunda hatalı isim; döngü flaşı
  const t2 = s.bt[1] ?? 1.6; c.save(); cam(c, 1.1, 0, 0); bgLab90(c, T, { night: 1 }); c.restore(); dimOver(c, 0.5); liveBg(c, T, '242,193,78', 0.2);
  if (lt < t2) { 'GOOGOL'.split('').forEach((ch, i) => { const p = easeOutBack(seg(lt, i * 0.12, 0.3 + i * 0.12)); if (p > 0) wcard(c, 170 + i * 148, 860, 0.45 * p, ch, { hl: i > 3 }); }); txt(c, 'DOĞRUSU', 540, 500, 90, { color: '#2F9E5A', stroke: INK, sw: 12 }); }
  else { const q = easeOutBack(seg(lt, t2, t2 + 0.4)); c.save(); c.translate(540, 900); c.scale(q, q); c.fillStyle = '#1B1A1E'; rr(c, -300, -560, 600, 1120, 70); c.fill(); ink(c, 8); c.fillStyle = '#F8F8F4'; rr(c, -270, -520, 540, 1040, 50); c.fill();
    txt(c, 'Google', 0, -180, 130, { color: INK }); c.strokeStyle = '#BBB'; c.lineWidth = 5; rr(c, -220, -40, 440, 80, 40); c.stroke(); c.restore();
    txt(c, 'HATALI YAZILAN', 540, 260, 80 * q, { color: '#FF6B4A', stroke: INK, sw: 12 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
