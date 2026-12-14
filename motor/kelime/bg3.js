// ===== bg3.js: 4. parti mekânları (B60 Mayday, B61 Boykot, B62 Sendviç, B63 Silüet, B64 Nobel) =====
function biplane(c, x, y, s, T, o = {}) {   // kendi çizimimiz: çift kanatlı uçak (yan görünüş)
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.rot || 0);
  c.fillStyle = o.col || '#C8B07A'; c.beginPath(); c.moveTo(-170, -10); c.quadraticCurveTo(-60, -40, 120, -24); c.lineTo(150, 0); c.lineTo(120, 20); c.quadraticCurveTo(-60, 26, -170, 10); c.closePath(); c.fill(); ink(c, 4);
  c.fillStyle = o.col2 || '#A88A5A'; poly(c, [-170, -10, -200, -60, -150, -60, -130, -12]); c.fill(); ink(c, 3);
  c.fillStyle = o.wing || '#D8C89A'; rr(c, -90, -86, 190, 22, 10); c.fill(); ink(c, 4); rr(c, -100, 18, 200, 22, 10); c.fill(); ink(c, 4);
  c.strokeStyle = INK; c.lineWidth = 4; [-70, 70].forEach(k => { c.beginPath(); c.moveTo(k, -64); c.lineTo(k + 6, 18); c.stroke(); });
  c.fillStyle = '#2A2A2A'; ell(c, 30, 56, 20, 20); c.fill(); c.lineWidth = 4; c.beginPath(); c.moveTo(10, 26); c.lineTo(30, 56); c.lineTo(50, 22); c.stroke();
  c.fillStyle = '#5A4A3A'; ell(c, 152, 0, 10, 16); c.fill(); const p = T * 40; c.fillStyle = 'rgba(60,60,60,0.35)'; ell(c, 160, 0, 8, 60 * Math.abs(Math.cos(p))); c.fill();
  if (o.pilot) { c.fillStyle = '#5A3A22'; ell(c, -10, -34, 22, 20); c.fill(); ink(c, 3); c.fillStyle = '#9AD0E0'; ell(c, -2, -36, 10, 6); c.fill(); }
  c.restore(); }
function fogBands(c, T, y0, y1, a = 0.5, col = '230,232,236') { c.save(); for (let i = 0; i < 7; i++) { const y = y0 + (y1 - y0) * i / 6, x = ((T * (20 + i * 6) + i * 300) % (W + 800)) - 400; c.fillStyle = `rgba(${col},${a * (0.5 + 0.5 * hsh(i))})`; ell(c, x, y, 600, 70 + hsh(i * 3) * 60); c.fill(); ell(c, x - W - 200, y, 600, 70); c.fill(); } c.restore(); }
// ---------- 1920'ler havalimanı (B60) ----------
function bgAirfield(c, T, o = {}) {
  const fog = !!o.fog;
  c.drawImage(cached('airfield', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#9AB4CC'], [1, '#E2E6E0']]); g.fillRect(0, 0, W, H);
    ridge(g, 960, 40, 1.7, '#9AA89A', 30);
    // hangar (yay çatılı) + kule
    g.fillStyle = '#8A8E90'; g.beginPath(); g.moveTo(40, 1000); g.lineTo(40, 820); g.quadraticCurveTo(300, 660, 560, 820); g.lineTo(560, 1000); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; for (let k = 1; k < 9; k++) { g.beginPath(); g.moveTo(40 + k * 58, 1000); g.lineTo(40 + k * 58, 760 - Math.sin(k / 9 * Math.PI) * 40); g.stroke(); }
    g.fillStyle = '#2A2A2E'; g.fillRect(140, 870, 320, 130); g.fillStyle = '#F4EEDF'; g.fillRect(200, 800, 200, 34); g.fillStyle = INK; g.font = `26px ${BIG}`; g.textAlign = 'center'; g.fillText('HANGAR 2', 300, 826);
    g.fillStyle = '#E8E0D0'; g.fillRect(700, 700, 200, 300); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(700, 700, 200, 300); g.fillStyle = '#C8C0B0'; g.fillRect(680, 640, 240, 70); g.strokeRect(680, 640, 240, 70); g.fillStyle = '#5A7A9A'; for (let k = 0; k < 4; k++) g.fillRect(694 + k * 58, 652, 46, 44); g.fillStyle = '#3A3A40'; poly(g, [670, 640, 930, 640, 800, 590]); g.fill(); g.stroke();
    g.strokeStyle = '#3A3A3A'; g.lineWidth = 6; g.beginPath(); g.moveTo(800, 590); g.lineTo(800, 380); g.moveTo(770, 440); g.lineTo(830, 440); g.moveTo(780, 500); g.lineTo(820, 500); g.moveTo(800, 380); g.lineTo(560, 600); g.moveTo(800, 380); g.lineTo(1040, 600); g.stroke();
    for (let k = 0; k < 3; k++) { g.fillStyle = '#5A7A9A'; g.fillRect(730 + k * 50, 760, 30, 40); g.fillRect(730 + k * 50, 860, 30, 40); }
    // çim pist
    g.fillStyle = '#7A9A5A'; g.fillRect(0, 1000, W, H - 1000); g.fillStyle = 'rgba(255,255,255,0.12)'; for (let r = 0; r < 8; r++) { const y = 1000 + Math.pow(r / 8, 1.6) * 920; g.fillRect(0, y, W, 20 + r * 6); }
    g.fillStyle = '#D8CDB0'; poly(g, [480, 1000, 600, 1000, 820, H, 260, H]); g.fill();
  }), 0, 0);
  // rüzgâr tulumu
  c.fillStyle = '#3A3A3A'; c.fillRect(980, 760, 8, 260); c.save(); c.translate(988, 770); c.rotate(Math.sin(T * 2) * 0.12); c.fillStyle = '#E86A2A'; c.beginPath(); c.moveTo(0, -18); for (let i = 0; i <= 6; i++) c.lineTo(-i * 20, -18 + i * 3 + Math.sin(T * 6 - i) * 4); for (let i = 6; i >= 0; i--) c.lineTo(-i * 20, 18 - i * 3 + Math.sin(T * 6 - i) * 4); c.fill(); ink(c, 3); c.restore();
  if (!fog) { clouds(c, T, 160, 'rgba(255,255,255,0.75)', 3); biplane(c, ((T * 90) % (W + 600)) - 300, 360, 0.6, T, {}); }
  if (fog) { c.fillStyle = 'rgba(210,214,220,0.55)'; c.fillRect(0, 0, W, H); fogBands(c, T, 300, 1500, 0.6); }
  biplane(c, 380, 1250, 1.2, T * 0.2, { col: '#B8322A', col2: '#8E2620', wing: '#D8D0B8' });
}
// ---------- telsiz odası (B60) ----------
function bgRadioRoom(c, T, o = {}) {
  c.drawImage(cached('radioroom', W, H, g => {
    g.fillStyle = '#C8BCA0'; g.fillRect(0, 0, W, H); g.fillStyle = '#6A4A30'; g.fillRect(0, 900, W, 400); for (let k = 0; k < 6; k++) { g.strokeStyle = '#3A2414'; g.lineWidth = 5; g.strokeRect(30 + k * 180, 940, 140, 300); }
    // Avrupa haritası, Londra–Paris çizgisi
    g.fillStyle = '#E8DCB8'; g.fillRect(80, 180, 560, 440); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(80, 180, 560, 440); g.fillStyle = '#9AB8D8'; g.fillRect(90, 190, 540, 420);
    g.fillStyle = '#B8C89A'; g.beginPath(); g.moveTo(180, 220); g.quadraticCurveTo(260, 230, 250, 330); g.quadraticCurveTo(290, 400, 220, 420); g.quadraticCurveTo(170, 360, 190, 300); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(300, 610); g.lineTo(300, 470); g.quadraticCurveTo(340, 430, 420, 440); g.quadraticCurveTo(520, 400, 630, 420); g.lineTo(630, 610); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#D8453B'; ell(g, 240, 400, 10, 10); g.fill(); ell(g, 400, 500, 10, 10); g.fill(); g.strokeStyle = '#D8453B'; g.lineWidth = 5; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(240, 400); g.quadraticCurveTo(330, 430, 400, 500); g.stroke(); g.setLineDash([]);
    g.fillStyle = INK; g.font = `24px ${BIG}`; g.textAlign = 'left'; g.fillText('LONDRA', 140, 450); g.fillText('PARİS', 420, 530);
    // pencere: pist ve kule
    g.fillStyle = '#B8C8D8'; g.fillRect(720, 200, 300, 380); g.fillStyle = '#7A9A5A'; g.fillRect(720, 480, 300, 100); g.fillStyle = '#E8E0D0'; g.fillRect(900, 360, 60, 120); g.strokeStyle = '#3A2414'; g.lineWidth = 14; g.strokeRect(720, 200, 300, 380); g.beginPath(); g.moveTo(870, 200); g.lineTo(870, 580); g.stroke();
    // saat
    g.fillStyle = '#F4EEDF'; ell(g, 920, 700, 60, 60); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); for (let k = 0; k < 12; k++) { const a = k * 0.5236; g.beginPath(); g.moveTo(920 + Math.cos(a) * 46, 700 + Math.sin(a) * 46); g.lineTo(920 + Math.cos(a) * 54, 700 + Math.sin(a) * 54); g.stroke(); }
    // telsiz masası
    g.fillStyle = '#5A3A22'; g.fillRect(0, 1150, W, 50); g.fillStyle = '#3A2414'; g.fillRect(0, 1200, W, 120); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-4, 1150, W + 8, 50);
    [[200, 1.0], [880, 0.9]].forEach(([x, s]) => { g.fillStyle = '#2A2A2E'; rr(g, x - 150 * s, 1150 - 220 * s, 300 * s, 220 * s, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); for (let k = 0; k < 3; k++) { g.fillStyle = '#C8B88A'; ell(g, x - 90 * s + k * 90 * s, 1150 - 150 * s, 30 * s, 30 * s); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 90 * s + k * 90 * s, 1150 - 150 * s); g.lineTo(x - 90 * s + k * 90 * s + 18 * s, 1150 - 168 * s); g.stroke(); } g.fillStyle = '#E8D8A8'; g.fillRect(x - 120 * s, 1150 - 80 * s, 240 * s, 40 * s); });
    g.fillStyle = '#3A2A1E'; g.fillRect(0, 1320, W, H - 1320); for (let x = 0; x < W; x += 80) { g.fillStyle = hsh(x * 7) > 0.5 ? '#45331F' : '#3A2A1A'; poly(g, [x, 1320, x + 78, 1320, 540 + (x + 78 - 540) * 1.8, H, 540 + (x - 540) * 1.8, H]); g.fill(); }
  }), 0, 0);
  const a = T * 6.283 / 60; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(920, 700); c.lineTo(920 + Math.cos(a - 1.57) * 44, 700 + Math.sin(a - 1.57) * 44); c.stroke();
  [[200, 1], [880, 0.9]].forEach(([x, s], i) => { for (let k = 0; k < 4; k++) { const on = Math.sin(T * 5 + k * 2 + i) > 0.3; c.fillStyle = on ? '#FFD23A' : '#5A4A2A'; ell(c, x - 100 * s + k * 66 * s, 1150 - 196 * s, 9, 9); c.fill(); if (on) glow(c, x - 100 * s + k * 66 * s, 1150 - 196 * s, 30, '255,210,80', 0.5); } });
  hangLamp(c, 540, 120, T, '#2F4A3A'); motes(c, T, 20, '255,226,170', 0.3);
}
// ---------- İrlanda köyü (B61) ----------
function cottage(g, x, y, s, door = '#B8322A') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#E8E4D8'; g.fillRect(-120, -110, 240, 110); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-120, -110, 240, 110); g.fillStyle = '#B89A5A'; g.beginPath(); g.moveTo(-140, -100); g.quadraticCurveTo(-130, -190, 0, -200); g.quadraticCurveTo(130, -190, 140, -100); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = 'rgba(90,60,20,0.4)'; g.lineWidth = 2; for (let k = -6; k <= 6; k++) { g.beginPath(); g.moveTo(k * 20, -104); g.lineTo(k * 16, -190); g.stroke(); } g.fillStyle = door; g.fillRect(-20, -70, 40, 70); g.fillStyle = '#4A6A8A'; g.fillRect(-90, -80, 40, 36); g.fillRect(50, -80, 40, 36); g.fillStyle = '#8A8070'; g.fillRect(70, -230, 26, 60); g.restore(); }
function stoneWall(g, y, x0 = -20, x1 = W + 20, h = 50) { for (let x = x0; x < x1; x += 36) for (let r = 0; r < 2; r++) { g.fillStyle = hsh(x + r * 7) > 0.5 ? '#9A968A' : '#8A867A'; ell(g, x + (r ? 18 : 0), y - r * h / 2, 20, h / 4); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 2; g.stroke(); } }
function sheep(c, x, y, s, T, seed = 0) { const b = Math.sin(T * 2 + seed) * 2; c.save(); c.translate(x, y + b); c.scale(s, s); c.fillStyle = '#F4F0E6'; [[-20, 0], [0, -8], [20, 0], [0, 6]].forEach(([a, d]) => { ell(c, a, d, 26, 20); c.fill(); }); c.fillStyle = '#2A2A2A'; ell(c, 36, -6, 12, 14); c.fill(); c.fillRect(-20, 16, 6, 18); c.fillRect(14, 16, 6, 18); c.restore(); }
function bgIrish(c, T, o = {}) {
  const n = !!o.night;
  c.drawImage(cached('irish' + n, W, H, g => {
    g.fillStyle = n ? lin(g, 0, 0, 0, 1000, [[0, '#0E1428'], [1, '#2A3450']]) : lin(g, 0, 0, 0, 1000, [[0, '#9AAABA'], [1, '#D8DCD8']]); g.fillRect(0, 0, W, H);
    if (n) { g.fillStyle = '#F4EEDF'; ell(g, 820, 240, 46, 46); g.fill(); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(hsh(i) * W, hsh(i * 3) * 700, 2, 2); } }
    const hill = (y, col, seed, amp) => { g.fillStyle = col; g.beginPath(); g.moveTo(-20, H); for (let x = -20; x <= W + 40; x += 30) g.lineTo(x, y - Math.sin(x * 0.004 + seed) * amp - Math.sin(x * 0.011 + seed * 2) * amp * 0.4); g.lineTo(W + 40, H); g.fill(); };
    hill(820, n ? '#2A3A34' : '#7A9A7A', 1, 80); hill(900, n ? '#24342C' : '#5E8A5A', 3, 60);
    stoneWall(g, 900); for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(80,70,60,0.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(i * 300 + 60, 900); g.quadraticCurveTo(i * 300 + 160, 960, i * 300 + 120, 1040); g.stroke(); }
    cottage(g, 230, 1040, 1.0); cottage(g, 820, 1020, 0.85, '#2F6B5A'); cottage(g, 560, 960, 0.55, '#3A4A6B');
    hill(1060, n ? '#1E2E24' : '#4E7A48', 5, 30); g.fillStyle = n ? '#1A261E' : '#4A7444'; g.fillRect(0, 1200, W, H - 1200);
    g.fillStyle = n ? '#3A3428' : '#9A8A6A'; poly(g, [470, 1060, 610, 1060, 860, H, 220, H]); g.fill();
    stoneWall(g, 1320, -20, 300, 70); stoneWall(g, 1320, 780, W + 20, 70);
    if (n) { g.fillStyle = 'rgba(255,200,110,0.85)'; [[140, 960], [320, 960], [750, 950], [890, 950]].forEach(([x, y]) => g.fillRect(x, y, 36, 30)); }
  }), 0, 0);
  smoke(c, 313, 810, T, 5, n ? '120,120,140' : '220,220,220'); smoke(c, 891, 800, T + 1.3, 5, n ? '120,120,140' : '220,220,220');
  if (!n) { clouds(c, T, 120, 'rgba(240,240,244,0.8)', 4); birds(c, T, 3, 300); [[140, 1140], [960, 1160], [700, 1100]].forEach(([x, y], i) => sheep(c, x, y, 0.8, T, i)); }
  else { glow(c, 230, 980, 200, '255,180,90', 0.25); glow(c, 820, 970, 180, '255,180,90', 0.22); }
}
// ---------- köy sokağı / dükkân (B61 shop, post) ----------
function bgIrishStreet(c, T) {
  c.drawImage(cached('irishst', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 600, [[0, '#9AAABA'], [1, '#D8DCD8']]); g.fillRect(0, 0, W, H);
    const shop = (x, w, col, sign) => { g.fillStyle = col; g.fillRect(x, 260, w, 1000); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x, 260, w, 1000); g.fillStyle = '#3A3A40'; poly(g, [x - 10, 270, x + w + 10, 270, x + w - 20, 200, x + 20, 200]); g.fill(); g.stroke(); for (let k = 0; k < 2; k++) { g.fillStyle = '#4A6A8A'; g.fillRect(x + 30 + k * (w / 2), 330, w / 2 - 60, 160); g.strokeStyle = '#F4EEDF'; g.lineWidth = 8; g.strokeRect(x + 30 + k * (w / 2), 330, w / 2 - 60, 160); } g.fillStyle = '#2A2A2E'; g.fillRect(x + 20, 600, w - 40, 80); g.fillStyle = '#F2C14E'; g.font = `40px ${BIG}`; g.textAlign = 'center'; g.fillText(sign, x + w / 2, 655); g.fillStyle = '#B8D0E0'; g.fillRect(x + 30, 720, w * 0.55, 380); g.strokeStyle = '#2A2A2E'; g.lineWidth = 12; g.strokeRect(x + 30, 720, w * 0.55, 380); g.fillStyle = '#5A3A22'; g.fillRect(x + w * 0.65, 760, w * 0.28, 500); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x + w * 0.65, 760, w * 0.28, 500); };
    shop(-40, 420, '#2F6B5A', 'FIRIN'); shop(380, 360, '#B8322A', 'DÜKKÂN'); shop(740, 400, '#3A4A6B', 'POSTA');
    g.fillStyle = '#C8A06A'; for (let k = 0; k < 5; k++) { ell(g, 60 + k * 50, 1060, 30, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#8A867A'; g.fillRect(0, 1260, W, H - 1260); for (let r = 0; r < 16; r++) for (let k = 0; k < 12; k++) { g.fillStyle = hsh(r * 12 + k) > 0.5 ? '#8E8A7E' : '#7E7A6E'; ell(g, k * 96 + (r % 2) * 48, 1280 + r * 42, 44, 18); g.fill(); }
  }), 0, 0);
  clouds(c, T, 60, 'rgba(240,240,244,0.7)', 2);
}
// ---------- 18. yy Londra kart kulübü (B62) ----------
function chandelier(c, x, y, s, T) { c.strokeStyle = '#B8923A'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y); c.stroke(); c.fillStyle = '#C9A24A'; ell(c, x, y + 20 * s, 120 * s, 22 * s); c.fill(); ink(c, 3); for (let k = 0; k < 6; k++) { const xx = x - 100 * s + k * 40 * s; c.fillStyle = '#F4EEDF'; c.fillRect(xx - 6 * s, y - 20 * s, 12 * s, 34 * s); flame(c, xx, y - 24 * s, 0.4 * s, T, k); } glow(c, x, y, 360 * s, '255,210,130', 0.35); }
function bgClub(c, T, o = {}) {
  c.drawImage(cached('club', W, H, g => {
    g.fillStyle = '#2E4A3A'; g.fillRect(0, 0, W, H); for (let r = 0; r < 14; r++) for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(220,200,140,0.10)'; const x = k * 130 + (r % 2) * 65, y = r * 100; ell(g, x, y, 14, 22); g.fill(); }
    g.fillStyle = '#4A2A1A'; g.fillRect(0, 1000, W, 300); g.fillStyle = '#6A3E28'; g.fillRect(0, 990, W, 16); for (let k = 0; k < 6; k++) { g.strokeStyle = '#2A160E'; g.lineWidth = 5; g.strokeRect(30 + k * 180, 1040, 140, 220); }
    // portreler (kendi çizimimiz: peruklu soylular)
    [[200, 400, 1], [540, 360, 1.2], [880, 400, 1]].forEach(([x, y, s]) => { g.fillStyle = '#C9A24A'; g.fillRect(x - 110 * s, y - 150 * s, 220 * s, 300 * s); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 110 * s, y - 150 * s, 220 * s, 300 * s); g.fillStyle = '#3A2A20'; g.fillRect(x - 94 * s, y - 134 * s, 188 * s, 268 * s); g.fillStyle = '#E8E4DC'; [[-30, -40], [30, -40], [-36, 0], [36, 0]].forEach(([a, b]) => { ell(g, x + a * s, y + b * s, 24 * s, 30 * s); g.fill(); }); g.fillStyle = '#E8D8C8'; ell(g, x, y - 30 * s, 32 * s, 40 * s); g.fill(); g.fillStyle = '#5A1E2A'; g.beginPath(); g.moveTo(x - 70 * s, y + 134 * s); g.quadraticCurveTo(x, y + 10 * s, x + 70 * s, y + 134 * s); g.fill(); });
    // perdeli pencere (gece)
    g.fillStyle = '#141C34'; g.fillRect(-10, 640, 150, 300); g.fillStyle = '#6A1A1A'; g.fillRect(-10, 600, 170, 380); g.fillStyle = '#141C34'; g.fillRect(30, 660, 90, 280); g.fillStyle = '#6A1A1A'; g.fillRect(940, 600, 160, 380); g.fillStyle = '#141C34'; g.fillRect(970, 660, 90, 280);
    // zemin + yeşil çuha masa (ön)
    g.fillStyle = '#3A2214'; g.fillRect(0, 1300, W, H - 1300); for (let r = 0; r < 12; r++) { g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 1300 + r * 52); g.lineTo(W, 1300 + r * 52); g.stroke(); }
    if (o.table !== false) { g.fillStyle = '#5A3A22'; g.beginPath(); g.ellipse(540, 1560, 560, 180, 0, 0, 6.283); g.fill(); g.fillStyle = '#2F6B4A'; g.beginPath(); g.ellipse(540, 1540, 520, 150, 0, 0, 6.283); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); for (let k = 0; k < 7; k++) { g.save(); g.translate(300 + k * 80, 1520 + (k % 2) * 30); g.rotate((hsh(k) - 0.5) * 0.8); g.fillStyle = '#F6ECD6'; rr(g, -30, -44, 60, 88, 8); g.fill(); g.strokeStyle = '#C9A24A'; g.lineWidth = 3; g.stroke(); g.restore(); } g.fillStyle = '#C9A24A'; for (let k = 0; k < 12; k++) { ell(g, 720 + (k % 4) * 30, 1580 + Math.floor(k / 4) * 10, 18, 7); g.fill(); } }
  }), 0, 0);
  chandelier(c, 540, 160, 1.1, T); [[140, 640], [940, 640]].forEach(([x, y], i) => gasSconce(c, x === 140 ? 210 : 870, 820, T, i));
  motes(c, T, 25, '255,226,170', 0.35); smoke(c, 860, 1380, T, 4, '220,215,205');
}
// ---------- Versay benzeri yaldızlı salon (B63) ----------
function bgSalon(c, T, o = {}) {
  c.drawImage(cached('salon', W, H, g => {
    g.fillStyle = '#E8DCC8'; g.fillRect(0, 0, W, H); g.fillStyle = '#C9A24A'; g.fillRect(0, 0, W, 90); g.fillStyle = '#F4EEDF'; for (let k = 0; k < 12; k++) { ell(g, 45 + k * 90, 70, 28, 14); g.fill(); }
    // aynalı kemerli paneller
    for (let i = 0; i < 4; i++) { const x = 140 + i * 267; g.fillStyle = '#C9A24A'; g.beginPath(); g.moveTo(x - 100, 1000); g.lineTo(x - 100, 360); g.arc(x, 360, 100, Math.PI, 0); g.lineTo(x + 100, 1000); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = lin(g, x - 80, 300, x + 80, 980, [[0, '#DCE6EE'], [0.5, '#B8C8D8'], [1, '#E8EEF2']]); g.beginPath(); g.moveTo(x - 82, 984); g.lineTo(x - 82, 364); g.arc(x, 364, 82, Math.PI, 0); g.lineTo(x + 82, 984); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 50, 500); g.lineTo(x + 30, 380); g.moveTo(x - 50, 700); g.lineTo(x + 50, 560); g.stroke(); }
    g.fillStyle = '#F4EEDF'; g.fillRect(0, 1000, W, 300); g.fillStyle = '#C9A24A'; g.fillRect(0, 1000, W, 14); for (let k = 0; k < 6; k++) { g.strokeStyle = '#C9A24A'; g.lineWidth = 4; g.strokeRect(30 + k * 180, 1040, 140, 220); }
    // parke (balıksırtı)
    g.fillStyle = '#A8784A'; g.fillRect(0, 1300, W, H - 1300); for (let r = 0; r < 14; r++) for (let k = 0; k < 12; k++) { g.fillStyle = (r + k) % 2 ? '#B8885A' : '#9A6A3E'; g.save(); g.translate(k * 100 + (r % 2) * 50, 1310 + r * 46); g.rotate((r + k) % 2 ? 0.5 : -0.5); g.fillRect(-46, -10, 92, 20); g.restore(); }
    g.fillStyle = 'rgba(255,255,255,0.12)'; poly(g, [400, 1300, 680, 1300, 880, H, 200, H]); g.fill();
  }), 0, 0);
  chandelier(c, 300, 200, 1.0, T); chandelier(c, 780, 200, 1.0, T + 1); motes(c, T, 35, '255,236,190', 0.45);
}
// ---------- 18. yy Paris sokağı (B63 mock) ----------
function bgParisStreet(c, T) {
  c.drawImage(cached('paris18', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 700, [[0, '#C8B8D8'], [1, '#F0D8C0']]); g.fillRect(0, 0, W, H);
    const house = (x, w, h, col) => { g.fillStyle = col; g.fillRect(x, 1260 - h, w, h); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, 1260 - h, w, h); g.fillStyle = '#5A6A7A'; poly(g, [x - 10, 1260 - h, x + w + 10, 1260 - h, x + w - 30, 1260 - h - 90, x + 30, 1260 - h - 90]); g.fill(); g.stroke(); for (let r = 0; r < Math.floor((h - 300) / 130); r++) for (let k = 0; k < Math.floor(w / 90); k++) { g.fillStyle = '#3A4A5A'; g.fillRect(x + 22 + k * 90, 1260 - h + 40 + r * 130, 50, 80); g.fillStyle = '#5A3A22'; g.fillRect(x + 14 + k * 90, 1260 - h + 116 + r * 130, 66, 8); } g.fillStyle = '#6A4A30'; g.fillRect(x + 20, 1060, w - 40, 200); g.fillStyle = '#E8C88A'; g.fillRect(x + 34, 1080, w - 160, 140); };
    house(-30, 380, 900, '#E8D8B8'); house(350, 360, 1000, '#D8C8A8'); house(710, 400, 880, '#E8DCC0');
    g.fillStyle = '#3A3A3A'; [[150, 1000], [520, 980], [880, 1020]].forEach(([x, y]) => { g.fillRect(x, y, 6, 40); g.fillStyle = '#B8322A'; g.fillRect(x - 60, y + 40, 130, 50); g.fillStyle = '#3A3A3A'; });
    g.fillStyle = '#8A867A'; g.fillRect(0, 1260, W, H - 1260); for (let r = 0; r < 16; r++) for (let k = 0; k < 12; k++) { g.fillStyle = hsh(r * 12 + k) > 0.5 ? '#9A968A' : '#7E7A6E'; ell(g, k * 96 + (r % 2) * 48, 1280 + r * 42, 44, 18); g.fill(); }
  }), 0, 0);
  birds(c, T, 3, 150);
}
// ---------- maden tüneli (B64 dynamite) ----------
function bgMine(c, T) {
  c.drawImage(cached('mine', W, H, g => {
    g.fillStyle = '#2A1E16'; g.fillRect(0, 0, W, H); g.fillStyle = '#4A3A2A'; g.beginPath(); g.moveTo(140, H); g.lineTo(140, 500); g.quadraticCurveTo(540, 200, 940, 500); g.lineTo(940, H); g.closePath(); g.fill();
    g.fillStyle = '#120C08'; g.beginPath(); g.moveTo(400, 1200); g.lineTo(400, 760); g.quadraticCurveTo(540, 640, 680, 760); g.lineTo(680, 1200); g.closePath(); g.fill();
    for (let i = 0; i < 50; i++) { g.fillStyle = hsh(i) > 0.5 ? 'rgba(90,70,50,0.6)' : 'rgba(30,20,14,0.6)'; ell(g, 160 + hsh(i * 3) * 760, 300 + hsh(i * 5) * 1000, 30 + hsh(i) * 40, 20); g.fill(); }
    // ahşap destekler
    g.fillStyle = '#6A4A2A'; [[170, 230], [850, 230]].forEach(([x, w]) => { g.fillRect(x, 420, 60, 1500); }); g.fillRect(150, 420, 780, 60); g.fillStyle = '#5A3A1E'; g.fillRect(340, 700, 40, 600); g.fillRect(700, 700, 40, 600); g.fillRect(330, 690, 420, 36);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(150, 420, 780, 60);
    // raylar
    g.strokeStyle = '#8A8A8A'; g.lineWidth = 10; g.beginPath(); g.moveTo(470, 1200); g.lineTo(300, H); g.moveTo(610, 1200); g.lineTo(780, H); g.stroke(); g.strokeStyle = '#5A3A22'; g.lineWidth = 14; for (let r = 0; r < 10; r++) { const u = Math.pow(r / 10, 1.4), y = 1200 + u * 720, x0 = 470 - u * 170, x1 = 610 + u * 170; g.beginPath(); g.moveTo(x0 - 20, y); g.lineTo(x1 + 20, y); g.stroke(); }
    g.fillStyle = '#5A5A5A'; poly(g, [60, 1500, 330, 1500, 300, 1700, 90, 1700]); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#3A3A3A'; ell(g, 130, 1720, 30, 30); g.fill(); ell(g, 260, 1720, 30, 30); g.fill(); g.fillStyle = '#7A6A5A'; ell(g, 200, 1500, 120, 40); g.fill();
  }), 0, 0);
  [[260, 560], [820, 560]].forEach(([x, y], i) => { c.fillStyle = '#3A3A3A'; c.fillRect(x - 14, y, 28, 40); c.fillStyle = 'rgba(255,240,200,0.5)'; ell(c, x, y + 60, 22, 26); c.fill(); flame(c, x, y + 70, 0.4, T, i); glow(c, x, y + 60, 300, '255,180,90', 0.35); });
  motes(c, T, 30, '200,180,150', 0.3);
}
// ---------- savaş alanı (B64 war) ----------
function bgBattle(c, T) {
  c.drawImage(cached('battle', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1100, [[0, '#5A4A4A'], [1, '#B89A7A']]); g.fillRect(0, 0, W, H); glow(g, 540, 900, 500, '255,160,80', 0.4, 'source-over');
    ridge(g, 1000, 60, 2.2, '#4A4038', 30); g.fillStyle = '#5A4A3A'; g.fillRect(0, 1100, W, H - 1100);
    for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(30,24,20,0.6)'; ell(g, hsh(i) * W, 1150 + hsh(i * 3) * 700, 60 + hsh(i * 5) * 60, 18); g.fill(); }
    g.strokeStyle = '#3A3028'; g.lineWidth = 6; for (let k = 0; k < 12; k++) { const x = 40 + k * 90; g.beginPath(); g.moveTo(x, 1180); g.lineTo(x + 10, 1120); g.stroke(); } g.strokeStyle = '#2A2420'; g.lineWidth = 2; g.beginPath(); for (let x = 40; x < W; x += 10) g.lineTo(x, 1140 + Math.sin(x * 0.3) * 6); g.stroke();
    // top (kendi çizimimiz)
    g.save(); g.translate(780, 1460); g.fillStyle = '#3A3A3A'; g.rotate(-0.35); rr(g, -40, -36, 320, 72, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore(); g.fillStyle = '#5A3A22'; ell(g, 760, 1520, 80, 80); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); for (let k = 0; k < 8; k++) { const a = k * 0.785; g.beginPath(); g.moveTo(760, 1520); g.lineTo(760 + Math.cos(a) * 76, 1520 + Math.sin(a) * 76); g.stroke(); }
  }), 0, 0);
  for (let i = 0; i < 4; i++) { const p = ((T * 0.4 + i * 0.25) % 1); c.fillStyle = `rgba(60,50,45,${0.5 * (1 - p)})`; ell(c, 200 + i * 220, 1000 - p * 600, 80 + p * 200, 60 + p * 140); c.fill(); }
  const f = Math.max(0, Math.sin(T * 2.2)); if (f > 0.85) { glow(c, 1040, 1340, 300, '255,200,120', (f - 0.85) * 5); }
  motes(c, T, 30, '255,200,150', 0.4);
}
