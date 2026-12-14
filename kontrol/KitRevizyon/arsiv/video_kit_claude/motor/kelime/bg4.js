// ===== 5. parti (B65–69) mekânları: Prag atölyesi, tiyatro, Viktorya hayvanat bahçesi, liman (Londra/Ragusa), Pasifik atolü, açık havuz, Fransız meclisi =====
// ---------- yardımcılar ----------
function spire(g, x, y, s, col = '#3A3A4A') { g.fillStyle = col; g.fillRect(x - 30 * s, y - 160 * s, 60 * s, 160 * s); poly(g, [x - 36 * s, y - 160 * s, x + 36 * s, y - 160 * s, x, y - 320 * s]); g.fill(); g.fillRect(x - 3 * s, y - 360 * s, 6 * s, 44 * s); g.fillRect(x - 14 * s, y - 346 * s, 28 * s, 5 * s); }
function curtain(g, x, w, h, col = '#8E1E22', dark = '#5E1216', side = 1) { const n = 6; for (let i = 0; i < n; i++) { const xx = x + (w / n) * i; g.fillStyle = lin(g, xx, 0, xx + w / n, 0, [[0, dark], [0.5, col], [1, dark]]); g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + w / n, 0); g.quadraticCurveTo(xx + w / n + side * 10, h * 0.6, xx + w / n + side * 20 * (i / n), h); g.lineTo(xx + side * 20 * (i / n), h); g.closePath(); g.fill(); } }
function easel(g, x, y, s, art) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#6A4A2A'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-90, 260); g.lineTo(0, -220); g.lineTo(90, 260); g.moveTo(0, -220); g.lineTo(0, 280); g.stroke(); g.fillStyle = '#F4EEDF'; g.fillRect(-130, -170, 260, 220); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-130, -170, 260, 220); if (art) art(g); g.fillStyle = '#6A4A2A'; g.fillRect(-140, 50, 280, 16); g.restore(); }
function elephant(c, x, y, s, T, o = {}) {   // kendi çizimimiz: yan görünüş fil; o.lie: yere çökmüş, o.kids: sırtta çocuk sayısı, o.flip
  const lie = o.lie || 0, b = Math.sin(T * 1.6 + (o.seed || 0)) * 3; c.save(); c.translate(x, y + lie * 90); if (o.flip) c.scale(-s, s); else c.scale(s, s);
  const sk = o.col || '#8A8E96', sh = '#6E727A';
  c.fillStyle = sh; [[-150, 0], [-80, 0], [80, 0], [150, 0]].forEach(([lx], i) => { rr(c, lx - 34, 40 - lie * 40, 68, 190 - lie * 150, 22); c.fill(); ink(c, 5); });
  c.fillStyle = sk; ell(c, 0, -60 + b, 240, 170); c.fill(); ink(c, 6);
  [[-120, 0], [130, 0]].forEach(([lx]) => { rr(c, lx - 38, 40 - lie * 40, 76, 200 - lie * 150, 24); c.fill(); ink(c, 5); c.fillStyle = '#C8C0B0'; for (let k = 0; k < 3; k++) { ell(c, lx - 20 + k * 20, 238 - lie * 190, 10, 6); c.fill(); } c.fillStyle = sk; });
  c.save(); c.translate(220, -120 + b); c.fillStyle = sk; ell(c, 0, 0, 120, 120); c.fill(); ink(c, 6);
  c.beginPath(); c.moveTo(90, 30); c.quadraticCurveTo(180, 120, 140, 260 - lie * 80); c.quadraticCurveTo(130, 300 - lie * 80, 110, 280 - lie * 80); c.quadraticCurveTo(130, 150, 50, 80); c.closePath(); c.fill(); ink(c, 6);
  c.fillStyle = '#7A7E86'; ell(c, -60, 10, 90, 120, 0.1); c.fill(); ink(c, 5); c.fillStyle = '#C89A9A'; ell(c, -60, 10, 60, 90, 0.1); c.fill();
  c.fillStyle = '#F4EEDF'; c.beginPath(); c.moveTo(70, 70); c.quadraticCurveTo(110, 110, 150, 100); c.quadraticCurveTo(110, 90, 90, 60); c.fill(); ink(c, 3);
  c.fillStyle = INK; ell(c, 50, -20, 10, 13); c.fill(); if (o.sad) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(30, -50); c.lineTo(70, -40); c.stroke(); c.fillStyle = '#9AD0F0'; ell(c, 56, 10 + (T * 40 % 40), 6, 10); c.fill(); }
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-235, -60 + b); c.quadraticCurveTo(-270, 0, -255, 60); c.stroke();
  if (o.blanket) { c.fillStyle = '#B8322A'; rr(c, -120, -220 + b, 220, 120, 16); c.fill(); ink(c, 4); c.fillStyle = '#E2B93B'; c.fillRect(-120, -120 + b, 220, 14); }
  c.restore();
}
function galley(c, x, y, s, T, o = {}) {   // orta çağ yelkenlisi (kendi çizimimiz); o.flag: sarı karantina bayrağı
  const r = Math.sin(T * 1.4 + (o.seed || 0)) * 0.03; c.save(); c.translate(x, y + Math.sin(T * 1.8) * 6 * s); c.rotate(r); c.scale(s, s);
  c.fillStyle = '#6A4226'; c.beginPath(); c.moveTo(-260, -40); c.lineTo(260, -60); c.quadraticCurveTo(240, 60, 160, 80); c.lineTo(-180, 80); c.quadraticCurveTo(-250, 40, -260, -40); c.fill(); ink(c, 6);
  c.fillStyle = '#4A2E1A'; c.fillRect(-240, -20, 480, 14); c.fillStyle = '#8A5A34'; for (let k = 0; k < 7; k++) { ell(c, -180 + k * 60, 20, 12, 12); c.fill(); ink(c, 3); }
  c.strokeStyle = '#3A2414'; c.lineWidth = 12; c.beginPath(); c.moveTo(-40, -50); c.lineTo(-40, -440); c.moveTo(140, -55); c.lineTo(140, -330); c.stroke();
  c.fillStyle = o.sail || '#F2E6CC'; c.beginPath(); c.moveTo(-200, -400); c.quadraticCurveTo(-40, -350 + Math.sin(T * 2) * 10, 120, -400); c.lineTo(110, -120); c.quadraticCurveTo(-40, -80, -190, -120); c.closePath(); c.fill(); ink(c, 5);
  c.fillStyle = 'rgba(184,50,42,0.8)'; c.beginPath(); c.moveTo(-60, -380); c.lineTo(-20, -380); c.lineTo(-20, -100); c.lineTo(-60, -100); c.fill();
  c.fillStyle = o.sail || '#F2E6CC'; poly(c, [140, -320, 250, -110, 140, -100]); c.fill(); ink(c, 4);
  if (o.flag) { const w = Math.sin(T * 6) * 8; c.fillStyle = '#F2C14E'; c.beginPath(); c.moveTo(-40, -440); c.quadraticCurveTo(10, -450 + w, 60, -430); c.lineTo(60, -380); c.quadraticCurveTo(10, -390 + w, -40, -380); c.fill(); ink(c, 3); }
  c.restore();
}
function mushroom(c, x, y, s, p, T) {   // uzaktaki atom bulutu (p: büyüme 0..1)
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const h = 520 * p;
  glow(c, 0, -h * 0.5, 420 * p, '255,190,120', 0.5);
  c.fillStyle = 'rgba(240,220,200,0.92)'; rr(c, -50 * p - 10, -h, 100 * p + 20, h, 40); c.fill();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + T * 0.3; c.fillStyle = i % 2 ? 'rgba(250,236,220,0.95)' : 'rgba(225,200,180,0.95)'; ell(c, Math.cos(a) * 150 * p, -h - 40 * p + Math.sin(a) * 60 * p, 120 * p, 90 * p); c.fill(); }
  c.fillStyle = 'rgba(255,170,90,0.5)'; ell(c, 0, -h - 10 * p, 180 * p, 60 * p); c.fill();
  c.fillStyle = 'rgba(235,215,195,0.7)'; ell(c, 0, -h * 0.45, 140 * p, 34 * p); c.fill(); c.restore();
}

// ---------- Prag çatı katı atölyesi (B65): ressam ağabeyin tuvalleri, çatı penceresinden kuleler ----------
function bgStudio(c, T, o = {}) {
  c.drawImage(cached('studio', W, H, g => {
    g.fillStyle = '#5A4636'; g.fillRect(0, 0, W, H);
    // eğik çatı + kirişler
    g.fillStyle = '#4A382A'; poly(g, [0, 0, W, 0, W, 260, 0, 520]); g.fill(); g.strokeStyle = '#2E2218'; g.lineWidth = 22; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(k * 220 - 40, 0); g.lineTo(k * 220 - 40, 540 - k * 44); g.stroke(); }
    // büyük pencere: Prag çatıları + kuleler, gün batımı
    g.save(); g.beginPath(); g.rect(560, 300, 420, 560); g.clip(); g.fillStyle = lin(g, 0, 300, 0, 860, [[0, '#E8A070'], [0.6, '#F4D2A0'], [1, '#F0E0C0']]); g.fillRect(560, 300, 420, 560);
    spire(g, 640, 860, 1.3, '#5A4A5A'); spire(g, 760, 860, 0.9, '#6A5A6A'); spire(g, 900, 860, 1.6, '#4A3A4A'); g.fillStyle = '#B85A3A'; for (let k = 0; k < 8; k++) { poly(g, [560 + k * 60, 860, 590 + k * 60, 760 - hsh(k) * 50, 620 + k * 60, 860]); g.fill(); } g.restore();
    g.strokeStyle = '#2E2218'; g.lineWidth = 18; g.strokeRect(560, 300, 420, 560); g.lineWidth = 10; g.beginPath(); g.moveTo(770, 300); g.lineTo(770, 860); g.moveTo(560, 580); g.lineTo(980, 580); g.stroke();
    // duvardaki tuvaller
    [[90, 620, 200, 260, '#3A6A8A'], [120, 920, 150, 120, '#B8783A'], [330, 700, 160, 200, '#6A8A4A']].forEach(([x, y, w, h, col], i) => { g.fillStyle = '#C9A24A'; g.fillRect(x - 10, y - 10, w + 20, h + 20); g.fillStyle = col; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,240,200,0.5)'; ell(g, x + w * 0.6, y + h * 0.35, w * 0.18, h * 0.12); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; poly(g, [x, y + h, x + w * 0.4, y + h * 0.5, x + w, y + h]); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 10, y - 10, w + 20, h + 20); });
    // döşeme tahtaları
    g.fillStyle = '#6A4A30'; g.fillRect(0, 1240, W, H - 1240); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(540 + (k - 7) * 30, 1240); g.lineTo(540 + (k - 7) * 180, H); g.stroke(); }
    // boya lekeleri
    for (let i = 0; i < 18; i++) { g.fillStyle = ['#B8322A', '#3A6A8A', '#E2B93B', '#6A8A4A'][i % 4]; ell(g, hsh(i) * W, 1300 + hsh(i * 3) * 600, 8 + hsh(i * 5) * 16, 5 + hsh(i) * 8); g.fill(); }
    easel(g, 860, 1120, 1.1, gg => { gg.fillStyle = '#9AB0C0'; gg.fillRect(-120, -160, 240, 200); gg.fillStyle = '#5A6A7A'; for (let k = 0; k < 3; k++) { rr(gg, -90 + k * 65, -110, 44, 120, 8); gg.fill(); ell(gg, -68 + k * 65, -120, 18, 18); gg.fill(); } });
    // kitap/yazı masası (Karel'in) sol altta
    g.fillStyle = '#4A2E1E'; g.fillRect(40, 1180, 380, 30); g.fillRect(60, 1210, 24, 160); g.fillRect(380, 1210, 24, 160); g.fillStyle = '#F4EEDF'; for (let k = 0; k < 4; k++) { g.save(); g.translate(140 + k * 60, 1170); g.rotate((hsh(k) - 0.5) * 0.4); g.fillRect(-40, -8, 80, 10); g.restore(); } g.fillStyle = '#2A2A2A'; rr(g, 260, 1110, 120, 70, 10); g.fill();
  }), 0, 0);
  shaft(c, 900, 300, 500, 1500, 140, 420, '255,200,140', o.dim ? 0.08 : 0.18); motes(c, T, 40, '255,220,170', 0.5); flame(c, 110, 1150, 0.6, T);
}
// ---------- tiyatro sahnesi (B65 reveal/final): kırmızı perde, ışıklar, seyirci başları ----------
function bgTheatre(c, T, o = {}) {
  c.drawImage(cached('theatre', W, H, g => {
    g.fillStyle = '#1A1014'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2E1E24'; g.fillRect(100, 260, 880, 900); g.fillStyle = lin(g, 0, 260, 0, 1160, [[0, '#3A2A3A'], [1, '#5A3A3A']]); g.fillRect(140, 300, 800, 860);
    // fon: fabrika dekoru (R.U.R. fabrikası)
    g.fillStyle = '#4A3A3A'; [[200, 520], [420, 460], [640, 560]].forEach(([x, y]) => { g.fillRect(x, y, 160, 600); g.fillRect(x + 50, y - 160, 40, 160); }); g.fillStyle = 'rgba(255,200,120,0.5)'; for (let k = 0; k < 9; k++) g.fillRect(230 + (k % 3) * 220, 640 + Math.floor(k / 3) * 120, 40, 50);
    g.fillStyle = '#6A4226'; g.fillRect(100, 1160, 880, 60); g.fillStyle = '#4A2E1A'; g.fillRect(60, 1220, 960, 40);
    curtain(g, 0, 300, 1300, '#9E1E26', '#5E1216', 1); g.save(); g.translate(W, 0); g.scale(-1, 1); curtain(g, 0, 300, 1300, '#9E1E26', '#5E1216', 1); g.restore();
    g.fillStyle = '#9E1E26'; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(k * 120, 0); g.quadraticCurveTo(k * 120 + 60, 260, k * 120 + 120, 0); g.fill(); } g.fillStyle = '#C9A24A'; g.fillRect(0, 0, W, 40); for (let k = 0; k < 9; k++) { ell(g, k * 120 + 60, 230, 10, 14); g.fill(); }
    // seyirci başları
    for (let r = 0; r < 4; r++) for (let k = 0; k < 9 + r; k++) { const x = k * (W / (8 + r)) + (r % 2) * 30, y = 1420 + r * 140; g.fillStyle = '#0E0A0C'; ell(g, x, y, 54 + r * 6, 60 + r * 6); g.fill(); g.fillRect(x - 70 - r * 6, y + 40, 140 + r * 12, 120); }
  }), 0, 0);
  if (!o.dark) { shaft(c, 260, -100, 480, 1160, 60, 300, '255,236,190', 0.22); shaft(c, 820, -100, 600, 1160, 60, 300, '255,236,190', 0.22); glow(c, 540, 1180, 500, '255,200,120', 0.25); }
  for (let k = 0; k < 8; k++) { glow(c, 160 + k * 110, 1170, 40, '255,220,140', 0.7); }
  motes(c, T, 30, '255,230,190', 0.4, 140, 300, 800, 860);
}
// ---------- Viktorya dönemi hayvanat bahçesi (B66) ----------
function bgZoo(c, T, o = {}) {
  c.drawImage(cached('zoo', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#9AB4C8'], [1, '#E4E0D0']]); g.fillRect(0, 0, W, H);
    // ağaçlar
    for (let i = 0; i < 9; i++) { const x = i * 130 + 20, y = 760 + hsh(i) * 60; g.fillStyle = '#4A3A2A'; g.fillRect(x - 10, y, 20, 200); g.fillStyle = i % 2 ? '#5E7A4A' : '#4E6A3E'; ell(g, x, y - 20, 110, 130); g.fill(); ell(g, x + 50, y + 30, 70, 80); g.fill(); }
    // fil evi: kubbeli bina
    g.fillStyle = '#C8B89A'; g.fillRect(260, 640, 560, 380); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(260, 640, 560, 380); g.fillStyle = '#8A9AA0'; g.beginPath(); g.arc(540, 640, 200, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = '#C9A24A'; g.fillRect(534, 380, 12, 60); ell(g, 540, 380, 16, 16); g.fill();
    g.fillStyle = '#3A2A20'; g.beginPath(); g.moveTo(440, 1020); g.lineTo(440, 820); g.arc(540, 820, 100, Math.PI, 0); g.lineTo(640, 1020); g.fill(); g.stroke();
    g.fillStyle = '#F4EEDF'; rr(g, 380, 680, 320, 70, 10); g.fill(); g.stroke(); g.fillStyle = INK; g.font = `44px ${BIG}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FİL EVİ', 540, 716);
    for (let k = 0; k < 4; k++) { g.fillStyle = '#6A8AA0'; g.fillRect(290 + k * 140 - (k > 1 ? -60 : 0), 780, 40, 80); }
    // yol + çim
    g.fillStyle = '#6E8A52'; g.fillRect(0, 1020, W, H - 1020); g.fillStyle = '#C8B48A'; poly(g, [440, 1020, 640, 1020, 960, H, 120, H]); g.fill();
    // demir çit
    g.strokeStyle = '#1E1E22'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 1140); g.lineTo(W, 1140); g.moveTo(0, 1240); g.lineTo(W, 1240); g.stroke(); for (let x = 10; x < W; x += 34) { if (x > 380 && x < 700) continue; g.beginPath(); g.moveTo(x, 1260); g.lineTo(x, 1100); g.stroke(); g.fillStyle = '#1E1E22'; poly(g, [x - 8, 1104, x + 8, 1104, x, 1084]); g.fill(); }
    // gaz lambaları
    [[150, 1250], [930, 1250]].forEach(([x, y]) => { g.fillStyle = '#1E1E22'; g.fillRect(x - 6, y - 360, 12, 360); rr(g, x - 26, y - 420, 52, 64, 8); g.fill(); g.fillStyle = 'rgba(255,220,150,0.8)'; g.fillRect(x - 18, y - 410, 36, 44); });
  }), 0, 0);
  clouds(c, T, 120, 'rgba(255,255,255,0.8)', 4); birds(c, T, 4, 260);
}
// ---------- liman: o.era 'med' (Ragusa, sur + kuleler) | 'vic' (Londra rıhtımı, vinç) ; o.night, o.plague (sis + sarı bayrak) ----------
function bgHarbor(c, T, o = {}) {
  const med = o.era !== 'vic', n = !!o.night;
  c.drawImage(cached('harbor' + med + n + !!o.plague, W, H, g => {
    g.fillStyle = n ? lin(g, 0, 0, 0, 900, [[0, '#0E1428'], [1, '#3A3A50']]) : o.plague ? lin(g, 0, 0, 0, 900, [[0, '#8A8A78'], [1, '#C8C0A0']]) : med ? lin(g, 0, 0, 0, 900, [[0, '#6AA6D0'], [1, '#F0E0C0']]) : lin(g, 0, 0, 0, 900, [[0, '#8A98A8'], [1, '#D8D4C8']]); g.fillRect(0, 0, W, H);
    if (med) {
      g.fillStyle = n ? '#2A2A34' : '#A8968A'; g.beginPath(); g.moveTo(0, 900); for (let x = 0; x <= W; x += 40) g.lineTo(x, 560 - Math.sin(x * 0.006) * 120); g.lineTo(W, 900); g.fill();
      // şehir: kırmızı çatılar + kuleler + sur
      for (let i = 0; i < 16; i++) { const x = 20 + i * 66, h = 120 + hsh(i) * 140, y = 860; g.fillStyle = n ? '#4A4A5A' : '#E8DCC0'; g.fillRect(x, y - h, 60, h); g.fillStyle = n ? '#3A2A2A' : '#C8582E'; poly(g, [x - 6, y - h, x + 66, y - h, x + 30, y - h - 40]); g.fill(); if (n) { g.fillStyle = 'rgba(255,200,110,0.8)'; g.fillRect(x + 20, y - h + 30, 14, 18); } }
      g.fillStyle = n ? '#3A3A44' : '#D8C8A8'; g.fillRect(0, 860, W, 90); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; for (let x = 0; x < W; x += 40) { g.strokeRect(x, 860, 40, 30); g.strokeRect(x + 20, 890, 40, 30); } for (let x = 0; x < W; x += 50) { g.fillStyle = n ? '#3A3A44' : '#D8C8A8'; g.fillRect(x, 840, 30, 22); }
      [[120, 980], [960, 980]].forEach(([x, y]) => { g.fillStyle = n ? '#34343E' : '#CDBB98'; g.fillRect(x - 70, y - 330, 140, 330); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 70, y - 330, 140, 330); for (let k = 0; k < 4; k++) g.fillRect(x - 70 + k * 40, y - 360, 24, 30); g.fillStyle = '#1A1A1A'; rr(g, x - 14, y - 260, 28, 50, 14); g.fill(); });
    } else {
      g.fillStyle = '#6A6A72'; for (let i = 0; i < 12; i++) { const x = i * 95, h = 160 + hsh(i) * 200; g.fillRect(x, 860 - h, 90, h); g.fillRect(x + 20, 860 - h - 60, 14, 60); }
      g.strokeStyle = '#2A2A2E'; g.lineWidth = 12; g.beginPath(); g.moveTo(860, 960); g.lineTo(860, 420); g.lineTo(560, 480); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(600, 472); g.lineTo(600, 700); g.stroke();
    }
    // su
    g.fillStyle = n ? '#1A2438' : o.plague ? '#5A6A6A' : '#3A74A8'; g.fillRect(0, 960, W, 500);
    // rıhtım taşı
    g.fillStyle = n ? '#3A3A40' : '#9A8A72'; g.fillRect(0, 1460, W, H - 1460); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; for (let r = 0; r < 10; r++) for (let k = 0; k < 9; k++) g.strokeRect(k * 130 + (r % 2) * 65 - 30, 1460 + r * 48, 130, 48);
    g.fillStyle = n ? '#2A2A30' : '#6A5A46'; g.fillRect(0, 1450, W, 22);
    [[90, 1440], [990, 1440]].forEach(([x, y]) => { g.fillStyle = '#3A3A3A'; rr(g, x - 26, y - 60, 52, 70, 14); g.fill(); g.strokeStyle = '#8A7A5A'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y - 40); g.quadraticCurveTo(x + 200, y + 20, x + 320 * (x < 540 ? 1 : -1), y - 60); g.stroke(); });
    // fıçılar + balyalar
    [[170, 1560], [250, 1600], [880, 1580]].forEach(([x, y], i) => { g.fillStyle = '#8A5A34'; rr(g, x - 50, y - 70, 100, 140, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.strokeStyle = '#3A3A3A'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 50, y - 30); g.lineTo(x + 50, y - 30); g.moveTo(x - 50, y + 30); g.lineTo(x + 50, y + 30); g.stroke(); });
    g.fillStyle = '#C8B48A'; rr(g, 760, 1630, 200, 120, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.beginPath(); g.moveTo(760, 1690); g.lineTo(960, 1690); g.stroke();
  }), 0, 0);
  // hareketli su ışıltısı
  c.save(); c.beginPath(); c.rect(0, 960, W, 500); c.clip(); for (let k = 0; k < 4; k++) { const y0 = 990 + k * 110; c.strokeStyle = n ? 'rgba(200,210,255,0.25)' : 'rgba(255,255,255,0.35)'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= W; x += 20) { const y = y0 + Math.sin(x * 0.02 + T * (1.4 + k * 0.3) + k) * 8; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore();
  if (o.plague) fogBands(c, T, 700, 1500, 0.35, '200,200,170');
  if (!n && !o.plague) { clouds(c, T, 140, 'rgba(255,255,255,0.75)', 3); birds(c, T, 4, 300); }
  if (n) { glow(c, 120, 720, 120, '255,180,90', 0.3); glow(c, 960, 720, 120, '255,180,90', 0.3); }
}
// ---------- Pasifik atolü (B67): turkuaz lagün, palmiyeler; o.boom: atom bulutu ilerlemesi ----------
function bgAtoll(c, T, o = {}) {
  c.drawImage(cached('atoll', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#2E7EC0'], [1, '#BFE6F4']]); g.fillRect(0, 0, W, H);
    g.fillStyle = '#1E6EA8'; g.fillRect(0, 860, W, 260); g.fillStyle = '#3ABCC8'; ell(g, 540, 1000, 520, 80); g.fill(); g.fillStyle = '#F0E0B0'; ell(g, 540, 1000, 440, 50); g.fill(); g.fillStyle = '#5AD0D8'; ell(g, 540, 1000, 340, 30); g.fill();
    g.fillStyle = '#E8D8A8'; g.fillRect(0, 1120, W, H - 1120); g.fillStyle = '#48C8D0'; g.beginPath(); g.moveTo(0, 1120); for (let x = 0; x <= W; x += 30) g.lineTo(x, 1180 + Math.sin(x * 0.01) * 30); g.lineTo(W, 1120); g.fill();
    for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(200,180,130,0.6)'; ell(g, hsh(i) * W, 1300 + hsh(i * 3) * 600, 14, 5); g.fill(); }
    g.fillStyle = '#F4EEDF'; [[220, 1500], [760, 1620]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; g.lineTo(Math.cos(a) * 24, Math.sin(a) * 24); g.lineTo(Math.cos(a + 0.628) * 10, Math.sin(a + 0.628) * 10); } g.fill(); g.restore(); });
  }), 0, 0);
  if (o.boom) mushroom(c, 540, 990, 0.9, o.boom, T);
  palmTree(c, 120, 1400, 1.3, T); palmTree(c, 980, 1380, 1.1, T + 1); palmTree(c, 860, 1080, 0.5, T + 2);
  clouds(c, T, 160, 'rgba(255,255,255,0.85)', 3); birds(c, T, 3, 360);
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 24; i++) { const x = (hsh(i) * W + T * 20) % W, y = 880 + hsh(i * 3) * 220; c.fillStyle = `rgba(255,255,255,${0.3 * Math.abs(Math.sin(T * 2 + i))})`; c.fillRect(x, y, 22, 3); } c.restore();
}
// ---------- açık hava havuzu, 1946 Paris (B67 tanıtım) ----------
function bgPool(c, T, o = {}) {
  c.drawImage(cached('pool', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 600, [[0, '#7AB8E0'], [1, '#E0F0F4']]); g.fillRect(0, 0, W, H);
    // art deco kabinler (iki kat)
    g.fillStyle = '#F2E6CC'; g.fillRect(0, 380, W, 560); g.fillStyle = '#E2B93B'; g.fillRect(0, 380, W, 26); g.fillRect(0, 650, W, 18);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) { const x = 30 + k * 116, y = 430 + r * 260; g.fillStyle = r ? '#2E8AB8' : '#E8A030'; rr(g, x, y, 90, 190, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#F4EEDF'; ell(g, x + 45, y + 40, 16, 16); g.fill(); }
    g.strokeStyle = '#2A2A2E'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 650); g.lineTo(W, 650); g.stroke(); for (let x = 20; x < W; x += 30) { g.beginPath(); g.moveTo(x, 650); g.lineTo(x, 610); g.stroke(); }
    // havuz kenarı + su
    g.fillStyle = '#F4EEDF'; g.fillRect(0, 940, W, 120); g.strokeStyle = 'rgba(0,0,0,0.15)'; for (let x = 0; x < W; x += 60) g.strokeRect(x, 940, 60, 60), g.strokeRect(x + 30, 1000, 60, 60);
    g.fillStyle = lin(g, 0, 1060, 0, H, [[0, '#3AB0D8'], [1, '#1E7AA8']]); g.fillRect(0, 1060, W, H - 1060); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(k * 220 + 60, 1060); g.lineTo(k * 260 - 100, H); g.stroke(); }
    g.fillStyle = '#E2B93B'; for (let x = 20; x < W; x += 40) { ell(g, x, 1240, 12, 8); g.fill(); }
  }), 0, 0);
  // kalabalık başları (kenarda) + flaşlar
  for (let k = 0; k < 11; k++) { const x = k * 100 + 20, y = 990 + (k % 2) * 20; c.fillStyle = ['#2A2420', '#6A4A2A', '#3A3A40'][k % 3]; ell(c, x, y - 40, 40, 44); c.fill(); c.fillRect(x - 50, y, 100, 80); if ((T * 1.7 + hsh(k) * 7) % 3 < 0.12) glow(c, x + 20, y - 70, 160, '255,255,240', 0.9); }
  c.save(); c.beginPath(); c.rect(0, 1060, W, H - 1060); c.clip(); for (let i = 0; i < 18; i++) { const x = (hsh(i) * W + Math.sin(T + i) * 30), y = 1100 + hsh(i * 7) * 800; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 60, 10, 0, 0, Math.PI); c.stroke(); } c.restore();
  clouds(c, T, 120, 'rgba(255,255,255,0.8)', 3);
}
// ---------- Fransız meclisi, 1789 (B69): yarım daire sıralar, kürsü, üç renk ----------
function bgAssembly(c, T, o = {}) {
  c.drawImage(cached('assembly', W, H, g => {
    g.fillStyle = '#D8C8A8'; g.fillRect(0, 0, W, H);
    // sütunlu duvar + kemerli pencereler
    for (let k = 0; k < 6; k++) { const x = 90 + k * 180; g.fillStyle = '#EDE2C8'; g.fillRect(x - 30, 120, 60, 760); g.fillStyle = '#C9B48A'; g.fillRect(x - 40, 110, 80, 26); g.fillRect(x - 40, 860, 80, 26); g.strokeStyle = 'rgba(0,0,0,0.2)'; g.lineWidth = 3; for (let f = -2; f <= 2; f++) { g.beginPath(); g.moveTo(x + f * 10, 140); g.lineTo(x + f * 10, 860); g.stroke(); } }
    for (let k = 0; k < 5; k++) { const x = 180 + k * 180; g.fillStyle = lin(g, 0, 240, 0, 700, [[0, '#B8D0E0'], [1, '#E8EEF0']]); g.beginPath(); g.moveTo(x - 60, 700); g.lineTo(x - 60, 300); g.arc(x, 300, 60, Math.PI, 0); g.lineTo(x + 60, 700); g.fill(); g.strokeStyle = '#8A7A5A'; g.lineWidth = 6; g.stroke(); g.beginPath(); g.moveTo(x, 240); g.lineTo(x, 700); g.moveTo(x - 60, 480); g.lineTo(x + 60, 480); g.stroke(); }
    // üç renkli bayraklar
    [[160, 150], [920, 150]].forEach(([x, y]) => { ['#2E4A8A', '#F4EEDF', '#B8322A'].forEach((col, i) => { g.fillStyle = col; g.fillRect(x - 60 + i * 40, y, 40, 300); }); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 60, y, 120, 300); });
    // kürsü
    g.fillStyle = '#6A3A22'; g.fillRect(380, 760, 320, 260); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(380, 760, 320, 260); g.fillStyle = '#8A5A34'; g.fillRect(400, 780, 280, 50); g.fillStyle = '#2E4A3A'; g.fillRect(340, 1000, 400, 40);
    // yarım daire sıralar (kademeli)
    g.fillStyle = '#4A2E1E'; g.fillRect(0, 1060, W, H - 1060); g.save(); g.beginPath(); g.rect(0, 1060, W, H); g.clip(); for (let r = 0; r < 6; r++) { const R = 700 + r * 170; g.strokeStyle = r % 2 ? '#8A5530' : '#6E4024'; g.lineWidth = 120; g.beginPath(); g.arc(540, 520, R, 0.35, Math.PI - 0.35); g.stroke(); g.strokeStyle = '#3A2214'; g.lineWidth = 8; g.beginPath(); g.arc(540, 520, R - 60, 0.35, Math.PI - 0.35); g.stroke(); } g.restore();
    g.fillStyle = '#5A3A22'; g.fillRect(0, 1060, W, 40);
  }), 0, 0);
  shaft(c, 180, 240, 400, 1400, 60, 260, '255,240,210', 0.14); shaft(c, 900, 240, 700, 1400, 60, 260, '255,240,210', 0.14); motes(c, T, 30, '255,240,210', 0.4);
}
// meclis sıralarındaki kalabalık (öndeki sıralar): o.laugh 0..1 → zıplayan başlar
function assemblyCrowd(c, T, o = {}) {
  const L = o.laugh || 0; for (let r = 0; r < 3; r++) for (let k = 0; k < 8 + r; k++) { const x = k * (W / (7 + r)) + (r % 2) * 40, y = 1300 + r * 190 - Math.abs(Math.sin(T * 9 + k + r)) * 16 * L; c.fillStyle = ['#2E3A5A', '#4A2A2A', '#2A3A2E', '#3A3040'][(k + r) % 4]; rr(c, x - 70, y + 30, 140, 160, 30); c.fill(); ink(c, 3); c.fillStyle = '#F4EEDF'; ell(c, x, y, 46, 50); c.fill(); ink(c, 3); c.fillStyle = '#EDEDE8'; ell(c, x - 30, y - 10, 20, 26); c.fill(); ell(c, x + 30, y - 10, 20, 26); c.fill(); if (L > 0.3) { c.fillStyle = INK; c.beginPath(); c.arc(x, y + 12, 16, 0, Math.PI); c.fill(); } }
}
// sadeleştirilmiş giyotin silüeti (şiddet yok: yalnızca çerçeve + bıçak)
function guillotine(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.sil ? '#1A1418' : '#6A3E22'; c.fillRect(-120, -700, 40, 700); c.fillRect(80, -700, 40, 700); c.fillRect(-150, -740, 300, 50); c.fillRect(-200, -20, 400, 40); if (!o.sil) { c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(-120, -700, 40, 700); c.strokeRect(80, -700, 40, 700); c.strokeRect(-150, -740, 300, 50); } c.fillStyle = o.sil ? '#2A2428' : '#B8C0C8'; const by = -680 + (o.blade || 0) * 300; poly(c, [-80, by, 80, by, 80, by + 70, -80, by + 140]); c.fill(); if (!o.sil) ink(c, 4); c.restore(); }
