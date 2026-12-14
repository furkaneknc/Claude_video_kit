// ===== B48 "Harfleri sayan işsiz mimar" (Alfred Butts, 1930'lar New York → 1952 Macy's). Palet: Buhran sepyası + gazete kremi → 1950'ler pastel =====
const P8 = {
  BUT: { shirt: '#6B5A44', shirtS: '#544634', hair: '#3A2A1E', style: 'slick', glasses: 1, tie: '#2E4A6B', pants: '#3A3A3A' },
  EX1: { shirt: '#2E3440', shirtS: '#22272F', hair: '#9C9CA4', style: 'bald', must: 1, tie: '#7A2E2E', pants: '#22272F' },
  EX2: { shirt: '#3E3E46', shirtS: '#2E2E35', hair: '#2A1E14', style: 'slick', glasses: 1, tie: '#3B6E5A', pants: '#2E2E35' },
  EX3: { shirt: '#4A3A2E', shirtS: '#382C22', hair: '#555', style: 'bald', tie: '#2E4A6B', pants: '#333' },
  BOSS: { shirt: '#F4EEDF', shirtS: '#D9D0BC', hair: '#5A3A28', style: 'slick', must: 1, pants: '#C9B98F', hat: ['fedora', '#E8DCC0'] },
  BOSS2: { shirt: '#2C3E72', shirtS: '#1D2B52', hair: '#5A3A28', style: 'slick', must: 1, tie: '#D8453B', pants: '#22283A' },
  FR1: { shirt: '#E07A3F', shirtS: '#B55B26', hair: '#C9862E', style: 'long', pants: '#333' },
  FR2: { shirt: '#2BA6A0', shirtS: '#1D7D78', hair: '#2B211C', style: 'tuft', pants: '#333' },
};
const PTS = { A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1, D: 2, G: 2, B: 3, C: 3, M: 3, P: 3, F: 4, H: 4, V: 4, W: 4, Y: 4, K: 5, J: 8, X: 8, Q: 10, Z: 10 };
function tile(c, x, y, s, ch, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,0.35)'; rr(c, -46, -40, 100, 100, 12); c.fill(); c.fillStyle = o.hl ? '#FFE7A8' : '#EAD7A8'; rr(c, -50, -50, 100, 100, 12); c.fill(); ink(c, 4); txt(c, ch, -4, 2, 64, { color: INK }); if (PTS[ch]) txt(c, String(PTS[ch]), 30, 30, 22, { font: BOLD, color: INK }); c.restore(); }
function aptRoom(c) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#6E5E48'], [1, '#463A2C']]); c.fillRect(0, 0, W, H); c.fillStyle = '#8A7A5E'; rr(c, 620, 260, 360, 520, 10); c.fill(); c.strokeStyle = '#3A2E22'; c.lineWidth = 18; rr(c, 620, 260, 360, 520, 10); c.stroke(); c.beginPath(); c.moveTo(800, 260); c.lineTo(800, 780); c.moveTo(620, 520); c.lineTo(980, 520); c.stroke();
  for (let i = 0; i < 5; i++) { c.fillStyle = '#5A6B7A'; c.fillRect(640 + i * 66, 640 - hsh(i) * 200, 50, 300); } c.fillStyle = '#5B3A22'; c.fillRect(-20, 1300, W + 40, 50); c.fillStyle = '#3D2616'; c.fillRect(-20, 1350, W + 40, 600); }
function boardroom(c) { c.fillStyle = '#3A3E48'; c.fillRect(0, 0, W, H); c.fillStyle = '#4A505C'; for (let i = 0; i < 6; i++) c.fillRect(i * 200 + 40, 200, 120, 800); c.fillStyle = '#5B3A22'; rr(c, 60, 1200, 960, 140, 20); c.fill(); ink(c, 6); c.fillStyle = '#3D2616'; c.fillRect(-20, 1340, W + 40, 600); }
function beach(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#8FD0F0'], [0.5, '#D7F0FA'], [1, '#F2D9A0']]); c.fillRect(0, 0, W, H); c.fillStyle = '#FFE28A'; ell(c, 820, 300, 110, 110); c.fill(); glow(c, 820, 300, 400, '255,230,150', 0.5);
  c.fillStyle = '#3FA0C8'; c.beginPath(); c.moveTo(0, 820); for (let x = 0; x <= W; x += 20) c.lineTo(x, 820 + Math.sin(x * 0.02 + T * 2) * 10); c.lineTo(W, 1000); c.lineTo(0, 1000); c.fill(); c.fillStyle = '#F2D9A0'; c.fillRect(0, 1000, W, 1000);
  c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(860, 1500); c.lineTo(860, 760); c.stroke(); [['#D8453B', 0], ['#F4EEDF', 1], ['#D8453B', 2], ['#F4EEDF', 3]].forEach(([col, i]) => { c.fillStyle = col; c.beginPath(); c.moveTo(860, 740); c.arc(860, 840, 300, Math.PI * (1.1 + i * 0.2), Math.PI * (1.3 + i * 0.2)); c.closePath(); c.fill(); }); }
function bigNYT(c, w, h, lt) { newspaper(c, w, h, 'The New York Times', { date: 'NEW YORK · 1933' }); }

SC.hook = (c, lt, s, T) => {   // işsiz mimar gazetenin ön sayfasına eğilmiş, harflere daire çiziyor
  const u = U(lt, s); c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(0.95, 1.3, ease(u)), 0, 120); c.save(); c.translate(540, 820); c.rotate(-0.04); c.translate(-400, -560); c.fillStyle = '#EDE4CE'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillRect(0, 0, 800, 1120); c.shadowColor = 'transparent'; bigNYT(c, 800, 1120, lt);
  for (let i = 0; i < 8; i++) { const p = seg(lt, 0.4 + i * 0.25, 0.6 + i * 0.25); if (p <= 0) continue; c.strokeStyle = '#D8453B'; c.lineWidth = 5; c.beginPath(); c.arc(80 + hsh(i) * 640, 220 + hsh(i * 3) * 700, 22, 0, 6.283 * p); c.stroke(); }
  c.restore(); c.restore();
  head(c, 170, 1700, 180, P8.BUT, { expr: 'focus', look: [0.7, -0.5], blink: blinkAt(T, 2) });
};
SC_CAPY.hook = 1480;
SC.count = (c, lt, s, T) => {   // harfler sayfadan kopup sayaca uçuyor
  const u = U(lt, s); c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const L = 'ETAOINSHRDLU'; for (let i = 0; i < 24; i++) { const p = ease(seg(lt, i * 0.06, i * 0.06 + 0.7)); tile(c, lerp(hsh(i) * W, 540, p), lerp(1500 + hsh(i * 3) * 300, 700, p), lerp(0.9, 0.3, p), L[i % 12], { rot: (1 - p) * (hsh(i) - 0.5) }); }
  const n = Math.floor(seg(lt, 0.2, s.d) * 1840); c.save(); c.translate(540, 700); c.fillStyle = '#1B1A1E'; rr(c, -260, -110, 520, 220, 20); c.fill(); ink(c, 6); txt(c, String(n).padStart(4, '0'), 0, 6, 130, { font: MONO, color: '#FFC53D' }); c.restore();
  man(c, 540, 1350, 0.8, P8.BUT, { T, expr: 'focus', arms: 'type', look: [0, -0.6] });
};
SC_CAPY.count = 1720;
SC.depr = (c, lt, s, T) => {   // 1930'lar Buhranı: boş cüzdan, iş yok
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.05, 1.2, ease(u)), 0, 40); aptRoom(c); c.filter = 'sepia(0.5)';
  man(c, 420, 950, 1.05, P8.BUT, { T, expr: lt > t2 ? 'sad' : 'worried', arms: lt > t2 ? 'hold' : 'down', look: [0, 0.4] }); c.filter = 'none'; c.restore();
  txt(c, "1930'LAR", 540, 340, 150 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(780, 1300); c.scale(q, q); c.fillStyle = '#5A3A22'; rr(c, -120, -70, 240, 140, 14); c.fill(); ink(c, 6); txt(c, '$0', 0, 4, 70, { color: '#F4EEDF' }); c.restore(); }
};
SC_CAPY.depr = 1660;
SC.idea = (c, lt, s, T) => {   // ampul yanar: harflerle oyun
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.fillStyle = '#1E2430'; c.fillRect(0, 0, W, H); const on = seg(lt, 0.2, 0.35);
  glow(c, 540, 420, 500, '255,230,150', 0.7 * on); c.fillStyle = on > 0.5 ? '#FFE28A' : '#888'; ell(c, 540, 400, 90, 100); c.fill(); ink(c, 6); c.fillStyle = '#777'; c.fillRect(505, 490, 70, 50); ink(c, 5);
  man(c, 540, 1050, 1.05, P8.BUT, { T, expr: on > 0.5 ? 'grin' : 'focus', arms: on > 0.5 ? 'up' : 'down', look: [0, -0.5] });
  if (lt > t2) 'OYUN'.split('').forEach((ch, i) => tile(c, 330 + i * 140, 1460, 1.1 * easeOutBack(seg(lt, t2 + i * 0.12, t2 + 0.3 + i * 0.12)), ch, { rot: (i - 1.5) * 0.06 }));
};
SC_CAPY.idea = 1700;
SC.tally = (c, lt, s, T) => {   // harf sıklığı çubukları: E en uzun, Z neredeyse yok
  const t2 = s.bt[1] ?? 1.5, t3 = s.bt[2] ?? 2.3; c.fillStyle = '#F4EEDF'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(46,74,107,0.15)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(0, i * 50); c.lineTo(W, i * 50); c.stroke(); }
  const L = [['E', 1], ['T', 0.74], ['A', 0.66], ['O', 0.62], ['N', 0.55], ['K', 0.07], ['Q', 0.02], ['Z', 0.015]];
  L.forEach(([ch, v], i) => { const y = 300 + i * 150, p = ease(seg(lt, 0.2 + i * 0.12, 0.8 + i * 0.12)), hl = (ch === 'E' && lt > t2) || (ch === 'Z' && lt > t3); tile(c, 130, y, 0.95, ch, { hl }); c.fillStyle = hl ? '#D8453B' : '#2E4A6B'; rr(c, 210, y - 34, Math.max(8, 760 * v * p), 68, 12); c.fill(); });
  if (lt > t2) txt(c, 'EN ÇOK', 760, 300, 50, { color: '#D8453B', scale: easeOutBack(seg(lt, t2, t2 + 0.3)) });
  if (lt > t3) txt(c, 'NEREDEYSE HİÇ', 640, 1350, 50, { color: '#D8453B', scale: easeOutBack(seg(lt, t3, t3 + 0.3)) });
};
SC_CAPY.tally = 1680;
SC.pitch = (c, lt, s, T) => {   // şirket masası: üç patron, üç RED damgası
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); boardroom(c);
  [[220, P8.EX1], [540, P8.EX2], [860, P8.EX3]].forEach(([x, P], i) => man(c, x, 950, 0.82, P, { T, expr: lt > t2 + i * 0.3 ? 'laugh' : 'smug', arms: lt > t2 + i * 0.3 ? 'laugh' : 'cross', look: [0, 0.3], seed: i }));
  'OYUN'.split('').forEach((ch, i) => tile(c, 390 + i * 100, 1260, 0.8, ch)); c.restore();
  for (let i = 0; i < 3; i++) { const t0 = t2 + 0.1 + i * 0.35, q = easeOutBack(seg(lt, t0, t0 + 0.2)); if (q <= 0) continue; c.save(); c.translate(220 + i * 320, 560); c.scale(q * 0.8, q * 0.8); c.rotate(-0.15 + i * 0.1); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -170, -70, 340, 140, 12); c.stroke(); txt(c, 'RED', 0, 6, 96, { color: '#D8453B' }); c.restore(); }
};
SC_CAPY.pitch = 1680;
SC.years = (c, lt, s, T) => {   // takvim yaprakları uçuşur; haklar başka birine geçer (sözleşme)
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.fillStyle = '#2A2F3A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const yr = Math.round(lerp(1933, 1948, ease(seg(lt, 0, t2 + 0.3)))); txt(c, String(yr), 540, 420, 190, { color: '#FFC53D', stroke: INK, sw: 20 });
  for (let i = 0; i < 10; i++) { const p = (lt * 1.4 + i * 0.1) % 1; c.save(); c.translate(200 + hsh(i) * 700 + p * 200, 600 + p * 900); c.rotate(p * 4 + i); c.fillStyle = '#F4EEDF'; rr(c, -50, -60, 100, 120, 8); c.fill(); ink(c, 3); c.restore(); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1150); c.scale(q, q); c.fillStyle = '#F4EEDF'; rr(c, -260, -170, 520, 340, 10); c.fill(); ink(c, 6); txt(c, 'HAKLAR', 0, -100, 56, { color: INK }); for (let i = 0; i < 4; i++) { c.fillStyle = '#9A8E7A'; c.fillRect(-200, -40 + i * 40, 400 - i * 60, 10); } c.strokeStyle = '#2E4A6B'; c.lineWidth = 6; c.beginPath(); for (let x = -180; x < 60; x += 10) c.lineTo(x, 130 + Math.sin(x * 0.15) * 14 * seg(lt, t2 + 0.3, t2 + 1)); c.stroke(); c.restore(); }
};
SC_CAPY.years = 1660;
SC.loss = (c, lt, s, T) => {   // satış grafiği düşük, kırmızı ok aşağı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.8; c.fillStyle = '#F4EEDF'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(140, 300); c.lineTo(140, 1200); c.lineTo(960, 1200); c.stroke();
  for (let i = 0; i < 6; i++) { const h = [60, 90, 70, 110, 80, 95][i] * seg(lt, 0.2 + i * 0.1, 0.5 + i * 0.1); c.fillStyle = '#C9B98F'; c.fillRect(190 + i * 125, 1200 - h, 90, h); ink(c, 4); }
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.3 + i * 0.1, 0.6 + i * 0.1)); if (p > 0) { c.save(); c.translate(230 + i * 125, 1080 - [60, 90, 70, 110, 80, 95][i]); c.scale(p * 0.5, p * 0.5); c.fillStyle = '#B08A50'; rr(c, -80, -50, 160, 100, 8); c.fill(); ink(c, 6); c.restore(); } }
  c.restore(); txt(c, 'BİRKAÇ BİN KUTU', 540, 300, 72, { color: INK, scale: easeOutBack(seg(lt, 0.2, 0.5)) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 760); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -230, -80, 460, 160, 14); c.stroke(); txt(c, 'ZARAR', 0, 6, 110, { color: '#D8453B' }); c.restore(); }
};
SC_CAPY.loss = 1640;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "OYUNU KİM KURTARDI?" + kapalı kartlar
  const t2 = s.bt[1] ?? 2; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'NE KURTARDI?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  'OYUN'.split('').forEach((ch, i) => tile(c, 330 + i * 140, 820, 1.1 * easeOutBack(seg(lt, 0.2 + i * 0.1, 0.5 + i * 0.1)), ch, { rot: Math.sin(T * 3 + i) * 0.05 }));
  for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, 0.7 + i * 0.12, 1.0 + i * 0.12)); if (p > 0) wcard(c, 300 + i * 240, 1230, 0.55 * p, '', { back: 1, rot: (i - 1) * 0.08 }); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.beach = (c, lt, s, T) => {   // 1952 yazı: Macy's patronu tatilde arkadaşlarıyla oynuyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1, t3 = s.bt[2] ?? 2.5; c.save(); cam(c, lt < t2 ? 1.0 : lerp(1.05, 1.2, seg(lt, t2, s.d)), 0, 80); beach(c, T);
  man(c, 330, 1180, 0.85, P8.BOSS, { T, expr: lt > t3 ? 'laugh' : 'smile', arms: lt > t3 ? 'laugh' : 'hold', look: [0.6, 0.4] }); man(c, 700, 1200, 0.8, P8.FR1, { T, expr: 'smile', arms: 'hold', look: [-0.6, 0.4], seed: 2 });
  c.fillStyle = '#C9A46A'; rr(c, 330, 1420, 380, 160, 10); c.fill(); ink(c, 5); 'KELİME'.split('').forEach((ch, i) => tile(c, 375 + i * 58, 1500, 0.5, ch)); c.restore();
  txt(c, '1952', 540, 330, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(330, 760); c.scale(q, q); pillT(c, 0, 0, "MACY'S PATRONU", '#D8453B', 46, '#fff'); c.restore(); }
};
SC_CAPY.beach = 1700;
SC.office = (c, lt, s, T) => {   // ofiste: "Bunu satıyor muyuz?" — çalışan başını sallar "hayır"
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8, t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); boardroom(c);
  man(c, 330, 960, 1.0, P8.BOSS2, { T, expr: lt > t3 ? 'shock' : 'focus', arms: 'point', look: [0.7, 0] }); man(c, 780, 980, 0.92, P8.EX2, { T, expr: lt > t3 ? 'worried' : 'neutral', arms: 'down', look: [-0.7, 0], tilt: lt > t3 ? Math.sin(T * 10) * 0.12 : 0, seed: 2 }); c.restore();
  if (lt > t2) bubble(c, 420, 500, 58, 'Bunu satıyor muyuz?', easeOutBack(seg(lt, t2, t2 + 0.3)) * (lt > t3 ? 0.85 : 1), { tail: -0.2 });
  if (lt > t3) bubble(c, 760, 680, 66, 'Hayır…', easeOutBack(seg(lt, t3, t3 + 0.3)), { tail: 0.2, bg: '#FFF3C4' });
};
SC_CAPY.office = 1660;
SC.order = (c, lt, s, T) => {   // dev sipariş: sipariş formu + "BÜYÜK SİPARİŞ" damgası
  const u = U(lt, s); c.fillStyle = '#2A2F3A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 0); c.save(); c.translate(540, 920); c.rotate(-0.03); c.fillStyle = '#F4EEDF'; rr(c, -340, -480, 680, 960, 8); c.fill(); ink(c, 5); txt(c, 'SİPARİŞ', 0, -400, 64, { color: INK });
  for (let i = 0; i < 6; i++) { c.fillStyle = '#9A8E7A'; c.fillRect(-280, -300 + i * 70, 560 * seg(lt, 0.1 + i * 0.06, 0.3 + i * 0.06), 10); }
  const q = easeOutBack(seg(lt, 0.45, 0.65)); if (q > 0) { c.save(); c.translate(0, 220); c.scale(q * 1.2, q * 1.2); c.rotate(-0.1); c.strokeStyle = '#2F8F6B'; c.lineWidth = 12; rr(c, -270, -80, 540, 160, 14); c.stroke(); txt(c, 'BÜYÜK SİPARİŞ', 0, 6, 70, { color: '#2F8F6B' }); c.restore(); }
  c.restore(); c.restore();
};
SC_CAPY.order = 1660;
SC.boom = (c, lt, s, T) => {   // kutular yağıyor, sayaç 4.000.000'a koşar
  const u = U(lt, s); c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#F7E6C4'], [1, '#E2C48A']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const p = (lt * 0.9 + hsh(i)) % 1.2, x = hsh(i * 3) * W, y = -200 + p * 2200; c.save(); c.translate(x, Math.min(y, 1500 + hsh(i) * 300)); c.rotate(hsh(i * 7) * 0.6 - 0.3); c.fillStyle = '#B08A50'; rr(c, -70, -45, 140, 90, 8); c.fill(); ink(c, 4); c.restore(); }
  const n = Math.floor(ease(seg(lt, 0.1, s.d * 0.8)) * 4000000); c.save(); c.translate(540, 560); c.fillStyle = '#1B1A1E'; rr(c, -440, -120, 880, 240, 24); c.fill(); ink(c, 6); txt(c, n.toLocaleString('tr-TR'), 0, 8, 120, { font: MONO, color: '#3DDC84' }); c.restore();
  txt(c, '1954', 540, 330, 90, { color: INK, alpha: seg(lt, 0.1, 0.4) });
};
SC_CAPY.boom = 1700;
SC.final = (c, lt, s, T) => {   // harfler dizilir: SCRABBLE; döngü flaşı
  const u = U(lt, s); c.fillStyle = '#1E3B2E'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 3; for (let i = 0; i < 15; i++) { c.beginPath(); c.moveTo(i * 76, 0); c.lineTo(i * 76, H); c.moveTo(0, i * 140); c.lineTo(W, i * 140); c.stroke(); }
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); 'SCRABBLE'.split('').forEach((ch, i) => { const p = easeOutBack(seg(lt, 0.1 + i * 0.1, 0.4 + i * 0.1)); if (p > 0) tile(c, 155 + i * 110, 860 - (1 - p) * 200, 1.0 * p, ch, { hl: 1, rot: Math.sin(T * 2 + i) * 0.03 }); }); c.restore();
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1500;
