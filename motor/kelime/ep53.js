// ===== B53 "Uzmanın 'olamaz' dediği dil" (Michael Ventris, Linear B, 1936 → 1952). Palet: Ege mavisi + pişmiş kil terakotası + 1950'ler mimar masası =====
const P53 = {
  KID: { shirt: '#2E4A6B', shirtS: '#223854', hair: '#3A2A1E', style: 'tuft', tie: '#B8322A', pants: '#3A3A3A' },
  MV: { shirt: '#3E4A3A', shirtS: '#2E382B', hair: '#3A2A1E', style: 'slick', glasses: 1, tie: '#B8322A', pants: '#2E2E35' },
  EV: { shirt: '#4A3A2E', shirtS: '#382C22', hair: '#E8E8E8', style: 'bald', must: 1, tie: '#2E4A6B', pants: '#2E2E35' },
  A1: { shirt: '#5A4A3A', shirtS: '#45382B', hair: '#9C9CA4', style: 'slick', pants: '#333' },
  A2: { shirt: '#6B3B3B', shirtS: '#522C2C', hair: '#C9862E', style: 'bun', pants: '#333' },
};
const CLAY = '#C27A4A', CLAYD = '#8A4E2A', AEG = '#1E5A8A';
// kendi çizimimiz: hece işaretleri (gerçek Linear B'ye benzeyen basit çizgi figürler)
function sign(c, x, y, s, k, col = '#4A2414') { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; const L = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  switch (k % 10) { case 0: L(0, -24, 0, 24); L(-16, -8, 16, -8); L(-16, 10, 16, 10); break; case 1: c.beginPath(); c.arc(0, -8, 14, 0, 6.283); c.stroke(); L(0, 6, 0, 26); break; case 2: L(-18, 24, 0, -24, 18, 24); L(-9, 4, 9, 4); break;
    case 3: L(-16, -24, -16, 24); L(16, -24, 16, 24); L(-16, 0, 16, 0); break; case 4: L(-18, -20, 18, -20); L(0, -20, 0, 24); L(-12, 24, 12, 24); break; case 5: c.beginPath(); c.arc(0, 0, 18, 0.3, 5.9); c.stroke(); L(0, -18, 0, 18); break;
    case 6: L(-18, -18, 18, 18); L(18, -18, -18, 18); L(0, -24, 0, 24); break; case 7: L(-14, 24, -14, -24, 14, -6, -14, 6); break; case 8: c.beginPath(); c.moveTo(-18, 20); c.quadraticCurveTo(0, -40, 18, 20); c.stroke(); L(-10, 6, 10, 6); break; default: L(-18, -10, 0, -24, 18, -10); L(0, -24, 0, 24); L(-12, 12, 12, 12); }
  c.restore(); }
function tablet(c, x, y, w, h, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0); c.fillStyle = CLAY; c.beginPath(); c.moveTo(-w / 2 + 20, -h / 2); c.lineTo(w / 2 - 30, -h / 2 + 10); c.lineTo(w / 2, h / 2 - 20); c.lineTo(-w / 2 + 10, h / 2); c.lineTo(-w / 2, -h / 2 + 40); c.closePath(); c.fill(); ink(c, 6);
  c.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 18; i++) { ell(c, (hsh(i) - 0.5) * w * 0.9, (hsh(i * 3) - 0.5) * h * 0.9, 10 + hsh(i * 5) * 20, 5); c.fill(); }
  const rows = o.rows ?? 4, per = o.per ?? 6; for (let r = 0; r < rows; r++) { c.strokeStyle = 'rgba(74,36,20,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-w / 2 + 30, -h / 2 + (r + 1) * h / (rows + 0.6)); c.lineTo(w / 2 - 30, -h / 2 + (r + 1) * h / (rows + 0.6)); c.stroke();
    for (let k = 0; k < per; k++) { const a = o.reveal ? clamp(o.reveal * (rows * per) - (r * per + k)) : 1; if (a <= 0) continue; sign(c, -w / 2 + 60 + k * (w - 120) / (per - 1), -h / 2 + (r + 0.55) * h / (rows + 0.6), 1.1, r * 7 + k * 3, '#4A2414'); } }
  c.restore(); }
function museum(c, T) { c.fillStyle = '#E8DCC0'; c.fillRect(0, 0, W, H); c.fillStyle = '#D6C8A6'; for (let i = 0; i < 5; i++) { c.fillRect(60 + i * 220, 200, 90, 1100); ink(c, 3); } c.fillStyle = '#7A6A50'; c.fillRect(-20, 1300, W + 40, 700); liveBg(c, T, '255,240,200', 0.15); }
function crete(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#D9C08A'; c.beginPath(); c.moveTo(-420, 20); c.quadraticCurveTo(-380, -60, -250, -40); c.quadraticCurveTo(-120, -90, 0, -60); c.quadraticCurveTo(140, -110, 260, -50); c.quadraticCurveTo(380, -70, 430, 0); c.quadraticCurveTo(300, 60, 150, 50); c.quadraticCurveTo(0, 90, -150, 60); c.quadraticCurveTo(-320, 80, -420, 20); c.fill(); ink(c, 6); c.restore(); }

SC.hook = (c, lt, s, T) => {   // camın ardında kil tablet; çocuk yüzünü cama yaklaştırmış
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; museum(c, T);
  c.save(); cam(c, lerp(1.0, 1.25, ease(u)), 0, -60); c.fillStyle = '#3A2E22'; rr(c, 160, 420, 760, 620, 12); c.fill(); tablet(c, 540, 730, 620, 460, 1, { rot: -0.03 }); c.fillStyle = 'rgba(200,230,255,0.15)'; rr(c, 160, 420, 760, 620, 12); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(220, 460); c.lineTo(420, 1000); c.stroke(); c.restore();
  head(c, 540, 1420, 230, P53.KID, { expr: lt > t2 ? 'focus' : 'neutral', look: [0, -0.8], blink: blinkAt(T, 2.3) });
  txt(c, '14', 880, 300, 160 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 }); txt(c, 'YAŞINDA', 880, 410, 44, { color: INK, alpha: seg(lt, 0.2, 0.5) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(320, 300); c.scale(q, q); pillT(c, 0, 0, 'KİMSE OKUYAMIYOR', '#B8322A', 40, '#fff'); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.decide = (c, lt, s, T) => {   // çocuk kararlı: yumruk, parıltı
  const u = U(lt, s); c.fillStyle = AEG; c.fillRect(0, 0, W, H); liveBg(c, T, '255,230,160', 0.25); glow(c, 540, 700, 500, '255,230,160', 0.4 * seg(lt, 0, 0.5));
  c.save(); cam(c, lerp(1.2, 1.0, easeOut(u)), 0, 0); man(c, 540, 1000, 1.15, P53.KID, { T, expr: 'determined', arms: 'up', look: [0, -0.3] }); c.restore();
  txt(c, 'ÇÖZECEĞİM', 540, 330, 120 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#FFC53D', stroke: INK, sw: 16 });
};
SC_CAPY.decide = 1700;
SC.london = (c, lt, s, T) => {   // müze cephesi, 1936
  const u = U(lt, s); c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#8C939E'], [1, '#C9C2B0']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); c.fillStyle = '#E8DCC0'; c.beginPath(); c.moveTo(100, 760); c.lineTo(540, 520); c.lineTo(980, 760); c.fill(); ink(c, 6); c.fillRect(120, 760, 840, 80); ink(c, 6);
  for (let i = 0; i < 6; i++) { c.fillStyle = '#F2E8D0'; c.fillRect(160 + i * 140, 840, 70, 560); ink(c, 4); } c.fillStyle = '#D6C8A6'; c.fillRect(100, 1400, 880, 80); ink(c, 6); c.fillStyle = '#6E6A60'; c.fillRect(-20, 1480, W + 40, 600); c.restore();
  txt(c, '1936', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'LONDRA', AEG, 56, '#fff'); c.restore(); }
};
SC_CAPY.london = 1720;
SC.evans = (c, lt, s, T) => {   // ünlü arkeolog sopayla tableti gösteriyor; çocuk öğrenciler arasında
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); museum(c, T);
  tablet(c, 720, 640, 520, 380, 0.95); man(c, 280, 980, 1.0, P53.EV, { T, expr: 'smug', arms: 'point', look: [0.7, -0.2] });
  [[620, P53.A1], [820, P53.KID], [1000, P53.A2]].forEach(([x, P], i) => man(c, x, 1200, 0.6, P, { T, expr: P === P53.KID ? 'focus' : 'neutral', arms: 'down', look: [-0.5, -0.4], seed: i })); c.restore();
  pillT(c, 280, 300, 'ARTHUR EVANS', '#4A3A2E', 54, '#F4EEDF');
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(280, 420); c.scale(q, q); pillT(c, 0, 0, 'GİRİT', AEG, 46, '#fff'); c.restore(); }
};
SC_CAPY.evans = 1690;
SC.tablet = (c, lt, s, T) => {   // dev tablet; işaretler tek tek belirir — "LINEAR B"
  const u = U(lt, s); c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,200,150', 0.2);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); tablet(c, 540, 900, 820, 640, 1, { rot: -0.02, reveal: seg(lt, 0, s.d * 0.8) }); c.restore();
  txt(c, 'LINEAR B', 540, 330, 130 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 16 });
  const q = easeOutBack(seg(lt, s.bt[1] ?? 0.8, (s.bt[1] ?? 0.8) + 0.3)); if (q > 0) { c.save(); c.translate(540, 1420); c.scale(q, q); c.rotate(-0.06); pillT(c, 0, 0, 'OKUNAMIYOR', '#B8322A', 60, '#fff'); c.restore(); }
};
SC_CAPY.tablet = 1680;
SC.sure = (c, lt, s, T) => {   // Evans emin: "YUNANCA DEĞİL" damgası
  const u = U(lt, s), t2 = s.bt[1] ?? 0.6; c.save(); cam(c, lerp(1.1, 1.25, ease(u)), -100, 0); museum(c, T); man(c, 400, 980, 1.15, P53.EV, { T, expr: lt > t2 ? 'smug' : 'determined', arms: 'cross', look: [0.4, 0] }); c.restore();
  if (lt > t2) { bubble(c, 640, 420, 58, 'Yunanca? ASLA.', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: -0.3 }); const q = easeOutBack(seg(lt, t2 + 0.6, t2 + 0.9)); if (q > 0) { c.save(); c.translate(560, 1420); c.scale(q * 0.9, q * 0.9); c.rotate(-0.1); c.strokeStyle = '#B8322A'; c.lineWidth = 12; rr(c, -340, -80, 680, 160, 14); c.stroke(); txt(c, 'YUNANCA DEĞİL', 0, 6, 76, { color: '#B8322A' }); c.restore(); } }
};
SC_CAPY.sure = 1700;
SC.boy = (c, lt, s, T) => {   // çocuk büyür: kısa pantolonlu çocuktan gözlüklü gence geçiş
  const m = ease(seg(lt, 0.2, 1.0)); c.fillStyle = AEG; c.fillRect(0, 0, W, H); liveBg(c, T, '255,230,160', 0.18);
  c.save(); c.globalAlpha = 1 - m; man(c, 540, 1080, 0.85, P53.KID, { T, expr: 'focus', arms: 'down' }); c.restore(); c.save(); c.globalAlpha = m; man(c, 540, 980, 1.1, P53.MV, { T, expr: 'smile', arms: 'hips' }); c.restore();
  pillT(c, 540, 320, 'MICHAEL VENTRIS', '#F4EEDF', 64);
};
SC_CAPY.boy = 1700;
SC.architect = (c, lt, s, T) => {   // mimar masası: bina planı + duvarda tabletler
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); c.fillStyle = '#3A4A5A'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) tablet(c, 140 + i * 165, 330 + (i % 2) * 120, 220, 160, 0.7, { rot: (hsh(i) - 0.5) * 0.2, rows: 2, per: 4 });
  c.save(); c.translate(540, 1150); c.rotate(-0.08); c.fillStyle = '#2E5A8A'; c.fillRect(-420, -170, 840, 340); ink(c, 5); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 4; c.strokeRect(-340, -120, 300, 220); c.strokeRect(-40, -120, 340, 140); c.beginPath(); c.moveTo(-340, 20); c.lineTo(300, 20); c.stroke(); c.restore();
  man(c, 540, 860, 0.9, P53.MV, { T, expr: lt > t2 ? 'focus' : 'smile', arms: 'type', look: [0, lt > t2 ? -0.8 : 0.6] }); c.restore();
  txt(c, 'MİMAR', 540, 200, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.architect = 1720;
SC.places = (c, lt, s, T) => {   // Girit haritası: KNOSOS ve AMNİSOS yanar, kartlar düşer
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.fillStyle = AEG; c.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; c.beginPath(); c.moveTo(((i * 130 + T * 30) % 1200) - 60, 300 + i * 100); c.lineTo(((i * 130 + T * 30) % 1200) + 40, 300 + i * 100); c.stroke(); }
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, -100); crete(c, 540, 700, 1.15);
  [[560, 640, 'Knosos'], [640, 610, 'Amnisos']].forEach(([x, y, n], i) => { const p = seg(lt, 0.4 + i * 0.4, 0.7 + i * 0.4); if (p <= 0) return; glow(c, x, y, 120, '255,197,61', 0.6 * p); c.fillStyle = '#B8322A'; ell(c, x, y, 14, 14); c.fill(); ink(c, 3); }); c.restore();
  txt(c, 'ŞEHİR ADLARI', 540, 300, 90 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
  if (lt > t2 - 0.2) ['KNOSOS', 'AMNİSOS'].forEach((w, i) => { const p = easeOutBack(seg(lt, t2 - 0.2 + i * 0.25, t2 + 0.1 + i * 0.25)); if (p > 0) wcard(c, 300 + i * 480, 1180, 0.75 * p, w, { hl: 1, rot: (i - 0.5) * 0.08 }); });
};
SC_CAPY.places = 1640;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "HANGİ DİL?" + şehir kartları + kapalı kartlar
  const t2 = s.bt[1] ?? 1.8; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'HANGİ DİL?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  ['KNOSOS', 'AMNİSOS'].forEach((w, i) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.15, 0.5 + i * 0.15)); if (p > 0) wcard(c, 300 + i * 480, 860, 0.62 * p, w, {}); });
  for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, 0.7 + i * 0.12, 1.0 + i * 0.12)); if (p > 0) wcard(c, 300 + i * 240, 1260, 0.5 * p, '', { back: 1, rot: (i - 1) * 0.08 }); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.fit = (c, lt, s, T) => {   // işaretler hecelere dönüşür: ko-no-so
  const t2 = s.bt[1] ?? 1; c.fillStyle = '#F2E8D0'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.12);
  const SY = ['ko', 'no', 'so']; SY.forEach((sy, i) => { const y = 520 + i * 330, f = seg(lt, 0.3 + i * 0.35, 0.6 + i * 0.35); c.save(); c.translate(320, y); c.fillStyle = CLAY; rr(c, -110, -110, 220, 220, 20); c.fill(); ink(c, 5); sign(c, 0, 0, 2.6, i * 4 + 1); c.restore();
    txt(c, '→', 560, y, 90, { color: '#B8322A', alpha: f }); if (f > 0) wcard(c, 790, y, 0.55 * easeOutBack(f), sy, { hl: 1 }); });
  if (lt > t2) txt(c, 'KO-NO-SO = KNOSOS', 540, 230, 74 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#B8322A', stroke: '#F2E8D0', sw: 10 });
};
SC_CAPY.fit = 1640;
SC.radio = (c, lt, s, T) => {   // 1952 radyo stüdyosu: mikrofon, ses dalgaları
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); c.fillStyle = '#2E2A36'; c.fillRect(0, 0, W, H); c.fillStyle = '#3A3644'; for (let r = 0; r < 8; r++) for (let k = 0; k < 6; k++) { rr(c, 40 + k * 175, 120 + r * 150, 150, 120, 10); c.fill(); }
  c.fillStyle = '#5B3A22'; rr(c, 60, 1180, 960, 140, 16); c.fill(); ink(c, 6); man(c, 380, 960, 1.0, P53.MV, { T, expr: 'smile', arms: 'down', look: [0.6, 0] });
  c.fillStyle = '#9A9AA4'; c.fillRect(640, 900, 16, 290); ink(c, 3); c.fillStyle = '#C9C9D0'; rr(c, 600, 780, 96, 150, 40); c.fill(); ink(c, 5);
  for (let i = 0; i < 4; i++) { const r = ((lt * 220 + i * 70) % 280) + 60; c.strokeStyle = `rgba(255,197,61,${1 - r / 340})`; c.lineWidth = 8; c.beginPath(); c.arc(648, 850, r, -0.7, 0.7); c.stroke(); } c.restore();
  txt(c, '1952', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 }); const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'BBC RADYO', '#B8322A', 50, '#fff'); c.restore(); }
};
SC_CAPY.radio = 1700;
SC.final = (c, lt, s, T) => {   // kart çevrilir: YUNANCA; Evans'ın "olamaz" damgası çizilir; döngü flaşı
  const t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.22);
  const f = seg(lt, 0.1, 0.5), fl = Math.abs(Math.cos(f * Math.PI)); glow(c, 540, 760, 600, '242,193,78', 0.5 * f); wcard(c, 540, 760, 1.0, f < 0.5 ? '' : 'YUNANCA', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1260); c.scale(q, q); c.rotate(-0.08); txt(c, '"OLAMAZ"', 0, 0, 110, { color: '#F4EEDF' }); c.strokeStyle = '#FF6B4A'; c.lineWidth = 14; c.beginPath(); c.moveTo(-270, 10); c.lineTo(270, -10); c.stroke(); c.restore(); }
  txt(c, 'LINEAR B', 540, 330, 90, { color: '#FFC53D', stroke: INK, sw: 12, alpha: seg(lt, 0, 0.3) });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1680;
