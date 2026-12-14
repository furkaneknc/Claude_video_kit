// ===== bg2.js: Batı / modern mekânlar (B55 Google, B56 Ahoy, B57 Enigma, B59 Maya ve sonrası) =====
// Hepsi: statik katman cached(), canlı katman üstte. o.night / o.dim ile gece ve karartma.
function dimOver(c, a, col = '10,14,30') { c.fillStyle = `rgba(${col},${a})`; c.fillRect(0, 0, W, H); }
function frameRect(g, x, y, w, h, col = '#6A4A30', lw = 14) { g.strokeStyle = col; g.lineWidth = lw; g.strokeRect(x, y, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - lw / 2, y - lw / 2, w + lw, h + lw); }
function palmTree(g, x, y, s, T = 0) { g.strokeStyle = '#6A4A30'; g.lineWidth = 22 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20 * s, y - 300 * s, x + 10 * s, y - 560 * s); g.stroke(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.45 + Math.sin(T * 2 + i) * 0.05; g.strokeStyle = '#2F7A4A'; g.lineWidth = 26 * s; g.beginPath(); g.moveTo(x + 10 * s, y - 560 * s); g.quadraticCurveTo(x + Math.cos(a) * 120 * s, y - 560 * s + Math.sin(a) * 120 * s - 40 * s, x + Math.cos(a) * 220 * s, y - 560 * s + Math.sin(a) * 160 * s + 60 * s); g.stroke(); } }
function books(g, x, y, w, h, seed, pal = ['#8E3A22', '#2F6B5A', '#3A4A6B', '#C9A24A', '#5A2A4A', '#6A5A3A']) { let xx = x; let i = 0; while (xx < x + w - 14) { const bw = 16 + hsh(seed + i) * 20, bh = h * (0.7 + hsh(seed * 3 + i) * 0.3); g.fillStyle = pal[Math.floor(hsh(seed * 7 + i) * pal.length)]; g.fillRect(xx, y + h - bh, bw, bh); g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 2; g.strokeRect(xx, y + h - bh, bw, bh); g.fillStyle = 'rgba(255,230,180,0.35)'; g.fillRect(xx + 3, y + h - bh + 10, bw - 6, 4); xx += bw + 2; i++; if (hsh(seed + i * 5) > 0.92) { g.save(); g.translate(xx + 4, y + h); g.rotate(-0.35); g.fillStyle = pal[i % pal.length]; g.fillRect(0, -bh, 18, bh); g.restore(); xx += 30; } } }
function shelfUnit(g, x, y, w, h, rows, seed, wood = '#4A2E1E') { g.fillStyle = wood; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(x + 14, y + 14, w - 28, h - 28); const rh = (h - 28) / rows; for (let r = 0; r < rows; r++) { books(g, x + 18, y + 14 + r * rh + 8, w - 36, rh - 22, seed + r * 31); g.fillStyle = wood; g.fillRect(x, y + 14 + (r + 1) * rh - 14, w, 16); } g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x, y, w, h); }
function gasSconce(c, x, y, T, seed = 0) { c.fillStyle = '#B8923A'; c.fillRect(x - 6, y, 12, 60); ell(c, x, y + 60, 22, 10); c.fill(); ink(c, 3); c.fillStyle = 'rgba(255,240,210,0.5)'; ell(c, x, y - 10, 26, 34); c.fill(); flame(c, x, y + 6, 0.5, T, seed); }
function hangLamp(c, x, y, T, col = '#2F4A3A', on = 1) { c.strokeStyle = '#1A1A1A'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y); c.stroke(); if (on) { shaft(c, x, y + 30, x, y + 900, 70, 300, '255,226,160', 0.14); glow(c, x, y + 40, 220, '255,220,150', 0.5); } c.fillStyle = col; c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x + 20, y); c.lineTo(x + 70, y + 46); c.lineTo(x - 70, y + 46); c.closePath(); c.fill(); ink(c, 4); c.fillStyle = '#FFE8A8'; ell(c, x, y + 48, 22, 10); c.fill(); }
function snowfall(c, T, x, y, w, h, n = 40) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < n; i++) { ell(c, x + ((hsh(i) * w + Math.sin(T + i) * 20) % w), y + ((hsh(i * 3) * h + T * (40 + hsh(i * 7) * 40)) % h), 3 + hsh(i * 5) * 3, 3 + hsh(i * 5) * 3); c.fill(); } c.restore(); }
function rug(g, x, y, w, h, c1, c2) { g.fillStyle = c1; poly(g, [x + w * 0.18, y, x + w * 0.82, y, x + w, y + h, x, y + h]); g.fill(); g.strokeStyle = c2; g.lineWidth = 10; poly(g, [x + w * 0.2 + 16, y + 14, x + w * 0.8 - 16, y + 14, x + w - 40, y + h - 20, x + 40, y + h - 20]); g.stroke(); g.strokeStyle = c2; g.lineWidth = 6; poly(g, [x + w / 2, y + h * 0.3, x + w * 0.66, y + h * 0.55, x + w / 2, y + h * 0.8, x + w * 0.34, y + h * 0.55]); g.stroke(); poly(g, [x + w / 2, y + h * 0.42, x + w * 0.58, y + h * 0.55, x + w / 2, y + h * 0.68, x + w * 0.42, y + h * 0.55]); g.stroke(); }

// ---------- 90'lar üniversite laboratuvarı (B55) ----------
function bgLab90(c, T, o = {}) {
  const n = !!o.night;
  c.drawImage(cached('lab90' + n, W, H, g => {
    g.fillStyle = n ? '#3A3A44' : '#E2D8C0'; g.fillRect(0, 0, W, H);
    g.fillStyle = n ? 'rgba(255,255,255,0.03)' : 'rgba(120,100,70,0.08)'; for (let x = 0; x < W; x += 60) g.fillRect(x, 0, 30, 1300);
    // tavan floresanları
    g.fillStyle = n ? '#2A2A30' : '#CFC6AE'; g.fillRect(0, 0, W, 70); [[120, 380], [600, 360]].forEach(([x, w]) => { g.fillStyle = n ? '#4A4A52' : '#FFFDF2'; g.fillRect(x, 70, w, 26); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, 70, w, 26); });
    // pencere + jaluzi (sol)
    g.fillStyle = n ? '#14203A' : '#8FC8EE'; g.fillRect(30, 220, 260, 760); if (!n) { glow(g, 200, 380, 200, '255,250,220', 0.8, 'source-over'); g.save(); g.beginPath(); g.rect(30, 220, 260, 760); g.clip(); g.fillStyle = '#E8C99A'; g.fillRect(30, 760, 260, 220); palmTree(g, 160, 980, 0.9); g.restore(); } else { g.fillStyle = '#F4EEDF'; ell(g, 210, 330, 30, 30); g.fill(); for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(40 + hsh(i) * 240, 240 + hsh(i * 3) * 500, 3, 3); } }
    g.fillStyle = n ? 'rgba(180,180,190,0.55)' : 'rgba(240,236,224,0.92)'; for (let k = 0; k < 15; k++) g.fillRect(30, 230 + k * 34, 260, 14 + (k > 9 ? 6 : 0)); frameRect(g, 30, 220, 260, 760, '#F0EEE6', 16);
    // mantar pano (sağ üst)
    g.fillStyle = '#B8885A'; g.fillRect(800, 200, 250, 300); frameRect(g, 800, 200, 250, 300, '#6A4A30', 12); for (let i = 0; i < 7; i++) { const x = 820 + hsh(i) * 170, y = 220 + hsh(i * 3) * 220; g.save(); g.translate(x + 30, y + 30); g.rotate((hsh(i * 5) - 0.5) * 0.3); g.fillStyle = ['#FFF6C8', '#F4F4F0', '#C8E6FF', '#FFD0C8'][i % 4]; g.fillRect(-30, -34, 64, 72); g.fillStyle = 'rgba(60,60,70,0.5)'; for (let l = 0; l < 4; l++) g.fillRect(-22, -20 + l * 14, 44 - l * 6, 4); g.fillStyle = '#D8453B'; ell(g, 0, -30, 6, 6); g.fill(); g.restore(); }
    // raf: klasörler, kutular (sağ)
    g.fillStyle = '#8E7A5A'; g.fillRect(800, 560, 250, 620); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(800, 560, 250, 620); for (let r = 0; r < 4; r++) { const y = 580 + r * 150; g.fillStyle = '#5A4A34'; g.fillRect(812, y, 226, 128); if (r % 2 === 0) books(g, 818, y + 8, 214, 116, 40 + r, ['#2A4A8A', '#D8453B', '#F2C14E', '#3A7A4A', '#E8E8E0']); else { g.fillStyle = '#D8CDB4'; rr(g, 822, y + 30, 110, 96, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#C8BCA0'; rr(g, 940, y + 50, 90, 76, 6); g.fill(); g.stroke(); } }
    // arka masa + bej kasalar
    g.fillStyle = '#B8A888'; g.fillRect(0, 1150, W, 40); g.fillStyle = '#9A8A6A'; g.fillRect(0, 1190, W, 110); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-4, 1150, W + 8, 40);
    [[60, 0.75], [980, 0.8]].forEach(([x, s]) => { g.fillStyle = '#E6DCC4'; rr(g, x - 70 * s, 1150 - 260 * s, 140 * s, 260 * s, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = '#2A2A30'; g.fillRect(x - 46 * s, 1150 - 220 * s, 92 * s, 12 * s); g.fillRect(x - 46 * s, 1150 - 190 * s, 92 * s, 12 * s); g.fillStyle = '#3AD86A'; ell(g, x + 40 * s, 1150 - 40 * s, 5, 5); g.fill(); });
    g.strokeStyle = '#2A2A30'; g.lineWidth = 6; g.beginPath(); g.moveTo(120, 1150); g.bezierCurveTo(160, 1250, 260, 1200, 300, 1300); g.moveTo(940, 1150); g.bezierCurveTo(900, 1260, 820, 1220, 780, 1300); g.stroke();
    // halı-karo zemin
    g.fillStyle = n ? '#3A3E46' : '#7E8086'; g.fillRect(0, 1300, W, H - 1300); perspFloor(g, 1300, H, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.18)', 540, 900, 14, 8);
    // saksı bitkisi (sol ön)
    g.fillStyle = '#B5543A'; poly(g, [30, 1560, 170, 1560, 150, 1700, 50, 1700]); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32; g.fillStyle = '#3A7A4A'; ell(g, 100 + Math.cos(a) * 90, 1560 + Math.sin(a) * 120, 22, 70, a + Math.PI / 2); g.fill(); }
    if (n) { g.fillStyle = 'rgba(10,12,30,0.35)'; g.fillRect(0, 0, W, H); }
  }), 0, 0);
  if (!n) shaft(c, 160, 220, 520, 1600, 120, 380, '255,246,214', 0.12); else { glow(c, 160, 600, 300, '160,190,255', 0.15); }
  motes(c, T, 22, n ? '190,200,255' : '255,240,210', 0.35);
}
// ---------- güneşli kampüs (B55 stanford) ----------
function bgCampus(c, T) {
  c.drawImage(cached('campus', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#6FB6EA'], [1, '#D8ECF4']]); g.fillRect(0, 0, W, H); glow(g, 820, 330, 300, '255,246,200', 0.7, 'source-over');
    ridge(g, 860, 70, 2.3, '#9CB8A8', 30);
    // kumtaşı bina: kemerli revak + kırmızı kiremit
    g.fillStyle = '#E8C99A'; g.fillRect(40, 760, 1000, 560); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(40, 760, 1000, 560);
    g.fillStyle = '#C8A06A'; for (let r = 0; r < 12; r++) for (let k = 0; k < 14; k++) { if (hsh(r * 14 + k) > 0.6) g.fillRect(50 + k * 72 + (r % 2) * 36, 770 + r * 44, 60, 4); }
    g.fillStyle = '#B5543A'; poly(g, [10, 780, 540, 560, 1070, 780]); g.fill(); g.stroke(); g.strokeStyle = 'rgba(80,20,10,0.45)'; g.lineWidth = 3; for (let k = 0; k < 30; k++) { const x = 40 + k * 34; g.beginPath(); g.moveTo(x, 778); g.lineTo(540 + (x - 540) * 0.1, 570); g.stroke(); }
    g.fillStyle = '#E8C99A'; g.fillRect(470, 460, 140, 170); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(470, 460, 140, 170); g.fillStyle = '#B5543A'; poly(g, [450, 470, 540, 400, 630, 470]); g.fill(); g.stroke(); g.fillStyle = '#4A3A2A'; g.beginPath(); g.arc(540, 560, 36, Math.PI, 0); g.lineTo(576, 620); g.lineTo(504, 620); g.fill();
    for (let i = 0; i < 7; i++) { const x = 110 + i * 143; g.fillStyle = '#5A3E2A'; g.beginPath(); g.arc(x, 1110, 52, Math.PI, 0); g.lineTo(x + 52, 1300); g.lineTo(x - 52, 1300); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(255,220,160,0.25)'; g.fillRect(x - 40, 1200, 80, 100); }
    for (let i = 0; i < 6; i++) { g.fillStyle = '#5A3E2A'; rr(g, 160 + i * 150, 880, 60, 90, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
    // çim + yol + bisikletler
    g.fillStyle = '#7AB060'; g.fillRect(0, 1300, W, H - 1300); g.fillStyle = '#E2D2AE'; poly(g, [420, 1300, 660, 1300, 900, H, 180, H]); g.fill(); g.strokeStyle = 'rgba(120,90,50,0.3)'; g.lineWidth = 3; for (let r = 1; r < 8; r++) { const y = 1300 + Math.pow(r / 8, 1.6) * 620; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const bike = (x, y, s) => { g.strokeStyle = INK; g.lineWidth = 5 * s; g.beginPath(); g.arc(x - 40 * s, y, 30 * s, 0, 6.283); g.moveTo(x + 70 * s, y); g.arc(x + 40 * s, y, 30 * s, 0, 6.283); g.moveTo(x - 40 * s, y); g.lineTo(x, y - 40 * s); g.lineTo(x + 40 * s, y); g.moveTo(x, y - 40 * s); g.lineTo(x - 10 * s, y - 60 * s); g.stroke(); };
    bike(80, 1440, 1); bike(200, 1450, 1); bike(940, 1460, 1);
    palmTree(g, 40, 1340, 1.05); palmTree(g, 1040, 1360, 1.1);
  }), 0, 0);
  clouds(c, T, 120, 'rgba(255,255,255,0.7)', 3); birds(c, T, 3, 200);
}
// ---------- Viktorya salonu, 1877 (B56) ----------
function bgParlor(c, T, o = {}) {
  c.drawImage(cached('parlor', W, H, g => {
    g.fillStyle = '#5A2A26'; g.fillRect(0, 0, W, H);
    for (let r = 0; r < 14; r++) for (let k = 0; k < 9; k++) { const x = k * 130 + (r % 2) * 65, y = r * 100; g.fillStyle = 'rgba(226,185,120,0.16)'; g.beginPath(); g.moveTo(x, y - 30); g.quadraticCurveTo(x + 26, y, x, y + 30); g.quadraticCurveTo(x - 26, y, x, y - 30); g.fill(); ell(g, x, y, 6, 6); g.fill(); }
    g.fillStyle = '#3A1A14'; g.fillRect(0, 0, W, 50); g.fillStyle = '#C9A24A'; g.fillRect(0, 50, W, 10);
    // ahşap lambri
    g.fillStyle = '#4A2A1C'; g.fillRect(0, 1000, W, 300); g.fillStyle = '#6A3E28'; g.fillRect(0, 990, W, 18); for (let k = 0; k < 6; k++) { g.strokeStyle = '#2A160E'; g.lineWidth = 5; g.strokeRect(30 + k * 180, 1040, 140, 220); }
    // pencere + ağır perdeler (sol)
    g.fillStyle = '#E8A86A'; g.fillRect(40, 240, 240, 600); g.fillStyle = '#C87A4A'; g.fillRect(40, 600, 240, 240); g.fillStyle = '#3A2A3A'; g.fillRect(40, 640, 240, 200); for (let i = 0; i < 6; i++) { g.fillStyle = '#2A1E2A'; g.fillRect(50 + i * 40, 560 - hsh(i) * 120, 34, 300); }
    g.strokeStyle = '#2A160E'; g.lineWidth = 10; g.strokeRect(40, 240, 240, 600); g.beginPath(); g.moveTo(160, 240); g.lineTo(160, 840); g.moveTo(40, 500); g.lineTo(280, 500); g.stroke();
    [[10, 1], [250, -1]].forEach(([x, d]) => { g.fillStyle = '#2E5A3A'; g.beginPath(); g.moveTo(x, 200); g.lineTo(x + 80, 200); g.quadraticCurveTo(x + 40 + d * 30, 600, x + 80, 980); g.lineTo(x, 980); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x + i * 20, 210); g.quadraticCurveTo(x + i * 20 + d * 10, 600, x + i * 20, 970); g.stroke(); } g.fillStyle = '#C9A24A'; g.fillRect(x - 4, 560, 88, 18); });
    g.fillStyle = '#C9A24A'; g.fillRect(-10, 190, 360, 14);
    // şömine (sağ)
    g.fillStyle = '#E8DCC4'; g.fillRect(700, 760, 340, 520); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(700, 760, 340, 520); g.fillStyle = '#D8CCB0'; g.fillRect(680, 740, 380, 40); g.strokeRect(680, 740, 380, 40); g.fillStyle = '#1A100C'; g.beginPath(); g.moveTo(760, 1280); g.lineTo(760, 980); g.quadraticCurveTo(870, 880, 980, 980); g.lineTo(980, 1280); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#3A2A20'; g.fillRect(780, 1230, 180, 24);
    // şömine üstü: saat + şamdanlar + tablo
    g.fillStyle = '#6A3E28'; rr(g, 830, 620, 80, 120, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = '#F4EEDF'; ell(g, 870, 670, 28, 28); g.fill(); g.stroke(); g.beginPath(); g.moveTo(870, 670); g.lineTo(870, 650); g.moveTo(870, 670); g.lineTo(884, 676); g.stroke();
    g.fillStyle = '#C9A24A'; [740, 1000].forEach(x => { g.fillRect(x - 6, 650, 12, 90); ell(g, x, 740, 26, 8); g.fill(); g.fillStyle = '#F4EEDF'; g.fillRect(x - 7, 610, 14, 42); g.fillStyle = '#C9A24A'; });
    g.fillStyle = '#C9A24A'; g.fillRect(740, 250, 260, 320); g.fillStyle = '#3A5A4A'; g.fillRect(760, 270, 220, 280); g.save(); g.beginPath(); g.rect(760, 270, 220, 280); g.clip(); g.fillStyle = '#E8C88A'; g.fillRect(760, 270, 220, 140); g.fillStyle = '#4A6A4A'; g.beginPath(); g.moveTo(760, 470); g.quadraticCurveTo(860, 380, 980, 450); g.lineTo(980, 560); g.lineTo(760, 560); g.fill(); g.fillStyle = '#F4EEDF'; poly(g, [850, 420, 880, 420, 866, 360]); g.fill(); g.restore(); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(740, 250, 260, 320);
    // küçük portreler (orta üst)
    [[410, 300], [560, 340]].forEach(([x, y], i) => { g.fillStyle = '#C9A24A'; ell(g, x, y, 60, 76); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = '#4A3A30'; ell(g, x, y, 48, 62); g.fill(); g.fillStyle = '#E8DCC8'; ell(g, x, y - 8, 22, 26); g.fill(); g.fillStyle = '#2A1E18'; ell(g, x, y + 40, 34, 22); g.fill(); });
    // zemin: parke + halı
    g.fillStyle = '#5A3420'; g.fillRect(0, 1300, W, H - 1300); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; for (let r = 0; r < 12; r++) { const y = 1300 + r * 55; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); for (let k = 0; k < 8; k++) { const x = ((k * 160 + r * 70) % W); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 55); g.stroke(); } }
    rug(g, 120, 1380, 840, 480, '#7A2A2A', '#C9A24A');
  }), 0, 0);
  flame(c, 870, 1230, 1.6, T, 1); flame(c, 830, 1240, 1.1, T, 4); flame(c, 910, 1240, 1.2, T, 7); glow(c, 870, 1150, 420, '255,150,60', 0.35);
  flame(c, 740, 610, 0.4, T, 2); flame(c, 1000, 610, 0.4, T, 5); gasSconce(c, 330, 640, T, 3); gasSconce(c, 640, 640, T, 6);
  motes(c, T, 25, '255,220,170', 0.4);
}
// ---------- Edison'un atölyesi (B56) ----------
function bgWorkshop(c, T) {
  c.drawImage(cached('workshop', W, H, g => {
    g.fillStyle = '#4A3424'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 54) { g.fillStyle = hsh(x) > 0.5 ? '#523A28' : '#46301F'; g.fillRect(x, 0, 52, 1300); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x + 52, 0, 2, 1300); }
    g.fillStyle = '#2E2016'; for (let k = 0; k < 4; k++) g.fillRect(0, 60 + k * 10, W, 4); g.fillStyle = '#3A2818'; g.fillRect(0, 120, W, 40);
    // şişe rafları (iki yan)
    [[20, 300], [760, 300]].forEach(([x0, w]) => { for (let r = 0; r < 4; r++) { const y = 260 + r * 170; g.fillStyle = '#6A4A30'; g.fillRect(x0, y + 120, w, 16); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0, y + 120, w, 16); for (let k = 0; k < 7; k++) { const x = x0 + 22 + k * 40, h = 60 + hsh(r * 7 + k + x0) * 50, col = ['#3A7A6A', '#8E5A2A', '#2A4A7A', '#C8C8B8', '#6A2A2A'][Math.floor(hsh(k * 3 + r + x0) * 5)]; g.fillStyle = col; rr(g, x - 13, y + 120 - h, 26, h, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(x - 8, y + 128 - h, 5, h - 20); g.fillStyle = '#C8B8A0'; g.fillRect(x - 6, y + 110 - h, 12, 12); } } });
    // pencere (orta) gece
    g.fillStyle = '#1C2440'; g.fillRect(380, 260, 320, 440); g.fillStyle = '#F4EEDF'; ell(g, 620, 340, 26, 26); g.fill(); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(390 + hsh(i) * 300, 270 + hsh(i * 3) * 300, 3, 3); } g.strokeStyle = '#2A1A10'; g.lineWidth = 12; g.strokeRect(380, 260, 320, 440); g.beginPath(); g.moveTo(540, 260); g.lineTo(540, 700); g.moveTo(380, 480); g.lineTo(700, 480); g.stroke();
    // tezgâh: bobin, pil, alet
    g.fillStyle = '#6A4A30'; g.fillRect(0, 1120, W, 50); g.fillStyle = '#4A3220'; g.fillRect(0, 1170, W, 140); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-4, 1120, W + 8, 50);
    for (let k = 0; k < 3; k++) { const x = 80 + k * 70; g.fillStyle = '#2A2A2A'; g.fillRect(x - 24, 1040, 48, 80); g.fillStyle = '#C87A3A'; g.fillRect(x - 6, 1028, 12, 14); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 24, 1040, 48, 80); }
    g.fillStyle = '#B86A2A'; for (let i = 0; i < 8; i++) { ell(g, 880, 1060 + i * 7, 50, 12); g.fill(); g.strokeStyle = '#6A3A14'; g.lineWidth = 2; g.stroke(); }
    g.strokeStyle = '#B86A2A'; g.lineWidth = 4; g.beginPath(); g.moveTo(130, 1050); g.bezierCurveTo(300, 960, 600, 1140, 830, 1070); g.stroke();
    g.fillStyle = '#3A3A3A'; g.fillRect(960, 1000, 20, 120); g.fillStyle = '#888'; g.fillRect(930, 990, 80, 18);
    g.fillStyle = '#3A2818'; g.fillRect(0, 1300, W, H - 1300); for (let x = 0; x < W; x += 90) { g.fillStyle = hsh(x * 3) > 0.5 ? '#42301E' : '#36261A'; poly(g, [x, 1300, x + 88, 1300, 540 + (x + 88 - 540) * 1.8, H, 540 + (x - 540) * 1.8, H]); g.fill(); }
  }), 0, 0);
  hangLamp(c, 220, 180, T, '#2F4A3A'); hangLamp(c, 860, 180, T, '#2F4A3A'); motes(c, T, 25, '255,220,170', 0.4);
}
// ---------- liman / açık deniz (B56 ship) ----------
function bgSea(c, T) {
  c.drawImage(cached('sea', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#5E9ED0'], [1, '#CFE6F0']]); g.fillRect(0, 0, W, H); glow(g, 260, 300, 260, '255,250,220', 0.8, 'source-over');
    g.fillStyle = '#7A8E9A'; g.beginPath(); g.moveTo(600, 900); g.quadraticCurveTo(800, 820, 1100, 840); g.lineTo(1100, 900); g.fill();
    g.fillStyle = '#F4EEDF'; g.fillRect(930, 730, 26, 110); g.fillStyle = '#D8453B'; g.fillRect(930, 760, 26, 18); g.fillRect(930, 800, 26, 18); g.fillStyle = '#3A3A3A'; poly(g, [926, 730, 960, 730, 943, 710]); g.fill();
  }), 0, 0);
  clouds(c, T, 150, 'rgba(255,255,255,0.85)', 4); birds(c, T, 5, 320); glow(c, 943, 735, 60, '255,240,170', 0.4 + 0.4 * Math.max(0, Math.sin(T * 3)));
  const layers = [[900, '#4A86B8', 10, 1.6], [1050, '#3A74A8', 16, 2.0], [1300, '#2E6498', 22, 2.4], [1600, '#24568A', 30, 2.8]];
  layers.forEach(([y0, col, a, sp], i) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + Math.sin(x * 0.012 + T * sp + i) * a + Math.sin(x * 0.031 - T * sp * 0.7) * a * 0.5); c.lineTo(W, H); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= W; x += 20) { const y = y0 + Math.sin(x * 0.012 + T * sp + i) * a + Math.sin(x * 0.031 - T * sp * 0.7) * a * 0.5; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const x = (hsh(i) * W + T * 30) % W, y = 920 + hsh(i * 3) * 900; c.fillStyle = `rgba(255,255,255,${0.25 * Math.abs(Math.sin(T * 2 + i))})`; c.fillRect(x, y, 26, 3); } c.restore();
}
// ---------- uzay / dünya (B56 world) ----------
function bgSpace(c, T) {
  c.drawImage(cached('space', W, H, g => { g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#070A18'], [1, '#141A34']]); g.fillRect(0, 0, W, H); glow(g, 260, 500, 500, '90,70,180', 0.35, 'source-over'); glow(g, 860, 1500, 520, '40,120,180', 0.3, 'source-over'); for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + hsh(i * 9) * 0.7})`; const r = hsh(i * 5) * 2.4 + 0.6; ell(g, hsh(i) * W, hsh(i * 3) * H, r, r); g.fill(); } }), 0, 0);
  for (let i = 0; i < 8; i++) { const x = hsh(i * 11) * W, y = hsh(i * 13) * H; glow(c, x, y, 26, '255,255,230', 0.5 * Math.abs(Math.sin(T * 2 + i))); }
}
// ---------- Bletchley tarzı ahşap kulübe (B57) ----------
function bgHut(c, T, o = {}) {
  c.drawImage(cached('hut', W, H, g => {
    g.fillStyle = '#6A7462'; g.fillRect(0, 0, W, H); for (let y = 0; y < 1300; y += 46) { g.fillStyle = hsh(y) > 0.5 ? '#707A66' : '#646E5C'; g.fillRect(0, y, W, 44); g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, y + 44, W, 2); }
    g.fillStyle = '#4A3A2A'; for (let k = 0; k < 4; k++) g.fillRect(k * 360 - 10, 0, 22, 1300);
    g.fillStyle = '#3A3428'; g.fillRect(0, 0, W, 110); for (let k = 0; k < 6; k++) { g.fillStyle = '#4A3A2A'; g.fillRect(k * 200, 90, 30, 40); }
    // karartma perdeli pencere
    g.fillStyle = '#10141C'; g.fillRect(60, 260, 260, 380); g.fillStyle = '#1E1E26'; g.fillRect(60, 260, 260, 120); g.strokeStyle = '#2A2018'; g.lineWidth = 12; g.strokeRect(60, 260, 260, 380); g.beginPath(); g.moveTo(190, 260); g.lineTo(190, 640); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 6; g.beginPath(); g.moveTo(66, 266); g.lineTo(314, 634); g.moveTo(314, 266); g.lineTo(66, 634); g.stroke();
    // duvar haritası + iğneli notlar
    g.fillStyle = '#E8DCB8'; g.fillRect(400, 240, 360, 280); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(400, 240, 360, 280); g.fillStyle = '#9AB89A'; g.beginPath(); g.moveTo(450, 300); g.quadraticCurveTo(520, 260, 560, 330); g.quadraticCurveTo(600, 420, 520, 470); g.quadraticCurveTo(460, 420, 450, 300); g.fill(); g.beginPath(); g.moveTo(620, 290); g.quadraticCurveTo(720, 300, 720, 400); g.quadraticCurveTo(680, 480, 640, 420); g.fill(); g.strokeStyle = '#D8453B'; g.lineWidth = 3; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(520, 380); g.lineTo(680, 350); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 5; i++) { const x = 800 + (i % 2) * 120, y = 240 + Math.floor(i / 2) * 140; g.fillStyle = '#F4EEDF'; g.fillRect(x, y, 100, 120); g.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 5; l++) g.fillRect(x + 12, y + 20 + l * 18, 70 - (l % 3) * 12, 4); g.fillStyle = '#D8453B'; ell(g, x + 50, y + 8, 5, 5); g.fill(); }
    // dosya dolabı + askılık
    g.fillStyle = '#5A6A5A'; g.fillRect(860, 720, 180, 460); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(860, 720, 180, 460); for (let k = 0; k < 4; k++) { g.strokeRect(876, 740 + k * 110, 148, 96); g.fillStyle = '#C8C8B8'; g.fillRect(930, 780 + k * 110, 40, 10); }
    g.fillStyle = '#3A2A1E'; g.fillRect(40, 700, 14, 480); g.fillStyle = '#5A4A3A'; g.beginPath(); g.moveTo(47, 720); g.quadraticCurveTo(120, 760, 110, 980); g.lineTo(0, 980); g.quadraticCurveTo(-10, 760, 47, 720); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#2A3A2A'; ell(g, 47, 700, 40, 14); g.fill();
    // soba + boru
    g.fillStyle = '#2A2A2A'; rr(g, 200, 980, 140, 200, 16); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = '#2A2A2A'; g.fillRect(250, 120, 40, 860); g.fillStyle = '#E86A2A'; rr(g, 230, 1060, 80, 40, 8); g.fill();
    // uzun masa: daktilolar, kâğıt, fincan
    g.fillStyle = '#7A5A3A'; g.fillRect(0, 1180, W, 40); g.fillStyle = '#5A4028'; g.fillRect(0, 1220, W, 90); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-4, 1180, W + 8, 40);
    [[470, 1.0], [700, 0.9]].forEach(([x, s]) => { g.fillStyle = '#2A2A2A'; rr(g, x - 70 * s, 1110 * 1, 140 * s, 70, 10); g.fill(); g.fillStyle = '#4A4A4A'; g.fillRect(x - 80 * s, 1100, 160 * s, 14); g.fillStyle = '#F4EEDF'; g.fillRect(x - 40 * s, 1060, 80 * s, 46); for (let k = 0; k < 8; k++) { g.fillStyle = '#C8C8B8'; ell(g, x - 50 * s + k * 14 * s, 1150, 5, 5); g.fill(); } });
    g.fillStyle = '#F4EEDF'; for (let k = 0; k < 5; k++) { g.save(); g.translate(130 + k * 10, 1176 - k * 4); g.rotate((hsh(k) - 0.5) * 0.2); g.fillRect(-50, -6, 100, 8); g.restore(); } g.fillStyle = '#E8E8E0'; rr(g, 590, 1140, 36, 40, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#4A3A2A'; g.fillRect(0, 1300, W, H - 1300); for (let x = 0; x < W; x += 80) { g.fillStyle = hsh(x * 7) > 0.5 ? '#52412E' : '#463624'; poly(g, [x, 1300, x + 78, 1300, 540 + (x + 78 - 540) * 1.8, H, 540 + (x - 540) * 1.8, H]); g.fill(); }
  }), 0, 0);
  hangLamp(c, 330, 140, T, '#2F4A3A'); hangLamp(c, 760, 140, T, '#2F4A3A'); glow(c, 270, 1080, 160, '255,120,40', 0.25 + 0.08 * Math.sin(T * 7));
  smoke(c, 610, 1130, T, 4, '240,240,230'); motes(c, T, 25, '255,226,170', 0.35);
}
// ---------- savaş gecesi şehir (B57 war) ----------
function bgWarNight(c, T) {
  c.drawImage(cached('warnight', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#070A16'], [0.6, '#1A2034'], [1, '#2A2A34']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(hsh(i) * W, hsh(i * 3) * 900, 2, 2); } g.fillStyle = '#F4EEDF'; ell(g, 820, 260, 50, 50); g.fill(); glow(g, 820, 260, 160, '230,230,255', 0.3, 'source-over');
    const sky = (y0, col, seed) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); let x = 0; while (x < W) { const w = 40 + hsh(seed + x) * 90, h = 100 + hsh(seed * 3 + x) * 260; g.lineTo(x, y0 - h); if (hsh(x + seed) > 0.75) { g.lineTo(x + 10, y0 - h - 60); g.lineTo(x + 24, y0 - h - 60); g.lineTo(x + 24, y0 - h); } g.lineTo(x + w, y0 - h); x += w; } g.lineTo(W, H); g.fill(); };
    sky(1250, '#1E2230', 7); sky(1400, '#14161E', 19);
    g.fillStyle = '#2A2A30'; g.beginPath(); g.moveTo(380, 1250); g.lineTo(380, 960); g.quadraticCurveTo(440, 860, 500, 960); g.lineTo(500, 1250); g.fill(); g.fillRect(430, 820, 20, 60);
    g.fillStyle = '#0E1016'; g.fillRect(0, 1500, W, H - 1500);
  }), 0, 0);
  [[200, 0.6], [560, -0.4], [900, 0.3]].forEach(([x, ph], i) => { const a = -Math.PI / 2 + Math.sin(T * 0.6 + ph * 5) * 0.5; shaft(c, x, 1450, x + Math.cos(a) * 1600, 1450 + Math.sin(a) * 1600, 14, 140, '220,230,255', 0.2); });
  [[260, 420], [700, 540], [960, 380]].forEach(([x, y], i) => { const yy = y + Math.sin(T + i) * 10; c.fillStyle = '#5A6070'; ell(c, x, yy, 60, 26); c.fill(); ink(c, 3); c.fillStyle = '#4A5060'; poly(c, [x + 50, yy, x + 80, yy - 20, x + 80, yy + 20]); c.fill(); c.strokeStyle = 'rgba(200,200,220,0.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, yy + 26); c.lineTo(x - 20, 1300); c.stroke(); });
  for (let i = 0; i < 12; i++) { const x = hsh(i * 3) * W, y = 1100 + hsh(i * 5) * 380; c.fillStyle = `rgba(255,${180 + i * 5},90,${0.5 + 0.5 * Math.sin(T * 3 + i)})`; c.fillRect(x, y, 10, 14); }
}
// ---------- kıyı hava istasyonu / sahil (B57 unit, weather) ----------
function bgCoast(c, T, o = {}) {
  c.drawImage(cached('coast' + !!o.hut, W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#8EA4BA'], [1, '#D6DEE6']]); g.fillRect(0, 0, W, H);
    g.fillStyle = '#5E7A92'; g.fillRect(0, 1000, W, 400); g.fillStyle = '#6E8AA2'; for (let i = 0; i < 20; i++) g.fillRect(hsh(i) * W, 1020 + hsh(i * 3) * 300, 60, 3);
    g.fillStyle = '#6A8A4A'; g.beginPath(); g.moveTo(0, 1100); g.quadraticCurveTo(300, 1040, 640, 1130); g.lineTo(760, 1400); g.lineTo(0, 1400); g.fill(); g.fillStyle = '#8A7A6A'; g.beginPath(); g.moveTo(640, 1130); g.lineTo(760, 1400); g.lineTo(620, 1400); g.lineTo(560, 1180); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 1100); g.quadraticCurveTo(300, 1040, 640, 1130); g.lineTo(760, 1400); g.stroke();
    g.fillStyle = '#7A9A5A'; g.fillRect(0, 1400, W, H - 1400); for (let i = 0; i < 70; i++) { g.strokeStyle = 'rgba(40,70,30,0.5)'; g.lineWidth = 3; const x = hsh(i) * W, y = 1420 + hsh(i * 3) * 480; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y - 24); g.stroke(); }
    if (o.hut) { g.fillStyle = '#E8E0D0'; g.fillRect(140, 900, 260, 200); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(140, 900, 260, 200); g.fillStyle = '#4A4A50'; poly(g, [120, 910, 420, 910, 270, 820]); g.fill(); g.stroke(); g.fillStyle = '#2A3A4A'; g.fillRect(180, 960, 60, 60); g.fillRect(300, 980, 60, 120); g.strokeStyle = '#2A2A2A'; g.lineWidth = 6; g.beginPath(); g.moveTo(370, 830); g.lineTo(370, 600); g.moveTo(340, 640); g.lineTo(400, 640); g.moveTo(350, 700); g.lineTo(390, 700); g.stroke(); }
  }), 0, 0);
  clouds(c, T, 140, 'rgba(240,244,250,0.75)', 4); birds(c, T, 3, 400);
  c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const y = 1080 + i * 50, off = (T * 40 + i * 90) % W; c.beginPath(); c.moveTo(off, y); c.lineTo(off + 80, y); c.stroke(); }
  if (o.hut) { const a = T * 8; c.save(); c.translate(370, 600); c.strokeStyle = INK; c.lineWidth = 4; for (let k = 0; k < 3; k++) { const b = a + k * 2.094; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(b) * 50, Math.sin(b) * 18); c.stroke(); c.fillStyle = '#D8453B'; ell(c, Math.cos(b) * 50, Math.sin(b) * 18, 10, 8); c.fill(); } c.restore(); }
}
// ---------- makine odası (B57 bombe) ----------
function bgMachineRoom(c, T) {
  c.drawImage(cached('machine', W, H, g => {
    g.fillStyle = '#5A3A30'; g.fillRect(0, 0, W, H); for (let r = 0; r < 30; r++) for (let k = 0; k < 10; k++) { g.fillStyle = hsh(r * 10 + k) > 0.5 ? '#6A4434' : '#5E3C2E'; g.fillRect(k * 112 + (r % 2) * 56 - 56, r * 44, 108, 40); }
    g.fillStyle = '#3A3A3A'; for (let k = 0; k < 4; k++) { g.fillRect(0, 160 + k * 26, W, 10); } g.fillStyle = '#7A7A7A'; g.fillRect(0, 140, W, 10);
    g.fillStyle = '#2E3A2E'; g.fillRect(0, 1250, W, 60); g.fillStyle = '#3A3A3A'; g.fillRect(0, 1310, W, H - 1310); for (let r = 0; r < 10; r++) { g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 1310 + r * 64); g.lineTo(W, 1310 + r * 64); g.stroke(); }
    g.strokeStyle = '#1A1A1A'; g.lineWidth = 8; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(40 + k * 18, 200); g.bezierCurveTo(40 + k * 18, 700, 20, 900, 60 + k * 18, 1250); g.stroke(); }
  }), 0, 0);
  hangLamp(c, 270, 300, T, '#3A3A3A'); hangLamp(c, 810, 300, T, '#3A3A3A'); motes(c, T, 20, '255,226,170', 0.3);
}
// ---------- Moskova çalışma odası (B59) ----------
function bgMoscow(c, T, o = {}) {
  c.drawImage(cached('moscow', W, H, g => {
    g.fillStyle = '#4A5A44'; g.fillRect(0, 0, W, H); for (let r = 0; r < 16; r++) for (let k = 0; k < 10; k++) { g.fillStyle = 'rgba(220,210,170,0.10)'; const x = k * 120 + (r % 2) * 60, y = r * 90; poly(g, [x, y - 20, x + 16, y, x, y + 20, x - 16, y]); g.fill(); }
    // karlı pencere + bina silüetleri
    g.fillStyle = '#AFC0D2'; g.fillRect(620, 200, 360, 480); g.save(); g.beginPath(); g.rect(620, 200, 360, 480); g.clip(); g.fillStyle = '#8A9AB0'; for (let k = 0; k < 6; k++) { const h = 160 + hsh(k) * 200; g.fillRect(620 + k * 64, 680 - h, 58, h); g.fillStyle = 'rgba(255,230,150,0.8)'; for (let w = 0; w < 6; w++) if (hsh(k * 9 + w) > 0.5) g.fillRect(632 + k * 64 + (w % 2) * 22, 700 - h + Math.floor(w / 2) * 40, 12, 16); g.fillStyle = '#8A9AB0'; } g.fillStyle = '#F4F6FA'; for (let k = 0; k < 6; k++) g.fillRect(620 + k * 64, 680 - 160 - hsh(k) * 200, 58, 8); g.restore();
    g.strokeStyle = '#2A1E18'; g.lineWidth = 16; g.strokeRect(620, 200, 360, 480); g.beginPath(); g.moveTo(800, 200); g.lineTo(800, 680); g.moveTo(620, 360); g.lineTo(980, 360); g.stroke(); g.fillStyle = '#F4F6FA'; g.fillRect(612, 672, 376, 18);
    g.fillStyle = '#C8C8C0'; for (let k = 0; k < 9; k++) { rr(g, 650 + k * 36, 720, 26, 150, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } g.fillRect(640, 860, 340, 14);
    // dolu kitaplık (sol)
    shelfUnit(g, 30, 160, 420, 1080, 6, 91, '#5A3A26');
    g.fillStyle = '#6A4A30'; g.fillRect(470, 500, 120, 14); g.fillStyle = '#3A6A9A'; ell(g, 530, 450, 44, 44); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#5A9A5A'; ell(g, 520, 440, 20, 14); g.fill(); g.fillStyle = '#C9A24A'; g.fillRect(526, 494, 8, 10);
    // zemin: parke + halı
    g.fillStyle = '#4A2E1E'; g.fillRect(0, 1300, W, H - 1300); for (let r = 0; r < 12; r++) { g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 1300 + r * 52); g.lineTo(W, 1300 + r * 52); g.stroke(); }
    rug(g, 160, 1440, 760, 440, '#7A2A2A', '#C9A24A');
  }), 0, 0);
  snowfall(c, T, 620, 200, 360, 480, 36); glow(c, 300, 1100, 520 * (0.95 + 0.05 * Math.sin(T * 9)), '255,210,130', 0.3); motes(c, T, 20, '255,226,170', 0.3);
}
// ---------- Batı kütüphanesi / uzman odası (B59) ----------
function bgLibraryW(c, T, o = {}) {
  c.drawImage(cached('libW', W, H, g => {
    g.fillStyle = '#2A1A12'; g.fillRect(0, 0, W, H);
    shelfUnit(g, -20, 120, 380, 1180, 7, 11, '#3A2418'); shelfUnit(g, 720, 120, 380, 1180, 7, 23, '#3A2418');
    g.fillStyle = '#3A2418'; g.fillRect(360, 120, 360, 60); shelfUnit(g, 380, 300, 320, 560, 3, 37, '#3A2418');
    g.fillStyle = '#C9A24A'; g.fillRect(400, 160, 280, 120); g.fillStyle = '#4A3A2A'; g.fillRect(414, 172, 252, 96); g.fillStyle = '#E8C88A'; ell(g, 540, 220, 30, 34); g.fill();
    g.strokeStyle = '#6A4A30'; g.lineWidth = 12; g.beginPath(); g.moveTo(760, 140); g.lineTo(680, 1300); g.moveTo(860, 140); g.lineTo(790, 1300); g.stroke(); g.lineWidth = 8; for (let k = 1; k < 12; k++) { const u = k / 12; g.beginPath(); g.moveTo(760 - 80 * u, 140 + 1160 * u); g.lineTo(860 - 70 * u, 140 + 1160 * u); g.stroke(); }
    g.fillStyle = '#5A3A26'; g.fillRect(380, 900, 320, 40); g.fillStyle = '#3A2418'; g.fillRect(400, 940, 280, 360); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(380, 900, 320, 40);
    g.fillStyle = '#2F6B4A'; poly(g, [430, 860, 520, 860, 500, 830, 450, 830]); g.fill(); g.stroke(); g.fillStyle = '#C9A24A'; g.fillRect(470, 860, 8, 40);
    g.fillStyle = '#3A2418'; g.fillRect(0, 1300, W, H - 1300); for (let r = 0; r < 12; r++) { g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 1300 + r * 52); g.lineTo(W, 1300 + r * 52); g.stroke(); }
    rug(g, 100, 1420, 880, 460, '#2A3A5A', '#C9A24A');
  }), 0, 0);
  glow(c, 475, 880, 300, '255,220,140', 0.4); shaft(c, 540, 0, 540, 1500, 80, 320, '255,220,170', 0.08); motes(c, T, 25, '255,226,170', 0.35);
}
// ---------- 1500'ler misyon binası, Yukatan (B59 priest, be, list) ----------
function bgMission(c, T, o = {}) {
  c.drawImage(cached('mission', W, H, g => {
    g.fillStyle = '#E8DCC0'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(160,130,90,0.12)'; for (let i = 0; i < 60; i++) { ell(g, hsh(i) * W, hsh(i * 3) * 1300, 40 + hsh(i * 5) * 60, 14); g.fill(); }
    g.fillStyle = '#5A3A22'; for (let k = 0; k < 7; k++) g.fillRect(k * 170 - 20, 0, 40, 90); g.fillRect(0, 80, W, 30);
    // üç kemer, ardında orman
    for (let i = 0; i < 3; i++) { const x = 200 + i * 340; g.save(); g.beginPath(); g.moveTo(x - 120, 1250); g.lineTo(x - 120, 560); g.arc(x, 560, 120, Math.PI, 0); g.lineTo(x + 120, 1250); g.closePath(); g.clip(); g.fillStyle = lin(g, 0, 400, 0, 1250, [[0, '#F0B878'], [1, '#C8D8A0']]); g.fillRect(x - 130, 400, 260, 860); for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#3A6A3A' : '#2E5A30'; ell(g, x - 140 + k * 40, 900 + hsh(k + i) * 120, 70, 120); g.fill(); } g.fillStyle = '#2A4A2A'; g.fillRect(x - 130, 1100, 260, 160); g.restore(); g.strokeStyle = '#B8A07A'; g.lineWidth = 20; g.beginPath(); g.moveTo(x - 120, 1250); g.lineTo(x - 120, 560); g.arc(x, 560, 120, Math.PI, 0); g.lineTo(x + 120, 1250); g.stroke(); }
    g.fillStyle = '#8A6A4A'; g.fillRect(498, 200, 14, 90); g.fillRect(470, 230, 70, 14);
    g.fillStyle = '#B8885A'; g.fillRect(0, 1250, W, H - 1250); for (let r = 0; r < 10; r++) for (let k = 0; k < 9; k++) { g.strokeStyle = 'rgba(90,60,30,0.35)'; g.lineWidth = 3; g.strokeRect(k * 130 - (r % 2) * 65, 1250 + r * 70, 130, 70); }
  }), 0, 0);
  [[60, 1180], [1020, 1180]].forEach(([x, y], i) => { c.fillStyle = '#6A4A30'; c.fillRect(x - 8, y, 16, 120); c.fillStyle = '#F4EEDF'; c.fillRect(x - 10, y - 50, 20, 50); flame(c, x, y - 54, 0.55, T, i * 3); });
  shaft(c, 200, 450, 380, 1600, 90, 260, '255,226,170', 0.14); shaft(c, 540, 450, 680, 1600, 90, 260, '255,226,170', 0.14); motes(c, T, 25, '255,226,170', 0.4);
}
// ---------- kireçtaşı duvar / orman piramidi (B59 glyphs, final, hook) ----------
function bgStone(c, T) {
  c.drawImage(cached('stone', W, H, g => {
    g.fillStyle = '#B8A888'; g.fillRect(0, 0, W, H); for (let r = 0; r < 20; r++) { let x = -(r % 2) * 90; while (x < W) { const w = 140 + hsh(r * 31 + x) * 80; g.fillStyle = hsh(r * 7 + x) > 0.5 ? '#BEAE8E' : '#B0A080'; g.fillRect(x + 3, r * 100 + 3, w - 6, 94); g.fillStyle = 'rgba(0,0,0,0.06)'; for (let k = 0; k < 4; k++) { ell(g, x + hsh(x + k) * w, r * 100 + hsh(x * 3 + k) * 90, 10, 4); g.fill(); } x += w; } }
    g.strokeStyle = 'rgba(60,50,40,0.35)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { let x = hsh(i * 9) * W, y = hsh(i * 11) * H; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (hsh(i * 3 + k) - 0.5) * 60; y += 30 + hsh(i + k) * 30; g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = 'rgba(70,110,50,0.45)'; for (let i = 0; i < 40; i++) { ell(g, (hsh(i) > 0.5 ? 0 : W) + (hsh(i * 3) - 0.5) * 160, hsh(i * 5) * H, 40, 18); g.fill(); }
    [[30, 1], [1050, -1]].forEach(([x0, d]) => { g.strokeStyle = '#3A5A2A'; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, 0); for (let y = 0; y < H; y += 80) g.lineTo(x0 + d * (20 + Math.sin(y * 0.01) * 30), y); g.stroke(); for (let y = 40; y < H; y += 90) { g.fillStyle = '#4A7A3A'; ell(g, x0 + d * (30 + Math.sin(y * 0.01) * 30), y, 22, 12, d * 0.6); g.fill(); } });
  }), 0, 0);
}
function bgJungle(c, T) {   // gün batımında orman içinde basamaklı piramit
  c.drawImage(cached('jungle', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#E88A5A'], [1, '#F6D49A']]); g.fillRect(0, 0, W, H); glow(g, 760, 520, 360, '255,236,190', 0.7, 'source-over');
    ridge(g, 780, 120, 4.1, '#9A8A7A'); const py = 800; g.fillStyle = '#B8A888'; for (let i = 0; i < 6; i++) { const w = 700 - i * 100; g.beginPath(); g.rect(540 - w / 2, py - (i + 1) * 70, w, 70); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } g.fillStyle = '#A89878'; g.fillRect(480, py - 520, 120, 100); g.strokeRect(480, py - 520, 120, 100); g.fillStyle = INK; g.fillRect(522, py - 480, 36, 60); g.fillStyle = '#D8C8A0'; g.fillRect(510, py - 420, 60, 420);
    for (let l = 0; l < 3; l++) for (let i = 0; i < 16; i++) { g.fillStyle = ['#3A5A3A', '#2E4E30', '#203A24'][l]; ell(g, i * 75 + hsh(i + l) * 40, 800 + l * 70 + hsh(i * 3 + l) * 40, 80, 70 + l * 10); g.fill(); }
    g.fillStyle = '#1A3020'; g.fillRect(0, 960, W, H - 960);
  }), 0, 0);
  c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(T); c.fillStyle = '#F6E8D0'; for (let i = 0; i < 5; i++) { ell(c, ((i * 300 + T * 20) % (W + 400)) - 200, 780 + i * 25, 260, 30); c.fill(); } c.restore(); birds(c, T, 4, 250);
}
