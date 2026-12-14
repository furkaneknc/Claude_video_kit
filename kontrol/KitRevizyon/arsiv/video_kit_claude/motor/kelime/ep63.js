// ===== B63 "Zenginlerin intikamı" (Étienne de Silhouette, 1759). Mekânlar: yaldızlı salon, Paris sokağı, savaş alanı; palet: krem + altın + simsiyah kâğıt =====
const P63 = {
  MIN: { shirt: '#2F4A7A', shirtS: '#223860', hair: '#EDEDE8', style: 'curly', pants: '#2A2A30', tie: '#F4EEDF' },
  KING: { shirt: '#3A4AA8', shirtS: '#2B3884', hair: '#3A2A1E', style: 'long', pants: '#2A2A30', tie: '#F4EEDF' },
  N1: { shirt: '#C8566A', shirtS: '#9C3C4F', hair: '#EDEDE8', style: 'curly', pants: '#5A2A3A' },
  N2: { shirt: '#5A8A5A', shirtS: '#436A43', hair: '#EDEDE8', style: 'bun', pants: '#3A4A3A' },
  N3: { shirt: '#C9A24A', shirtS: '#A8842E', hair: '#EDEDE8', style: 'curly', must: 1, pants: '#5A4A2A' },
  PA1: { shirt: '#7A6A5A', shirtS: '#5E5244', hair: '#3A2A1E', style: 'tuft', pants: '#4A4A40', hat: ['beret', '#2A2A30'] },
  PA2: { shirt: '#8A4A3A', shirtS: '#6E382C', hair: '#C9862E', style: 'long', pants: '#4A3A30' },
};
function profile(c, x, y, s, col = '#141214', flip = 1) {   // kendi çizimimiz: peruklu yan profil silüeti
  c.save(); c.translate(x, y); c.scale(s * flip, s); c.fillStyle = col; c.beginPath(); c.moveTo(-60, 120); c.quadraticCurveTo(-90, 40, -70, -30); c.quadraticCurveTo(-60, -110, 10, -120); c.quadraticCurveTo(60, -118, 66, -70); c.lineTo(70, -40); c.lineTo(88, -18); c.lineTo(70, -10); c.lineTo(76, 6); c.lineTo(66, 14); c.quadraticCurveTo(72, 34, 50, 40); c.quadraticCurveTo(40, 70, 30, 90); c.quadraticCurveTo(80, 100, 100, 140); c.lineTo(-90, 140); c.closePath(); c.fill();
  for (let k = 0; k < 3; k++) { ell(c, -70, -40 + k * 40, 26, 20); c.fill(); } c.restore(); }
function frameOval(c, x, y, s, inner) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#C9A24A'; ell(c, 0, 0, 170, 220); c.fill(); ink(c, 6); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 140, 190); c.fill(); c.save(); ell(c, 0, 0, 140, 190); c.clip(); inner(c); c.restore(); c.restore(); }
function crown63(c, x, y, r) { c.fillStyle = '#E2B93B'; c.beginPath(); c.moveTo(x - r * 0.7, y - r * 0.85); c.lineTo(x - r * 0.75, y - r * 1.4); c.lineTo(x - r * 0.35, y - r * 1.1); c.lineTo(x, y - r * 1.5); c.lineTo(x + r * 0.35, y - r * 1.1); c.lineTo(x + r * 0.75, y - r * 1.4); c.lineTo(x + r * 0.7, y - r * 0.85); c.closePath(); c.fill(); ink(c, r * 0.05); }
function stamp(c, x, y, s, word, rot = -0.1, col = '#B8322A') { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(rot); c.strokeStyle = col; c.lineWidth = 10; rr(c, -200, -64, 400, 128, 14); c.stroke(); txt(c, word, 0, 4, 80, { color: col }); c.restore(); }
function chest(c, x, y, s, open = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6A4A30'; rr(c, -160, -60, 320, 160, 14); c.fill(); ink(c, 6); c.fillStyle = '#C9A24A'; c.fillRect(-160, -10, 320, 16); c.save(); c.translate(-160, -60); c.rotate(-open * 0.6); c.fillStyle = '#7A5A3A'; rr(c, 0, -60, 320, 60, 24); c.fill(); ink(c, 6); c.restore(); if (open > 0.5) { c.fillStyle = '#1A120C'; c.fillRect(-146, -54, 292, 40); } c.restore(); }

SC.hook = (c, lt, s, T) => {   // yaldızlı salonda soylular kaşları çatık, bakanın portresine bakıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 40); bgSalon(c, T);
  [[200, P63.N1], [400, P63.N3], [680, P63.N2], [880, P63.N1]].forEach(([x, P], i) => man(c, x, 1120 + (i % 2) * 40, 0.8, P, { T, expr: lt > t2 ? 'determined' : 'smug', arms: i % 2 ? 'cross' : 'hips', look: [0, -0.6], seed: i })); c.restore();
  frameOval(c, 540, 520, 1.0, g => { g.fillStyle = '#D8C8A8'; g.fillRect(-150, -200, 300, 400); head(g, 0, -10, 90, P63.MIN, { expr: 'neutral', look: [0, 0] }); });
  if (lt > t2) { txt(c, 'NEFRET', 540, 230, 90 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FF6B4A', stroke: INK, sw: 12 }); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // portre karararak simsiyah silüete dönüyor; "UCUZ" damgası
  const k = ease(seg(lt, 0.1, 0.9)); c.save(); cam(c, 1.15, 0, 0); bgSalon(c, T); c.restore(); dimOver(c, 0.35);
  frameOval(c, 540, 760, 1.4, g => { g.fillStyle = '#D8C8A8'; g.fillRect(-150, -200, 300, 400); if (k < 1) { g.globalAlpha = 1 - k; head(g, 0, -10, 90, P63.MIN, { expr: 'sad', look: [0.4, 0] }); g.globalAlpha = 1; } g.globalAlpha = k; profile(g, 0, 20, 1.0); g.globalAlpha = 1; });
  if (lt > 1.0) stamp(c, 540, 1320, easeOutBack(seg(lt, 1.0, 1.3)), 'UCUZ');
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1759: savaş + boş hazine sandığı
  const t2 = s.bt[1] ?? 0.6; c.save(); cam(c, 1.05, 0, 0); bgBattle(c, T); c.restore(); dimOver(c, 0.3);
  txt(c, '1759', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); chest(c, 540, 860, 1.8 * q, ease(seg(lt, t2 + 0.3, t2 + 0.8))); c.fillStyle = '#B8C0C8'; for (let i = 0; i < 3; i++) { const p = seg(lt, t2 + 0.8 + i * 0.1, t2 + 1.3); if (p > 0) { c.globalAlpha = 1 - p; ell(c, 480 + i * 60, 760 - p * 200, 10, 10); c.fill(); c.globalAlpha = 1; } } txt(c, 'HAZİNE: 0', 540, 1120, 70 * q, { font: MONO, color: '#FF6B4A', stroke: INK, sw: 8 }); }
};
SC_CAPY.year = 1720;
SC.king = (c, lt, s, T) => {   // kral yeni bakanı atar
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgSalon(c, T);
  man(c, 330, 1050, 1.0, P63.KING, { T, expr: 'determined', arms: 'point', look: [0.6, 0] }); crown63(c, 330, 1050 + Math.sin(T * 2.2) * 4, 100); man(c, 780, 1070, 0.95, P63.MIN, { T, expr: 'focus', arms: 'hold', look: [-0.6, 0], seed: 2 }); c.restore();
  const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(780, 330); c.scale(q, q); pillT(c, 0, 0, 'MALİYE BAKANI', '#2F4A7A', 56, '#fff'); c.restore(); }
};
SC_CAPY.king = 1720;
SC.tax = (c, lt, s, T) => {   // lüks eşyalara "VERGİ" damgası iner
  const t2 = s.bt[1] ?? 1.6; c.save(); cam(c, 1.1, 0, 0); bgSalon(c, T); c.restore(); dimOver(c, 0.4);
  man(c, 540, 700, 1.0, P63.MIN, { T, expr: 'determined', arms: 'point', look: [0, 0.5] });
  const items = [[220, 1180, 'ring'], [540, 1260, 'coach'], [860, 1180, 'vase']]; items.forEach(([x, y, k], i) => { c.save(); c.translate(x, y + 60); c.scale(1.35, 1.35); if (k === 'ring') { c.strokeStyle = '#E2B93B'; c.lineWidth = 18; c.beginPath(); c.arc(0, 20, 60, 0, 6.283); c.stroke(); c.fillStyle = '#9AD0F0'; poly(c, [-30, -40, 30, -40, 0, 0]); c.fill(); ink(c, 4); } else if (k === 'coach') { c.fillStyle = '#C9A24A'; rr(c, -130, -100, 260, 130, 30); c.fill(); ink(c, 5); c.fillStyle = '#5A8AB0'; c.fillRect(-90, -76, 70, 56); c.fillRect(20, -76, 70, 56); c.strokeStyle = INK; c.lineWidth = 6; [-90, 90].forEach(w => { c.beginPath(); c.arc(w, 40, 40, 0, 6.283); c.stroke(); }); } else { c.fillStyle = '#3A5AA8'; c.beginPath(); c.moveTo(-30, -90); c.quadraticCurveTo(-80, 0, -40, 70); c.lineTo(40, 70); c.quadraticCurveTo(80, 0, 30, -90); c.closePath(); c.fill(); ink(c, 5); c.fillStyle = '#E2B93B'; c.fillRect(-50, -10, 100, 14); } c.restore(); if (lt > t2 + i * 0.2) stamp(c, x, y + 40, 0.6 * easeOutBack(seg(lt, t2 + i * 0.2, t2 + 0.25 + i * 0.2)), 'VERGİ', -0.15 + i * 0.1); });
};
SC_CAPY.tax = 1720;
SC.court = (c, lt, s, T) => {   // saray öfkeli: soylular kızarmış, yumruklar
  const u = U(lt, s), [sx] = shake(T, 0.3); c.save(); cam(c, lerp(1.05, 1.15, ease(u)), sx, 40); bgSalon(c, T);
  [[220, P63.N1], [540, P63.N3], [860, P63.N2]].forEach(([x, P], i) => man(c, x, 1060, 0.95, P, { T, expr: 'determined', arms: 'up', look: [0, 0], seed: i })); c.restore(); dimOver(c, 0.15, '120,20,20');
  txt(c, 'ÖFKE', 540, 300, 140 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FF6B4A', stroke: INK, sw: 16 });
};
SC_CAPY.court = 1720;
SC.mock = (c, lt, s, T) => {   // Paris sokağında halk gülüyor; tezgâhta siyah kâğıt portreler "UCUZ"
  const u = U(lt, s), t3 = s.bt[2] ?? 2.4; c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); bgParisStreet(c, T);
  man(c, 230, 1130, 0.85, P63.PA1, { T, expr: 'laugh', arms: 'laugh', look: [0.5, 0] }); man(c, 850, 1130, 0.85, P63.PA2, { T, expr: 'laugh', arms: 'point', look: [-0.5, 0], seed: 2 }); c.restore();
  c.fillStyle = '#6A4A30'; c.fillRect(340, 1300, 400, 40); ink(c, 4); for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, 0.4 + i * 0.2, 0.7 + i * 0.2)); if (p > 0) { c.fillStyle = '#F4EEDF'; c.fillRect(370 + i * 125 - 50 * p, 1110, 100 * p, 160); ink(c, 3); profile(c, 370 + i * 125, 1210, 0.45 * p, '#141214', i % 2 ? -1 : 1); } }
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); c.save(); c.translate(540, 520); c.scale(q, q); wcard(c, 0, 0, 0.7, '', { back: 1 }); c.restore(); txt(c, 'À LA ...?', 540, 300, 80 * q, { color: '#FFC53D', stroke: INK, sw: 12 }); }
};
SC_CAPY.mock = 1720;
SC.eight = (c, lt, s, T) => {   // takvim 8 ay akar; bakan salondan çıkar
  const u = U(lt, s), m = Math.max(1, Math.round(ease(seg(lt, 0, s.d * 0.7)) * 8)); c.save(); cam(c, 1.05, 0, 0); bgSalon(c, T); c.restore(); dimOver(c, 0.3);
  c.save(); c.translate(540, 560); c.fillStyle = '#F4EEDF'; rr(c, -180, -220, 360, 440, 20); c.fill(); ink(c, 7); c.fillStyle = '#B8322A'; rr(c, -180, -220, 360, 110, [20, 20, 0, 0]); c.fill(); txt(c, 'AY', 0, -165, 52, { color: '#fff' }); txt(c, String(m), 0, 50, 180, { font: MONO, color: INK }); c.restore();
  const k = ease(seg(lt, s.d * 0.4, s.d)); man(c, lerp(540, 1200, k), 1150, 0.9, P63.MIN, { T, expr: 'sad', arms: 'down', look: [0.6, 0] });
};
SC_CAPY.eight = 1720;
SC.portraits = (c, lt, s, T) => {   // duvar dolusu ucuz siyah kâğıt portreler; makas kesiyor
  const u = U(lt, s), t3 = s.bt[2] ?? 1.6; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); bgParisStreet(c, T); c.restore(); dimOver(c, 0.5);
  const n = Math.floor(ease(seg(lt, 0, s.d * 0.8)) * 12); for (let i = 0; i < n; i++) { const x = 200 + (i % 4) * 230, y = 420 + Math.floor(i / 4) * 330; frameOval(c, x, y, 0.55, g => profile(g, 0, 30, 0.9, '#141214', i % 2 ? -1 : 1)); }
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 1450); c.scale(q, q); pillT(c, 0, 0, 'EN UCUZ PORTRE', '#FFC53D', 60); c.restore(); }
};
SC_CAPY.portraits = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + 6 kapalı kart + silüet
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgSalon(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'BAKANIN ADI?', '6 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 165 + i * 150, 900, 0.42 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  frameOval(c, 540, 1240, 0.6 * easeOutBack(seg(lt, 0.5, 0.8)), g => profile(g, 0, 30, 0.9));
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // S İ L Ü E T kartları; bakanın adı
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgSalon(c, T); c.restore(); dimOver(c, 0.55);
  'SİLÜET'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.1, 0.25 + i * 0.1), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 165 + i * 150, 700, 0.42, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); frameOval(c, 540, 1120, 0.8 * q, g => { g.fillStyle = '#D8C8A8'; g.fillRect(-150, -200, 300, 400); head(g, 0, -10, 90, P63.MIN, { expr: 'smile', look: [0, 0] }); }); pillT(c, 540, 1440, 'ÉTIENNE DE SILHOUETTE', '#F4EEDF', 48); }
};
SC_CAPY.reveal = 1640;
SC.final = (c, lt, s, T) => {   // şatoda bakan kâğıttan silüet kesiyor, gülümsüyor; döngü flaşı
  const u = U(lt, s), t3 = s.bt[2] ?? 1.8; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); bgSalon(c, T);
  man(c, 540, 1000, 1.05, P63.MIN, { T, expr: lt > t3 ? 'grin' : 'focus', arms: 'hold', look: [0, 0.5] }); c.fillStyle = '#6A4A30'; c.fillRect(220, 1260, 640, 40); ink(c, 4); c.restore();
  const p = seg(lt, 0.3, s.d * 0.8); c.save(); c.translate(540, 1150); c.fillStyle = '#F4EEDF'; c.fillRect(-120, -140, 240, 280); ink(c, 3); c.save(); c.beginPath(); c.rect(-120, -140, 240 * p, 280); c.clip(); profile(c, 0, 0, 0.9); c.restore(); const a = Math.sin(T * 20) * 0.2; c.translate(-120 + 240 * p, -20); c.strokeStyle = '#9AA0A8'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(80, -30 - a * 60); c.moveTo(0, 0); c.lineTo(80, 30 + a * 60); c.stroke(); c.fillStyle = '#B8322A'; ell(c, 100, -40 - a * 60, 18, 14); c.fill(); ell(c, 100, 40 + a * 60, 18, 14); c.fill(); c.restore();
  if (lt > t3) txt(c, 'HOBİSİ', 540, 300, 100 * easeOutBack(seg(lt, t3, t3 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(20,18,20,${0.8 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
