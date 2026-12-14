// ===== B47 "12 dakikalık bulmaca" (1942 Londra, Daily Telegraph yarışması → Bletchley Park). Palet: sisli Londra grisi + gazete kremi + kırmızı mühür =====
const P7 = {
  ED: { shirt: '#3E3E46', shirtS: '#2E2E35', hair: '#9C9CA4', style: 'bald', glasses: 1, tie: '#7A2E2E', pants: '#2E2E35' },
  C1: { shirt: '#6B4E3A', shirtS: '#543C2C', hair: '#2B211C', style: 'slick', tie: '#2E4A6B', pants: '#333', hat: ['fedora', '#3B3330'] },
  C2: { shirt: '#4F6B8A', shirtS: '#3D546E', hair: '#C9862E', style: 'bun', pants: '#333' },
  C3: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#3A2A1E', style: 'curly', glasses: 1, pants: '#333' },
  C4: { shirt: '#3B6E5A', shirtS: '#2A5444', hair: '#141210', style: 'tuft', must: 1, pants: '#333' },
  C5: { shirt: '#8A6A9C', shirtS: '#6E5280', hair: '#5A3A28', style: 'long', pants: '#333' },
  OFF: { shirt: '#5E6338', shirtS: '#484C2A', hair: '#555', style: 'bald', must: 1, tie: '#3A3E22', pants: '#4A4E2C', hat: ['officer', '#5E6338'] },
};
function londonFog(c, T) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#8C939E'], [1, '#4A505A']]); c.fillRect(0, 0, W, H);
  // Big Ben silüeti + çatılar
  c.fillStyle = '#353A44'; c.fillRect(640, 380, 150, 900); c.beginPath(); c.moveTo(630, 380); c.lineTo(715, 200); c.lineTo(800, 380); c.fill(); c.fillStyle = '#E8E0C8'; ell(c, 715, 480, 55, 55); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(715, 480); c.lineTo(715 + Math.cos(T * 0.3) * 40, 480 + Math.sin(T * 0.3) * 40); c.moveTo(715, 480); c.lineTo(740, 470); c.stroke();
  for (let i = 0; i < 9; i++) { const x = i * 130 - 40, h = 300 + hsh(i) * 250; c.fillStyle = i % 2 ? '#3E434E' : '#464C58'; c.fillRect(x, 1300 - h, 120, h + 600); for (let k = 0; k < 6; k++) if (hsh(i * 7 + k) > 0.5) { c.fillStyle = 'rgba(255,214,140,0.7)'; c.fillRect(x + 20 + (k % 2) * 50, 1340 - h + Math.floor(k / 2) * 70, 26, 38); } }
  for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(200,205,215,${0.18})`; ell(c, ((i * 400 + T * 40) % 1600) - 300, 900 + i * 150, 500, 90); c.fill(); }
}
function office47(c) { c.fillStyle = '#C9B98F'; c.fillRect(0, 0, W, H); c.fillStyle = '#A8956A'; for (let i = 0; i < 6; i++) c.fillRect(i * 200, 0, 8, 1300); c.fillStyle = '#6B4A2A'; c.fillRect(-20, 1300, W + 40, 700); }
function clockFace(c, x, y, r, sec) { c.save(); c.translate(x, y); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, r, r); c.fill(); ink(c, r * 0.08); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.strokeStyle = INK; c.lineWidth = r * 0.04; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); c.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92); c.stroke(); }
  const am = sec / 3600 * 6.283 - 1.5708, as = sec / 60 * 6.283 - 1.5708; c.fillStyle = 'rgba(216,69,59,0.25)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 0.78, -1.5708, -1.5708 + 12 / 60 * 6.283); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(sec / 60 / 60 * 6.283 * 5 - 1.5708) * r * 0.5, Math.sin(sec / 60 / 60 * 6.283 * 5 - 1.5708) * r * 0.5); c.stroke();
  c.strokeStyle = '#D8453B'; c.lineWidth = r * 0.03; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am * 0 + sec / 720 * 6.283 - 1.5708) * r * 0.75, Math.sin(sec / 720 * 6.283 - 1.5708) * r * 0.75); c.stroke(); c.restore(); }
function letterEnv(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.fillStyle = '#E9DFC4'; rr(c, -230, -150, 460, 300, 12); c.fill(); ink(c, 6); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-230, -150); c.lineTo(0, 30); c.lineTo(230, -150); c.stroke(); c.fillStyle = '#B0302A'; ell(c, 0, 30, 52, 52); c.fill(); ink(c, 4); txt(c, 'W.O.', 0, 32, 30, { color: '#F4D0C0' }); if (o.secret) txt(c, 'GİZLİ', -120, 100, 40, { color: '#B0302A', rot: -0.1 }); c.restore(); }

SC.paper = (c, lt, s, T) => {   // gazete + bulmaca + "12:00" kronometre
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(0.95, 1.25, ease(u)), 0, 60); const d = easeOutBack(seg(lt, 0, 0.4)); c.translate(W / 2, H / 2 - (1 - d) * 300); c.rotate(-0.05); c.translate(-420, -560);
  c.fillStyle = '#EDE4CE'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillRect(0, 0, 840, 1120); c.shadowColor = 'transparent'; newspaper(c, 840, 1120, 'THE DAILY TELEGRAPH', { hole: 1, date: 'LONDON · 1942' });
  grid(c, 480, 560, 11, 30, [{ r: 1, c: 0, dir: 'a', w: '' }], { seed: 9 }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(820, 420); c.scale(q, q); clockFace(c, 0, 0, 150, 0); txt(c, '12 DK', 0, 210, 60, { color: '#FFC53D', stroke: INK, sw: 12 }); c.restore(); }
  head(c, 170, 1760, 170, P7.C1, { expr: lt > t2 ? 'smug' : 'focus', look: [0.6, -0.5], blink: blinkAt(T, 1) }); hat(c, 170, 1760, 170, 'fedora', '#3B3330');
};
SC_CAPY.paper = 1480;
SC.letter = (c, lt, s, T) => {   // kazananlara gizli mektup (zarf masaya kayar)
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4; c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 0); office47(c); glow(c, 540, 900, 600, '255,214,140', 0.3);
  const p = ease(seg(lt, 0.2, 0.9)); letterEnv(c, lerp(-300, 540, p), 900, 1.4, { rot: lerp(-0.5, -0.05, p), secret: lt > t2 }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 480); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#B0302A'; c.lineWidth = 12; rr(c, -260, -80, 520, 160, 14); c.stroke(); txt(c, 'GİZLİ', 0, 6, 110, { color: '#B0302A' }); c.restore(); }
};
SC_CAPY.letter = 1600;
SC.london = (c, lt, s, T) => {   // 1942, sisli Londra
  const u = U(lt, s); c.save(); cam(c, lerp(1.25, 1.05, ease(u)), 0, lerp(-60, 40, u)); londonFog(c, T); c.restore();
  txt(c, '1942', 400, 1020, 200 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 22 });
  const p = easeOutBack(seg(lt, 0.5, 0.8)); if (p > 0) { c.save(); c.translate(400, 1200); c.scale(p, p); pillT(c, 0, 0, 'LONDRA', '#F6ECD6', 60, INK); c.restore(); }
};
SC_CAPY.london = 1640;
SC.reader = (c, lt, s, T) => {   // okur mektup yazıyor, kibirli: "12 dakikada çözülemez"
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 60); office47(c);
  man(c, 540, 930, 1.1, P7.C1, { T, expr: lt > t2 ? 'smug' : 'focus', arms: 'type', look: [0, 0.6] });
  c.save(); c.translate(540, 1330); c.rotate(-0.03); c.fillStyle = '#F4EEDF'; rr(c, -230, -110, 460, 220, 6); c.fill(); ink(c, 5); for (let i = 0; i < 5; i++) { c.fillStyle = '#5A4A3A'; c.fillRect(-200, -80 + i * 36, (380 - hsh(i) * 120) * seg(lt, 0.2 + i * 0.25, 0.6 + i * 0.25), 6); } c.restore(); c.restore();
  if (lt > t2) bubble(c, 540, 480, 58, '12 dakikada çözülemez!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0 });
};
SC_CAPY.reader = 1660;
SC.editor = (c, lt, s, T) => {   // editör: "KABUL" damgası
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.3, ease(u)), 0, 40); office47(c); man(c, 540, 920, 1.1, P7.ED, { T, expr: 'smug', arms: 'hips', look: [0, 0.2] }); c.restore();
  const p = easeOutBack(seg(lt, 0.45, 0.65)); if (p > 0) { c.save(); c.translate(540, 1300); c.scale(p * 1.2, p * 1.2); c.rotate(-0.1); c.strokeStyle = '#2F8F6B'; c.lineWidth = 12; rr(c, -260, -80, 520, 160, 14); c.stroke(); txt(c, 'KABUL', 0, 6, 110, { color: '#2F8F6B' }); c.restore(); }
};
SC_CAPY.editor = 1660;
SC.hall = (c, lt, s, T) => {   // 25 kişi salonda, sıralarda
  const u = U(lt, s); c.save(); cam(c, lerp(1.25, 1.0, ease(u)), 0, lerp(-60, 60, u)); office47(c);
  const Ps = [P7.C1, P7.C2, P7.C3, P7.C4, P7.C5]; for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const n = r * 5 + i, p = easeOutBack(seg(lt, n * 0.06, n * 0.06 + 0.3)); if (p <= 0) continue; man(c, 130 + i * 205 + (r % 2) * 60, 700 + r * 280, 0.5 * p, Ps[(i + r) % 5], { T, expr: 'focus', arms: 'type', look: [0, 0.6], seed: n }); c.fillStyle = '#6B4A2A'; c.fillRect(60 + i * 205 + (r % 2) * 60, 840 + r * 280, 150, 18); }
  c.restore(); const q = easeOutBack(seg(lt, 0.9, 1.2)); if (q > 0) { c.save(); c.translate(540, 380); c.scale(q, q); pillT(c, 0, 0, '25 KİŞİ', '#FF6B4A', 70, '#fff'); c.restore(); }
};
SC_CAPY.hall = 1700;
SC.clock = (c, lt, s, T) => {   // dev saat başlıyor, ibre hızla dönüyor
  const u = U(lt, s); c.fillStyle = '#1E2430'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); clockFace(c, 540, 860, 380, lt * 120); c.restore();
  txt(c, 'BAŞLA!', 540, 330, 130 * easeOutBack(seg(lt, 0.05, 0.3)), { color: '#3DDC84', stroke: INK, sw: 18 });
};
SC_CAPY.clock = 1560;
SC.five = (c, lt, s, T) => {   // sadece 5 kişi kalem bırakır, diğerleri gri
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); office47(c);
  const Ps = [P7.C1, P7.C2, P7.C3, P7.C4, P7.C5]; for (let i = 0; i < 5; i++) { const x = 140 + i * 200, ok = lt > 0.5 + i * 0.2; man(c, x, 980, 0.62, Ps[i], { T, expr: ok ? 'proud' : 'focus', arms: ok ? 'up' : 'type', look: [0, ok ? -0.3 : 0.6], seed: i }); if (ok) txt(c, '✓', x, 700, 90 * easeOutBack(seg(lt, 0.5 + i * 0.2, 0.8 + i * 0.2)), { color: '#3DDC84', stroke: INK, sw: 12 }); }
  c.restore(); clockFace(c, 540, 380, 120, 11 * 60 + lt * 10);
};
SC_CAPY.five = 1700;
SC.wrong = (c, lt, s, T) => {   // biri tek kelimeyi yanlış yazmış: kırmızı daire, elenir
  const u = U(lt, s); c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.2, 1.45, ease(u)), 0, -40); c.save(); c.translate(540, 760); grid(c, -275, -275, 11, 50, [{ r: 2, c: 1, dir: 'a', w: 'MASTERY' }, { r: 6, c: 2, dir: 'a', w: 'CROSWORD', col: '#B0302A' }, { r: 0, c: 8, dir: 'd', w: 'CIPHER' }], { seed: 3 });
  const p = seg(lt, 0.5, 0.9); c.strokeStyle = '#D8453B'; c.lineWidth = 12; c.beginPath(); c.ellipse(2.5 * 50 + 4 * 50 - 275 + 25, 6 * 50 - 275 + 25, 240, 50, 0, 0, 6.283 * p); c.stroke(); c.restore(); c.restore();
  const q = easeOutBack(seg(lt, 1.0, 1.3)); if (q > 0) { c.save(); c.translate(540, 1320); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -280, -80, 560, 160, 14); c.stroke(); txt(c, 'ELENDİ', 0, 6, 110, { color: '#D8453B' }); c.restore(); }
};
SC_CAPY.wrong = 1660;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: kapalı mektup + 4 kart (?), YORUMLARA YAZ
  const t3 = s.bt[2] ?? 2.5; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 380, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'MEKTUPTA NE VAR?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  letterEnv(c, 540, 860, 1.25 * easeOutBack(seg(lt, 0.2, 0.5)), { rot: Math.sin(T * 2) * 0.03 });
  for (let i = 0; i < 4; i++) { const p = easeOutBack(seg(lt, 0.6 + i * 0.12, 0.9 + i * 0.12)); if (p > 0) wcard(c, 200 + i * 227, 1240, 0.5 * p, '', { back: 1, rot: (i - 1.5) * 0.05 }); }
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.ministry = (c, lt, s, T) => {   // mektup açılır: Savaş Bakanlığı, "ulusal önemde bir konu"
  const u = U(lt, s), t2 = s.bt[1] ?? 1.8; c.fillStyle = '#2A2F3A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); c.save(); c.translate(540, 900); c.rotate(-0.03); c.fillStyle = '#F4EEDF'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; rr(c, -360, -520, 720, 1040, 8); c.fill(); c.shadowColor = 'transparent'; ink(c, 5);
  txt(c, 'WAR OFFICE', 0, -430, 60, { font: '"Times New Roman", serif', color: INK }); c.fillStyle = INK; c.fillRect(-300, -380, 600, 3);
  for (let i = 0; i < 9; i++) { c.fillStyle = '#7A6A5A'; c.fillRect(-300, -320 + i * 50, (600 - hsh(i) * 200) * seg(lt, 0.3 + i * 0.08, 0.6 + i * 0.08), 8); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(0, 260); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#B0302A'; c.lineWidth = 10; rr(c, -300, -90, 600, 180, 12); c.stroke(); txt(c, 'ULUSAL ÖNEMDE', 0, -20, 58, { color: '#B0302A' }); txt(c, 'GİZLİ', 0, 45, 50, { color: '#B0302A' }); c.restore(); }
  c.restore(); c.restore(); man(c, 900, 1500, 0.75, P7.OFF, { T, expr: 'determined', arms: 'point', look: [-0.8, -0.2] });
};
SC_CAPY.ministry = 1720;
function hut(c, T) { c.fillStyle = '#3A4436'; c.fillRect(0, 0, W, H); c.fillStyle = '#2C3428'; for (let i = 0; i < 8; i++) c.fillRect(0, i * 150, W, 6); c.fillStyle = '#5A4A3A'; c.fillRect(-20, 1300, W + 40, 700);
  // Bombe benzeri şifre makinesi: dönen davullar
  c.fillStyle = '#2A2A2E'; rr(c, 120, 360, 840, 560, 20); c.fill(); ink(c, 8); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = 220 + k * 128, y = 470 + r * 170; c.fillStyle = ['#B0302A', '#2E4A6B', '#3B6E5A'][r]; ell(c, x, y, 50, 50); c.fill(); ink(c, 5); c.strokeStyle = '#F4EEDF'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(T * (3 + k) + r) * 40, y + Math.sin(T * (3 + k) + r) * 40); c.stroke(); } }
SC.bletchley = (c, lt, s, T) => {   // gizli şifre kırma odası: dört bulmacacı + dönen makine
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 40); hut(c, T);
  [P7.C2, P7.C3, P7.C4, P7.C1].forEach((P, i) => man(c, 170 + i * 250, 1120, 0.62, P, { T, expr: lt > t2 ? 'determined' : 'focus', arms: 'type', look: [0, -0.4], seed: i }));
  c.restore(); for (let i = 0; i < 6; i++) { const ch = 'ŞİFRE?'[i], x = 240 + i * 120, q = seg(lt, t2 + i * 0.1, t2 + 0.2 + i * 0.1); txt(c, q < 1 ? String.fromCharCode(65 + Math.floor(hsh(i + Math.floor(T * 20)) * 26)) : ch, x, 270, 90, { color: q < 1 ? '#9AA6C8' : '#3DDC84', stroke: INK, sw: 12, alpha: seg(lt, t2 - 0.3, t2) }); }
};
SC_CAPY.bletchley = 1700;
SC.final = (c, lt, s, T) => {   // gazete bulmacası → "en gizli oda" kapısı açılır, ışık; döngü flaşı
  const u = U(lt, s); c.fillStyle = '#0E1018'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.4, ease(u)), 0, 0); const op = ease(seg(lt, 0.4, s.d * 0.8));
  glow(c, 540, 900, 700 * (0.3 + op), '255,226,150', 0.6 * op); c.fillStyle = '#4A3A2A'; c.fillRect(290, 450, 500 * (1 - op * 0.85), 900); ink(c, 8); c.strokeStyle = '#2A2016'; c.lineWidth = 16; c.strokeRect(290, 450, 500, 900);
  c.fillStyle = '#D9B35A'; ell(c, 290 + 500 * (1 - op * 0.85) - 40, 920, 16, 16); c.fill(); txt(c, 'BLETCHLEY PARK', 540, 400, 50, { font: MONO, color: '#D9B35A' }); c.restore();
  wcard(c, 540, 1420, 0.7 * easeOutBack(seg(lt, 0.2, 0.5)), 'BULMACA', { rot: Math.sin(T * 2) * 0.04, hl: 1 });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1740;
