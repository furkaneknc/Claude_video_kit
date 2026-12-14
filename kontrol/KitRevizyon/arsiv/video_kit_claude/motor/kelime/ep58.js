// ===== B58 "Bir sabah bitmeden" (Kral Sejong, Hangul, 1443). Palet: saray kırmızısı + yeşim yeşili + pirinç kâğıdı + mürekkep =====
const P58 = {
  KING: { shirt: '#B8322A', shirtS: '#8E2620', hair: '#141210', style: 'slick', must: 1, pants: '#B8322A' },
  F1: { shirt: '#E8DCC0', shirtS: '#CFC2A2', hair: '#141210', style: 'bun', pants: '#CFC2A2' },
  F2: { shirt: '#D9CDB0', shirtS: '#BFB294', hair: '#2B211C', style: 'tuft', pants: '#BFB294' },
  F3: { shirt: '#E2D6BA', shirtS: '#C8BB9C', hair: '#141210', style: 'long', pants: '#C8BB9C' },
  NOB: { shirt: '#2F6B5A', shirtS: '#235044', hair: '#141210', style: 'slick', must: 1, pants: '#2F6B5A' },
  SCH: { shirt: '#3A4A6B', shirtS: '#2B3754', hair: '#555', style: 'bald', must: 1, pants: '#3A4A6B' },
};
const JADE = '#2F6B5A', PAL = '#B8322A', RICE = '#F2E8D0';
// kendi çizimimiz: Hangul harflerine benzeyen basit çizgiler (ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ...)
function jamo(c, x, y, s, k, col = INK) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round'; const L = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  switch (k % 14) { case 0: L(-22, -22, 22, -22, 22, 24); break; case 1: L(-22, -24, -22, 22, 24, 22); break; case 2: L(22, -22, -22, -22, -22, 22, 22, 22); break; case 3: L(-22, -24, 22, -24, 22, 0, -22, 0, -22, 24, 22, 24); break; case 4: c.strokeRect(-22, -22, 44, 44); break; case 5: L(-20, -24, -20, 22, 20, 22, 20, -24); L(-20, 0, 20, 0); break;
    case 6: L(0, -24, -22, 24); L(0, -10, 22, 24); break; case 7: c.beginPath(); c.arc(0, 0, 22, 0, 6.283); c.stroke(); break; case 8: L(0, -26, 0, 26); L(0, 0, 18, 0); break; case 9: L(0, -26, 0, 26); L(0, 0, -18, 0); break; case 10: L(-24, 18, 24, 18); L(0, 18, 0, -6); break; case 11: L(-24, -12, 24, -12); L(0, -12, 0, 14); break; case 12: L(-26, 0, 26, 0); break; default: L(-22, -20, 22, -20); L(-22, -20, -22, 0); L(-22, 0, 22, 0); L(0, 0, 0, 24); }
  c.restore(); }
// kendi çizimimiz: çok çizgili karmaşık "karakter" (Çince yazıyı simgeleyen soyut işaret)
function hanzi(c, x, y, s, seed, col = INK) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round'; const n = 6 + Math.floor(hsh(seed) * 6); for (let i = 0; i < n; i++) { const a = hsh(seed * 7 + i), b = hsh(seed * 13 + i * 3); c.beginPath(); if (a < 0.5) { c.moveTo(-26 + b * 20, -26 + i * 52 / n); c.lineTo(26 - b * 10, -26 + i * 52 / n + (a - 0.25) * 10); } else { c.moveTo(-26 + i * 52 / n, -26 + b * 10); c.lineTo(-26 + i * 52 / n + (a - 0.75) * 20, 26 - b * 10); } c.stroke(); } c.restore(); }
function palaceBg(c, T) { bgPalaceE(c, T); }
function kingHat(c, x, y, r) { c.fillStyle = '#141210'; rr(c, x - r * 0.75, y - r * 1.25, r * 1.5, r * 0.6, r * 0.1); c.fill(); ink(c, r * 0.04); ell(c, x - r * 0.75, y - r * 1.15, r * 0.28, r * 0.12); c.fill(); ell(c, x + r * 0.75, y - r * 1.15, r * 0.28, r * 0.12); c.fill(); }

SC.hook = (c, lt, s, T) => {   // köylüler duvardaki karmaşık yazıya bakıyor, okuyamıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.6; c.save(); cam(c, lerp(1.15, 1.0, easeOut(u)), 0, 40); palaceBg(c, T);
  c.fillStyle = '#4A2E20'; c.fillRect(300, 560, 24, 520); c.fillRect(756, 560, 24, 520); c.fillStyle = '#3E434C'; poly(c, [250, 560, 830, 560, 790, 510, 290, 510]); c.fill(); ink(c, 5); c.fillStyle = '#6A4A30'; c.fillRect(310, 580, 460, 330); ink(c, 5); c.fillStyle = RICE; rr(c, 330, 600, 420, 290, 6); c.fill(); ink(c, 4); for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) hanzi(c, 380 + k * 80, 650 + r * 90, 0.95, r * 5 + k);
  [[260, P58.F1], [540, P58.F2], [820, P58.F3]].forEach(([x, P], i) => man(c, x, 1100, 0.85, P, { T, expr: lt > t2 ? 'worried' : 'focus', arms: 'down', look: [0, -0.7], seed: i })); c.restore();
  if (lt > t2) { [[260, 820], [540, 800], [820, 820]].forEach(([x, y], i) => txt(c, '?', x, y - 40, 90 * easeOutBack(seg(lt, t2 + i * 0.15, t2 + 0.3 + i * 0.15)), { color: '#D8453B', stroke: INK, sw: 8 })); }
};
SC_CAPY.hook = 1740;
SC.hook2 = (c, lt, s, T) => {   // kral fırçayla yazıyor, yeni harfler parlıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.25, 1.35, ease(u)), 0, -150); bgHallE(c, T, { incense: false }); c.restore(); c.fillStyle = 'rgba(10,6,4,0.55)'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); head(c, 540, 700, 200, P58.KING, { expr: 'determined', look: [0, 0.5], blink: blinkAt(T, 2.5) }); kingHat(c, 540, 700, 200); c.restore();
  if (lt > t2) for (let i = 0; i < 8; i++) { const p = easeOutBack(seg(lt, t2 + i * 0.1, t2 + 0.3 + i * 0.1)); if (p <= 0) continue; const x = 200 + (i % 4) * 230, y = 1180 + Math.floor(i / 4) * 230; glow(c, x, y, 120, '255,197,61', 0.5 * p); jamo(c, x, y, 2.2 * p, i * 3, '#FFC53D'); }
  txt(c, 'YENİ ALFABE', 540, 250, 90 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.hook2 = 1720;
SC.korea = (c, lt, s, T) => {   // saray, 1443
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); palaceBg(c, T); c.restore();
  txt(c, '1443', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'KORE', JADE, 56, '#fff'); c.restore(); }
};
SC_CAPY.korea = 1720;
SC.chinese = (c, lt, s, T) => {   // ekran dolusu karmaşık işaret; sayaç binlerce
  const t2 = s.bt[1] ?? 1.4; c.fillStyle = RICE; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.1);
  const n = Math.floor(ease(seg(lt, 0, s.d)) * 120); for (let i = 0; i < Math.min(n, 96); i++) hanzi(c, 90 + (i % 8) * 128, 240 + Math.floor(i / 8) * 108, 1.1, i + 3, '#3A2414');
  if (lt > t2) { const m = Math.floor(ease(seg(lt, t2, s.d)) * 5000); c.save(); c.translate(540, 1620); c.fillStyle = '#1B1A1E'; rr(c, -250, -70, 500, 140, 20); c.fill(); ink(c, 5); txt(c, m.toLocaleString('tr-TR') + '+', 0, 4, 76, { font: MONO, color: '#FFC53D' }); c.restore(); }
};
SC_CAPY.chinese = 1800;
SC.years = (c, lt, s, T) => {   // öğrenci masada; yıllar akar, sakal uzar gibi saç griye döner
  const u = U(lt, s), yr = Math.floor(ease(seg(lt, 0, s.d)) * 10); c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); bgStudyE(c, T, { night: yr > 3 });
  const P = Object.assign({}, P58.SCH, { hair: yr > 6 ? '#9C9CA4' : '#141210', style: 'slick' }); man(c, 540, 1010, 1.0, P, { T, expr: 'worried', arms: 'type', look: [0, 0.7] });
  c.fillStyle = '#5A2A1A'; c.fillRect(170, 1300, 740, 50); ink(c, 5); c.fillStyle = RICE; c.fillRect(300, 1180, 480, 120); ink(c, 4); for (let k = 0; k < 4; k++) hanzi(c, 360 + k * 120, 1240, 0.9, k + yr * 4); c.restore();
  txt(c, `${yr} YIL`, 540, 300, 140, { font: MONO, color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.years = 1720;
SC.nobles = (c, lt, s, T) => {   // soylu okuyor; köylüler kapı dışında
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); palaceBg(c, T); c.restore();
  man(c, 400, 1000, 1.0, P58.NOB, { T, expr: 'smug', arms: 'hold', look: [0.3, 0.5] }); c.fillStyle = RICE; c.save(); c.translate(470, 1130); c.rotate(-0.1); c.fillRect(-110, -70, 220, 140); ink(c, 4); hanzi(c, -40, 0, 1, 7); hanzi(c, 40, 0, 1, 9); c.restore();
  c.save(); c.globalAlpha = 0.65; man(c, 880, 1160, 0.65, P58.F2, { T, expr: 'sad', arms: 'down', look: [-0.6, 0] }); c.restore();
  pillT(c, 400, 300, 'SADECE SOYLULAR', JADE, 56, '#fff');
};
SC_CAPY.nobles = 1700;
SC.king = (c, lt, s, T) => {   // Kral Sejong taht salonunda, paravanın önünde
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.14, ease(u)), 0, lerp(0, -60, ease(u))); bgHallE(c, T);
  man(c, 540, 1010, 1.05, P58.KING, { T, expr: 'smile', arms: 'hips', look: [0, 0.2] }); kingHat(c, 540, 1010 + Math.sin(T * 2.2) * 4.2, 105); c.restore();
  const q = easeOutBack(seg(lt, 0.1, 0.4)); if (q > 0) { c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, 'KRAL SEJONG', '#F4EEDF', 70); c.restore(); }
};
SC_CAPY.king = 1640;
SC.letters = (c, lt, s, T) => {   // 28 harf kart kart beliriyor, sayaç
  c.save(); cam(c, 1.15, 0, 0); bgPalaceE(c, T, { flags: false }); c.restore(); c.fillStyle = 'rgba(14,20,40,0.78)'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.16); const n = Math.floor(ease(seg(lt, 0.1, s.d * 0.9)) * 28);
  for (let i = 0; i < n; i++) { const x = 150 + (i % 6) * 156, y = 520 + Math.floor(i / 6) * 200; c.save(); c.translate(x, y); c.fillStyle = KC.card; rr(c, -60, -80, 120, 160, 14); c.fill(); c.strokeStyle = KC.edge; c.lineWidth = 4; rr(c, -60, -80, 120, 160, 14); c.stroke(); c.restore(); jamo(c, x, y, 1.3, i); }
  txt(c, `${n} HARF`, 540, 320, 120, { font: MONO, color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.letters = 1640;
SC.note = (c, lt, s, T) => {   // kitabın son sayfası; iddialı not; saat ikonu soru işaretli
  const t3 = s.bt[2] ?? 2; c.save(); cam(c, 1.3, 0, 120); bgStudyE(c, T, { night: 1 }); c.restore(); c.fillStyle = 'rgba(10,6,4,0.5)'; c.fillRect(0, 0, W, H);
  c.save(); c.translate(540, 860); c.rotate(-0.03); c.fillStyle = RICE; rr(c, -420, -520, 840, 1040, 8); c.fill(); ink(c, 6); for (let r = 0; r < 8; r++) for (let k = 0; k < 7; k++) jamo(c, -330 + k * 110, -420 + r * 100, 0.9, r * 7 + k, '#3A2414');
  const p = seg(lt, 0.4, 1.2); c.strokeStyle = PAL; c.lineWidth = 8; rr(c, -360, 400 - 60, 720 * p, 140, 12); c.stroke(); c.restore();
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 1500); c.scale(q, q); pillT(c, 0, 0, 'ÇOK KISA SÜREDE', '#D8453B', 66, '#fff'); c.restore(); }
};
SC_CAPY.note = 1700;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "NE KADAR SÜREDE?" + saat + kapalı kart
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.15, 0, 0); bgPalaceE(c, T, { flags: false }); c.restore(); c.fillStyle = 'rgba(14,20,40,0.78)'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'NE KADAR SÜREDE?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  [['AKILLI', 320], ['AKILSIZ', 760]].forEach(([n, x], i) => { const p = easeOutBack(seg(lt, 0.3 + i * 0.2, 0.6 + i * 0.2)); if (p > 0) { wcard(c, x, 930, 0.6 * p, '', { back: 1, rot: (i - 0.5) * 0.08 }); txt(c, n, x, 1170, 46 * p, { color: '#F4EEDF' }); } });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // gün doğumu: "BİR SABAH" kartı açılır
  const r = ease(seg(lt, 0, s.d)); bgPalaceE(c, T, { flags: true }); c.fillStyle = `rgba(14,18,44,${0.72 * (1 - r)})`; c.fillRect(0, 0, W, H); glow(c, 780, 600, 600, '255,220,150', 0.5 * r);
  const f = seg(lt, 0.3, 0.65), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 540, 680, 0.95, f < 0.5 ? '' : 'BİR SABAH', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl), sub: f >= 0.5 ? 'akıllı biri' : '' });
};
SC_CAPY.reveal = 1720;
SC.tendays = (c, lt, s, T) => {   // takvim 1→10 gün; "10 GÜN" kartı
  c.save(); cam(c, 1.15, 0, 0); bgPalaceE(c, T, { flags: false }); c.restore(); c.fillStyle = 'rgba(14,20,40,0.78)'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.18); const d = Math.max(1, Math.round(ease(seg(lt, 0, s.d * 0.7)) * 10));
  c.save(); c.translate(320, 860); c.fillStyle = '#F4EEDF'; rr(c, -190, -230, 380, 460, 20); c.fill(); ink(c, 7); c.fillStyle = PAL; rr(c, -190, -230, 380, 110, [20, 20, 0, 0]); c.fill(); txt(c, 'GÜN', 0, -175, 52, { color: '#fff' }); txt(c, String(d), 0, 50, 180, { font: MONO, color: INK }); c.restore();
  const q = easeOutBack(seg(lt, 0.5, 0.8)); if (q > 0) wcard(c, 790, 860, 0.95 * q, '10 GÜN', { hl: 1, sub: 'akılsız biri' });
};
SC_CAPY.tendays = 1640;
SC.hangul = (c, lt, s, T) => {   // HANGUL kartı + etrafında harfler döner
  c.save(); cam(c, 1.15, 0, 0); bgPalaceE(c, T, { flags: false }); c.restore(); c.fillStyle = 'rgba(14,20,40,0.78)'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.22); const q = easeOutBack(seg(lt, 0, 0.35)); glow(c, 540, 860, 600, '242,193,78', 0.45 * q);
  for (let i = 0; i < 12; i++) { const a = T * 0.6 + i * 0.5236; jamo(c, 540 + Math.cos(a) * 400, 860 + Math.sin(a) * 520, 1.4, i, '#FFC53D'); }
  wcard(c, 540, 860, 1.0 * q, 'HANGUL', { hl: 1 });
};
SC_CAPY.hangul = 1700;
SC.final = (c, lt, s, T) => {   // köylüler kitap okuyor, gülümsüyor; döngü flaşı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.3; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); palaceBg(c, T);
  [[260, P58.F1], [540, P58.F2], [820, P58.F3]].forEach(([x, P], i) => { man(c, x, 1050, 0.85, P, { T, expr: 'grin', arms: 'hold', look: [0, 0.5], seed: i }); c.save(); c.translate(x + 30, 1230); c.fillStyle = RICE; c.fillRect(-90, -60, 180, 120); ink(c, 3); jamo(c, -40, 0, 0.9, i * 2); jamo(c, 40, 0, 0.9, i * 2 + 5); c.restore(); }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 360); c.scale(q, q); pillT(c, 0, 0, 'OKUMA ORANI: EN YÜKSEKLERDEN', JADE, 44, '#fff'); c.restore(); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1740;
