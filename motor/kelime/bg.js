// ===== bg.js: detaylı, katmanlı arka planlar (statik katman önbellekte, üstüne canlı katman) =====
// Kural (taha, 9 Ara): düz renk + ışık huzmesi arka plan yok; her sahnede mekânı anlatan derinlikli dekor.
// Karakter yerleşimi: man(c, x, ~1000, 1.0) ⇒ zemin çizgisi ~1300–1450, orta kolon karakterlere boş.

// ---------- küçük yardımcılar ----------
function poly(c, pts) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }
function ridge(c, y0, amp, seed, col, step = 40) {   // dağ sırası
  c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 40; x += step) { const n = Math.sin(x * 0.006 + seed) * 0.5 + Math.sin(x * 0.017 + seed * 3) * 0.3 + Math.sin(x * 0.041 + seed * 7) * 0.2; c.lineTo(x, y0 - n * amp - amp * 0.4); } c.lineTo(W + 40, H); c.closePath(); c.fill(); }
function pine(c, x, y, s, col = '#24402F') { c.fillStyle = '#4A2E20'; c.fillRect(x - 5 * s, y - 30 * s, 10 * s, 34 * s); c.fillStyle = col; for (let i = 0; i < 4; i++) { const w = (46 - i * 9) * s, yy = y - 26 * s - i * 26 * s; poly(c, [x - w, yy, x + w, yy, x, yy - 40 * s]); c.fill(); } }
function flame(c, x, y, s, T, seed = 0) {   // titreyen alev + ışıma
  const f = 1 + 0.12 * Math.sin(T * 17 + seed) + 0.08 * Math.sin(T * 29 + seed * 2);
  glow(c, x, y - 10 * s, 160 * s, '255,170,70', 0.35);
  c.save(); c.translate(x, y); c.scale(s, s * f); c.fillStyle = '#FF8A2A'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(22, -10, 14, 6); c.quadraticCurveTo(0, 16, -14, 6); c.quadraticCurveTo(-22, -10, 0, -46); c.fill();
  c.fillStyle = '#FFE08A'; c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(10, -4, 7, 6); c.quadraticCurveTo(0, 10, -7, 6); c.quadraticCurveTo(-10, -4, 0, -26); c.fill(); c.restore(); }
function smoke(c, x, y, T, n = 6, col = '230,225,215') { c.save(); for (let i = 0; i < n; i++) { const p = ((T * 0.25 + i / n) % 1), r = 14 + p * 60; c.fillStyle = `rgba(${col},${0.22 * (1 - p)})`; ell(c, x + Math.sin(T * 1.3 + i * 2) * 26 * p, y - p * 320, r, r * 0.8); c.fill(); } c.restore(); }
function lantern(c, x, y, s, T, col = '#C8322A', seed = 0) {   // tavandan sallanan fener
  const a = Math.sin(T * 1.4 + seed) * 0.05; c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = '#2A1A12'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -400); c.lineTo(0, 0); c.stroke();
  glow(c, 0, 60 * s, 170 * s, '255,170,80', 0.45); c.fillStyle = col; ell(c, 0, 60 * s, 46 * s, 62 * s); c.fill(); ink(c, 4); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; [-24, 0, 24].forEach(k => { c.beginPath(); c.ellipse(0, 60 * s, Math.abs(k) * s + 2, 62 * s, 0, 0, 6.283); c.stroke(); });
  c.fillStyle = '#E2B93B'; c.fillRect(-26 * s, 0, 52 * s, 12 * s); c.fillRect(-26 * s, 112 * s, 52 * s, 12 * s); c.strokeStyle = '#E2B93B'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 8 * s, 124 * s); c.lineTo(i * 8 * s, 160 * s + Math.sin(T * 3 + i) * 3); c.stroke(); } c.restore(); }
function flag(c, x, y, s, T, col, col2) {   // direk + dalgalanan bayrak
  c.fillStyle = '#3A2A1E'; c.fillRect(x - 5 * s, y, 10 * s, 420 * s); c.fillStyle = '#E2B93B'; ell(c, x, y, 10 * s, 10 * s); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(x + 5 * s, y + 10 * s); for (let i = 0; i <= 10; i++) { const u = i / 10; c.lineTo(x + 5 * s + u * 150 * s, y + 10 * s + Math.sin(T * 4 - u * 5) * 12 * s * u); } for (let i = 10; i >= 0; i--) { const u = i / 10; c.lineTo(x + 5 * s + u * 150 * s, y + 120 * s + Math.sin(T * 4 - u * 5) * 12 * s * u); } c.fill(); ink(c, 3);
  if (col2) { c.fillStyle = col2; ell(c, x + 80 * s, y + 65 * s + Math.sin(T * 4 - 2.6) * 6 * s, 22 * s, 22 * s); c.fill(); } }
function birds(c, T, n = 5, y0 = 300) { c.save(); c.strokeStyle = 'rgba(40,30,30,0.7)'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = ((hsh(i) * W + T * (40 + hsh(i * 3) * 30)) % (W + 200)) - 100, y = y0 + hsh(i * 5) * 200 + Math.sin(T + i) * 10, w = 14 + hsh(i * 7) * 8, f = Math.sin(T * 8 + i * 2) * 6; c.beginPath(); c.moveTo(x - w, y - f); c.quadraticCurveTo(x - w / 2, y - 6, x, y); c.quadraticCurveTo(x + w / 2, y - 6, x + w, y - f); c.stroke(); } c.restore(); }
function clouds(c, T, y0, col = 'rgba(255,240,220,0.55)', n = 4) { c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { const x = ((hsh(i * 11) * W + T * (8 + i * 3)) % (W + 500)) - 250, y = y0 + hsh(i * 13) * 220, s = 0.7 + hsh(i * 17) * 0.6; [[0, 0, 90], [70, -20, 70], [-70, 10, 60], [140, 10, 55]].forEach(([dx, dy, r]) => { ell(c, x + dx * s, y + dy * s, r * s * 1.4, r * s * 0.6); c.fill(); }); } c.restore(); }
function perspFloor(c, y0, y1, col1, col2, vx = 540, vy = 700, n = 16, rows = 9) {   // perspektif döşeme
  c.save(); c.beginPath(); c.rect(-40, y0, W + 80, y1 - y0); c.clip(); c.fillStyle = col1; c.fillRect(-40, y0, W + 80, y1 - y0);
  c.strokeStyle = col2; c.lineWidth = 3; for (let i = -n; i <= n; i++) { const xb = vx + i * 220; c.beginPath(); c.moveTo(vx + (xb - vx) * (y0 - vy) / (y1 - vy), y0); c.lineTo(xb, y1); c.stroke(); }
  for (let r = 1; r <= rows; r++) { const u = Math.pow(r / rows, 1.8), y = y0 + (y1 - y0) * u; c.beginPath(); c.moveTo(-40, y); c.lineTo(W + 40, y); c.stroke(); } c.restore(); }
function lattice(c, x, y, w, h, frame = '#7A2A1E', paper = '#F2E2B8', glowA = 0) {   // kâğıt kafes pencere / kapı
  c.fillStyle = paper; c.fillRect(x, y, w, h); if (glowA) glow(c, x + w / 2, y + h / 2, Math.max(w, h) * 0.7, '255,210,140', glowA);
  c.strokeStyle = frame; c.lineWidth = 5; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + w * i / 4, y); c.lineTo(x + w * i / 4, y + h); c.stroke(); } const rows = Math.round(h / (w / 4)); for (let j = 1; j < rows; j++) { c.beginPath(); c.moveTo(x, y + h * j / rows); c.lineTo(x + w, y + h * j / rows); c.stroke(); }
  c.lineWidth = 12; c.strokeRect(x, y, w, h); }
function dancheong(c, x, y, w, h) {   // renkli kiriş bandı (kendi desenimiz)
  c.fillStyle = '#2F7A6A'; c.fillRect(x, y, w, h); c.fillStyle = '#1F5A4E'; c.fillRect(x, y + h - 8, w, 8);
  for (let k = 0; k < w / 90; k++) { const cx = x + 45 + k * 90, cy = y + h / 2; c.fillStyle = '#C8322A'; ell(c, cx, cy, h * 0.32, h * 0.32); c.fill(); c.fillStyle = '#F4EEDF'; ell(c, cx, cy, h * 0.18, h * 0.18); c.fill(); c.fillStyle = '#E2B93B'; ell(c, cx, cy, h * 0.07, h * 0.07); c.fill(); c.fillStyle = '#3A6AB8'; c.fillRect(cx + 22, y + 6, 8, h - 20); c.fillRect(cx - 30, y + 6, 8, h - 20); }
  c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x, y, w, h); }

// ---------- 1) Doğu sarayı, dış avlu (gün batımı) ----------
function bgPalaceE(c, T, o = {}) {
  c.drawImage(cached('palE', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, 1000, [[0, '#E98A5A'], [0.55, '#F3B878'], [1, '#F8DDA8']]); g.fillRect(0, 0, W, H);
    glow(g, 780, 600, 420, '255,236,190', 0.7, 'source-over'); g.fillStyle = '#FFF1C8'; ell(g, 780, 600, 70, 70); g.fill();
    ridge(g, 840, 160, 1.2, '#B98A86'); ridge(g, 900, 120, 3.1, '#8E6E78'); ridge(g, 960, 80, 5.3, '#5E5266');
    for (let i = 0; i < 26; i++) pine(g, 20 + i * 42 + hsh(i) * 20, 1010 + hsh(i * 3) * 20, 0.7 + hsh(i * 5) * 0.4, '#2A3A30');
    // avlu
    g.fillStyle = lin(g, 0, 1000, 0, H, [[0, '#B8A684'], [1, '#8E7E60']]); g.fillRect(0, 1000, W, H - 1000);
    perspFloor(g, 1180, H, 'rgba(0,0,0,0)', 'rgba(70,55,40,0.35)', 540, 900, 14, 10);
    g.fillStyle = 'rgba(230,215,180,0.55)'; poly(g, [480, 1180, 600, 1180, 760, H, 320, H]); g.fill();
    for (let r = 0; r < 4; r++) [-1, 1].forEach(sd => { const u = 0.15 + r * 0.24, y = 1180 + (H - 1180) * u, x = 540 + sd * (110 + 260 * u * 2.4), s = 0.5 + u; g.fillStyle = '#9E9076'; rr(g, x - 16 * s, y - 70 * s, 32 * s, 70 * s, 10 * s); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); });
    // saray: taş kaide + merdiven
    g.fillStyle = '#A89A80'; g.fillRect(60, 1080, 960, 100); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(60, 1080, 960, 100); g.fillStyle = '#C4B698'; poly(g, [440, 1180, 640, 1180, 620, 1080, 460, 1080]); g.fill(); g.stroke(); for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(460 - k * 5, 1080 + k * 20); g.lineTo(620 + k * 5, 1080 + k * 20); g.stroke(); }
    // alt kat: sütunlar + kafes kapılar
    g.fillStyle = '#5A2A20'; g.fillRect(110, 880, 860, 200); for (let i = 0; i < 7; i++) { const x = 140 + i * 133; if (i < 6) lattice(g, x + 12, 900, 110, 180, '#7A2A1E', '#EAD6A8'); g.fillStyle = '#A02A22'; g.fillRect(x - 14, 860, 28, 220); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 14, 860, 28, 220); }
    dancheong(g, 100, 830, 880, 46);
    // alt çatı (kıvrık saçak)
    const roof = (y, x0, x1, h, lift) => { g.fillStyle = '#3E434C'; g.beginPath(); g.moveTo(x0 - 40, y + h - lift); g.quadraticCurveTo(x0 + 80, y + h, (x0 + x1) / 2, y + h); g.quadraticCurveTo(x1 - 80, y + h, x1 + 40, y + h - lift); g.lineTo(x1 - 120, y); g.lineTo(x0 + 120, y); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 3; for (let x = x0 + 30; x < x1 - 20; x += 22) { g.beginPath(); g.moveTo(x, y + h - 4); g.lineTo(x + (x - (x0 + x1) / 2) * -0.2, y + 6); g.stroke(); }
      g.fillStyle = '#2A2E36'; g.fillRect(x0 + 110, y - 14, x1 - x0 - 220, 18); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x0 + 110, y - 14, x1 - x0 - 220, 18); };
    roof(700, 40, 1040, 140, 50);
    g.fillStyle = '#5A2A20'; g.fillRect(250, 560, 580, 140); for (let i = 0; i < 5; i++) { const x = 280 + i * 130; lattice(g, x + 10, 580, 100, 110, '#7A2A1E', '#EAD6A8'); g.fillStyle = '#A02A22'; g.fillRect(x - 10, 560, 20, 140); }
    dancheong(g, 240, 530, 600, 34);
    roof(420, 200, 880, 120, 44);
    g.fillStyle = '#2A2E36'; [[328, 400], [752, 400]].forEach(([x, y]) => { poly(g, [x - 14, y + 6, x + 14, y + 6, x + 6, y - 40, x - 10, y - 30]); g.fill(); });
    // ön sahne yan çam dalları
    [[-30, 1500, 2.2], [1110, 1560, 2.4]].forEach(([x, y, s]) => pine(g, x, y, s, '#1E3226'));
  }), 0, 0);
  clouds(c, T, 160, 'rgba(255,236,214,0.5)'); birds(c, T, 6, 250);
  if (o.flags !== false) { flag(c, 140, 900, 1.0, T, '#C8322A', '#F2C14E'); flag(c, 940, 900, 1.0, T + 1, '#2F7A6A', '#F4EEDF'); }
  shaft(c, 780, 600, 420, 1600, 60, 340, '255,220,170', 0.12); motes(c, T, 30, '255,230,190', 0.4);
}

// ---------- 2) Doğu taht salonu (iç mekân) ----------
function screenPainting(g, x, y, w, h) {   // tahtın arkasındaki katlanır paravan: dağlar, güneş, ay, şelale (kendi çizimimiz)
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#2E5A8E'; g.fillRect(x, y, w, h);
  g.fillStyle = '#D8453B'; ell(g, x + w * 0.24, y + h * 0.2, 46, 46); g.fill(); g.fillStyle = '#F4EEDF'; ell(g, x + w * 0.76, y + h * 0.2, 46, 46); g.fill();
  const peak = (cx, top, bw, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx - bw, y + h * 0.82); g.quadraticCurveTo(cx - bw * 0.3, top + 30, cx, top); g.quadraticCurveTo(cx + bw * 0.3, top + 30, cx + bw, y + h * 0.82); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); };
  peak(x + w * 0.5, y + h * 0.22, 170, '#2F8A6E'); peak(x + w * 0.2, y + h * 0.38, 150, '#3A9A78'); peak(x + w * 0.8, y + h * 0.38, 150, '#3A9A78'); peak(x + w * 0.05, y + h * 0.52, 110, '#2F7A62'); peak(x + w * 0.95, y + h * 0.52, 110, '#2F7A62');
  g.strokeStyle = '#F4EEDF'; g.lineWidth = 6; [0.36, 0.64].forEach(u => { g.beginPath(); g.moveTo(x + w * u, y + h * 0.45); g.lineTo(x + w * u + 4, y + h * 0.8); g.stroke(); });
  g.fillStyle = '#1F4A7A'; g.fillRect(x, y + h * 0.8, w, h * 0.2); g.strokeStyle = '#F4EEDF'; g.lineWidth = 4; for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x + k * w / 8, y + h * 0.84 + r * 26, 22, Math.PI, 0); g.stroke(); }
  g.fillStyle = '#8E3A22'; g.fillRect(x + 20, y + h * 0.45, 16, h * 0.4); g.fillRect(x + w - 36, y + h * 0.45, 16, h * 0.4); g.fillStyle = '#2A5A3A'; [[x + 28, y + h * 0.45], [x + w - 28, y + h * 0.45]].forEach(([px, py]) => { ell(g, px, py, 60, 26); g.fill(); ell(g, px, py + 50, 46, 20); g.fill(); });
  g.restore(); g.strokeStyle = '#C9A24A'; g.lineWidth = 14; g.strokeRect(x, y, w, h); g.lineWidth = 6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x + w * i / 5, y); g.lineTo(x + w * i / 5, y + h); g.stroke(); } }
function bgHallE(c, T, o = {}) {
  c.drawImage(cached('hallE', W, H, g => {
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#2A1610'], [0.6, '#4A261A'], [1, '#22120C']]); g.fillRect(0, 0, W, H);
    // tavan kirişleri
    for (let r = 0; r < 3; r++) dancheong(g, -20, 40 + r * 110, W + 40, 60); g.fillStyle = '#1A0E0A'; for (let r = 0; r < 3; r++) g.fillRect(-20, 100 + r * 110, W + 40, 50);
    for (let k = 0; k < 8; k++) { g.fillStyle = '#2F7A6A'; poly(g, [60 + k * 140, 370, 100 + k * 140, 370, 120 + k * 140, 420, 40 + k * 140, 420]); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
    // yan kafes kapılar (ışık sızan)
    lattice(g, 30, 520, 190, 700, '#5A1E14', '#F2D8A0', 0.35); lattice(g, 860, 520, 190, 700, '#5A1E14', '#F2D8A0', 0.35);
    // paravan + taht kaidesi
    screenPainting(g, 250, 470, 580, 640);
    g.fillStyle = '#7A2A1E'; g.fillRect(200, 1110, 680, 70); g.fillStyle = '#5A1E14'; g.fillRect(160, 1180, 760, 60); g.fillStyle = '#3A140E'; g.fillRect(120, 1240, 840, 60); g.strokeStyle = INK; g.lineWidth = 5; [[200, 1110, 680, 70], [160, 1180, 760, 60], [120, 1240, 840, 60]].forEach(r => g.strokeRect(...r));
    g.fillStyle = '#C9A24A'; for (let k = 0; k < 12; k++) { ell(g, 230 + k * 56, 1145, 8, 8); g.fill(); }
    // zemin: cilalı taş, yansıma
    g.fillStyle = lin(g, 0, 1300, 0, H, [[0, '#3A2A24'], [1, '#1E1410']]); g.fillRect(0, 1300, W, H - 1300); perspFloor(g, 1300, H, 'rgba(0,0,0,0)', 'rgba(255,220,170,0.10)', 540, 1000, 14, 9);
    g.fillStyle = 'rgba(160,40,30,0.55)'; poly(g, [420, 1300, 660, 1300, 820, H, 260, H]); g.fill(); g.strokeStyle = 'rgba(226,185,59,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(432, 1300); g.lineTo(280, H); g.moveTo(648, 1300); g.lineTo(800, H); g.stroke();
    // sütunlar: arka ince, ön kalın
    const col = (x, w, y0, y1) => { g.fillStyle = lin(g, x - w / 2, 0, x + w / 2, 0, [[0, '#6A1A14'], [0.35, '#B8322A'], [1, '#5A140E']]); g.fillRect(x - w / 2, y0, w, y1 - y0); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x - w / 2, y0, w, y1 - y0); g.fillStyle = '#2F7A6A'; g.fillRect(x - w / 2 - 6, y0, w + 12, 50); g.strokeRect(x - w / 2 - 6, y0, w + 12, 50); g.fillStyle = '#8E8270'; g.fillRect(x - w / 2 - 14, y1 - 30, w + 28, 40); g.strokeRect(x - w / 2 - 14, y1 - 30, w + 28, 40); };
    col(250, 70, 380, 1310); col(830, 70, 380, 1310); col(30, 150, 330, 1700); col(1050, 150, 330, 1700);
  }), 0, 0);
  shaft(c, 130, 520, 420, 1700, 70, 300, '255,214,150', 0.16); shaft(c, 950, 520, 660, 1700, 70, 300, '255,214,150', 0.16);
  if (o.lanterns !== false) { lantern(c, 170, 420, 1.0, T, '#C8322A', 0); lantern(c, 910, 420, 1.0, T, '#C8322A', 1.7); }
  if (o.incense !== false) { [[180, 1250], [900, 1250]].forEach(([x, y], i) => { c.fillStyle = '#8E7A4A'; rr(c, x - 40, y - 60, 80, 60, 10); c.fill(); ink(c, 4); c.fillStyle = '#6A5A34'; c.fillRect(x - 30, y, 12, 40); c.fillRect(x + 18, y, 12, 40); smoke(c, x, y - 70, T + i * 2); }); }
  motes(c, T, 40, '255,220,170', 0.45);
}

// ---------- 3) Âlim odası / çalışma odası (gece ya da gündüz) ----------
function bgStudyE(c, T, o = {}) {
  const night = !!o.night;
  c.drawImage(cached('studyE' + (night ? 'n' : 'd'), W, H, g => {
    g.fillStyle = night ? '#2A1E1A' : '#5A3E2C'; g.fillRect(0, 0, W, H);
    // ahşap duvar panelleri
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 4; for (let x = 0; x < W; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1250); g.stroke(); }
    // pencere (sol): gece ay / gündüz bahçe
    g.fillStyle = night ? '#1C2A44' : '#BFD8C8'; g.fillRect(60, 280, 330, 420); if (night) { g.fillStyle = '#F4EEDF'; ell(g, 280, 380, 40, 40); g.fill(); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(70 + hsh(i) * 300, 290 + hsh(i * 3) * 380, 3, 3); } } else { g.save(); g.beginPath(); g.rect(60, 280, 330, 420); g.clip(); ridge(g, 640, 60, 2, '#8EAA94', 30); for (let i = 0; i < 4; i++) pine(g, 100 + i * 80, 700, 0.9, '#3A6A4A'); g.restore(); }
    g.save(); g.beginPath(); g.rect(60, 280, 330, 420); g.clip(); g.strokeStyle = '#5A1E14'; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(60 + i * 82, 280); g.lineTo(60 + i * 82, 700); g.stroke(); } for (let j = 1; j < 5; j++) { g.beginPath(); g.moveTo(60, 280 + j * 84); g.lineTo(390, 280 + j * 84); g.stroke(); } g.restore(); g.strokeStyle = '#3A140E'; g.lineWidth = 18; g.strokeRect(60, 280, 330, 420);
    // raf: tomarlar + kitap yığınları (sağ)
    g.fillStyle = '#3A2418'; g.fillRect(470, 180, 570, 1000); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(470, 180, 570, 1000);
    for (let r = 0; r < 5; r++) { const y = 200 + r * 196; g.fillStyle = '#24140C'; g.fillRect(486, y, 538, 170); g.fillStyle = '#6A4A30'; g.fillRect(470, y + 170, 570, 26);
      for (let k = 0; k < 9; k++) { const kind = hsh(r * 9 + k), x = 510 + k * 58; if (kind < 0.45) { for (let j = 0; j < 3; j++) { g.fillStyle = ['#E8D8B0', '#D8C8A0', '#F2E8D0'][j]; ell(g, x + 10, y + 150 - j * 34, 22, 16); g.fill(); g.strokeStyle = '#8E7A5A'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#B8322A'; ell(g, x + 10, y + 150 - j * 34, 6, 5); g.fill(); } }
        else if (kind < 0.8) { for (let j = 0; j < 4; j++) { g.fillStyle = ['#2F6B5A', '#8E3A22', '#3A4A6B', '#C9A24A'][(j + k) % 4]; g.fillRect(x - 10, y + 150 - j * 24, 52, 22); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(x - 10, y + 150 - j * 24, 52, 22); } }
        else { g.fillStyle = '#8E7A5A'; rr(g, x - 6, y + 90, 44, 76, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } } }
    // zemin: tatami benzeri hasır
    g.fillStyle = night ? '#4A3A24' : '#8E7A4A'; g.fillRect(0, 1250, W, H - 1250); perspFloor(g, 1250, H, 'rgba(0,0,0,0)', 'rgba(40,28,16,0.45)', 540, 800, 10, 7);
    // alçak masa
    g.fillStyle = '#5A2A1A'; g.fillRect(170, 1300, 740, 50); g.fillStyle = '#3A1A10'; g.fillRect(200, 1350, 30, 140); g.fillRect(850, 1350, 30, 140); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(170, 1300, 740, 50);
    g.fillStyle = '#1A1A1E'; rr(g, 720, 1262, 110, 44, 8); g.fill(); g.fillStyle = '#F2E8D0'; g.fillRect(300, 1270, 260, 34);
    g.fillStyle = '#6A4A30'; rr(g, 240, 1210, 50, 90, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#2A1A12'; g.lineWidth = 6; [[250, 1160], [265, 1150], [280, 1165]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, 1215); g.lineTo(x, y); g.stroke(); });
    if (night) { g.fillStyle = 'rgba(10,10,30,0.25)'; g.fillRect(0, 0, W, H); }
  }), 0, 0);
  // mum
  const cx = o.candleX ?? 880; c.fillStyle = '#F2E8D0'; c.fillRect(cx - 14, 1210, 28, 90); ink(c, 3); flame(c, cx, 1200, 0.9, T, 3); glow(c, cx, 1190, 520, '255,180,90', night ? 0.35 : 0.18);
  if (!night) shaft(c, 225, 300, 620, 1600, 100, 360, '255,236,190', 0.16); else shaft(c, 225, 300, 520, 1500, 90, 300, '170,190,255', 0.10);
  motes(c, T, 30, night ? '200,210,255' : '255,230,190', 0.4);
}
