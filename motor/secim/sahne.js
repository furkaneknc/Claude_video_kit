// ===== "Sen Seç" B01: kodla çizilmiş sinematik sahneler (çizgi roman + film ışığı) =====
// ART[n](c, lt, u): 1080x1920 uzayında çizer. lt = çekim içi saniye, u = çekim ilerlemesi (0..1)
const INK = '#14110F';
const HC = { skin: '#EEC39A', skinS: '#C98E67', hair: '#2A1E18', hood: '#E0A526', hoodS: '#A9750F', jean: '#1E2A44', shoe: '#F2EFE8' };
const FC = { skin: '#C98F66', skinS: '#9C6646', hair: '#1B1410', hood: '#25262B', hoodS: '#141418' };   // girişimci patron
const _cache = {};
function cached(key, w, h, fn) { if (!_cache[key]) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); _cache[key] = cv; } return _cache[key]; }
function inkS(c, w = 6) { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.2832); }
function fillInk(c, col, w = 6) { c.fillStyle = col; c.fill(); if (w) inkS(c, w); }
function rad(c, x, y, r, stops, comp) { const g = c.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([o, col]) => g.addColorStop(o, col)); c.save(); if (comp) c.globalCompositeOperation = comp; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
function lin(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function hsh(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function halftone(c, x0, y0, w, h, col, a = 0.12, step = 14) { c.save(); c.globalAlpha = a; c.fillStyle = col; for (let y = y0; y < y0 + h; y += step) for (let x = x0 + ((y / step) % 2) * step / 2; x < x0 + w; x += step) { c.beginPath(); c.arc(x, y, step * 0.28, 0, 6.283); c.fill(); } c.restore(); }
// sahneyi karartıp tek ışık kaynağı bırakır (film ışığı)
function darkness(c, x, y, r, a = 0.72, col = '6,8,18') { const g = c.createRadialGradient(x, y, r * 0.15, x, y, r); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${a})`); c.fillStyle = g; c.fillRect(-200, -200, 1480, 2320); }
function rain(c, T, n, a = 0.35, ang = 0.18, x0 = 0, y0 = 0, w = 1080, h = 1920, sp = 2200) {
  c.save(); c.strokeStyle = `rgba(200,220,255,${a})`; c.lineWidth = 2;
  for (let i = 0; i < n; i++) { const L = 30 + hsh(i) * 50, x = x0 + hsh(i * 3.1) * (w + 200) - 100, y = y0 + ((hsh(i * 7.7) * h + T * sp * (0.7 + hsh(i) * 0.6)) % (h + 100)) - 50; c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * ang, y + L); c.stroke(); }
  c.restore();
}
function dust(c, T, n, x0, y0, w, h, col = '255,220,160', a = 0.5) { c.save(); for (let i = 0; i < n; i++) { const x = x0 + ((hsh(i) * w + T * 12 * (hsh(i * 2) - 0.5) * 4) % w + w) % w, y = y0 + ((hsh(i * 5) * h - T * 18 * (0.3 + hsh(i * 3))) % h + h) % h, r = 1 + hsh(i * 9) * 3; c.fillStyle = `rgba(${col},${a * (0.4 + 0.6 * Math.sin(T * 2 + i))})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } c.restore(); }
function bokeh(c, T, n, x0, y0, w, h, cols, seed = 1) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const k = i + seed * 100, x = x0 + hsh(k) * w, y = y0 + hsh(k * 2.3) * h, r = 8 + hsh(k * 4.1) * 26, col = cols[i % cols.length], f = 0.5 + 0.5 * Math.sin(T * (0.8 + hsh(k) * 2) + k); rad(c, x, y, r, [[0, `rgba(${col},${0.55 * f})`], [0.6, `rgba(${col},${0.25 * f})`], [1, `rgba(${col},0)`]]); } c.restore(); }
const blinkAt = (T, seed = 0) => { const p = (T + seed) % 3.7; return p < 0.12 ? 1 - Math.abs(p - 0.06) / 0.06 : 0; };

// ---------- KAHRAMAN: kafa ----------
// o: expr ('neutral'|'shock'|'worried'|'smile'|'grin'|'determined'|'awe'), look [x,y], blink 0..1, light ('below'|'left'|'right'|'top'), who ('H'|'F'), sweat 0..1, tilt
function head2(c, x, y, s, o = {}) {
  const P = o.who === 'F' ? FC : HC, ex = o.expr || 'neutral', lk = o.look || [0, 0], bl = o.blink || 0;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  // boyun
  c.beginPath(); c.moveTo(-34, 70); c.lineTo(-30, 150); c.lineTo(30, 150); c.lineTo(34, 70); c.closePath(); fillInk(c, P.skinS, 5);
  // arka saç
  if (o.who === 'F') { c.fillStyle = P.hair; for (let i = 0; i < 16; i++) { const a = Math.PI * (0.95 + i / 15 * 1.1); ell(c, Math.cos(a) * 92, -20 + Math.sin(a) * 105, 34, 34); c.fill(); inkS(c, 4); } }
  else { ell(c, 0, -30, 100, 100); fillInk(c, P.hair, 6); }
  // kulaklar
  [-1, 1].forEach(d => { ell(c, d * 90, 8, 18, 26); fillInk(c, P.skin, 5); });
  // yüz
  c.beginPath(); c.moveTo(-86, -40); c.bezierCurveTo(-92, 40, -60, 108, 0, 112); c.bezierCurveTo(60, 108, 92, 40, 86, -40); c.bezierCurveTo(80, -110, -80, -110, -86, -40); c.closePath();
  c.fillStyle = P.skin; c.fill();
  // gölge (ışığa göre)
  c.save(); c.clip(); const L = o.light || 'left';
  c.fillStyle = P.skinS; c.globalAlpha = 0.85;
  if (L === 'left') { ell(c, 70, 10, 60, 140); c.fill(); } else if (L === 'right') { ell(c, -70, 10, 60, 140); c.fill(); }
  else if (L === 'below') { c.fillRect(-100, -120, 200, 80); ell(c, 0, -60, 120, 40); c.fill(); }
  else { c.fillRect(-100, 70, 200, 60); }
  c.globalAlpha = 1; if (o.who !== 'F') halftone(c, -90, 50, 180, 70, '#6B3E22', 0.14, 10);   // sakal gölgesi
  c.restore();
  c.beginPath(); c.moveTo(-86, -40); c.bezierCurveTo(-92, 40, -60, 108, 0, 112); c.bezierCurveTo(60, 108, 92, 40, 86, -40); inkS(c, 6);
  // gözler
  const ey = -4, eh = { shock: 30, awe: 28, worried: 24, determined: 15, smile: 18, grin: 14 }[ex] || 22;
  [-1, 1].forEach(d => {
    const ex0 = d * 36; c.save(); c.translate(ex0, ey); c.scale(1, Math.max(0.08, 1 - bl));
    ell(c, 0, 0, 20, eh); c.fillStyle = '#FFFDF6'; c.fill(); inkS(c, 4);
    const pr = ex === 'shock' ? 7 : 10; ell(c, lk[0] * 8, lk[1] * 8 + 2, pr, pr); c.fillStyle = INK; c.fill();
    ell(c, lk[0] * 8 + 4, lk[1] * 8 - 3, 3, 3); c.fillStyle = '#fff'; c.fill();
    if (ex === 'determined') { c.fillStyle = P.skin; c.fillRect(-24, -eh - 4, 48, eh * 0.7); c.beginPath(); c.moveTo(-22, -eh * 0.35); c.lineTo(22, -eh * 0.35); inkS(c, 4); }
    c.restore();
  });
  // kaşlar
  const br = { shock: [-0.1, -26], awe: [-0.05, -24], worried: [0.35, -14], determined: [-0.35, -8], smile: [0, -14], grin: [0, -14], neutral: [0, -14] }[ex] || [0, -14];
  [-1, 1].forEach(d => { c.save(); c.translate(d * 36, ey - eh - 10 + br[1] + 14); c.rotate(d * br[0]); c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(0, -8, 22, 0); c.lineWidth = 9; c.strokeStyle = P.hair; c.lineCap = 'round'; c.stroke(); c.restore(); });
  // burun
  c.beginPath(); c.moveTo(-4, 14); c.quadraticCurveTo(-12, 38, 0, 42); c.quadraticCurveTo(8, 44, 12, 38); inkS(c, 4);
  // ağız
  c.beginPath(); const my = 68;
  if (ex === 'shock' || ex === 'awe') { ell(c, 0, my, ex === 'shock' ? 16 : 11, ex === 'shock' ? 22 : 14); c.fillStyle = '#5A1E1E'; c.fill(); inkS(c, 4); }
  else if (ex === 'smile') { c.moveTo(-26, my - 6); c.quadraticCurveTo(0, my + 16, 26, my - 6); inkS(c, 5); }
  else if (ex === 'grin') { c.moveTo(-34, my - 10); c.quadraticCurveTo(0, my + 30, 34, my - 10); c.closePath(); c.fillStyle = '#fff'; c.fill(); inkS(c, 5); }
  else if (ex === 'worried') { c.moveTo(-24, my + 4); c.bezierCurveTo(-10, my - 6, 10, my + 10, 24, my); inkS(c, 5); }
  else if (ex === 'determined') { c.moveTo(-20, my); c.lineTo(20, my - 2); inkS(c, 6); }
  else { c.moveTo(-18, my); c.quadraticCurveTo(0, my + 4, 18, my); inkS(c, 5); }
  // ön saç (dağınık perçem)
  if (o.who !== 'F') {
    c.beginPath(); c.moveTo(-96, -20); c.bezierCurveTo(-110, -120, -40, -150, 10, -140); c.bezierCurveTo(80, -150, 112, -90, 96, -24);
    c.lineTo(80, -52); c.lineTo(62, -30); c.lineTo(48, -64); c.lineTo(22, -36); c.lineTo(8, -70); c.lineTo(-18, -38); c.lineTo(-36, -68); c.lineTo(-58, -40); c.lineTo(-72, -62); c.closePath();
    fillInk(c, P.hair, 6);
    c.save(); c.globalAlpha = 0.35; c.strokeStyle = '#6A4E3E'; c.lineWidth = 4; [[-50, -120, -20, -80], [0, -132, 20, -90], [40, -128, 60, -84]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + 10, (b + e) / 2, d, e); c.stroke(); }); c.restore();
  }
  // gözlük
  if (o.who !== 'F') {
    c.strokeStyle = '#1A1A1A'; c.lineWidth = 5; [-1, 1].forEach(d => { ell(c, d * 37, ey, 33, 31); c.stroke(); });
    c.beginPath(); c.moveTo(-5, ey - 4); c.quadraticCurveTo(0, ey - 10, 5, ey - 4); c.stroke(); c.beginPath(); c.moveTo(-70, ey - 6); c.lineTo(-88, ey - 12); c.moveTo(70, ey - 6); c.lineTo(88, ey - 12); c.stroke();
    c.save(); c.globalAlpha = 0.55; c.strokeStyle = o.glint || '#FFFFFF'; c.lineWidth = 4; [-1, 1].forEach(d => { c.beginPath(); c.arc(d * 37, ey, 24, -2.4, -1.7); c.stroke(); }); c.restore();
  }
  // ter damlası
  if (o.sweat) { const sy = -60 + o.sweat * 60; c.save(); c.translate(-80, sy); c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(12, 4, 0, 10); c.quadraticCurveTo(-12, 4, 0, -18); c.fillStyle = '#BFE6FF'; c.fill(); inkS(c, 3); c.restore(); }
  c.restore();
}
// ---------- gövde (kapüşonlu) ----------
function torso(c, x, y, s, o = {}) {
  const P = o.who === 'F' ? FC : HC; c.save(); c.translate(x, y); c.scale(s, s);
  // kapüşon arkası
  c.beginPath(); c.moveTo(-110, 10); c.quadraticCurveTo(0, -40, 110, 10); c.lineTo(80, 50); c.lineTo(-80, 50); c.closePath(); fillInk(c, P.hoodS, 6);
  // gövde
  c.beginPath(); c.moveTo(-70, 20); c.bezierCurveTo(-170, 30, -200, 90, -205, 200); c.lineTo(-210, 520); c.lineTo(210, 520); c.lineTo(205, 200); c.bezierCurveTo(200, 90, 170, 30, 70, 20); c.closePath();
  c.fillStyle = P.hood; c.fill(); c.save(); c.clip(); c.fillStyle = P.hoodS; c.globalAlpha = 0.9; if ((o.light || 'left') === 'left') { c.fillRect(60, 0, 200, 600); } else { c.fillRect(-260, 0, 200, 600); } c.globalAlpha = 1; halftone(c, -210, 260, 420, 260, '#000', 0.10, 12); c.restore(); inkS(c, 6);
  // yaka + ipler
  c.beginPath(); c.moveTo(-70, 20); c.quadraticCurveTo(0, 90, 70, 20); inkS(c, 6);
  if (o.who !== 'F') { c.strokeStyle = '#F4EEE2'; c.lineWidth = 7; [[-24, 70, -30, 190], [24, 70, 30, 180]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a - 4, (b + e) / 2, d, e); c.stroke(); }); }
  // cep
  c.beginPath(); c.moveTo(-110, 380); c.lineTo(110, 380); c.lineTo(130, 500); c.moveTo(-110, 380); c.lineTo(-130, 500); inkS(c, 5);
  c.restore();
}
// el: x,y bilek, rot yön, s ölçek; o.grip true ise yumruk
function hand(c, x, y, s, rot, P = HC, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.beginPath(); c.moveTo(-26, 0); c.lineTo(-30, 50); c.quadraticCurveTo(-30, 92, 0, 96); c.quadraticCurveTo(32, 94, 32, 54); c.lineTo(28, 0); c.closePath(); fillInk(c, P.skin, 5);
  if (!o.grip) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-14 + i * 14, 62); c.lineTo(-14 + i * 14, 88); inkS(c, 3); }
  c.beginPath(); c.moveTo(-28, 30); c.quadraticCurveTo(-56, 44, -46, 70); c.quadraticCurveTo(-36, 76, -26, 60); fillInk(c, P.skin, 5);
  c.restore();
}
function sleeve(c, x0, y0, x1, y1, w, P = HC) { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2; c.beginPath(); c.moveTo(x0 + nx, y0 + ny); c.lineTo(x1 + nx * 0.8, y1 + ny * 0.8); c.lineTo(x1 - nx * 0.8, y1 - ny * 0.8); c.lineTo(x0 - nx, y0 - ny); c.closePath(); fillInk(c, P.hood, 6); }
function phone(c, x, y, s, rot, T, glow = 1, ui = null) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = '#0E0F12'; c.beginPath(); c.roundRect(-70, -140, 140, 280, 22); c.fill(); inkS(c, 5);
  c.fillStyle = `rgba(190,220,255,${0.85 * glow})`; c.beginPath(); c.roundRect(-60, -128, 120, 256, 14); c.fill();
  if (ui) ui(c);
  c.restore();
}

// ---------- SAHNELER ----------
const ART = {};
// 01 — Kanca: aşırı yakın, telefon iki bildirim, yüz alttan aydınlanıyor
ART['01'] = (c, lt, u) => {
  c.fillStyle = '#07080D'; c.fillRect(0, 0, 1080, 1920);
  bokeh(c, lt, 14, 0, 0, 1080, 900, ['255,170,80', '120,160,255'], 3);
  const sh = Math.sin(lt * 30) * 2 * Math.max(0, 1 - lt / 0.6);
  c.save(); c.translate(sh, 0);
  head2(c, 540, 560 - u * 30, 3.4, { expr: lt > 0.5 ? 'shock' : 'neutral', light: 'below', look: [0, 0.6], blink: blinkAt(lt, 1.5) });
  // alttan mavi telefon ışığı
  rad(c, 540, 1250, 1100, [[0, 'rgba(150,200,255,0.55)'], [0.5, 'rgba(90,140,255,0.15)'], [1, 'rgba(0,0,0,0)']], 'screen');
  darkness(c, 540, 1000, 1150, 0.75);
  // eller + telefon (ön plan)
  const py = 1120 - u * 60;
  phone(c, 540, py, 2.7, 0, lt, 0.9 + 0.1 * Math.sin(lt * 8), cc => {
    [['TEKLİF', 'Plaza A.Ş. · İK', -1], ['TEKLİF', 'Girişim · Kurucu', 0.6]].forEach(([a, b, t0], i) => {
      const p = easeOutBack(clamp((lt - t0) / 0.35)); if (p <= 0) return; cc.save(); cc.translate(0, -70 + i * 72); cc.scale(p, p);
      cc.fillStyle = '#FFFFFF'; cc.beginPath(); cc.roundRect(-54, -28, 108, 56, 10); cc.fill();
      cc.fillStyle = i ? '#E0A526' : '#2F5BD3'; cc.beginPath(); cc.roundRect(-48, -20, 18, 18, 5); cc.fill();
      cc.fillStyle = '#111'; cc.font = '11px "SB"'; cc.textAlign = 'left'; cc.fillText(a, -24, -7); cc.font = '9px "SBB"'; cc.fillStyle = '#555'; cc.fillText(b, -48, 14); cc.restore();
    });
  });
  sleeve(c, 40, 1980, 150, py + 120, 200); sleeve(c, 1040, 1980, 930, py + 120, 200);
  hand(c, 215, py + 40, 2.4, -1.75, HC, { grip: 1 }); hand(c, 865, py + 40, 2.4, 1.75, HC, { grip: 1 });
  c.restore();
};
// 02 — Kiralık oda, gece, yağmur
ART['02'] = (c, lt, u) => {
  const bg = cached('r02', 1080, 1920, k => {
    k.fillStyle = '#1B1A22'; k.fillRect(0, 0, 1080, 1920);
    // duvar kâğıdı çizgileri
    k.strokeStyle = 'rgba(255,255,255,0.04)'; k.lineWidth = 10; for (let x = 0; x < 1080; x += 46) { k.beginPath(); k.moveTo(x, 0); k.lineTo(x, 1300); k.stroke(); }
    // soyulmuş kâğıt
    k.fillStyle = '#2A2630'; k.beginPath(); k.moveTo(860, 300); k.lineTo(960, 280); k.lineTo(940, 380); k.closePath(); k.fill();
    // zemin
    k.fillStyle = lin(k, 0, 1300, 0, 1920, [[0, '#231C18'], [1, '#120E0C']]); k.fillRect(0, 1300, 1080, 620);
    k.strokeStyle = 'rgba(0,0,0,0.35)'; k.lineWidth = 3; for (let i = 0; i < 8; i++) { k.beginPath(); k.moveTo(0, 1320 + i * 80); k.lineTo(1080, 1320 + i * 80); k.stroke(); }
    // pencere çerçevesi
    k.fillStyle = '#0B1020'; k.fillRect(120, 260, 420, 560); k.lineWidth = 16; k.strokeStyle = '#3A3036'; k.strokeRect(120, 260, 420, 560); k.beginPath(); k.moveTo(330, 260); k.lineTo(330, 820); k.moveTo(120, 540); k.lineTo(540, 540); k.stroke();
    // yatak
    k.fillStyle = '#3B3A55'; k.beginPath(); k.roundRect(-40, 1180, 900, 220, 20); k.fill(); k.strokeStyle = INK; k.lineWidth = 6; k.stroke();
    k.fillStyle = '#4A4A6A'; k.beginPath(); k.roundRect(-40, 1150, 900, 80, 30); k.fill(); k.stroke();
    k.fillStyle = '#D9D2C2'; k.beginPath(); k.roundRect(30, 1090, 220, 90, 40); k.fill(); k.stroke();
    // masa + faturalar
    k.fillStyle = '#4A3326'; k.fillRect(840, 1060, 240, 24); k.fillRect(860, 1084, 20, 300); k.strokeRect(840, 1060, 240, 24);
    for (let i = 0; i < 6; i++) { k.save(); k.translate(930 + (i % 2) * 8, 1050 - i * 9); k.rotate((hsh(i) - 0.5) * 0.2); k.fillStyle = i % 2 ? '#EDE6D6' : '#F7F1E3'; k.fillRect(-70, -6, 140, 10); k.restore(); }
    k.save(); k.translate(950, 1000); k.rotate(-0.1); k.fillStyle = '#F7F1E3'; k.fillRect(-60, -40, 120, 80); k.fillStyle = '#C0392B'; k.font = '22px "SB"'; k.textAlign = 'center'; k.fillText('ÖDENMEDİ', 0, 8); k.restore();
    // lamba
    k.fillStyle = '#2B2B2B'; k.fillRect(985, 900, 10, 160); k.fillStyle = '#C8902E'; k.beginPath(); k.moveTo(940, 900); k.lineTo(1040, 900); k.lineTo(1010, 830); k.lineTo(970, 830); k.closePath(); k.fill(); k.lineWidth = 5; k.stroke();
  });
  const p = lt * 6;
  c.save(); c.translate(-p * 0.5, 0);
  // pencere dışı şehir + yağmur
  c.save(); c.beginPath(); c.rect(120, 260, 420, 560); c.clip(); c.fillStyle = '#0B1224'; c.fillRect(100, 240, 460, 600);
  bokeh(c, lt, 22, 110, 450, 440, 380, ['255,190,90', '255,120,80', '140,180,255'], 7);
  rain(c, lt, 60, 0.4, 0.2, 110, 250, 440, 580, 1500); c.restore();
  c.drawImage(bg, 0, 0);
  c.restore();
  // karakter yatağın kenarında oturuyor, telefona bakıyor
  c.save(); c.translate(-p * 1.2, 0);
  const bx = 520, by = 1180;
  c.fillStyle = HC.jean; c.beginPath(); c.roundRect(bx - 120, by - 30, 240, 90, 30); c.fill(); inkS(c, 6);
  c.beginPath(); c.roundRect(bx - 115, by + 40, 90, 260, 30); c.fill(); inkS(c, 6); c.beginPath(); c.roundRect(bx + 25, by + 40, 90, 260, 30); c.fill(); inkS(c, 6);
  [[bx - 70], [bx + 70]].forEach(([x]) => { c.beginPath(); c.roundRect(x - 62, by + 285, 124, 50, 22); fillInk(c, HC.shoe, 6); });
  torso(c, bx, by - 470, 0.95, { light: 'right' });
  head2(c, bx, by - 560, 1.25, { expr: 'worried', look: [0.1, 0.9], light: 'right', blink: blinkAt(lt, 0.7), tilt: 0.08 });
  sleeve(c, bx - 170, by - 360, bx - 60, by - 120, 80); sleeve(c, bx + 170, by - 360, bx + 60, by - 120, 80);
  phone(c, bx, by - 110, 0.6, 0.1, lt, 1); hand(c, bx - 50, by - 150, 0.9, -0.3, HC, { grip: 1 }); hand(c, bx + 50, by - 150, 0.9, 0.3, HC, { grip: 1 });
  c.restore();
  // ışık: sıcak lamba sağda + telefon mavisi
  rad(c, 1000, 880, 700, [[0, 'rgba(255,190,100,0.55)'], [1, 'rgba(255,160,60,0)']], 'screen');
  rad(c, 520, 1060, 380, [[0, 'rgba(150,200,255,0.45)'], [1, 'rgba(0,0,0,0)']], 'screen');
  darkness(c, 760, 1000, 1050, 0.6);
  // ön plan karyola direği (bulanık)
  c.save(); c.translate(-p * 3, 0); c.fillStyle = '#0A0806'; c.fillRect(-30 + 60, 900, 70, 1100); c.restore();
};
// 03 — Plaza: alttan dev cam kule, gün batımı
ART['03'] = (c, lt, u) => {
  c.fillStyle = lin(c, 0, 0, 0, 1920, [[0, '#2A1B3D'], [0.45, '#C8553D'], [0.75, '#F2A541'], [1, '#FFD89A']]); c.fillRect(0, 0, 1080, 1920);
  rad(c, 820, 1450, 520, [[0, 'rgba(255,240,200,0.95)'], [0.2, 'rgba(255,200,120,0.6)'], [1, 'rgba(255,150,80,0)']], 'screen');
  // yan binalar
  c.save(); c.translate(lt * 4, 0);
  [[-40, 900, 260], [170, 1100, 160], [880, 700, 280]].forEach(([x, y, w]) => { c.fillStyle = '#2B2038'; c.fillRect(x, y, w, 1920 - y); c.fillStyle = 'rgba(255,200,120,0.25)'; for (let yy = y + 30; yy < 1800; yy += 50) for (let xx = x + 20; xx < x + w - 20; xx += 40) if (hsh(xx * yy) > 0.55) c.fillRect(xx, yy, 18, 26); });
  c.restore();
  // ana kule (perspektif, yukarı daralan)
  const topW = 120, botW = 760, cx = 540, yT = -40, yB = 1720;
  c.save(); c.beginPath(); c.moveTo(cx - botW / 2, yB); c.lineTo(cx - topW / 2, yT); c.lineTo(cx + topW / 2, yT); c.lineTo(cx + botW / 2, yB); c.closePath();
  c.fillStyle = lin(c, cx - botW / 2, 0, cx + botW / 2, 0, [[0, '#1C2A44'], [0.5, '#35507A'], [0.52, '#7FA3CF'], [1, '#22304D']]); c.fill(); c.clip();
  // cam paneller
  c.strokeStyle = 'rgba(10,15,30,0.7)'; c.lineWidth = 4;
  for (let i = 0; i <= 14; i++) { const t = i / 14; c.beginPath(); c.moveTo(cx - botW / 2 + botW * t, yB); c.lineTo(cx - topW / 2 + topW * t, yT); c.stroke(); }
  for (let j = 0; j < 40; j++) { const y = yB - Math.pow(j / 40, 0.7) * (yB - yT); c.beginPath(); c.moveTo(0, y); c.lineTo(1080, y); c.stroke(); }
  // gün batımı yansıması (kayan)
  const ry = 1100 - lt * 40; rad(c, 620, ry, 500, [[0, 'rgba(255,200,130,0.7)'], [1, 'rgba(255,150,80,0)']], 'screen');
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(560 + lt * 20, 1720); c.lineTo(600 + lt * 20, 1720); c.lineTo(546, -40); c.lineTo(540, -40); c.fill();
  c.restore(); c.beginPath(); c.moveTo(cx - botW / 2, yB); c.lineTo(cx - topW / 2, yT); c.lineTo(cx + topW / 2, yT); c.lineTo(cx + botW / 2, yB); inkS(c, 7);
  // zemin
  c.fillStyle = '#1A1220'; c.fillRect(0, 1700, 1080, 300);
  // kuşlar
  for (let i = 0; i < 6; i++) { const x = ((200 + i * 140 + lt * 60) % 1200) - 60, y = 500 + hsh(i) * 300 + Math.sin(lt * 3 + i) * 10, f = Math.sin(lt * 12 + i) * 8; c.beginPath(); c.moveTo(x - 16, y - f); c.quadraticCurveTo(x - 6, y - 6, x, y); c.quadraticCurveTo(x + 6, y - 6, x + 16, y - f); c.strokeStyle = '#1A1020'; c.lineWidth = 3; c.stroke(); }
  // küçük karakter (arkadan, yukarı bakıyor)
  c.save(); c.translate(500, 1700); c.scale(0.55, 0.55);
  c.fillStyle = HC.jean; c.fillRect(-40, -150, 34, 150); c.fillRect(6, -150, 34, 150); c.fillStyle = HC.hood; c.beginPath(); c.roundRect(-70, -360, 140, 220, 40); c.fill(); inkS(c, 6);
  c.fillStyle = '#1E2A44'; c.beginPath(); c.roundRect(-56, -340, 112, 150, 20); c.fill(); inkS(c, 5);   // sırt çantası
  ell(c, 0, -420, 58, 62); fillInk(c, HC.hair, 6); c.restore();
  rad(c, 500, 1500, 400, [[0, 'rgba(255,220,150,0.25)'], [1, 'rgba(0,0,0,0)']], 'screen');
};
// 04 — Omuz üstünden laptop, gece
ART['04'] = (c, lt, u) => {
  c.fillStyle = '#0A0C14'; c.fillRect(0, 0, 1080, 1920);
  // pencere yansıması
  c.fillStyle = '#0F1424'; c.fillRect(80, 160, 920, 700); bokeh(c, lt, 16, 90, 300, 900, 500, ['255,190,90', '140,180,255'], 11);
  c.save(); c.globalAlpha = 0.18; head2(c, 700, 520, 1.3, { expr: 'determined', light: 'below', look: [0, 0.5] }); c.restore();
  // masa
  c.fillStyle = '#1E1612'; c.fillRect(0, 1300, 1080, 620);
  // laptop
  c.save(); c.translate(600, 1180); c.rotate(-0.04);
  c.fillStyle = '#1B1D22'; c.beginPath(); c.roundRect(-330, -430, 660, 440, 18); c.fill(); inkS(c, 6);
  c.fillStyle = lin(c, 0, -410, 0, -10, [[0, '#DDE7F7'], [1, '#B8C8E6']]); c.beginPath(); c.roundRect(-305, -405, 610, 390, 10); c.fill();
  c.fillStyle = '#2F5BD3'; c.fillRect(-280, -380, 560, 50); c.fillStyle = '#fff'; c.font = '28px "SB"'; c.textAlign = 'left'; c.fillText('KIDEMSİZ UZMAN · PLAZA A.Ş.', -262, -346);
  c.fillStyle = '#9AA8C2'; for (let i = 0; i < 7; i++) c.fillRect(-270, -300 + i * 34, 520 - (i % 3) * 90, 12);
  c.fillStyle = '#E0A526'; c.fillRect(-270, -300 + 7 * 34 + 10, 200, 14);
  c.fillStyle = '#2A2D33'; c.beginPath(); c.moveTo(-360, 10); c.lineTo(360, 10); c.lineTo(400, 70); c.lineTo(-400, 70); c.closePath(); c.fill(); inkS(c, 6);
  c.restore();
  rad(c, 600, 980, 900, [[0, 'rgba(170,200,255,0.5)'], [1, 'rgba(0,0,0,0)']], 'screen');
  // ön plan: omuz + kafa arkası (silüet)
  c.save(); c.translate(-u * 30, 0);
  c.beginPath(); c.moveTo(-100, 1920); c.lineTo(-100, 1450); c.bezierCurveTo(40, 1330, 260, 1320, 360, 1420); c.lineTo(420, 1920); c.closePath(); fillInk(c, HC.hoodS, 8);
  c.fillStyle = 'rgba(255,220,120,0.5)'; c.fillRect(300, 1400, 20, 500);
  ell(c, 160, 1180, 190, 200); fillInk(c, HC.hair, 8);
  c.strokeStyle = 'rgba(150,190,255,0.7)'; c.lineWidth = 6; c.beginPath(); c.arc(160, 1180, 192, -1.0, 0.3); c.stroke();   // kenar ışığı
  c.strokeStyle = '#111'; c.lineWidth = 10; c.beginPath(); c.moveTo(330, 1150); c.lineTo(360, 1170); c.stroke();
  c.restore();
  darkness(c, 600, 1000, 1000, 0.55);
};
// 05 — Girişim ofisi (sıcak loft)
ART['05'] = (c, lt, u) => {
  const bg = cached('r05', 1080, 1920, k => {
    k.fillStyle = '#7A3E2C'; k.fillRect(0, 0, 1080, 1920);
    for (let y = 0; y < 1300; y += 40) for (let x = ((y / 40) % 2) * 50 - 50; x < 1080; x += 100) { k.fillStyle = hsh(x * 3 + y) > 0.5 ? '#8A4A34' : '#6E3626'; k.fillRect(x + 3, y + 3, 94, 34); }
    k.fillStyle = '#3A2A22'; k.fillRect(0, 1300, 1080, 620);
    // beyaz tahta
    k.fillStyle = '#F2F2EC'; k.fillRect(560, 380, 440, 300); k.strokeStyle = INK; k.lineWidth = 6; k.strokeRect(560, 380, 440, 300);
    k.strokeStyle = '#2F5BD3'; k.lineWidth = 5; k.beginPath(); k.moveTo(600, 620); k.lineTo(700, 560); k.lineTo(780, 590); k.lineTo(900, 440); k.stroke(); k.beginPath(); k.moveTo(880, 440); k.lineTo(900, 440); k.lineTo(895, 462); k.stroke();
    k.strokeStyle = '#D9452B'; k.beginPath(); k.arc(640, 450, 30, 0, 6.283); k.stroke(); k.fillStyle = '#111'; k.font = '34px "SB"'; k.fillText('MVP!', 700, 470);
    // bitkiler
    [[80, 1220], [1000, 1250]].forEach(([x, y]) => { k.fillStyle = '#B4562E'; k.fillRect(x - 40, y, 80, 90); for (let i = 0; i < 9; i++) { k.save(); k.translate(x, y); k.rotate(-1.2 + i * 0.3); k.fillStyle = i % 2 ? '#3E8E5A' : '#2F6E45'; ell(k, 0, -80, 22, 80); k.fill(); k.restore(); } });
    // masa + pizza
    k.fillStyle = '#C89A62'; k.fillRect(220, 1260, 620, 30); k.fillRect(240, 1290, 20, 260); k.fillRect(800, 1290, 20, 260);
    k.fillStyle = '#E9D7B0'; k.fillRect(260, 1215, 180, 45); k.fillStyle = '#C0392B'; k.fillRect(300, 1228, 100, 8);
    k.fillStyle = '#2A2D33'; k.fillRect(520, 1180, 200, 80);
  });
  c.save(); c.translate(-lt * 4, 0); c.drawImage(bg, 0, 0);
  // çalışanlar (yumuşak, arka plan)
  c.save(); c.globalAlpha = 0.9;
  [[200, 1180, '#3E8E5A', 'smile'], [430, 1150, '#2F5BD3', 'grin'], [760, 1160, '#D9452B', 'smile'], [960, 1190, '#7D4BA8', 'neutral']].forEach(([x, y, col, ex], i) => {
    const bob = Math.sin(lt * 2 + i) * 4; c.save(); c.translate(x, y + bob); c.scale(0.45, 0.45);
    c.beginPath(); c.roundRect(-160, -40, 320, 360, 60); fillInk(c, col, 8);
    c.restore(); head2(c, x, y - 70 + bob, 0.55, { who: i % 2 ? 'F' : 'H', expr: ex, light: 'top', blink: blinkAt(lt, i), look: [i % 2 ? 1 : -1, 0] });
  });
  c.restore();
  // ip ışıklar
  for (let i = 0; i < 18; i++) { const x = i * 64 + 20, y = 140 + Math.sin(i * 0.5) * 40 + 30; const f = 0.6 + 0.4 * Math.sin(lt * 3 + i * 1.7); rad(c, x, y, 40, [[0, `rgba(255,210,120,${f})`], [1, 'rgba(255,200,100,0)']], 'lighter'); c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc(x, y, 7, 0, 6.283); c.fill(); }
  c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 18; i++) { const x = i * 64 + 20, y = 140 + Math.sin(i * 0.5) * 40 + 30; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  c.restore();
  rad(c, 540, 700, 1200, [[0, 'rgba(255,180,90,0.3)'], [1, 'rgba(0,0,0,0)']], 'screen');
  // kahraman kapıda (ön plan sağ)
  c.save(); c.translate(-lt * 12, 0);
  c.fillStyle = '#1A1210'; c.fillRect(760, 0, 60, 1920);
  torso(c, 820, 1560, 1.25, { light: 'left' }); head2(c, 820, 1430, 1.6, { expr: 'smile', light: 'left', look: [-0.8, 0], blink: blinkAt(lt, 2.2) });
  c.fillStyle = '#1E2A44'; c.fillRect(1030, 1300, 60, 300);
  c.restore();
  darkness(c, 540, 900, 1300, 0.45, '20,8,4');
};
// 06 — Genç patron el sıkışma
ART['06'] = (c, lt, u) => {
  c.fillStyle = '#5C2E22'; c.fillRect(0, 0, 1080, 1920);
  bokeh(c, lt, 24, 0, 0, 1080, 1000, ['255,200,110', '255,150,90'], 5);
  // patron (sol) ve kahraman (sağ)
  const push = Math.sin(clamp(lt / 0.6) * Math.PI / 2);
  torso(c, 250, 1060, 1.15, { who: 'F', light: 'right' }); head2(c, 250, 930, 1.5, { who: 'F', expr: 'grin', light: 'right', look: [1, 0], blink: blinkAt(lt, 0.4) });
  torso(c, 840, 1080, 1.15, { light: 'left' }); head2(c, 840, 950, 1.5, { expr: 'worried', light: 'left', look: [-1, 0.1], blink: blinkAt(lt, 1.9) });
  // patron el uzatıyor, kahraman henüz uzatmıyor (karar verilmedi)
  const hx = 520 + 40 * push, hy = 1360;
  sleeve(c, 380, 1230, hx - 30, hy, 90, FC); hand(c, hx, hy, 1.2, -1.6, FC);
  // masa ön planda
  c.fillStyle = '#3A2418'; c.fillRect(0, 1560, 1080, 400); c.fillStyle = '#4E3020'; c.fillRect(0, 1540, 1080, 40);
  // kupalar + buhar
  [[200, 1500], [880, 1510]].forEach(([x, y], i) => { c.beginPath(); c.roundRect(x - 50, y - 70, 100, 110, 12); fillInk(c, i ? '#F2EFE8' : '#E0A526', 6); c.beginPath(); c.arc(x + 58, y - 20, 22, -1.2, 1.2); inkS(c, 8);
    c.save(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 6; for (let k = 0; k < 2; k++) { c.beginPath(); for (let s = 0; s < 20; s++) { const yy = y - 90 - s * 10, xx = x - 15 + k * 30 + Math.sin(lt * 3 + s * 0.4 + k) * 10; s ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.globalAlpha = 0.6; c.stroke(); } c.restore(); });
  // laptop arkası
  c.fillStyle = '#2A2D33'; c.beginPath(); c.roundRect(420, 1440, 240, 110, 10); c.fill(); inkS(c, 5); c.fillStyle = '#E8E8E8'; c.beginPath(); c.arc(540, 1495, 14, 0, 6.283); c.fill();
  rad(c, 540, 500, 1100, [[0, 'rgba(255,190,110,0.35)'], [1, 'rgba(0,0,0,0)']], 'screen');
  darkness(c, 540, 1100, 1200, 0.5, '20,8,4');
};
// 07 — Hisse: elinde parlayan belge, üstte ikiye bölünen hayal
ART['07'] = (c, lt, u) => {
  c.fillStyle = lin(c, 0, 0, 0, 1920, [[0, '#1A1030'], [1, '#0A0814']]); c.fillRect(0, 0, 1080, 1920);
  dust(c, lt, 70, 0, 0, 1080, 1920, '200,170,255', 0.5);
  // hayal balonu
  c.save(); c.globalAlpha = 0.92;
  c.save(); c.beginPath(); c.rect(60, 180, 470, 700); c.clip(); c.fillStyle = '#2A1A3A'; c.fillRect(60, 180, 470, 700);
  // iskambil evi çöküyor
  const fall = clamp((lt - 0.4) / 1.6);
  for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) {
    const k = r * 5 + i, bx = 295 + (i - r / 2) * 90, by = 400 + r * 110, fx = (hsh(k) - 0.5) * 300 * fall, fy = fall * fall * (500 + hsh(k * 2) * 300), rot = (hsh(k * 3) - 0.5) * 3 * fall;
    c.save(); c.translate(bx + fx, by + fy); c.rotate(rot);
    [-1, 1].forEach(d => { c.save(); c.rotate(d * 0.32); c.fillStyle = '#F4EEDF'; c.fillRect(-28, -55, 56, 110); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-28, -55, 56, 110); c.fillStyle = d > 0 ? '#C0392B' : '#111'; c.font = '30px "SB"'; c.textAlign = 'center'; c.fillText(d > 0 ? '♥' : '♠', 0, 12); c.restore(); });
    c.restore();
  }
  rad(c, 295, 800, 300, [[0, 'rgba(255,60,60,0.25)'], [1, 'rgba(0,0,0,0)']], 'screen');
  c.restore();
  c.save(); c.beginPath(); c.rect(550, 180, 470, 700); c.clip(); c.fillStyle = '#16203A'; c.fillRect(550, 180, 470, 700);
  // sıcak küçük daire, ışıklar yanıyor
  c.fillStyle = '#3A3050'; c.fillRect(620, 380, 330, 460); c.beginPath(); c.moveTo(600, 390); c.lineTo(785, 260); c.lineTo(970, 390); c.closePath(); c.fill(); inkS(c, 6);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 2; i++) { const on = (lt > 2.2 + (r * 2 + i) * 0.18) ? 1 : 0.15; c.fillStyle = `rgba(255,200,110,${on})`; c.fillRect(660 + i * 150, 430 + r * 130, 100, 90); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(660 + i * 150, 430 + r * 130, 100, 90); if (on > 0.5) rad(c, 710 + i * 150, 475 + r * 130, 120, [[0, 'rgba(255,200,110,0.4)'], [1, 'rgba(0,0,0,0)']], 'lighter'); }
  c.restore();
  c.restore();
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 4; c.strokeRect(60, 180, 470, 700); c.strokeRect(550, 180, 470, 700);
  // kahraman + belge
  torso(c, 540, 1350, 1.3, { light: 'top' }); head2(c, 540, 1210, 1.6, { expr: 'awe', light: 'below', look: [0, -0.8], blink: blinkAt(lt, 1.1), glint: '#FFE9A8' });
  const gy = 1560 + Math.sin(lt * 2) * 8;
  rad(c, 540, gy, 520, [[0, 'rgba(255,230,150,0.75)'], [0.4, 'rgba(255,190,90,0.25)'], [1, 'rgba(0,0,0,0)']], 'lighter');
  c.save(); c.translate(540, gy); c.rotate(-0.05); c.fillStyle = '#FFF6DA'; c.fillRect(-150, -100, 300, 200); c.strokeStyle = '#C8902E'; c.lineWidth = 8; c.strokeRect(-138, -88, 276, 176);
  c.fillStyle = '#8A5A12'; c.font = '30px "SB"'; c.textAlign = 'center'; c.fillText('HİSSE', 0, -30); c.fillStyle = '#C8902E'; c.fillRect(-90, 0, 180, 10); c.fillRect(-70, 24, 140, 10); c.beginPath(); c.arc(90, 60, 22, 0, 6.283); c.fillStyle = '#D9452B'; c.fill(); c.restore();
  sleeve(c, 330, 1450, 400, 1640, 100); sleeve(c, 750, 1450, 680, 1640, 100);
  hand(c, 380, 1600, 1.1, -0.9); hand(c, 700, 1600, 1.1, 0.9);
};
// 08 — Son: yüz telefondan aydınlanıyor, başparmak ekranın üstünde
ART['08'] = (c, lt, u) => {
  c.fillStyle = '#05060A'; c.fillRect(0, 0, 1080, 1920);
  const beat = Math.pow(Math.max(0, Math.sin(lt * Math.PI * 2 * 1.1)), 12);
  c.save(); c.translate(540, 820); c.scale(1 + beat * 0.012, 1 + beat * 0.012); c.translate(-540, -820);
  head2(c, 540, 800, 4.6, { expr: 'determined', light: 'below', look: [0, 0.7], blink: blinkAt(lt, 2.6), sweat: clamp(lt / 3.5) });
  c.restore();
  rad(c, 540, 1700, 1300, [[0, 'rgba(140,190,255,0.6)'], [0.5, 'rgba(80,120,255,0.18)'], [1, 'rgba(0,0,0,0)']], 'screen');
  darkness(c, 540, 1300, 1150, 0.8);
  // telefon kenarı + başparmak
  c.fillStyle = '#0E0F12'; c.beginPath(); c.roundRect(140, 1640, 800, 500, 60); c.fill(); inkS(c, 7);
  c.fillStyle = 'rgba(200,225,255,0.95)'; c.beginPath(); c.roundRect(175, 1670, 730, 450, 40); c.fill();
  const tx = 540 + Math.sin(lt * 1.3) * 160, ty = 1700 - Math.abs(Math.sin(lt * 0.9)) * 30;
  hand(c, tx + 200, ty + 260, 3.2, 1.9);
};
window.ART = ART;
