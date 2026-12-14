// ===== B49 "1400 yıllık sessizlik" (Champollion, Ptolemaios + Kleopatra kartuşları, 1822). Palet: gece mavisi + kum taşı + altın / mum ışığı =====
const P9 = {
  CH: { shirt: '#2F4A3A', shirtS: '#22372B', hair: '#2B211C', style: 'curly', tie: '#F4EEDF', pants: '#2A2A30' },
  YO: { shirt: '#4A3A5C', shirtS: '#382B46', hair: '#B8B8C0', style: 'slick', tie: '#F4EEDF', pants: '#2A2A30' },
  S1: { shirt: '#5A4A3A', shirtS: '#45382B', hair: '#E8E8E8', style: 'curly', glasses: 1, pants: '#333' },
  S2: { shirt: '#3A4A5A', shirtS: '#2B3845', hair: '#D8D8D8', style: 'bald', must: 1, pants: '#333' },
  S3: { shirt: '#6B3B3B', shirtS: '#522C2C', hair: '#E0E0E0', style: 'long', pants: '#333' },
  BRO: { shirt: '#5A4A3A', shirtS: '#45382B', hair: '#3A2A1E', style: 'slick', must: 1, tie: '#F4EEDF', pants: '#2A2A30' },
};
const STONE = '#3A3A44', SAND = '#E2C48A', GOLD9 = '#F2C14E', LAPIS = '#2A4A8A';
// basit hiyeroglif çizimleri (kendi çizimimiz): kind → çizgi figür
function glyph(c, x, y, s, kind, col = GOLD9, a = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  if (kind === 'bird') { c.beginPath(); c.ellipse(0, 0, 26, 16, -0.2, 0, 6.283); c.stroke(); ell(c, 24, -20, 9, 9); c.stroke(); L(32, -20, 44, -16); L(-24, 6, -40, 16); L(-4, 16, -6, 36); L(8, 14, 10, 36); }
  else if (kind === 'eye') { c.beginPath(); c.ellipse(0, 0, 36, 16, 0, 0, 6.283); c.stroke(); ell(c, 0, 0, 8, 8); c.fill(); L(-10, 16, -16, 34); L(12, 14, 30, 30); }
  else if (kind === 'snake') { c.beginPath(); c.moveTo(-40, 10); c.bezierCurveTo(-20, -20, 0, 30, 20, 0); c.quadraticCurveTo(30, -14, 40, -6); c.stroke(); }
  else if (kind === 'lion') { c.beginPath(); c.ellipse(0, 0, 34, 14, 0, 0, 6.283); c.stroke(); ell(c, 34, -14, 12, 12); c.stroke(); L(-24, 12, -26, 30); L(20, 12, 22, 30); L(-34, 0, -44, -14); }
  else if (kind === 'reed') { L(0, 34, 0, -30); c.beginPath(); c.ellipse(8, -24, 10, 18, 0.4, 0, 6.283); c.stroke(); }
  else if (kind === 'square') { c.strokeRect(-24, -24, 48, 48); }
  else if (kind === 'loaf') { c.beginPath(); c.arc(0, 14, 30, Math.PI, 0); c.closePath(); c.stroke(); }
  else if (kind === 'knot') { c.beginPath(); c.ellipse(0, -10, 16, 20, 0, 0, 6.283); c.stroke(); L(-8, 8, -14, 34); L(8, 8, 14, 34); }
  else if (kind === 'hand') { c.beginPath(); c.moveTo(-36, 10); c.lineTo(20, 10); c.quadraticCurveTo(38, 4, 36, -8); c.lineTo(-36, -4); c.closePath(); c.stroke(); }
  else if (kind === 'mouth') { c.beginPath(); c.ellipse(0, 0, 34, 12, 0, 0, 6.283); c.stroke(); L(-34, 0, 34, 0); }
  else if (kind === 'knee') { L(-20, -30, 0, 0, -10, 30); L(0, 0, 24, 6); }
  else if (kind === 'wave') { c.beginPath(); for (let i = -36; i <= 36; i += 4) c.lineTo(i, Math.sin(i * 0.35) * 8); c.stroke(); }
  else if (kind === 'ankh') { c.beginPath(); c.ellipse(0, -20, 12, 16, 0, 0, 6.283); c.stroke(); L(0, -4, 0, 36); L(-20, 4, 20, 4); }
  c.restore();
}
const GL = ['bird', 'eye', 'snake', 'lion', 'reed', 'ankh', 'wave', 'hand', 'knee', 'mouth', 'square', 'knot', 'loaf'];
// Ptolemaios: P T O L M I S ; Kleopatra: K L E O P A T R A
const KAR = { PT: [['square', 'P'], ['loaf', 'T'], ['knot', 'O'], ['lion', 'L'], ['mouth', 'M'], ['reed', 'I'], ['wave', 'S']], KL: [['knee', 'K'], ['lion', 'L'], ['reed', 'E'], ['knot', 'O'], ['square', 'P'], ['bird', 'A'], ['hand', 'T'], ['mouth', 'R'], ['bird', 'A']] };
// kartuş (dikey oval çerçeve), yukarıdan aşağı glifler; o.hl = harfleri vurgula (Set), o.lab = altına harf yaz
function cartouche(c, x, y, s, list, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); const n = list.length, h = n * 92 + 60;
  c.fillStyle = 'rgba(0,0,0,0.25)'; rr(c, -70, -h / 2, 140, h, 70); c.fill(); c.strokeStyle = GOLD9; c.lineWidth = 8; rr(c, -70, -h / 2, 140, h, 70); c.stroke(); c.beginPath(); c.moveTo(-70, h / 2 + 14); c.lineTo(70, h / 2 + 14); c.stroke();
  list.forEach(([k, ch], i) => { const yy = -h / 2 + 76 + i * 92, hl = o.hl && o.hl.has(ch); if (hl) { c.fillStyle = `rgba(255,107,74,${0.35 * (o.hlA ?? 1)})`; rr(c, -60, yy - 42, 120, 84, 18); c.fill(); }
    glyph(c, 0, yy, 0.95, k, hl ? '#FFD6A0' : GOLD9, o.a ?? 1); if (o.lab && hl) txt(c, ch, 118, yy + 4, 56 * (o.labA ?? 1), { color: '#FF6B4A', stroke: INK, sw: 8 }); });
  c.restore();
}
function stone(c, x, y, w, h, T, o = {}) {   // koyu taş levha + glif satırları
  c.save(); c.translate(x, y); c.fillStyle = STONE; c.beginPath(); c.moveTo(-w / 2, -h / 2 + 60); c.lineTo(-w / 2 + 80, -h / 2); c.lineTo(w / 2 - 40, -h / 2 + 20); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath(); c.fill(); ink(c, 8);
  c.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 30; i++) ell(c, (hsh(i) - 0.5) * w, (hsh(i * 3) - 0.5) * h, 20 + hsh(i * 5) * 40, 10); c.fill();
  const rows = o.rows ?? 7, per = o.per ?? 6; for (let r = 0; r < rows; r++) for (let k = 0; k < per; k++) { const a = o.glow ? (0.35 + 0.65 * clamp(o.glow(r, k))) : 0.55; glyph(c, -w / 2 + 90 + k * (w - 160) / (per - 1), -h / 2 + 120 + r * (h - 200) / (rows - 1), 0.7, GL[(r * 5 + k * 3) % GL.length], GOLD9, a); }
  c.restore();
}
function nightSky(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0E1530'], [0.7, '#24305A'], [1, '#3A3A54']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(T * 1.5 + i))})`; c.fillRect(hsh(i) * W, hsh(i * 7) * 900, 3, 3); } }
function study(c, T) {   // 1820'ler çalışma odası: mum ışığı, kitap rafları
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2A1E18'], [1, '#1A120E']]); c.fillRect(0, 0, W, H);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { c.fillStyle = ['#6B3B2E', '#3B4A6B', '#5A6B3B', '#7A6A3A'][(i + r) % 4]; c.fillRect(40 + i * 72, 160 + r * 200, 56, 160 - hsh(i + r * 9) * 30); }
  c.fillStyle = '#4A2E1E'; c.fillRect(-20, 1280, W + 40, 60); c.fillStyle = '#3A2214'; c.fillRect(-20, 1340, W + 40, 600);
  const fl = 0.85 + 0.15 * Math.sin(T * 13) * Math.sin(T * 7); glow(c, 860, 1150, 700 * fl, '255,190,110', 0.55);
  c.fillStyle = '#F4EEDF'; c.fillRect(840, 1160, 40, 120); ink(c, 4); c.fillStyle = '#FFD27A'; c.beginPath(); c.ellipse(860, 1130, 14 * fl, 30 * fl, 0, 0, 6.283); c.fill();
}
function sandSun(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#F0A85A'], [0.55, '#F7D49A'], [1, SAND]]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 600, '255,240,200', 0.5);
  c.fillStyle = '#C99A5A'; c.beginPath(); c.moveTo(80, 1250); c.lineTo(340, 820); c.lineTo(600, 1250); c.fill(); ink(c, 5); c.fillStyle = '#B5854A'; c.beginPath(); c.moveTo(520, 1250); c.lineTo(820, 720); c.lineTo(1120, 1250); c.fill(); ink(c, 5); c.fillStyle = SAND; c.fillRect(0, 1250, W, 700); }

SC.hook = (c, lt, s, T) => {   // karanlıkta dev taş; glifler tek tek yanıp sönüyor, 1400 sayacı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.5; nightSky(c, T); liveBg(c, T, '242,193,78', 0.16);
  c.save(); cam(c, lerp(1.3, 1.0, easeOut(u)), 0, 40, -0.02 * (1 - u)); stone(c, 540, 900, 820, 1100, T, { glow: (r, k) => Math.sin(T * 3 + r * 1.3 + k * 2.1) }); c.restore();
  const n = Math.floor(ease(seg(lt, 0, 1.3)) * 1400); txt(c, String(n), 540, 300, 170, { font: MONO, color: GOLD9, stroke: INK, sw: 16 }); txt(c, 'YIL', 540, 410, 64, { color: '#F4EEDF', stroke: INK, sw: 10, alpha: seg(lt, 0.8, 1.2) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1500); c.scale(q, q); pillT(c, 0, 0, 'OKUNAMADI', '#D8453B', 60, '#fff'); c.restore(); }
};
SC_CAPY.hook = 1700;
SC.search = (c, lt, s, T) => {   // Fransız büyüteçle iki isim arasında ortak işaret arıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4; study(c, T);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); man(c, 330, 1020, 1.0, P9.CH, { T, expr: lt > t2 ? 'focus' : 'neutral', arms: 'hold', look: [0.7, 0] }); c.restore();
  if (lt > t2) { const q = ease(seg(lt, t2, t2 + 0.4)); cartouche(c, 680, 820, 0.75 * q, KAR.PT); cartouche(c, 880, 820, 0.75 * q, KAR.KL);
    const mx = 780 + Math.sin(T * 1.6) * 110, my = 760 + Math.cos(T * 1.3) * 200; c.save(); c.strokeStyle = '#8A6A3A'; c.lineWidth = 16; c.beginPath(); c.moveTo(mx + 60, my + 60); c.lineTo(mx + 140, my + 140); c.stroke(); c.fillStyle = 'rgba(220,240,255,0.25)'; ell(c, mx, my, 80, 80); c.fill(); c.strokeStyle = '#C9A24A'; c.lineWidth = 10; ell(c, mx, my, 80, 80); c.stroke(); c.restore(); }
  txt(c, 'ORTAK HARF?', 540, 330, 96 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: GOLD9, stroke: INK, sw: 14 });
};
SC_CAPY.search = 1700;
SC.glyphs = (c, lt, s, T) => {   // kuş, göz, yılan büyük büyük beliriyor
  const t2 = s.bt[1] ?? 2.1; c.fillStyle = '#C9A46A'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 50; i++) ell(c, hsh(i) * W, hsh(i * 5) * H, 30 + hsh(i * 2) * 60, 14), c.fill();
  liveBg(c, T, '255,240,200', 0.15);
  if (lt < t2) { c.save(); cam(c, lerp(1.0, 1.2, seg(lt, 0, t2)), 0, 0); for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const p = ease(seg(lt, (r * 4 + k) * 0.05, (r * 4 + k) * 0.05 + 0.3)); glyph(c, 180 + k * 240, 380 + r * 220, 1.4 * p, GL[(r * 4 + k) % GL.length], '#3A2214'); } c.restore(); txt(c, 'HİYEROGLİF', 540, 200, 96, { color: '#3A2214' }); }
  else ['bird', 'eye', 'snake'].forEach((k, i) => { const t0 = t2 + i * 0.22, p = easeOutBack(seg(lt, t0, t0 + 0.3)); if (p <= 0) return; c.save(); c.translate(540, 500 + i * 380); c.scale(p, p); c.fillStyle = '#F4EEDF'; rr(c, -260, -150, 520, 300, 30); c.fill(); ink(c, 6); glyph(c, 0, 0, 3.2, k, '#3A2214'); c.restore(); });
};
SC_CAPY.glyphs = 1720;
SC.scholars = (c, lt, s, T) => {   // bilginler gülüyor: "SADECE RESİM"
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); study(c, T);
  c.fillStyle = '#5B3A22'; rr(c, 60, 1180, 960, 140, 20); c.fill(); ink(c, 6);
  [[230, P9.S1], [540, P9.S2], [850, P9.S3]].forEach(([x, P], i) => man(c, x, 930, 0.82, P, { T, expr: lt > 0.8 + i * 0.25 ? 'laugh' : 'smug', arms: lt > 0.8 + i * 0.25 ? 'laugh' : 'cross', seed: i, look: [0, 0.2] }));
  c.save(); c.translate(540, 1240); c.rotate(-0.02); c.fillStyle = '#F4EEDF'; rr(c, -200, -50, 400, 100, 8); c.fill(); ink(c, 4); ['bird', 'eye', 'snake'].forEach((k, i) => glyph(c, -120 + i * 120, 0, 0.8, k, '#3A2214')); c.restore(); c.restore();
  const q = easeOutBack(seg(lt, 1.2, 1.5)); if (q > 0) { c.save(); c.translate(540, 440); c.scale(q, q); c.rotate(-0.06); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -330, -80, 660, 160, 14); c.stroke(); txt(c, 'SADECE RESİM', 0, 6, 82, { color: '#D8453B' }); c.restore(); }
};
SC_CAPY.scholars = 1680;
SC.champ = (c, lt, s, T) => {   // genç Champollion masada; kâğıt yığını büyüyor, yıllar akıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1; c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 60); study(c, T);
  const pile = Math.floor(seg(lt, 0, s.d) * 14); for (let i = 0; i < 4 + pile; i++) { c.fillStyle = i % 2 ? '#F4EEDF' : '#E9DFC4'; c.save(); c.translate(700 + hsh(i) * 30, 1270 - i * 14); c.rotate((hsh(i * 3) - 0.5) * 0.15); c.fillRect(-120, -8, 240, 14); c.restore(); }
  man(c, 380, 1000, 1.05, P9.CH, { T, expr: 'focus', arms: 'type', look: [0.5, 0.6] }); c.restore();
  pillT(c, 540, 300, 'CHAMPOLLION', '#2F4A3A', 60, '#F4EEDF');
  if (lt > t2) { const yr = Math.round(lerp(1807, 1821, ease(seg(lt, t2, s.d)))); txt(c, String(yr), 540, 460, 110, { font: MONO, color: GOLD9, stroke: INK, sw: 12 }); }
};
SC_CAPY.champ = 1680;
SC.rival = (c, lt, s, T) => {   // ikiye bölünmüş ekran: Fransa vs İngiltere
  const t2 = s.bt[1] ?? 1, sp = easeOut(seg(lt, 0, 0.4));
  c.save(); c.beginPath(); c.rect(0, 0, W / 2, H); c.clip(); c.fillStyle = '#26365E'; c.fillRect(0, 0, W, H); man(c, 270, 1000, 0.95, P9.CH, { T, expr: 'determined', arms: 'hips', look: [0.6, 0] }); txt(c, 'FRANSA', 270, 400, 60, { color: '#F4EEDF' }); c.restore();
  c.save(); c.beginPath(); c.rect(W / 2, 0, W / 2, H); c.clip(); c.fillStyle = '#6B2E2E'; c.fillRect(0, 0, W, H); c.translate((1 - sp) * 540, 0); man(c, 810, 1000, 0.95, P9.YO, { T, expr: lt > t2 ? 'smug' : 'focus', arms: 'cross', look: [-0.6, 0], seed: 3 }); txt(c, 'İNGİLTERE', 810, 400, 60, { color: '#F4EEDF' }); if (lt > 0.3) pillT(c, 810, 520, 'THOMAS YOUNG', '#F4EEDF', 40); c.restore();
  c.fillStyle = INK; c.fillRect(W / 2 - 6, 0, 12, H); const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 9)); txt(c, 'VS', 540, 760, 150 * q, { color: GOLD9, stroke: INK, sw: 20 });
};
SC_CAPY.rival = 1660;
SC.names = (c, lt, s, T) => {   // uygulamanın kartları: PTOLEMAIOS ve KLEOPATRA
  const t2 = s.bt[1] ?? 1.4; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.14);
  txt(c, 'İKİ İSİM', 540, 380, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: GOLD9, stroke: INK, sw: 14 });
  const a = easeOutBack(seg(lt, 0.3, 0.6)), b = easeOutBack(seg(lt, Math.min(t2, 0.9), Math.min(t2, 0.9) + 0.3));
  if (a > 0) wcard(c, 540, 820, 0.95 * a, 'PTOLEMAIOS', { rot: -0.04, hl: lt > t2 && lt < t2 + 0.5 });
  if (b > 0) wcard(c, 540, 1250, 0.95 * b, 'KLEOPATRA', { rot: 0.04, hl: lt > t2 + 0.4 });
};
SC_CAPY.names = 1660;
SC.cartouche = (c, lt, s, T) => {   // taşın üzerinde iki çerçeve (kartuş) parlıyor
  const u = U(lt, s); nightSky(c, T); c.save(); cam(c, lerp(1.0, 1.25, ease(u)), 0, 0); stone(c, 540, 960, 900, 1300, T, { rows: 3, per: 6 });
  const g = 0.5 + 0.5 * Math.sin(T * 5); glow(c, 380, 1050, 320, '242,193,78', 0.4 * g); glow(c, 700, 1050, 320, '242,193,78', 0.4 * g);
  cartouche(c, 380, 1050, 0.7 * easeOutBack(seg(lt, 0.1, 0.4)), KAR.PT); cartouche(c, 700, 1050, 0.62 * easeOutBack(seg(lt, 0.3, 0.6)), KAR.KL); c.restore();
  txt(c, 'ÇERÇEVE', 540, 260, 96 * easeOutBack(seg(lt, 0.2, 0.5)), { color: GOLD9, stroke: INK, sw: 14 });
};
SC_CAPY.cartouche = 1760;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "ORTAK HARFLER?" + iki kart
  const t2 = s.bt[1] ?? 1.7; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'ORTAK HARFLER?', '? / 4', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const a = easeOutBack(seg(lt, 0.2, 0.5)), b = easeOutBack(seg(lt, 0.35, 0.65)); if (a > 0) wcard(c, 540, 830, 0.85 * a, 'PTOLEMAIOS', { rot: -0.03 + Math.sin(T * 2) * 0.01 }); if (b > 0) wcard(c, 540, 1200, 0.85 * b, 'KLEOPATRA', { rot: 0.03 + Math.sin(T * 2 + 1) * 0.01 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1530;
SC.reveal = (c, lt, s, T) => {   // P O L E: harf kartları düşer, iki kartuşta aynı işaretler yanar
  const t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.2);
  const hl = new Set(['P', 'O', 'L', 'E']), ha = seg(lt, t2, t2 + 0.5);
  if (lt < t2) { 'POLE'.split('').forEach((ch, i) => { const p = easeOutBack(seg(lt, i * 0.3, i * 0.3 + 0.3)); if (p > 0) wcard(c, 200 + i * 227, 900, 0.62 * p, ch, { hl: 1, rot: (i - 1.5) * 0.05 }); }); txt(c, 'CEVAP', 540, 520, 90, { color: GOLD9, stroke: INK, sw: 12 }); }
  else { c.save(); cam(c, lerp(1.0, 1.1, seg(lt, t2, s.d)), 0, 0); cartouche(c, 330, 960, 0.82, KAR.PT, { hl, hlA: ha, lab: 1, labA: ha }); cartouche(c, 750, 960, 0.72, KAR.KL, { hl, hlA: ha, lab: 1, labA: ha }); c.restore();
    'POLE'.split('').forEach((ch, i) => wcard(c, 300 + i * 160, 250, 0.36, ch, { hl: 1 })); }
};
SC_CAPY.reveal = 1760;
SC.letters = (c, lt, s, T) => {   // resim harfe dönüşüyor: aslan → L, kare → P
  const p = ease(seg(lt, 0.3, 1.2)); c.fillStyle = '#F4EEDF'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.12);
  [['lion', 'L'], ['square', 'P'], ['knot', 'O']].forEach(([k, ch], i) => { const y = 480 + i * 400; glyph(c, 330, y, 2.6, k, '#3A2214', 1 - p * 0.5); txt(c, '→', 560, y, 100, { color: '#D8453B', alpha: p }); wcard(c, 790, y, 0.6 * easeOutBack(seg(lt, 0.4 + i * 0.15, 0.7 + i * 0.15)), ch, { hl: 1 }); });
  txt(c, 'RESİM = HARF', 540, 220, 90 * easeOutBack(seg(lt, 0.8, 1.1)), { color: '#D8453B', stroke: '#F4EEDF', sw: 10 });
};
SC_CAPY.letters = 1720;
SC.eureka = (c, lt, s, T) => {   // 1822, gece: Champollion masada, kâğıtlar havaya uçuşur
  const u = U(lt, s), t2 = s.bt[1] ?? 1.9; c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 40, Math.sin(T * 2) * 0.01); study(c, T);
  for (let i = 0; i < 14; i++) { const p = seg(lt, t2 + i * 0.05, t2 + 1.2 + i * 0.05); if (p <= 0) continue; c.save(); c.translate(540 + (hsh(i) - 0.5) * 900 * p, 1150 - 900 * Math.sin(p * 2.6) * (0.6 + hsh(i * 3) * 0.4)); c.rotate(p * 6 * (hsh(i * 7) - 0.5)); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -80, 120, 160); ink(c, 3); glyph(c, 0, 0, 0.6, GL[i % GL.length], '#3A2214'); c.restore(); }
  man(c, 540, 1000, 1.05, P9.CH, { T, expr: lt > t2 ? 'shock' : 'focus', arms: lt > t2 ? 'up' : 'type', look: [0, lt > t2 ? -0.4 : 0.6] }); c.restore();
  txt(c, '1822', 540, 330, 180 * easeOutBack(seg(lt, 0, 0.3)), { color: GOLD9, stroke: INK, sw: 20 }); if (lt > t2) glow(c, 540, 700, 600, '255,230,150', 0.35 * seg(lt, t2, t2 + 0.3));
};
SC_CAPY.eureka = 1720;
SC.run = (c, lt, s, T) => {   // koridorda koşu, kapıyı açar: "BULDUM!"
  const t2 = s.bt[1] ?? 2.2; c.fillStyle = '#2A1E18'; c.fillRect(0, 0, W, H);
  const off = (lt * 900) % 360; for (let i = -1; i < 5; i++) { const x = i * 360 - off; c.fillStyle = '#3A2A20'; c.fillRect(x, 200, 300, 1100); c.fillStyle = 'rgba(255,190,110,0.25)'; ell(c, x + 150, 450, 40, 40); c.fill(); }
  c.fillStyle = '#4A2E1E'; c.fillRect(-20, 1300, W + 40, 700);
  if (lt < t2) { const bob = Math.abs(Math.sin(T * 14)) * 30; man(c, 540, 980 - bob, 1.0, P9.CH, { T, expr: 'grin', arms: 'up', look: [0.6, 0], tilt: 0.12 }); for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(300 - i * 40, 800 + i * 90); c.lineTo(160 - i * 40, 800 + i * 90); c.stroke(); } }
  else { c.save(); cam(c, lerp(1.0, 1.25, ease(seg(lt, t2, s.d))), 0, -40); c.fillStyle = '#6B4A2A'; c.fillRect(700, 300, 340, 1000); ink(c, 6); man(c, 400, 1000, 1.05, P9.CH, { T, expr: 'grin', arms: 'up', look: [0.6, -0.2] }); man(c, 870, 1010, 0.95, P9.BRO, { T, expr: 'shock', arms: 'down', look: [-0.6, 0], seed: 2 }); c.restore();
    const [sx, sy] = shake(T, 0.6); bubble(c, 420 + sx, 420 + sy, 96, 'BULDUM!', easeOutBack(seg(lt, t2, t2 + 0.3)), { bg: '#FFF3C4' }); }
};
SC_CAPY.run = 1720;
SC.faint = (c, lt, s, T) => {   // yere yığılır, yıldızlar döner
  const p = easeOut(seg(lt, 0, 0.5)); c.fillStyle = '#2A1E18'; c.fillRect(0, 0, W, H); c.fillStyle = '#4A2E1E'; c.fillRect(-20, 1300, W + 40, 700); glow(c, 540, 1100, 500, '255,190,110', 0.25);
  c.save(); c.translate(540, 1300); c.rotate(-1.45 * p); man(c, 0, -300, 1.0, P9.CH, { T, expr: 'sad', arms: 'down', look: [0, 0], blink: 1 }); c.restore();
  for (let i = 0; i < 5; i++) { const a = T * 4 + i * 1.256; txt(c, '★', 260 + Math.cos(a) * 120, 1040 + Math.sin(a) * 40, 50, { color: GOLD9, alpha: seg(lt, 0.4, 0.6) }); }
};
SC_CAPY.faint = 1640;
SC.final = (c, lt, s, T) => {   // taş baştan sona altınla yanar; döngü flaşı (ilk kareye bağlanır)
  const u = U(lt, s); nightSky(c, T); c.save(); cam(c, lerp(1.0, 1.3, ease(u)), 0, 40); const w = seg(lt, 0, s.d * 0.8);
  stone(c, 540, 900, 820, 1100, T, { glow: (r, k) => (w * 9 - r - k * 0.3) }); c.restore(); glow(c, 540, 900, 700, '242,193,78', 0.3 * w);
  txt(c, '1400', 540, 300, 150, { font: MONO, color: GOLD9, stroke: INK, sw: 16, alpha: seg(lt, 0, 0.3) });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1680;
