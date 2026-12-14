// ===== B57 "Her sabahki kelime" (Enigma, Bletchley Park, hava durumu raporu). Palet: savaş gecesi yeşil-gri + lamba sarısı + soğuk sabah mavisi =====
const P57 = {
  CB1: { shirt: '#5C5F66', shirtS: '#45484E', hair: '#2A2420', style: 'slick', glasses: 1, tie: '#1F2A44', pants: '#2E3035' },
  CB2: { shirt: '#6B4E3A', shirtS: '#543C2C', hair: '#C9862E', style: 'bun', pants: '#333' },
  CB3: { shirt: '#3B4A3A', shirtS: '#2B382B', hair: '#3A2A1E', style: 'curly', pants: '#333' },
  MET: { shirt: '#4A4E3A', shirtS: '#383C2B', hair: '#555', style: 'tuft', pants: '#3A3E2C', hat: ['flatcap', '#3A3E2C'] },
};
const LAMP = '#FFD27A';
function enigma(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3A2E22'; rr(c, -360, -260, 720, 520, 20); c.fill(); ink(c, 7); c.fillStyle = '#1B1A1E'; rr(c, -330, -230, 660, 150, 12); c.fill();
  for (let i = 0; i < 3; i++) { c.save(); c.translate(-120 + i * 120, -155); c.fillStyle = '#9A9AA4'; rr(c, -40, -60, 80, 120, 10); c.fill(); ink(c, 4); const n = Math.floor((o.spin ? T * (3 + i * 2) : 0) + i * 7) % 26; txt(c, String.fromCharCode(65 + n), 0, 4, 54, { font: MONO, color: INK }); c.restore(); }
  const lit = o.lit !== undefined ? o.lit : Math.floor(T * 4) % 26; for (let r = 0; r < 3; r++) for (let k = 0; k < 9 - (r === 2 ? 1 : 0); k++) { const id = r * 9 + k, on = id === lit; const xx = -280 + k * 70 + (r === 1 ? 35 : 0), yy = -20 + r * 62; if (on) glow(c, xx, yy, 60, '255,210,120', 0.8); c.fillStyle = on ? LAMP : '#2A2A30'; ell(c, xx, yy, 26, 26); c.fill(); ink(c, 3); txt(c, 'QWERTZUIOASDFGHJKPYXCVBNML'[id] || '', xx, yy + 2, 26, { font: MONO, color: on ? INK : '#777' }); }
  for (let k = 0; k < 9; k++) { c.fillStyle = '#E8E0C8'; ell(c, -280 + k * 70, 200, 24, 24); c.fill(); ink(c, 3); } c.restore(); }
function hutBg(c, T) { bgHut(c, T); }
function msgStrip(c, x, y, letters, o = {}) { letters.split('').forEach((ch, i) => { const xx = x + i * 66, hl = o.hl && i >= o.hl[0] && i < o.hl[1]; c.fillStyle = hl ? `rgba(255,197,61,${o.hla ?? 1})` : '#F4EEDF'; rr(c, xx - 30, y - 38, 60, 76, 8); c.fill(); ink(c, 3); txt(c, ch, xx, y + 3, 42, { font: MONO, color: INK }); }); }
const RND = (seed, n) => Array.from({ length: n }, (_, i) => String.fromCharCode(65 + Math.floor(hsh(seed * 31 + i * 7) * 26))).join('');

SC.hook = (c, lt, s, T) => {   // karanlıkta Enigma, lambalar yanıp sönüyor; "KIRILAMAZ" kilidi
  const u = U(lt, s); c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.72); liveBg(c, T, '255,210,120', 0.18);
  c.save(); cam(c, lerp(1.25, 1.0, easeOut(u)), 0, 0); enigma(c, 540, 1000, 1.25, T, { spin: 1 }); c.restore();
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 360); c.scale(q, q); c.fillStyle = '#9A9AA4'; c.strokeStyle = '#9A9AA4'; c.lineWidth = 26; c.beginPath(); c.arc(0, -40, 70, Math.PI, 0); c.stroke(); rr(c, -110, -40, 220, 170, 20); c.fill(); ink(c, 6); txt(c, 'KIRILAMAZ', 0, 230, 80, { color: '#D8453B', stroke: INK, sw: 10 }); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // anlamsız harf akışında tek bir kelime parlıyor (gizli)
  c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.72); liveBg(c, T, '255,210,120', 0.12);
  for (let r = 0; r < 14; r++) { const off = ((T * 120 * (r % 2 ? 1 : -1)) % 66); for (let k = -1; k < 18; k++) { const xx = k * 66 + off, yy = 260 + r * 100, isW = r === 7 && k >= 5 && k < 11; if (isW) continue; txt(c, String.fromCharCode(65 + Math.floor(hsh(r * 97 + k * 13 + Math.floor(T * 2)) * 26)), xx, yy, 44, { font: MONO, color: 'rgba(200,210,190,0.35)' }); } }
  const q = seg(lt, 0.2, 0.6); glow(c, 540, 960, 420, '255,197,61', 0.5 * q); for (let k = 0; k < 6; k++) { c.fillStyle = `rgba(255,197,61,${0.9 * q})`; rr(c, 380 + k * 66 - 140 + 140 - 30 - 100 + 100, 922, 60, 76, 8); c.fill(); txt(c, '?', 380 + k * 66 - 100 + 100, 962, 44, { font: MONO, color: INK, alpha: q }); }
  txt(c, 'TEK KELİME', 540, 1400, 100 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.hook2 = 1700;
SC.war = (c, lt, s, T) => {   // gece, ışıldaklar, uçak silüetleri
  const u = U(lt, s); bgWarNight(c, T);
  [[200, 0.4], [880, -0.5], [540, 0.1]].forEach(([x, a], i) => { c.save(); c.translate(x, 1400); c.rotate(a + Math.sin(T * 0.8 + i) * 0.3); c.fillStyle = 'rgba(255,240,200,0.14)'; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-160, -1500); c.lineTo(160, -1500); c.lineTo(20, 0); c.fill(); c.restore(); });
  for (let i = 0; i < 3; i++) { const x = ((T * 120 + i * 400) % 1400) - 200, y = 400 + i * 160; c.fillStyle = '#0A0A10'; c.beginPath(); c.ellipse(x, y, 70, 14, 0, 0, 6.283); c.fill(); c.fillRect(x - 10, y - 50, 20, 100); c.fillRect(x - 60, y - 8, 20, 16); }
  c.fillStyle = '#1A1A22'; for (let i = 0; i < 10; i++) c.fillRect(i * 110, 1400 - hsh(i) * 200, 100, 700);
  txt(c, '1939 – 1945', 540, 300, 110 * easeOutBack(seg(lt, 0, 0.3)), { font: MONO, color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.war = 1700;
SC.enigma = (c, lt, s, T) => {   // rotorlar döner; takvim yaprağı: her gün yeni ayar
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.6); liveBg(c, T, '255,210,120', 0.16);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); enigma(c, 540, 800, 1.2, T, { spin: 1 }); c.restore(); pillT(c, 540, 280, 'ENIGMA', '#F4EEDF', 80);
  if (lt > t2) { const d = Math.floor((lt - t2) * 4); c.save(); c.translate(540, 1380); c.fillStyle = '#F4EEDF'; rr(c, -200, -140, 400, 280, 16); c.fill(); ink(c, 6); c.fillStyle = '#D8453B'; rr(c, -200, -140, 400, 80, [16, 16, 0, 0]); c.fill(); txt(c, 'GÜN', 0, -100, 40, { color: '#fff' }); txt(c, `${d + 1}. AYAR`, 0, 40, 64, { font: MONO, color: INK }); c.restore(); }
};
SC_CAPY.enigma = 1700;
SC.bp = (c, lt, s, T) => {   // şifre kırıcılar kulübede, yorgun; tahtada silinen notlar
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); hutBg(c, T); c.fillStyle = '#2A3A2A'; rr(c, 200, 240, 680, 360, 10); c.fill(); ink(c, 6);
  const er = seg(lt, t2, t2 + 0.8); for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(240,240,230,${0.7 * (1 - er)})`; c.fillRect(250, 290 + i * 60, 560 - hsh(i) * 200, 12); }
  c.fillStyle = '#5B3A22'; rr(c, 60, 1180, 960, 140, 16); c.fill(); ink(c, 6);
  [[230, P57.CB1], [540, P57.CB2], [850, P57.CB3]].forEach(([x, P], i) => man(c, x, 960, 0.82, P, { T, expr: lt > t2 ? 'worried' : 'focus', arms: 'type', look: [0, 0.6], seed: i })); c.restore();
  if (lt > t2) txt(c, 'SIFIRDAN', 540, 200, 100 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.bp = 1700;
SC.unit = (c, lt, s, T) => {   // kıyıdaki hava gözlem istasyonu, rüzgâr ölçer döner
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); bgCoast(c, T);
  c.fillStyle = '#7A6A50'; c.beginPath(); c.moveTo(500, 1300); c.lineTo(1100, 980); c.lineTo(1100, 1400); c.lineTo(500, 1400); c.fill(); c.fillStyle = '#5A5A4A'; c.fillRect(640, 820, 280, 240); ink(c, 6); c.fillStyle = '#3A3A30'; c.beginPath(); c.moveTo(620, 820); c.lineTo(780, 720); c.lineTo(940, 820); c.fill(); ink(c, 5);
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(980, 980); c.lineTo(980, 520); c.stroke(); for (let i = 0; i < 3; i++) { const a = T * 6 + i * 2.094; c.beginPath(); c.moveTo(980, 520); c.lineTo(980 + Math.cos(a) * 60, 520 + Math.sin(a) * 18); c.stroke(); c.fillStyle = '#F4EEDF'; ell(c, 980 + Math.cos(a) * 60, 520 + Math.sin(a) * 18, 16, 12); c.fill(); }
  man(c, 380, 1080, 0.8, P57.MET, { T, expr: 'neutral', arms: 'hold', look: [0.5, 0] }); c.restore();
  txt(c, 'HEP AYNI', 540, 300, 100 * easeOutBack(seg(lt, s.bt[1] ?? 0.8, (s.bt[1] ?? 0.8) + 0.3)), { color: '#D8453B', stroke: '#F4EEDF', sw: 12 });
};
SC_CAPY.unit = 1720;
SC.clock = (c, lt, s, T) => {   // saat 06:00; anten dalgaları
  c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.55); liveBg(c, T, '200,220,255', 0.14);
  c.save(); c.translate(540, 700); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 260, 260); c.fill(); ink(c, 10); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(Math.cos(a) * 210, Math.sin(a) * 210); c.lineTo(Math.cos(a) * 240, Math.sin(a) * 240); c.stroke(); }
  c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 150); c.stroke(); c.lineWidth = 10; const mA = -Math.PI / 2 + Math.sin(T * 0.5) * 0.02; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(mA) * 200, Math.sin(mA) * 200); c.stroke(); c.restore();
  txt(c, '06:00', 540, 300, 100, { font: MONO, color: '#FFC53D', stroke: INK, sw: 12 });
  c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(540, 1500); c.lineTo(540, 1150); c.stroke(); for (let i = 0; i < 4; i++) { const r = ((lt * 200 + i * 60) % 240) + 40; c.strokeStyle = `rgba(255,197,61,${1 - r / 300})`; c.lineWidth = 8; c.beginPath(); c.arc(540, 1150, r, -2.6, -0.5); c.stroke(); }
};
SC_CAPY.clock = 1680;
SC.msg = (c, lt, s, T) => {   // üç günün mesajı alt alta: aynı konumda sarı kutu (harfler gizli)
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.62); liveBg(c, T);
  ['PZT', 'SAL', 'ÇAR'].forEach((d, i) => { const p = easeOut(seg(lt, i * 0.25, 0.35 + i * 0.25)); if (p <= 0) return; c.save(); c.globalAlpha = p; txt(c, d, 100, 600 + i * 220, 40, { font: MONO, color: '#9AA49A' }); msgStrip(c, 220, 600 + i * 220, RND(i + 3, 13), { hl: lt > t2 ? [4, 10] : null, hla: seg(lt, t2, t2 + 0.4) }); c.restore(); });
  if (lt > t2) txt(c, 'AYNI YER', 540, 360, 100 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.msg = 1460;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "HER SABAHKİ KELİME?" + 6 kapalı kart
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.65); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'HER SABAHKİ KELİME?', '6 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 170 + i * 148, 900, 0.42 * p, '', { back: 1, rot: Math.sin(T * 2 + i) * 0.03 }); }
  txt(c, 'İPUCU: ALMANCA', 540, 1220, 54, { color: '#F4EEDF', alpha: seg(lt, 0.8, 1.1) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // kartlar tek tek döner: W E T T E R
  c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.62); liveBg(c, T, '242,193,78', 0.22); glow(c, 540, 900, 600, '242,193,78', 0.35);
  'WETTER'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.1, 0.3 + i * 0.1), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 170 + i * 148, 900, 0.45, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  txt(c, 'CEVAP', 540, 500, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.reveal = 1640;
SC.weather = (c, lt, s, T) => {   // hava ikonları: güneş, bulut, yağmur → "HAVA DURUMU"
  bgCoast(c, T);
  const a = easeOutBack(seg(lt, 0, 0.3)); if (a > 0) { glow(c, 320, 600, 260, '255,230,120', 0.6 * a); c.fillStyle = '#FFD23A'; ell(c, 320, 600, 110 * a, 110 * a); c.fill(); ink(c, 6); }
  const b = easeOutBack(seg(lt, 0.2, 0.5)); if (b > 0) { c.save(); c.translate(700 + Math.sin(T) * 20, 650); c.scale(b, b); c.fillStyle = '#F4F4F0'; [[-80, 20, 80], [0, -20, 100], [90, 20, 80]].forEach(([x, y, r]) => { ell(c, x, y, r, r * 0.8); c.fill(); }); c.restore(); for (let i = 0; i < 8; i++) { const yy = (T * 500 + i * 80) % 300; c.strokeStyle = '#3F7BD9'; c.lineWidth = 6; c.beginPath(); c.moveTo(620 + i * 25, 760 + yy); c.lineTo(610 + i * 25, 790 + yy); c.stroke(); } }
  const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) wcard(c, 540, 1280, 0.85 * q, 'HAVA DURUMU', { hl: 1, sub: 'wetter' });
};
SC_CAPY.weather = 1700;
SC.crib = (c, lt, s, T) => {   // şifreli mesajın altına WETTER yerleşir; oklar
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.62); liveBg(c, T);
  const C = RND(11, 13); msgStrip(c, 140, 720, C, { hl: [4, 10] }); const m = ease(seg(lt, 0.3, 1.0));
  'WETTER'.split('').forEach((ch, i) => { const xx = 140 + (4 + i) * 66, yy = lerp(1300, 900, m); c.fillStyle = '#FFC53D'; rr(c, xx - 30, yy - 38, 60, 76, 8); c.fill(); ink(c, 3); txt(c, ch, xx, yy + 3, 42, { font: MONO, color: INK }); if (m > 0.95) { c.strokeStyle = '#3DDC84'; c.lineWidth = 4; c.beginPath(); c.moveTo(xx, 770); c.lineTo(xx, 850); c.stroke(); } });
  txt(c, 'BURADA', 540, 460, 100 * easeOutBack(seg(lt, t2 - 0.2, t2 + 0.1)), { color: '#3DDC84', stroke: INK, sw: 12 });
};
SC_CAPY.crib = 1460;
SC.bombe = (c, lt, s, T) => {   // dev çözücü makine: davullar döner, "AYAR BULUNDU"
  const u = U(lt, s), t2 = s.bt[1] ?? 1; bgMachineRoom(c, T);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 0); c.fillStyle = '#3A3A44'; rr(c, 120, 420, 840, 900, 20); c.fill(); ink(c, 8);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) { const x = 230 + k * 124, y = 520 + r * 170, a = T * (4 + (r + k) % 3) * (lt > t2 + 0.6 ? 0 : 1); c.fillStyle = ['#B8322A', '#E8E0C8', '#2E2E35'][(r + k) % 3]; ell(c, x, y, 52, 52); c.fill(); ink(c, 4); c.strokeStyle = '#F4EEDF'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); c.stroke(); } c.restore();
  txt(c, 'ÇÖZÜCÜ MAKİNE', 540, 260, 80, { color: '#FFC53D', stroke: INK, sw: 10, alpha: seg(lt, 0, 0.3) });
  if (lt > t2 + 0.6) { const q = easeOutBack(seg(lt, t2 + 0.6, t2 + 0.9)); c.save(); c.translate(540, 1450); c.scale(q, q); pillT(c, 0, 0, 'AYAR BULUNDU ✓', '#2F9E5A', 64, '#fff'); c.restore(); }
};
SC_CAPY.bombe = 1680;
SC.final = (c, lt, s, T) => {   // kilit açılır, yanında bulut; döngü flaşı
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgHut(c, T); c.restore(); dimOver(c, 0.5); liveBg(c, T, '255,210,120', 0.2);
  const op = ease(seg(lt, 0.3, 1.0)); c.save(); c.translate(540, 820); c.strokeStyle = '#9A9AA4'; c.lineWidth = 40; c.beginPath(); c.arc(0, -120 - op * 90, 110, Math.PI, 0); c.stroke(); c.fillStyle = '#9A9AA4'; rr(c, -170, -120, 340, 280, 30); c.fill(); ink(c, 8); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); wcard(c, 540, 1320, 0.8 * q, 'WETTER', { hl: 1, sub: 'hava durumu' }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
