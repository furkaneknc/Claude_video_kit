// ===== B61 "Bütün köy tek adama karşı" (Boykot, Mayo 1880). Mekânlar: İrlanda köyü gündüz/gece, köy sokağı, tarla; palet: İrlanda yeşili + taş grisi + saman sarısı =====
const P61 = {
  AG: { shirt: '#2A2A30', shirtS: '#1E1E24', hair: '#6A6A70', style: 'slick', must: 1, tie: '#7A2E2E', pants: '#2A2A30', hat: ['fedora', '#1E1E24'] },
  F1: { shirt: '#6A7A5A', shirtS: '#525F44', hair: '#8A4A2A', style: 'tuft', pants: '#4A4A40', hat: ['flatcap', '#5A5A4A'] },
  F2: { shirt: '#8A5A4A', shirtS: '#6E4638', hair: '#3A2A1E', style: 'long', pants: '#5A4A3A' },
  F3: { shirt: '#5A6A7A', shirtS: '#44515E', hair: '#C9862E', style: 'curly', pants: '#4A4A40' },
  F4: { shirt: '#7A6A4A', shirtS: '#5E5238', hair: '#D8D8D8', style: 'bald', must: 1, pants: '#4A4A40', hat: ['flatcap', '#4A4A3A'] },
  POST: { shirt: '#2A3A5A', shirtS: '#1E2A44', hair: '#3A2A1E', style: 'tuft', pants: '#2A3A5A', hat: ['officer', '#2A3A5A'] },
  SOL: { shirt: '#B8322A', shirtS: '#8E2620', hair: '#3A2A1E', style: 'tuft', pants: '#2A2A30', hat: ['helmet', '#2A2A30'] },
};
const GRN = '#2F7A4A';
function paper61(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -80, 120, 160); ink(c, 3); c.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 6; l++) c.fillRect(-44, -56 + l * 20, 88 - (l % 3) * 18, 5); c.fillStyle = '#B8322A'; ell(c, 30, 56, 14, 14); c.fill(); c.restore(); }
function potato(c, x, y, s, rot = 0, rotten = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = rotten ? '#5A4A2A' : '#C8A06A'; ell(c, 0, 0, 30 * s, 22 * s); c.fill(); ink(c, 3); c.fillStyle = rotten ? '#2A2418' : '#8A6A3A'; ell(c, -8 * s, -4 * s, 3 * s, 3 * s); c.fill(); ell(c, 10 * s, 6 * s, 3 * s, 3 * s); c.fill(); c.restore(); }

SC.hook = (c, lt, s, T) => {   // köylüler halka olup tek adama sırt çeviriyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.6; c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgIrish(c, T);
  man(c, 540, 1060, 0.95, P61.AG, { T, expr: lt > t2 ? 'worried' : 'smug', arms: 'hips', look: [Math.sin(T) * 0.6, 0] });
  [[150, 1120, P61.F1], [330, 1180, P61.F2], [760, 1180, P61.F3], [930, 1120, P61.F4]].forEach(([x, y, P], i) => { c.save(); c.translate(x, y); if (lt > t2 + i * 0.12) c.scale(-1, 1); man(c, 0, 0, 0.78, P, { T, expr: 'determined', arms: 'cross', look: [x < 540 ? 0.6 : -0.6, 0], seed: i }); c.restore(); }); c.restore();
  const q = easeOutBack(seg(lt, t2, t2 + 0.3)); if (q > 0) { c.save(); c.translate(540, 250); c.scale(q, q); pillT(c, 0, 0, 'BÜTÜN KÖY', GRN, 62, '#fff'); c.restore(); }
};
SC_CAPY.hook = 1740;
SC.hook2 = (c, lt, s, T) => {   // silah yok: yere bırakılmış tırpan/sopa üstünde çarpı; sadece sırtlar
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgIrish(c, T); c.restore(); dimOver(c, 0.35);
  for (let i = 0; i < 5; i++) { c.save(); c.translate(140 + i * 200, 1150); c.scale(-1, 1); man(c, 0, 0, 0.72, [P61.F1, P61.F2, P61.F3, P61.F4, P61.F1][i], { T, expr: 'neutral', arms: 'down', look: [0, 0], seed: i }); c.restore(); }
  const q = easeOutBack(seg(lt, 0.2, 0.5)); if (q > 0) { c.save(); c.translate(540, 520); c.scale(q, q); c.strokeStyle = '#6A4A30'; c.lineWidth = 18; c.beginPath(); c.moveTo(-160, 120); c.lineTo(160, -120); c.stroke(); c.strokeStyle = '#9A9AA0'; c.lineWidth = 14; c.beginPath(); c.moveTo(130, -100); c.quadraticCurveTo(220, -60, 230, 20); c.stroke(); c.strokeStyle = '#D8453B'; c.lineWidth = 22; c.beginPath(); c.moveTo(-220, -180); c.lineTo(220, 180); c.moveTo(220, -180); c.lineTo(-220, 180); c.stroke(); c.restore(); }
  txt(c, 'SİLAHSIZ', 540, 220, 90 * easeOutBack(seg(lt, 0.4, 0.7)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.hook2 = 1740;
SC.year = (c, lt, s, T) => {   // 1880, İrlanda
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgIrish(c, T); c.restore();
  txt(c, '1880', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'İRLANDA', GRN, 56, '#fff'); c.restore(); }
};
SC_CAPY.year = 1720;
SC.agent = (c, lt, s, T) => {   // kâhya kapı kapı tahliye kâğıdı dağıtıyor; aile üzgün
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), -60, 40); bgIrish(c, T);
  man(c, 330, 1040, 1.0, P61.AG, { T, expr: 'smug', arms: 'point', look: [0.6, 0] }); man(c, 760, 1060, 0.9, P61.F2, { T, expr: lt > t3 ? 'sad' : 'worried', arms: 'down', look: [-0.6, 0], seed: 2 }); man(c, 900, 1150, 0.6, P61.F3, { T, expr: 'sad', arms: 'down', look: [-0.6, 0], seed: 3 }); c.restore();
  pillT(c, 330, 280, 'KÂHYA', '#2A2A30', 56, '#fff');
  if (lt > t3) { for (let i = 0; i < 4; i++) { const p = easeOutBack(seg(lt, t3 + i * 0.1, t3 + 0.3 + i * 0.1)); if (p > 0) paper61(c, 420 + i * 110, 600 + Math.sin(T * 2 + i) * 8, 0.9 * p, (i - 1.5) * 0.15); } const q = easeOutBack(seg(lt, t3 + 0.3, t3 + 0.6)); if (q > 0) { c.save(); c.translate(600, 420); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#B8322A'; c.lineWidth = 10; rr(c, -220, -60, 440, 120, 12); c.stroke(); txt(c, 'TAHLİYE', 0, 4, 76, { color: '#B8322A' }); c.restore(); } }
};
SC_CAPY.agent = 1720;
SC.decide = (c, lt, s, T) => {   // gece, fener ışığında köy toplantısı
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgIrish(c, T, { night: 1 });
  glow(c, 540, 1060, 420, '255,180,90', 0.55); c.fillStyle = '#3A2A1E'; c.fillRect(530, 1060, 20, 120); c.fillStyle = 'rgba(255,240,200,0.6)'; ell(c, 540, 1040, 24, 30); c.fill(); flame(c, 540, 1052, 0.5, T, 2);
  [[220, P61.F1], [400, P61.F4], [690, P61.F2], [870, P61.F3]].forEach(([x, P], i) => man(c, x, 1060 + (i % 2) * 40, 0.85, P, { T, expr: 'determined', arms: i % 2 ? 'cross' : 'hips', look: [x < 540 ? 0.5 : -0.5, 0], seed: i })); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 380); c.scale(q, q); c.fillStyle = '#F4EEDF'; c.beginPath(); c.moveTo(-80, 40); c.lineTo(-20, 40); c.lineTo(-20, -60); c.quadraticCurveTo(0, -90, 20, -60); c.lineTo(20, 40); c.lineTo(80, 40); c.stroke(); txt(c, 'DOKUNMAK YOK', 0, 0, 70, { color: '#F4EEDF', stroke: INK, sw: 12 }); c.restore(); }
};
SC_CAPY.decide = 1720;
SC.decide2 = (c, lt, s, T) => {   // konuşmak da yok: ağız işaretli kartlar çarpılı
  c.save(); cam(c, 1.1, 0, 40); bgIrish(c, T, { night: 1 }); c.restore(); dimOver(c, 0.45);
  const q = easeOutBack(seg(lt, 0, 0.35)); bubble(c, 540, 700, 110, '...', q, { tail: 0 }); if (lt > 0.4) { const r = easeOutBack(seg(lt, 0.4, 0.7)); c.save(); c.translate(540, 700); c.scale(r, r); c.strokeStyle = '#D8453B'; c.lineWidth = 24; c.beginPath(); c.moveTo(-180, -140); c.lineTo(180, 140); c.moveTo(180, -140); c.lineTo(-180, 140); c.stroke(); c.restore(); }
  txt(c, 'KONUŞMAK YOK', 540, 1150, 90 * easeOutBack(seg(lt, 0.5, 0.8)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.decide2 = 1640;
SC.workers = (c, lt, s, T) => {   // tarlada aletler yere bırakılır, işçiler uzaklaşır
  const u = U(lt, s), k = ease(seg(lt, 0.2, s.d)); c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 40); bgIrish(c, T);
  [[300, P61.F1], [560, P61.F3], [800, P61.F4]].forEach(([x, P], i) => { c.save(); c.translate(x + k * (x < 540 ? -400 : 400), 1100); c.scale(x < 540 ? -1 : 1, 1); man(c, 0, 0, 0.8, P, { T, expr: 'determined', arms: 'down', look: [0.5, 0], seed: i }); c.restore(); });
  for (let i = 0; i < 3; i++) { c.save(); c.translate(380 + i * 160, 1400); c.rotate(-0.2 + i * 0.25); c.fillStyle = '#6A4A30'; c.fillRect(-100, -6, 200, 12); c.fillStyle = '#9A9AA0'; poly(c, [100, -16, 140, -16, 120, 20]); c.fill(); c.restore(); } c.restore();
  txt(c, 'İŞ YOK', 540, 280, 110 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#F4EEDF', stroke: INK, sw: 14 });
};
SC_CAPY.workers = 1720;
SC.shop = (c, lt, s, T) => {   // fırın: kâhya ekmek ister, fırıncı kapıyı kapatır, "KAPALI" tabelası
  const u = U(lt, s); c.save(); cam(c, lerp(1.12, 1.2, ease(u)), 70, 0); bgIrishStreet(c, T);
  man(c, 520, 1080, 1.0, P61.AG, { T, expr: 'shock', arms: 'hold', look: [-0.6, 0] }); const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(240, 800); c.scale(q, q); c.rotate(Math.sin(T * 3) * 0.05); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, -80); c.lineTo(0, -130); c.lineTo(60, -80); c.stroke(); c.fillStyle = '#B8322A'; rr(c, -130, -80, 260, 100, 12); c.fill(); ink(c, 5); txt(c, 'KAPALI', 0, -28, 56, { color: '#fff' }); c.restore(); } c.restore();
  bubble(c, 640, 560, 56, 'Bir ekmek...', easeOutBack(seg(lt, 0, 0.3)), { tail: -0.2 });
};
SC_CAPY.shop = 1720;
SC.post = (c, lt, s, T) => {   // postacı mektupla kâhyanın evinin önünden geçip gider
  const k = ease(seg(lt, 0, s.d)); c.save(); cam(c, 1.14, -70, 0); bgIrishStreet(c, T); c.restore();
  man(c, lerp(200, 980, k), 1100, 0.95, P61.POST, { T, expr: 'smug', arms: 'hold', look: [0.6, 0] }); c.save(); c.translate(lerp(200, 980, k) + 60, 1250); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -40, 120, 80); ink(c, 4); c.beginPath(); c.moveTo(-60, -40); c.lineTo(0, 10); c.lineTo(60, -40); c.stroke(); c.restore();
  man(c, 160, 1120, 0.8, P61.AG, { T, expr: 'sad', arms: 'down', look: [0.6, 0], seed: 3 }); txt(c, 'MEKTUP YOK', 540, 280, 96 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.post = 1720;
SC.rot = (c, lt, s, T) => {   // hasat: patatesler kararıyor, saat işliyor
  const u = U(lt, s), r = ease(seg(lt, 0, s.d)); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 120); bgIrish(c, T); c.restore(); dimOver(c, 0.2 + 0.3 * r, '40,30,20');
  for (let i = 0; i < 18; i++) potato(c, 160 + (i % 6) * 150, 1300 + Math.floor(i / 6) * 120, 1.6, hsh(i) * 3, hsh(i * 3) < r ? 1 : 0);
  c.save(); c.translate(540, 520); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 150, 150); c.fill(); ink(c, 8); const a = T * 6; c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 110, Math.sin(a) * 110); c.stroke(); c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a / 12) * 70, Math.sin(a / 12) * 70); c.stroke(); c.restore();
};
SC_CAPY.rot = 1720;
SC.army = (c, lt, s, T) => {   // bin asker sıra sıra; sonunda tek bir patates
  const u = U(lt, s), t3 = s.bt[1] ?? 1.3; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgIrish(c, T);
  const n = Math.floor(ease(seg(lt, 0, 1.2)) * 15); for (let i = 0; i < n; i++) { const row = Math.floor(i / 5), x = 200 + (i % 5) * 170 + row * 30, y = 960 + row * 110; man(c, x, y, 0.55 + row * 0.08, P61.SOL, { T: T * 2, expr: 'determined', arms: 'down', look: [0, 0], seed: i }); } c.restore();
  const m = Math.floor(ease(seg(lt, 0, 1.4)) * 1000); c.fillStyle = '#1B1A1E'; rr(c, 290, 210, 500, 140, 20); c.fill(); ink(c, 5); txt(c, `${m} ASKER`, 540, 284, 70, { font: MONO, color: '#FFC53D' });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); glow(c, 540, 600, 260, '255,220,150', 0.6 * q); potato(c, 540, 600, 5 * q, 0.2); txt(c, 'PATATES İÇİN', 540, 790, 60 * q, { color: '#F4EEDF', stroke: INK, sw: 10 }); }
};
SC_CAPY.army = 1720;
SC.leave = (c, lt, s, T) => {   // kâhya at arabasıyla köyden kaçıyor; geride soyadlı tabela
  const k = ease(seg(lt, 0, s.d * 0.8)), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.05, 0, 40); bgIrish(c, T); c.restore();
  const x = lerp(520, -260, k); c.save(); c.translate(x, 1200); c.fillStyle = '#3A2A1E'; rr(c, -120, -150, 240, 140, 12); c.fill(); ink(c, 5); c.fillStyle = '#5A4A3A'; c.fillRect(-100, -130, 80, 70); c.strokeStyle = INK; c.lineWidth = 6; [-70, 70].forEach(w => { c.beginPath(); c.arc(w, 0, 46, 0, 6.283); c.stroke(); for (let k2 = 0; k2 < 6; k2++) { const a = k2 * 1.047 - T * 6; c.beginPath(); c.moveTo(w, 0); c.lineTo(w + Math.cos(a) * 46, Math.sin(a) * 46); c.stroke(); } }); head(c, -60, -170, 34, P61.AG, { expr: 'shock', look: [-0.6, 0] }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); c.save(); c.translate(760, 980); c.scale(q, q); c.fillStyle = '#6A4A30'; c.fillRect(-8, 0, 16, 220); wcard(c, 0, -60, 0.55, '', { back: 1 }); c.restore(); txt(c, 'SOYADI KALIYOR', 540, 300, 80 * q, { color: '#FFC53D', stroke: INK, sw: 12 }); }
};
SC_CAPY.leave = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgIrish(c, T, { night: 1 }); c.restore(); dimOver(c, 0.6);
  crownCard(c, 540, 460, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'ADAMIN SOYADI?', '6 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 165 + i * 150, 950, 0.42 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  txt(c, 'İPUCU: SIRT ÇEVİRMEK', 540, 1160, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // B O Y K O T; altta "Yüzbaşı Charles Boycott"
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgIrish(c, T, { night: 1 }); c.restore(); dimOver(c, 0.55);
  'BOYKOT'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.1, 0.25 + i * 0.1), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 165 + i * 150, 760, 0.42, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); c.save(); c.translate(540, 1180); c.scale(q, q); c.fillStyle = '#C9A24A'; rr(c, -150, -190, 300, 380, 16); c.fill(); ink(c, 6); c.fillStyle = '#3A3A40'; rr(c, -126, -166, 252, 332, 10); c.fill(); c.restore(); if (q > 0.3) man(c, 540, 1120, 0.6 * q, P61.AG, { T, expr: 'sad', arms: 'down', look: [0, 0], body: true }); pillT(c, 540, 1440, 'Yüzbaşı CHARLES BOYCOTT', '#F4EEDF', 46); }
};
SC_CAPY.reveal = 1640;
SC.final = (c, lt, s, T) => {   // kelime dünyaya yayılır: farklı dillerde kartlar; döngü flaşı
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); bgIrish(c, T); c.restore(); dimOver(c, 0.45);
  [['BOYKOT', 540, 560, 1.0], ['BOYCOTT', 300, 880, 0.6], ['BOICOT', 790, 880, 0.6], ['BOYKOTT', 300, 1220, 0.6], ['BOICOTTAGGIO', 790, 1220, 0.5]].forEach(([w, x, y, sc], i) => { const p = easeOutBack(seg(lt, i * 0.25, 0.3 + i * 0.25)); if (p > 0) wcard(c, x, y, sc * p, w, { hl: i === 0, rot: (i % 2 ? -1 : 1) * 0.05 * i }); });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(240,240,236,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1640;
