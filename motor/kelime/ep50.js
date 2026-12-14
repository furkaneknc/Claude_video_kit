// ===== B50 "Sözlükteki hayalet kelime" (DORD, 1934–1939). Palet: kütüphane yeşili + sözlük kâğıdı kremi + kırmızı mürekkep + hayalet mavisi =====
const P50 = {
  ED: { shirt: '#3E4A3A', shirtS: '#2E382B', hair: '#9C9CA4', style: 'bald', glasses: 1, must: 1, tie: '#7A2E2E', pants: '#2E2E35' },
  R1: { shirt: '#4F6B8A', shirtS: '#3D546E', hair: '#C9862E', style: 'bun', pants: '#333' },
  R2: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#2B211C', style: 'slick', glasses: 1, tie: '#2E4A6B', pants: '#333' },
  R3: { shirt: '#3B6E5A', shirtS: '#2A5444', hair: '#3A2A1E', style: 'tuft', pants: '#333' },
  TY: { shirt: '#6B5A44', shirtS: '#544634', hair: '#3A2A1E', style: 'cap', pants: '#3A3A3A' },
};
const GH = '150,210,255';
function libBg(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1E2E26'], [1, '#121C17']]); c.fillRect(0, 0, W, H);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 15; i++) { c.fillStyle = ['#5A2E2E', '#2E4A3A', '#6B5A2E', '#2E3A5A'][(i * 3 + r) % 4]; c.fillRect(20 + i * 70, 120 + r * 220, 58, 180 - hsh(i + r * 11) * 40); }
  c.fillStyle = '#3A2414'; c.fillRect(-20, 1300, W + 40, 700); liveBg(c, T, '255,220,160', 0.14); }
function ghostWord(c, x, y, s, T, a = 1) { c.save(); c.translate(x, y + Math.sin(T * 2) * 14); c.scale(s, s); glow(c, 0, 0, 300, GH, 0.45 * a);
  for (let k = 0; k < 3; k++) txt(c, 'DORD', Math.sin(T * 3 + k) * 6, Math.cos(T * 2 + k) * 4, 150, { color: `rgba(200,235,255,${(0.25 + k * 0.2) * a})` }); c.restore(); }
function dictBook(c, x, y, s, open, o = {}) {   // kalın sözlük; open 0..1
  c.save(); c.translate(x, y); c.scale(s, s);
  if (open < 0.05) { c.fillStyle = '#5A1E1E'; rr(c, -260, -340, 520, 680, 16); c.fill(); ink(c, 8); c.fillStyle = '#E8DCC0'; c.fillRect(250, -320, 22, 640); c.fillStyle = '#C9A24A'; rr(c, -180, -200, 360, 120, 8); c.fill(); txt(c, 'DICTIONARY', 0, -140, 44, { color: '#5A1E1E' }); c.restore(); return; }
  c.fillStyle = '#5A1E1E'; rr(c, -540, -360, 1080, 720, 16); c.fill(); ink(c, 8);
  [-1, 1].forEach(sd => { c.fillStyle = '#F2E8D0'; c.beginPath(); c.moveTo(0, -330); c.quadraticCurveTo(sd * 260, -360, sd * 510, -330); c.lineTo(sd * 510, 330); c.quadraticCurveTo(sd * 260, 300, 0, 330); c.closePath(); c.fill(); ink(c, 4);
    for (let i = 0; i < 22; i++) { c.fillStyle = 'rgba(60,50,40,0.45)'; c.fillRect(sd > 0 ? 40 : -470, -290 + i * 27, 400 - hsh(i * 3 + sd) * 120, 8); } });
  if (o.pageNo) { txt(c, '771', 440, -310, 28, { font: MONO, color: '#5A4A3A' }); }
  c.restore(); }

SC.hook = (c, lt, s, T) => {   // açık sözlükten süzülüp yükselen hayalet kelime
  const u = U(lt, s), t3 = s.bt[2] ?? 2; libBg(c, T);
  c.save(); cam(c, lerp(1.25, 1.0, easeOut(u)), 0, 60); dictBook(c, 540, 1250, 0.95, 1); c.restore();
  const rise = ease(seg(lt, 0.2, 1.6)); ghostWord(c, 540, lerp(1200, 760, rise), lerp(0.4, 1.15, rise), T, rise);
  txt(c, '5 YIL', 540, 330, 140 * easeOutBack(seg(lt, s.bt[1] ?? 1, (s.bt[1] ?? 1) + 0.3)), { color: '#FFC53D', stroke: INK, sw: 16 });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 520); c.scale(q, q); pillT(c, 0, 0, 'VAR OLMAYAN KELİME', '#D8453B', 50, '#fff'); c.restore(); }
};
SC_CAPY.hook = 1640;
SC.nobody = (c, lt, s, T) => {   // okurlar sözlüğe bakıyor; arkalarında hayalet kelime, kimse görmüyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); libBg(c, T);
  ghostWord(c, 540, 520, 0.9, T, 0.8);
  [[230, P50.R1], [540, P50.R2], [850, P50.R3]].forEach(([x, P], i) => man(c, x, 1000, 0.85, P, { T, expr: 'focus', arms: 'hold', look: [0, 0.6], seed: i }));
  c.restore(); txt(c, 'FARK EDEN YOK', 540, 300, 76 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.nobody = 1680;
SC.print = (c, lt, s, T) => {   // matbaa presi iniyor, sayfalar çıkıyor; 1934
  const u = U(lt, s); c.fillStyle = '#2A2420'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const pr = Math.abs(Math.sin(lt * 5)); c.fillStyle = '#4A4A52'; c.fillRect(240, 500, 600, 120); ink(c, 6); c.fillStyle = '#5A5A64'; c.fillRect(300, 620 + pr * 260, 480, 70); ink(c, 6); c.fillRect(520, 500, 40, 120 + pr * 260);
  c.fillStyle = '#3A3A42'; c.fillRect(220, 980, 640, 60); ink(c, 6);
  for (let i = 0; i < 8; i++) { const p = (lt * 0.8 + i / 8) % 1; c.save(); c.translate(540 + p * 520, 960 + p * 600); c.rotate(p * 0.6); c.fillStyle = '#F2E8D0'; c.fillRect(-120, -80, 240, 160); ink(c, 3); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(60,50,40,0.4)'; c.fillRect(-100, -60 + k * 28, 200, 8); } c.restore(); }
  txt(c, '1934', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
};
SC_CAPY.print = 1700;
SC.page = (c, lt, s, T) => {   // 771. sayfa: madde satırı vurgulanır
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.fillStyle = '#F2E8D0'; c.fillRect(0, 0, W, H);
  c.save(); const zz = ease(seg(lt, 0, t2 + 0.3)); cam(c, lerp(1.0, 1.5, zz), lerp(0, -60, zz), lerp(0, -30, zz) + 20 * u);
  for (let i = 0; i < 40; i++) { const y = 140 + i * 44; if (i === 18) continue; c.fillStyle = 'rgba(60,50,40,0.35)'; c.fillRect(110, y, 300 - hsh(i) * 120, 10); c.fillRect(430, y, 520 - hsh(i * 5) * 200, 10); }
  txt(c, '771', 960, 90, 40, { font: MONO, color: '#5A4A3A' }); txt(c, 'dor·mouse', 220, 140 + 17 * 44 + 4, 34, { font: '"Times New Roman", serif', color: '#3A2E22' });
  const y = 140 + 18 * 44; if (lt > t2) { c.fillStyle = `rgba(255,197,61,${0.6 * seg(lt, t2, t2 + 0.3)})`; c.fillRect(90, y - 26, 900, 54); }
  txt(c, 'dord', 190, y + 4, 44, { font: '"Times New Roman", serif', color: lt > t2 ? '#D8453B' : '#3A2E22' }); txt(c, '(dôrd), n. Physics & Chem. Density.', 600, y + 4, 30, { font: '"Times New Roman", serif', color: '#3A2E22' });
  txt(c, 'dor·sal', 210, y + 48, 34, { font: '"Times New Roman", serif', color: '#3A2E22' }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 420); c.scale(q, q); c.rotate(-0.06); pillT(c, 0, 0, 'YENİ KELİME', '#D8453B', 70, '#fff'); c.restore(); }
};
SC_CAPY.page = 1640;
SC.meaning = (c, lt, s, T) => {   // uygulamanın kartları: DORD = YOĞUNLUK
  c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.14);
  const a = easeOutBack(seg(lt, 0, 0.3)), b = easeOutBack(seg(lt, 0.35, 0.65));
  if (a > 0) wcard(c, 540, 640, 0.95 * a, 'DORD', { rot: -0.04 }); txt(c, '=', 540, 930, 120 * b, { color: GOLD9 || '#F2C14E' });
  if (b > 0) wcard(c, 540, 1230, 0.95 * b, 'YOĞUNLUK', { rot: 0.04, sub: 'fizik · kimya' });
};
var GOLD9 = '#F2C14E';
SC_CAPY.meaning = 1700;
SC.years = (c, lt, s, T) => {   // takvim 1934 → 1939 akar
  c.fillStyle = '#26303A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const yr = Math.round(lerp(1934, 1939, ease(seg(lt, 0.1, s.d - 0.2))));
  for (let i = 0; i < 8; i++) { const p = (lt * 1.3 + i * 0.125) % 1; c.save(); c.translate(250 + hsh(i) * 600 + p * 150, 700 + p * 1000); c.rotate(p * 5 + i); c.fillStyle = '#F4EEDF'; rr(c, -60, -70, 120, 140, 8); c.fill(); ink(c, 3); c.restore(); }
  c.save(); c.translate(540, 760); c.fillStyle = '#F4EEDF'; rr(c, -260, -300, 520, 600, 24); c.fill(); ink(c, 8); c.fillStyle = '#D8453B'; rr(c, -260, -300, 520, 140, [24, 24, 0, 0]); c.fill(); txt(c, 'YIL', 0, -230, 60, { color: '#fff' }); txt(c, String(yr), 0, 60, 170, { font: MONO, color: INK }); c.restore();
};
SC_CAPY.years = 1640;
SC.editor = (c, lt, s, T) => {   // editör büyüteçle sayfaya takılıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); libBg(c, T);
  c.fillStyle = '#5B3A22'; rr(c, 60, 1180, 960, 160, 20); c.fill(); ink(c, 6);
  man(c, 320, 950, 1.0, P50.ED, { T, expr: lt > t2 ? 'shock' : 'focus', arms: 'hold', look: [0.7, 0.4] });
  c.save(); c.translate(720, 1130); c.rotate(-0.08); c.fillStyle = '#F2E8D0'; c.fillRect(-220, -60, 440, 140); ink(c, 4); txt(c, 'dord', -110, 10, 54, { font: '"Times New Roman", serif', color: '#D8453B' }); c.restore();
  const mx = 640 + Math.sin(T * 1.5) * 30, my = 1120; c.strokeStyle = '#8A6A3A'; c.lineWidth = 16; c.beginPath(); c.moveTo(mx + 60, my - 60); c.lineTo(mx + 140, my - 140); c.stroke(); c.fillStyle = 'rgba(220,240,255,0.25)'; ell(c, mx, my, 85, 85); c.fill(); c.strokeStyle = '#C9A24A'; c.lineWidth = 10; ell(c, mx, my, 85, 85); c.stroke(); c.restore();
  if (lt > t2) bubble(c, 560, 480, 56, 'Nereden geliyor?', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: -0.3 });
};
SC_CAPY.editor = 1680;
SC.noroot = (c, lt, s, T) => {   // köken kutusu boş: ??? ve omuz silken editörler
  const t2 = s.bt[1] ?? 0.8; c.fillStyle = '#F2E8D0'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.1);
  c.save(); c.translate(540, 520); c.scale(easeOutBack(seg(lt, 0, 0.3)), easeOutBack(seg(lt, 0, 0.3))); c.strokeStyle = INK; c.lineWidth = 8; rr(c, -380, -170, 760, 340, 20); c.stroke(); txt(c, 'KÖKEN:', -170, -80, 60, { color: INK });
  txt(c, '? ? ?', 0, 50, 120, { color: '#D8453B', scale: 1 + 0.06 * Math.sin(T * 8) }); c.restore();
  if (lt > t2) [[300, P50.ED], [700, P50.R2]].forEach(([x, P], i) => man(c, x, 1250, 0.85, P, { T, expr: 'worried', arms: 'up', look: [0, -0.3], seed: i }));
};
SC_CAPY.noroot = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "DORD NEREDEN?" + DORD kartı + kapalı kartlar
  const t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'NEREDEN ÇIKTI?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const a = easeOutBack(seg(lt, 0.2, 0.5)); if (a > 0) wcard(c, 540, 850, 0.85 * a, 'DORD', { hl: 1, rot: Math.sin(T * 2) * 0.02 });
  for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, 0.6 + i * 0.12, 0.9 + i * 0.12)); if (p > 0) wcard(c, 300 + i * 240, 1260, 0.5 * p, '', { back: 1, rot: (i - 1) * 0.08 }); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.notes = (c, lt, s, T) => {   // kart dolabı: çekmece açılır, fişler hızla çevrilir
  const u = U(lt, s); c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.3, ease(u)), 0, 100); c.fillStyle = '#6B4A2A'; rr(c, 140, 300, 800, 1100, 16); c.fill(); ink(c, 8);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { if (r === 2 && k === 0) continue; c.fillStyle = '#7A5634'; rr(c, 180 + k * 390, 340 + r * 260, 350, 220, 10); c.fill(); ink(c, 5); c.fillStyle = '#C9A24A'; rr(c, 315 + k * 390, 430 + r * 260, 80, 30, 8); c.fill(); }
  const op = ease(seg(lt, 0.1, 0.6)); c.fillStyle = '#7A5634'; rr(c, 180, 860 + op * 200, 350, 220, 10); c.fill(); ink(c, 5);
  for (let i = 0; i < 9; i++) { const f = Math.sin(lt * 9 + i) * 0.3; c.save(); c.translate(250 + i * 25, 880 + op * 200); c.rotate(f); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -110, 120, 120); ink(c, 3); c.restore(); }
  c.restore(); txt(c, 'ESKİ NOTLAR', 540, 220, 80, { color: '#F4EEDF', stroke: INK, sw: 12, scale: easeOutBack(seg(lt, 0.2, 0.5)) });
};
SC_CAPY.notes = 1700;
SC.card = (c, lt, s, T) => {   // dev not kartı: "D or d, cont./density" — D ve d çemberlenir
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.2);
  c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 0); c.save(); c.translate(540, 860); c.rotate(-0.04); c.fillStyle = '#F4EEDF'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; rr(c, -440, -300, 880, 600, 10); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(216,69,59,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-440, -200); c.lineTo(440, -200); c.stroke(); c.strokeStyle = 'rgba(46,74,107,0.3)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-440, -120 + i * 80); c.lineTo(440, -120 + i * 80); c.stroke(); }
  txt(c, '31 July 1931', 230, -250, 30, { font: MONO, color: '#5A4A3A' });
  const hand = '"Caveat", "Segoe Script", cursive'; txt(c, 'D or d,', -150, -40, 130, { font: hand, color: '#1F2A44' }); txt(c, 'cont./density', 0, 140, 84, { font: hand, color: '#1F2A44' });
  if (lt > t2) { const p = seg(lt, t2, t2 + 0.5); c.strokeStyle = '#D8453B'; c.lineWidth = 8; c.beginPath(); c.arc(-300, -50, 70, 0, 6.283 * p); c.stroke(); c.beginPath(); c.arc(25, -40, 60, 0, 6.283 * seg(lt, t2 + 0.3, t2 + 0.8)); c.stroke();
    txt(c, 'BÜYÜK', -300, -170, 38, { color: '#D8453B', alpha: p }); txt(c, 'KÜÇÜK', 25, -170, 38, { color: '#D8453B', alpha: seg(lt, t2 + 0.3, t2 + 0.6) }); }
  c.restore(); c.restore();
};
SC_CAPY.card = 1640;
SC.merge = (c, lt, s, T) => {   // kartlar D · or · d boşlukları kapanıp birleşir → DORD
  const t2 = s.bt[1] ?? 1.5; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.16);
  const m = ease(seg(lt, 0.3, t2)); const parts = ['D', 'or', 'd'];
  if (lt < t2 + 0.1) { const gap = lerp(300, 150, m); parts.forEach((w, i) => wcard(c, 540 + (i - 1) * gap, 860, lerp(0.7, 0.55, m), w, { rot: (i - 1) * 0.05 * (1 - m) }));
    if (m < 0.6) [-1, 1].forEach(k => txt(c, '␣', 540 + k * gap / 2, 1100, 70, { color: '#FF6B4A', alpha: 1 - m / 0.6 })); }
  else { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); glow(c, 540, 860, 500, '242,193,78', 0.5 * q); wcard(c, 540, 860, 1.0 * q, 'DORD', { hl: 1 }); txt(c, 'TEK KELİME', 540, 1220, 80 * q, { color: '#FF6B4A', stroke: INK, sw: 10 }); }
  txt(c, 'BOŞLUKLAR', 540, 400, 90 * easeOutBack(seg(lt, 0, 0.3)), { color: GOLD9, stroke: INK, sw: 12 });
};
SC_CAPY.merge = 1640;
SC.final = (c, lt, s, T) => {   // sözlük kapanır, hayalet kelime içine çekilir; döngü flaşı
  const u = U(lt, s); libBg(c, T); const cl = ease(seg(lt, 0.2, s.d * 0.6));
  c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 40); if (cl < 0.95) dictBook(c, 540, 1150, lerp(0.95, 0.7, cl), 1 - cl); else dictBook(c, 540, 1100, 1.0, 0); c.restore();
  ghostWord(c, 540, lerp(600, 1100, cl), lerp(1.1, 0.3, cl), T, 1 - cl * 0.8);
  txt(c, '1934 – 1939', 540, 300, 90, { font: MONO, color: '#FFC53D', stroke: INK, sw: 12, alpha: seg(lt, 0.3, 0.6) });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1700;
