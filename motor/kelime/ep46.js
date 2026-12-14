// ===== B46 "Navaho kodu" (1942, esir Joe Kieyoomia). Palet: koyu hücre grisi + telsiz yeşili + gece karı mavisi =====
const PN = {
  JOE: { shirt: '#8A7A5A', shirtS: '#6E6044', hair: '#141210', style: 'slick', pants: '#5A5040' },
  OF1: { shirt: '#A08A4E', shirtS: '#82703C', hair: '#141210', style: 'slick', must: 1, pants: '#7A6A3A', hat: ['officer', '#8A7640'] },
  OF2: { shirt: '#A08A4E', shirtS: '#82703C', hair: '#141210', style: 'bald', glasses: 1, pants: '#7A6A3A', hat: ['officer', '#8A7640'] },
  MAR1: { shirt: '#5E6B4A', shirtS: '#4A5538', hair: '#141210', style: 'tuft', pants: '#4E5A3A', hat: ['helmet', '#4E5A36'] },
  MAR2: { shirt: '#5E6B4A', shirtS: '#4A5538', hair: '#141210', style: 'slick', pants: '#4E5A3A', hat: ['helmet', '#4E5A36'] },
};
const WORDS3 = ['KAPLUMBAĞA', 'DEMİR BALIK', 'YUMURTA'], MEAN3 = ['TANK', 'DENİZALTI', 'BOMBA'];
function cell(c) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2B2E33'], [1, '#17191C']]); c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let r = 0; r < 30; r++) { c.beginPath(); c.moveTo(0, r * 70); c.lineTo(W, r * 70); c.stroke(); } c.fillStyle = '#1E2023'; c.fillRect(0, 1350, W, 600); }
function radioBox(c, x, y, s, T, on = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#4E5A36'; rr(c, -220, -150, 440, 300, 20); c.fill(); ink(c, 8);
  c.fillStyle = '#1B1E14'; rr(c, -180, -110, 200, 120, 10); c.fill();
  c.strokeStyle = '#7CFF9A'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 50; i++) { const xx = -175 + i * 3.8, yy = -50 + Math.sin(i * 0.7 + T * 18) * 30 * on * (0.4 + 0.6 * Math.abs(Math.sin(T * 3 + i * 0.1))); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  [[100, -60], [170, -60], [100, 40], [170, 40]].forEach(([dx, dy], i) => { c.fillStyle = '#D9C9A0'; ell(c, dx, dy, 28, 28); c.fill(); ink(c, 5); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx + Math.cos(T * (i + 1) * 0.7 + i) * 20, dy + Math.sin(T * (i + 1) * 0.7 + i) * 20); c.stroke(); });
  c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(-150, -150); c.lineTo(-170, -330); c.stroke();
  c.restore();
}
function snowNight(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0B1430'], [1, '#2C3D66']]); c.fillRect(0, 0, W, H); c.fillStyle = '#DDE7F5'; c.fillRect(0, 1300, W, 700); for (let i = 0; i < 160; i++) { const x = (hsh(i) * W + Math.sin(T + i) * 30) % W, y = (hsh(i * 3) * H + T * (80 + hsh(i * 7) * 120)) % H, r = 2 + hsh(i * 5) * 5; c.fillStyle = `rgba(255,255,255,${0.5 + hsh(i * 9) * 0.5})`; ell(c, x, y, r, r); c.fill(); } }
function jungle(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2E4A2A'], [1, '#16261A']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { const x = hsh(i) * W, y = 200 + hsh(i * 3) * 1200, r = 120 + hsh(i * 5) * 160; c.fillStyle = ['#2F5A2E', '#3B6B36', '#244A26'][i % 3]; c.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + Math.sin(T * 0.8 + i) * 0.05; c.ellipse(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.3, r * 0.5, r * 0.18, a, 0, 6.283); } c.fill(); } c.fillStyle = '#3A3020'; c.fillRect(0, 1350, W, 600); }

SC.radio = (c, lt, s, T) => {   // karanlık hücre: subay telsizi esirin önüne koyar
  const u = U(lt, s); c.save(); cam(c, lerp(1.25, 1.05, ease(u)), 0, 60); cell(c);
  shaft(c, 540, -100, 540, 1500, 40, 420, '255,226,150', 0.25);
  man(c, 760, 900, 1.0, PN.OF1, { T, expr: 'determined', arms: 'point', look: [-0.8, 0.2] });
  man(c, 260, 1000, 0.95, PN.JOE, { T, expr: 'worried', arms: 'down', look: [0.6, 0.3], sweat: 1, seed: 2 });
  radioBox(c, 520, 1300, 0.9 * easeOutBack(seg(lt, 0.1, 0.45)), T, seg(lt, s.bt[1] ?? 1, (s.bt[1] ?? 1) + 0.3));
  c.restore(); vignette(c, 0.55);
};
SC_CAPY.radio = 1680;
SC.demand = (c, lt, s, T) => {   // "Çevir." yakın plan, masaya vuruş
  const u = U(lt, s), hit = s.bt[0] + Math.max(0.5, s.d - 0.8); c.save(); const [kx, ky] = lt > hit ? shake(T, 0.7 * (1 - seg(lt, hit, hit + 0.5))) : [0, 0]; c.translate(kx, ky);
  cam(c, lerp(1.4, 1.7, ease(u)), 120, -40); cell(c); man(c, 700, 900, 1.0, PN.OF1, { T, expr: lt > hit ? 'determined' : 'focus', arms: 'point', look: [-0.8, 0.1], face: lt > hit ? '#F2B3A8' : undefined }); c.restore();
  if (lt > hit - 0.2) bubble(c, 420, 520, 90, 'ÇEVİR.', easeOutBack(seg(lt, hit - 0.2, hit + 0.1)), { tail: 0.3, bg: '#FFF3C4' });
};
SC_CAPY.demand = 1680;
SC.joe = (c, lt, s, T) => {   // 1942 + Joe tanıtım kartı
  const u = U(lt, s), t2 = s.bt[1] ?? 2.5; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); cell(c); glow(c, 540, 800, 600, '255,214,140', 0.25);
  man(c, 540, 960, 1.15, PN.JOE, { T, expr: 'worried', arms: 'down', look: [0, 0] }); c.restore();
  txt(c, '1942', 540, 380, 180 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const p = easeOutBack(seg(lt, 0.8, 1.1)); if (p > 0) { c.save(); c.translate(540, 560); c.scale(p, p); pillT(c, 0, 0, 'JOE KIEYOOMIA', '#F6ECD6', 58, INK); c.restore(); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 680); c.scale(q, q); pillT(c, 0, 0, 'NAVAHO', '#FF6B4A', 56, '#fff'); c.restore(); }
};
SC_CAPY.joe = 1680;
SC.talkers = (c, lt, s, T) => {   // ormanda Navaho asıllı askerler telsizde konuşuyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), lerp(-60, 60, u), 40); jungle(c, T);
  man(c, 330, 1000, 1.0, PN.MAR1, { T, expr: 'focus', arms: 'phone', look: [0.6, 0] }); man(c, 760, 1020, 0.95, PN.MAR2, { T, expr: 'smile', arms: 'type', look: [-0.6, 0.3], seed: 3 });
  radioBox(c, 560, 1360, 0.6, T, 1); c.restore();
  ['Ya-ah-tey', 'Chay-da-gahi', 'Besh-lo'].forEach((w, i) => bubble(c, 330 + i * 200, 380 + i * 130, 64, w, easeOutBack(seg(lt, 0.3 + i * 0.4, 0.6 + i * 0.4)) * (1 - seg(lt, 0.9 + i * 0.4 + 0.8, 1.2 + i * 0.4 + 0.8)), { tail: (i - 1) * 0.3 }));
};
SC_CAPY.talkers = 1680;
SC.confused = (c, lt, s, T) => {   // Japon telsiz odası: dinleyenler şaşkın, kâğıtlarda "???"
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.25, ease(u)), 0, 60); cell(c);
  man(c, 300, 950, 0.95, PN.OF2, { T, expr: 'shock', arms: 'hold', look: [0.5, 0.2] }); man(c, 780, 950, 0.95, PN.OF1, { T, expr: 'worried', arms: 'cross', look: [-0.5, 0.2], seed: 2 });
  radioBox(c, 540, 1350, 0.7, T, 1); c.restore();
  for (let i = 0; i < 5; i++) { const p = easeOutBack(seg(lt, 0.3 + i * 0.25, 0.6 + i * 0.25)); if (p > 0) txt(c, '?', 200 + i * 170, 450 + Math.sin(T * 4 + i) * 20, 150 * p, { color: '#FFC53D', stroke: INK, sw: 16 }); }
};
SC_CAPY.confused = 1680;
SC.listen = (c, lt, s, T) => {   // Joe kulaklıkla dinliyor, kelimeleri tanıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.3, 1.6, ease(u)), 0, -80); cell(c);
  man(c, 540, 960, 1.1, PN.JOE, { T, expr: lt > t2 ? 'focus' : 'worried', arms: 'phone', look: [0.3, -0.2] });
  c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.arc(540, 960, 125, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.fillStyle = '#333'; ell(c, 420, 970, 30, 44); c.fill(); ell(c, 660, 970, 30, 44); c.fill(); c.restore();
  if (lt > t2) for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, t2 + i * 0.15, t2 + 0.3 + i * 0.15)); txt(c, '✓', 300 + i * 240, 520, 120 * p, { color: '#3DDC84', stroke: INK, sw: 14 }); }
};
SC_CAPY.listen = 1680;
SC.nonsense = (c, lt, s, T) => {   // "saçma": Joe'nun kafasında karmaşa
  const u = U(lt, s); c.fillStyle = '#20232A'; c.fillRect(0, 0, W, H); liveBg(c, T, '200,220,255', 0.12);
  man(c, 540, 1050, 1.1, PN.JOE, { T, expr: 'shock', arms: 'up', look: [0, -0.5], tilt: Math.sin(T * 3) * 0.08 });
  for (let i = 0; i < 10; i++) { const a = T * 1.5 + i * 0.63, r = 330 + Math.sin(T * 2 + i) * 40; txt(c, ['?', '!', '~', '?', '…'][i % 5], 540 + Math.cos(a) * r, 760 + Math.sin(a) * r * 0.5, 90, { color: '#FFC53D', stroke: INK, sw: 12, alpha: seg(lt, i * 0.06, i * 0.06 + 0.3) }); }
};
SC_CAPY.nonsense = 1700;
SC.cards = (c, lt, s, T) => {   // üç kart: KAPLUMBAĞA, DEMİR BALIK, YUMURTA
  const u = U(lt, s); c.fillStyle = '#1E2430'; c.fillRect(0, 0, W, H); liveBg(c, T); glow(c, 540, 900, 700, '255,214,140', 0.2);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 0);
  WORDS3.forEach((w, i) => { const t0 = s.bt[i] ?? i * 0.7, p = seg(lt, t0 - 0.12, t0 + 0.18); if (p <= 0) return; const e = easeOutBack(p), x = 540, y = [440, 850, 1260][i]; wcard(c, x, y - (1 - e) * 300, lerp(1.6, 1.05, e), w, { rot: [-0.07, 0.07, 0][i] * e, hl: lt < t0 + 0.6 ? 1 : 0 }); });
  c.restore();
};
SC_CAPY.cards = 1650;
SC.angry = (c, lt, s, T) => {   // subay öfkeli: yalan söylüyorsun
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.35, ease(u)), 0, 40); cell(c); shaft(c, 540, -100, 540, 1500, 40, 420, '255,120,90', 0.22);
  man(c, 760, 920, 1.05, PN.OF1, { T, expr: 'determined', arms: 'point', look: [-0.8, 0], face: '#F2B3A8' }); man(c, 280, 980, 0.95, PN.JOE, { T, expr: 'sad', arms: 'down', look: [0.7, 0.2], sweat: 1, seed: 2 }); c.restore();
  bubble(c, 640, 520, 66, 'YALAN!', easeOutBack(seg(lt, 0.4, 0.7)), { tail: 0.3, bg: '#FFF3C4' });
};
SC_CAPY.angry = 1680;
SC.snow = (c, lt, s, T) => {   // karda saatlerce bekletiliyor; saat ibresi dönüyor
  const u = U(lt, s), t2 = s.bt[1] ?? 2; c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 40); snowNight(c, T);
  man(c, 540, 1050, 1.05, PN.JOE, { T, expr: lt > t2 ? 'determined' : 'sad', arms: 'cross', look: [0, 0], bob: 3, face: '#E4ECF7' });
  c.restore();
  c.save(); c.translate(850, 380); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 110, 110); c.fill(); ink(c, 8); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(T * 6) * 80, Math.sin(T * 6) * 80); c.moveTo(0, 0); c.lineTo(Math.cos(T * 0.5) * 55, Math.sin(T * 0.5) * 55); c.stroke(); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 560); c.scale(q, q); pillT(c, 0, 0, 'ÇÖZEMİYOR', '#FF6B4A', 60, '#fff'); c.restore(); }
};
SC_CAPY.snow = 1660;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: üç kart + taçlı boş kategori "ORTAK NE? 0/3"
  const t2 = s.bt[1] ?? 2; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 470, easeOutBack(seg(lt, 0, 0.35)), 'ORTAK NE?', '0/3', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  WORDS3.forEach((w, i) => { const p = easeOutBack(seg(lt, 0.3 + i * 0.15, 0.6 + i * 0.15)); if (p > 0) wcard(c, [300, 780, 540][i], [900, 900, 1260][i], 0.85 * p, w, { rot: (i - 1) * 0.06 + Math.sin(T * 3 + i) * 0.02 }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1600;
SC.secret = (c, lt, s, T) => {   // Joe'nun bilmediği: gizli kod defteri açılıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.fillStyle = '#16202E'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,214,140', 0.2);
  c.save(); cam(c, lerp(1.0, 1.25, ease(u)), 0, 0);
  const op = ease(seg(lt, 0.3, 1.2)); c.save(); c.translate(540, 900); c.fillStyle = '#5A3A22'; rr(c, -360, -260, 720, 520, 16); c.fill(); ink(c, 8); c.fillStyle = '#F4EEDF'; rr(c, -330, -230, 330 * op + 2, 460, 8); c.fill(); rr(c, 0, -230, 330, 460, 8); c.fill(); ink(c, 4);
  txt(c, 'KOD SÖZLÜĞÜ', 165, -170, 34, { color: '#7A2E2E' }); for (let i = 0; i < 7; i++) { c.fillStyle = '#B5AC98'; rr(c, 40, -110 + i * 48, 250 - hsh(i) * 80, 12, 6); c.fill(); }
  c.restore(); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 420); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -230, -80, 460, 160, 14); c.stroke(); txt(c, 'KOD', 0, 6, 120, { color: '#D8453B' }); c.restore(); }
};
SC_CAPY.secret = 1660;
SC.reveal = (c, lt, s, T) => {   // kartlar dönüyor: KAPLUMBAĞA→TANK, DEMİR BALIK→DENİZALTI, YUMURTA→BOMBA (taç 3/3)
  c.fillStyle = '#1E2430'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const done = WORDS3.filter((_, i) => lt > (s.bt[i] ?? i) + 0.4).length;
  crownCard(c, 540, 330, 0.8, 'SAVAŞ KODU', `${done}/3`, { glow: done === 3 ? 1 : 0.5 });
  WORDS3.forEach((w, i) => {
    const t0 = (s.bt[i] ?? i * 1.1), f = seg(lt, t0 + 0.15, t0 + 0.45), y = 720 + i * 330, sx = Math.abs(Math.cos(f * Math.PI));
    const back = f > 0.5; c.save(); c.translate(300, y); c.scale(Math.max(0.02, sx), 1); wcard(c, 0, 0, 0.8, back ? MEAN3[i] : w, { hl: back ? 1 : 0 }); c.restore();
    if (back) { c.save(); c.translate(800, y); const k = easeOutBack(seg(lt, t0 + 0.4, t0 + 0.7)) * 0.85; c.scale(k, k); [drawTank, drawSub, drawBomb][i](c); c.restore(); }
  });
};
SC_CAPY.reveal = 1760;
function drawTank(c) { c.fillStyle = '#5E6338'; rr(c, -150, -20, 300, 90, 20); c.fill(); ink(c, 6); rr(c, -80, -80, 150, 70, 16); c.fill(); ink(c, 6); c.fillRect(60, -60, 140, 20); c.strokeRect(60, -60, 140, 20); c.fillStyle = '#2A2A2A'; for (let i = 0; i < 5; i++) { ell(c, -110 + i * 55, 80, 26, 26); c.fill(); } }
function drawSub(c) { c.fillStyle = '#4A5A6A'; ell(c, 0, 20, 190, 60); c.fill(); ink(c, 6); rr(c, -40, -70, 80, 70, 10); c.fill(); ink(c, 6); c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(10, -70); c.lineTo(10, -120); c.lineTo(40, -120); c.stroke(); c.fillStyle = '#F2C66B'; for (let i = 0; i < 4; i++) { ell(c, -110 + i * 70, 20, 12, 12); c.fill(); } }
function drawBomb(c) { c.fillStyle = '#2A2A2E'; ell(c, 0, 10, 70, 110); c.fill(); ink(c, 6); c.beginPath(); c.moveTo(-60, -90); c.lineTo(0, -60); c.lineTo(60, -90); c.lineTo(60, -130); c.lineTo(-60, -130); c.closePath(); c.fill(); ink(c, 6); c.fillStyle = '#D8453B'; c.fillRect(-70, 20, 140, 16); }
SC.team = (c, lt, s, T) => {   // kodu kuran Navaho askerler (ilk grup 29 kişi)
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 40); jungle(c, T);
  for (let i = 0; i < 5; i++) man(c, 140 + i * 200, 980 + (i % 2) * 30, 0.72, i % 2 ? PN.MAR2 : PN.MAR1, { T, expr: i === 2 ? 'proud' : 'smile', arms: i === 2 ? 'cross' : 'down', look: [0, 0], seed: i });
  c.restore(); const p = easeOutBack(seg(lt, 0.4, 0.7)); c.save(); c.translate(540, 450); c.scale(p, p); pillT(c, 0, 0, 'NAVAHO KOD KONUŞMACILARI', '#F6ECD6', 50, INK); c.restore();
};
SC_CAPY.team = 1720;
SC.final = (c, lt, s, T) => {   // kilit: "KIRILAMADI" + telsiz dalgası, finalde flaş (döngü)
  const u = U(lt, s); c.fillStyle = '#10141E'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 0); radioBox(c, 540, 1050, 1.3, T, 1); c.restore();
  const p = easeOutBack(seg(lt, s.d * 0.55, s.d * 0.55 + 0.3)); if (p > 0) { c.save(); c.translate(540, 520); c.scale(p, p); c.rotate(-0.06); c.strokeStyle = '#3DDC84'; c.lineWidth = 14; rr(c, -400, -100, 800, 200, 20); c.stroke(); txt(c, 'HİÇ KIRILMADI', 0, 8, 96, { color: '#3DDC84' }); c.restore(); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
