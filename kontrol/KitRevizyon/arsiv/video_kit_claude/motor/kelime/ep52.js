// ===== B52 "Bulmacanın adı bir hatadan" (1913 New York, Arthur Wynne, Word-Cross → Cross-Word). Palet: Noel kırmızısı/yeşili + gazete kâğıdı + kar =====
const P52 = {
  AW: { shirt: '#3E3E46', shirtS: '#2E2E35', hair: '#5A3A28', style: 'slick', must: 1, tie: '#B8322A', pants: '#2E2E35' },
  BS: { shirt: '#2E3440', shirtS: '#22272F', hair: '#9C9CA4', style: 'bald', glasses: 1, tie: '#2F6B3A', pants: '#22272F' },
  TY: { shirt: '#6B5A44', shirtS: '#544634', hair: '#3A2A1E', style: 'tuft', pants: '#3A3A3A', hat: ['flatcap', '#4A3B2E'] },
  R1: { shirt: '#4F6B8A', shirtS: '#3D546E', hair: '#C9862E', style: 'bun', pants: '#333', hat: ['fedora', '#6B3B3B'] },
  R2: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#2B211C', style: 'slick', must: 1, pants: '#333', hat: ['fedora', '#2E2E35'] },
  R3: { shirt: '#3B6E5A', shirtS: '#2A5444', hair: '#3A2A1E', style: 'long', pants: '#333' },
};
const XR = '#B8322A', XG = '#2F6B3A';
function snow(c, T, n = 70) { c.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < n; i++) { const y = (hsh(i) * H + T * (60 + hsh(i * 3) * 80)) % H, x = (hsh(i * 7) * W + Math.sin(T + i) * 20); ell(c, x, y, 3 + hsh(i * 5) * 4, 3 + hsh(i * 5) * 4); c.fill(); } }
function nycBg(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1E2A44'], [1, '#3A4A66']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 10; i++) { const x = i * 115 - 30, h = 400 + hsh(i) * 500; c.fillStyle = i % 2 ? '#2A3550' : '#33405E'; c.fillRect(x, 1400 - h, 110, h + 600); for (let k = 0; k < 10; k++) if (hsh(i * 13 + k) > 0.45) { c.fillStyle = 'rgba(255,214,140,0.75)'; c.fillRect(x + 18 + (k % 3) * 30, 1440 - h + Math.floor(k / 3) * 70, 16, 28); } }
  c.fillStyle = '#E8EEF4'; c.fillRect(0, 1400, W, 600); snow(c, T); }
function office52(c, T) { c.fillStyle = '#5A4A3A'; c.fillRect(0, 0, W, H); c.fillStyle = '#6B5A46'; for (let i = 0; i < 6; i++) c.fillRect(i * 200, 0, 10, 1300);
  c.fillStyle = '#1E2A44'; rr(c, 640, 220, 340, 460, 8); c.fill(); c.strokeStyle = '#3A2A1E'; c.lineWidth = 16; rr(c, 640, 220, 340, 460, 8); c.stroke(); c.save(); c.beginPath(); c.rect(640, 220, 340, 460); c.clip(); c.translate(640, 220); c.scale(0.32, 0.25); snow(c, T, 40); c.restore();
  c.fillStyle = '#3A2414'; c.fillRect(-20, 1300, W + 40, 700); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? XR : XG; ell(c, 60 + i * 120, 140 + Math.sin(i) * 20, 18, 18); c.fill(); } c.strokeStyle = XG; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 130); for (let i = 0; i <= 10; i++) c.quadraticCurveTo(i * 120 - 60, 190, i * 120, 130); c.stroke(); }
// baklava (elmas) ızgara: merkez (x,y), hücre cs; p 0..1 çizim ilerlemesi; fill: harfler
function diamond(c, x, y, cs, p, letters = {}, o = {}) { const R = [1, 3, 5, 7, 5, 3, 1]; let k = 0; const tot = R.reduce((a, b) => a + b, 0);
  R.forEach((n, r) => { for (let i = 0; i < n; i++) { k++; if (k / tot > p) return; const cx = x + (i - (n - 1) / 2) * cs, cy = y + (r - 3) * cs, hole = r === 3 && i === 3;
    c.fillStyle = hole ? '#1B1A1E' : '#F4EEDF'; c.fillRect(cx - cs / 2, cy - cs / 2, cs, cs); c.strokeStyle = '#1B1A1E'; c.lineWidth = 4; c.strokeRect(cx - cs / 2, cy - cs / 2, cs, cs);
    const L = letters[`${r},${i}`]; if (L) txt(c, L, cx, cy + 3, cs * 0.62, { color: o.lc || XR }); } }); }
function typeTray(c, x, y, T) { c.save(); c.translate(x, y); c.fillStyle = '#6B4A2A'; rr(c, -360, -140, 720, 280, 10); c.fill(); ink(c, 6); for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { c.fillStyle = '#4A3018'; c.fillRect(-340 + k * 86, -120 + r * 86, 76, 76); c.fillStyle = '#9A9AA4'; for (let j = 0; j < 3; j++) c.fillRect(-330 + k * 86 + j * 22, -110 + r * 86 + (j % 2) * 8, 16, 56); } c.restore(); }

SC.hook = (c, lt, s, T) => {   // patron masaya vurur: "Noel'e yeni oyun!" — saat işliyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); office52(c, T);
  c.fillStyle = '#6B4A2A'; rr(c, 60, 1180, 960, 140, 16); c.fill(); ink(c, 6);
  man(c, 300, 960, 1.0, P52.BS, { T, expr: lt > t2 ? 'determined' : 'neutral', arms: 'point', look: [0.6, 0] }); man(c, 780, 980, 0.95, P52.AW, { T, expr: lt > t2 + 0.6 ? 'worried' : 'neutral', arms: 'down', look: [-0.6, 0], seed: 2 }); c.restore();
  if (lt > t2) bubble(c, 400, 500, 60, 'Noel için YENİ OYUN!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: -0.2, bg: '#FFF3C4' });
  txt(c, 'YEPYENİ BİR OYUN?', 540, 280, 80 * easeOutBack(seg(lt, 0.1, 0.4)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.hook = 1680;
SC.nyc = (c, lt, s, T) => {   // 1913 New York, karlı gece
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); nycBg(c, T); c.restore();
  txt(c, '1913', 540, 320, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 470); c.scale(q, q); pillT(c, 0, 0, 'NEW YORK', XR, 56, '#fff'); c.restore(); }
};
SC_CAPY.nyc = 1720;
SC.draw = (c, lt, s, T) => {   // baklava ızgara kare kare çiziliyor, kalem gezer; sonra ipuçları
  const u = U(lt, s), t3 = s.bt[2] ?? 2.2; c.fillStyle = '#EDE4CE'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.12);
  const p = seg(lt, 0.1, t3); c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); diamond(c, 540, 760, 100, p);
  const px = 540 + Math.sin(lt * 7) * 260, py = 760 + Math.cos(lt * 5) * 260; c.save(); c.translate(px, py); c.rotate(0.6); c.fillStyle = '#E8B23A'; c.fillRect(-14, -150, 28, 150); c.fillStyle = '#F2D29A'; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(0, 34); c.fill(); ink(c, 4); c.restore(); c.restore();
  if (lt > t3) for (let i = 0; i < 5; i++) { const q = seg(lt, t3 + i * 0.12, t3 + 0.3 + i * 0.12); c.fillStyle = 'rgba(40,30,20,0.6)'; c.fillRect(140, 1240 + i * 60, 800 * q * (0.6 + hsh(i) * 0.4), 14); }
  txt(c, 'BAKLAVA', 540, 230, 90 * easeOutBack(seg(lt, 0.1, 0.4)), { color: XR, stroke: '#EDE4CE', sw: 10 });
};
SC_CAPY.draw = 1660;
SC.fun = (c, lt, s, T) => {   // F U N harfleri yerine oturur → "EĞLENCE"
  const t3 = s.bt[2] ?? 1.6; c.fillStyle = '#EDE4CE'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.12);
  const L = {}; [['0,0', 'F'], ['1,1', 'U'], ['2,2', 'N']].forEach(([k, ch], i) => { if (lt > 0.6 + i * 0.3) L[k] = ch; });
  c.save(); cam(c, lerp(1.0, 1.25, ease(seg(lt, 0, s.d))), 0, -150); diamond(c, 540, 760, 100, 1, L); c.restore();
  ['F', 'U', 'N'].forEach((ch, i) => { const p = easeOutBack(seg(lt, 0.4 + i * 0.3, 0.7 + i * 0.3)); if (p > 0) wcard(c, 300 + i * 240, 1350, 0.55 * p, ch, { hl: 1, rot: (i - 1) * 0.06 }); });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, 'FUN = EĞLENCE', XG, 60, '#fff'); c.restore(); }
};
SC_CAPY.fun = 1700;
SC.name = (c, lt, s, T) => {   // başlık konuyor: WORD + CROSS kartları
  const t2 = s.bt[1] ?? 1.2, t3 = s.bt[2] ?? 2; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.16);
  const a = easeOutBack(seg(lt, Math.min(t2, 0.8), Math.min(t2, 0.8) + 0.3)), b = easeOutBack(seg(lt, Math.min(t2, 0.8) + 0.25, Math.min(t2, 0.8) + 0.55));
  if (a > 0) wcard(c, 320, 860, 0.9 * a, 'WORD', { rot: -0.05 }); if (b > 0) wcard(c, 760, 860, 0.9 * b, 'CROSS', { rot: 0.05 });
  txt(c, '+', 540, 860, 100 * b, { color: '#F2C14E' });
  txt(c, 'OYUNUN ADI', 540, 400, 90 * easeOutBack(seg(lt, 0, 0.3)), { color: '#F2C14E', stroke: INK, sw: 12 });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 1240); c.scale(q, q); pillT(c, 0, 0, 'KELİME ÇAPRAZI', XR, 56, '#fff'); c.restore(); }
};
SC_CAPY.name = 1640;
SC.love = (c, lt, s, T) => {   // tramvayda herkes gazetede bulmaca çözüyor; mektup çuvalları
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); c.fillStyle = '#7A3B2E'; c.fillRect(0, 0, W, H); c.fillStyle = '#F2E6CC'; for (let i = 0; i < 4; i++) { rr(c, 60 + i * 250, 260, 210, 300, 16); c.fill(); ink(c, 6); } c.save(); c.beginPath(); for (let i = 0; i < 4; i++) c.rect(60 + i * 250, 260, 210, 300); c.clip(); c.translate(-((lt * 400) % 400), 0); nycBg(c, T); c.restore();
  c.fillStyle = '#5A2A1E'; c.fillRect(0, 1250, W, 800);
  [[200, P52.R1], [540, P52.R2], [880, P52.R3]].forEach(([x, P], i) => { man(c, x, 1000, 0.85, P, { T, expr: i === 1 ? 'grin' : 'focus', arms: 'hold', look: [0, 0.5], seed: i }); c.save(); c.translate(x, 1090); c.rotate((i - 1) * 0.05); c.fillStyle = '#EDE4CE'; c.fillRect(-110, -70, 220, 140); ink(c, 3); diamond(c, 0, 0, 18, 1); c.restore(); });
  c.restore(); if (lt > t2) txt(c, 'HER HAFTA', 540, 260, 96 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.love = 1700;
SC.tease = (c, lt, s, T) => {   // haftalar akar; WORD CROSS kartlarının üstünde soru işareti titrer
  const t2 = s.bt[1] ?? 1.4; c.fillStyle = '#2A2F3A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const wk = Math.min(4, Math.floor(seg(lt, 0, t2) * 5)); txt(c, `${wk + 1}. HAFTA`, 540, 380, 100, { font: MONO, color: '#FFC53D', stroke: INK, sw: 12 });
  wcard(c, 320, 900, 0.85, 'WORD', { rot: -0.04 + Math.sin(T * 9) * 0.02 * seg(lt, t2, t2 + 0.3) }); wcard(c, 760, 900, 0.85, 'CROSS', { rot: 0.04 - Math.sin(T * 9) * 0.02 * seg(lt, t2, t2 + 0.3) });
  if (lt > t2) txt(c, 'YENİ AD?', 540, 1320, 110 * easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.04 * Math.sin(T * 8)), { color: '#FF6B4A', stroke: INK, sw: 12 });
};
SC_CAPY.tease = 1680;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "OYUNUN YENİ ADI?" + kartlar
  c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'OYUNUN YENİ ADI?', '? ?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const a = easeOutBack(seg(lt, 0.15, 0.45)), b = easeOutBack(seg(lt, 0.3, 0.6)); if (a > 0) wcard(c, 320, 900, 0.7 * a, 'WORD', {}); if (b > 0) wcard(c, 760, 900, 0.7 * b, 'CROSS', {});
  for (let i = 0; i < 2; i++) { const p = easeOutBack(seg(lt, 0.6 + i * 0.12, 0.9 + i * 0.12)); if (p > 0) wcard(c, 380 + i * 320, 1300, 0.5 * p, '', { back: 1, rot: (i - 0.5) * 0.08 }); }
  const t2 = Math.min(0.9, s.d * 0.4), q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); if (q > 0) { c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.press = (c, lt, s, T) => {   // matbaa: dizgici harf kasasından kalıp diziyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 40); c.fillStyle = '#3A3430'; c.fillRect(0, 0, W, H); liveBg(c, T);
  typeTray(c, 540, 1150, T); man(c, 540, 820, 0.95, P52.TY, { T, expr: 'focus', arms: 'type', look: [0, 0.7] }); c.restore();
  txt(c, 'MATBAA', 540, 300, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
  const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(540, 460); c.scale(q, q); c.rotate(-0.06); pillT(c, 0, 0, 'HATA!', XR, 70, '#fff'); c.restore(); }
};
SC_CAPY.press = 1700;
SC.swap = (c, lt, s, T) => {   // WORD ve CROSS kartları kavis çizerek yer değiştirir
  const t2 = s.bt[1] ?? 1.5; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.18);
  const m = ease(seg(lt, 0.3, 1.2)), A = 320, B = 760;
  wcard(c, lerp(A, B, m), 860 - Math.sin(m * Math.PI) * 300, 0.85, 'WORD', { rot: m * 0.2 * Math.sin(m * Math.PI) }); wcard(c, lerp(B, A, m), 860 + Math.sin(m * Math.PI) * 300, 0.85, 'CROSS', { rot: -m * 0.2 * Math.sin(m * Math.PI), hl: lt > t2 });
  txt(c, 'YER DEĞİŞTİRDİ', 540, 380, 84 * easeOutBack(seg(lt, 0, 0.3)), { color: '#F2C14E', stroke: INK, sw: 12 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1300); c.scale(q, q); pillT(c, 0, 0, 'CROSS-WORD', '#FF6B4A', 70, '#fff'); c.restore(); }
};
SC_CAPY.swap = 1640;
SC.final = (c, lt, s, T) => {   // CROSSWORD tek kart; dünyanın gazeteleri; döngü flaşı
  const u = U(lt, s), t3 = s.bt[2] ?? 2.2; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.18);
  for (let i = 0; i < 14; i++) { const p = easeOut(seg(lt, i * 0.1, 0.5 + i * 0.1)); if (p <= 0) continue; c.save(); c.translate(100 + hsh(i) * 880, 300 + hsh(i * 3) * 1300); c.rotate((hsh(i * 7) - 0.5) * 0.6); c.globalAlpha = 0.5 * p; c.fillStyle = '#EDE4CE'; c.fillRect(-110, -80, 220, 160); diamond(c, 0, 0, 16, 1); c.restore(); }
  if (lt < t3) { wcard(c, 360, 900, 0.8, 'CROSS', {}); wcard(c, 740, 900, 0.8, 'WORD', {}); }
  else { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); glow(c, 540, 900, 600, '242,193,78', 0.5 * q); wcard(c, 540, 900, 1.0 * q, 'CROSSWORD', { hl: 1 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1600;
