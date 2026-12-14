// ===== KISSA VAKTİ — illüstrasyon kütüphanesi (art.js) =====
// Renkli, dokulu, yüz ve kıyafet detaylı karakterler.

// ---------- doku üreteçleri ----------
function makeNoiseCanvas(size, octaves, seed, contrast = 1, tint = null) {
  const cv2 = document.createElement('canvas'); cv2.width = cv2.height = size;
  const c2 = cv2.getContext('2d'); const id = c2.createImageData(size, size);
  const grids = []; const r = rng(seed);
  for (let o = 0; o < octaves; o++) { const g = 4 << o; const a = new Float32Array((g + 1) * (g + 1)); for (let i = 0; i < a.length; i++) a[i] = r(); for (let k = 0; k <= g; k++) { a[k * (g + 1) + g] = a[k * (g + 1)]; a[g * (g + 1) + k] = a[k]; } grids.push([g, a]); }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let v = 0, amp = 1, tot = 0;
    for (const [g, a] of grids) { const fx = x / size * g, fy = y / size * g, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy; const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty); const i0 = iy * (g + 1) + ix; const v0 = lerp(a[i0], a[i0 + 1], sx), v1 = lerp(a[i0 + g + 1], a[i0 + g + 2], sx); v += lerp(v0, v1, sy) * amp; tot += amp; amp *= 0.55; }
    v = clamp(0.5 + (v / tot - 0.5) * contrast); const p = (y * size + x) * 4; const c8 = v * 255;
    id.data[p] = c8; id.data[p + 1] = c8; id.data[p + 2] = c8; id.data[p + 3] = 255;
  }
  c2.putImageData(id, 0, 0); return cv2;
}
const TEX = (() => {
  const paper = makeNoiseCanvas(512, 7, 11, 1.6);
  const blot = makeNoiseCanvas(512, 5, 23, 2.2);
  // kumaş dokuma
  const fab = document.createElement('canvas'); fab.width = fab.height = 64; const fc = fab.getContext('2d');
  fc.fillStyle = '#808080'; fc.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 64; i += 4) { fc.fillStyle = 'rgba(255,255,255,0.18)'; fc.fillRect(i, 0, 2, 64); fc.fillStyle = 'rgba(0,0,0,0.16)'; fc.fillRect(0, i, 64, 2); }
  const fine = makeNoiseCanvas(256, 6, 5, 2.4);
  return { paper: ctx.createPattern(paper, 'repeat'), blot: ctx.createPattern(blot, 'repeat'), fabric: ctx.createPattern(fab, 'repeat'), fine: ctx.createPattern(fine, 'repeat') };
})();
// bir yolu dokuyla boya (multiply/overlay)
function texture(c, pathFn, pat, alpha = 0.25, comp = 'multiply', scale = 1) {
  c.save(); pathFn(); c.clip(); c.globalCompositeOperation = comp; c.globalAlpha = alpha;
  c.scale(scale, scale); c.fillStyle = pat; c.fillRect(-5000, -5000, 10000, 10000); c.restore();
}
// gradyanla dolgu: ışık yönünde açık -> koyu
function shade(c, pathFn, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col));
  pathFn(); c.fillStyle = g; c.fill();
}
function radial(c, pathFn, x, y, r0, r1, stops) {
  const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => g.addColorStop(o, col));
  pathFn(); c.fillStyle = g; c.fill();
}
function P(c, pts, close = true) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); if (close) c.closePath(); }
// yumuşak eğri: noktalardan geçen kapalı spline
function S(c, pts, close = true) {
  const n = pts.length / 2; c.beginPath();
  const g = i => { i = close ? (i + n) % n : clamp(i, 0, n - 1); return [pts[i * 2], pts[i * 2 + 1]]; };
  c.moveTo(...g(0));
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  if (close) c.closePath();
}
function outline(c, col = 'rgba(40,20,10,0.55)', w = 2.5) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); }

// ---------- YÜZ / BAŞ (3/4, sola bakar) ----------
// origin: boyun üstü. Başın yüksekliği ~250 birim.
const SKIN = {
  habes: { base: '#8b5a3a', light: '#b07a52', dark: '#5e3a24', lip: '#6a3a2a', blush: 'rgba(160,70,50,0.25)' },
  arab: { base: '#c08e66', light: '#deb08a', dark: '#8a5c40', lip: '#a0604c', blush: 'rgba(200,90,70,0.22)' },
  pale: { base: '#d9a982', light: '#f0c9a4', dark: '#a8765a', lip: '#b56a58', blush: 'rgba(220,100,80,0.25)' },
};
function head(c, x, y, s, o = {}) {
  const sk = SKIN[o.skin || 'arab'], t = o.t || 0;
  c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.rotate(o.tilt || 0);
  c.lineCap = 'round'; c.lineJoin = 'round';
  const face = () => S(c, [-60, -205, -72, -152, -70, -138, -88, -104, -70, -92, -70, -72, -60, -50, -40, -24, 0, -18, 34, -40, 54, -90, 60, -150, 40, -215, -4, -246]);
  const cran = () => { c.beginPath(); c.ellipse(10, -152, 80, 94, 0, 0, 6.283); };
  // boyun
  shade(c, () => P(c, [-24, -40, 32, -50, 36, 30, -30, 30]), -30, 0, 40, 0, [[0, sk.light], [1, sk.dark]]);
  // kafatası + yüz
  shade(c, cran, -60, -200, 90, -100, [[0, sk.light], [0.55, sk.base], [1, sk.dark]]);
  shade(c, face, -80, -160, 50, -60, [[0, sk.light], [0.5, sk.base], [1, sk.dark]]);
  texture(c, face, TEX.fine, 0.12, 'multiply');
  // yanak gölgesi ve allık
  radial(c, face, 30, -90, 10, 90, [[0, 'rgba(60,30,15,0.28)'], [1, 'rgba(60,30,15,0)']]);
  radial(c, face, -30, -96, 2, 34, [[0, sk.blush], [1, 'rgba(0,0,0,0)']]);
  // kulak
  shade(c, () => { c.beginPath(); c.ellipse(46, -128, 14, 26, 0.15, 0, 6.283); }, 30, -150, 60, -100, [[0, sk.light], [1, sk.dark]]);
  c.strokeStyle = sk.dark; c.lineWidth = 3; c.beginPath(); c.ellipse(46, -126, 7, 15, 0.15, -1.2, 2.2); c.stroke();
  // burun gölgesi + burun deliği
  c.fillStyle = 'rgba(70,35,20,0.35)'; P(c, [-62, -146, -88, -104, -70, -94, -60, -108]); c.fill();
  c.fillStyle = 'rgba(255,230,200,0.35)'; P(c, [-70, -150, -84, -110, -80, -108, -68, -140]); c.fill();
  c.fillStyle = 'rgba(40,15,8,0.7)'; c.beginPath(); c.ellipse(-72, -97, 6, 3, 0.3, 0, 6.283); c.fill();
  // gözler
  const blink = clamp(o.blink || 0), look = o.look || 0, brow = o.brow || 0;
  const eye = (ex, ey, w, h) => {
    const hh = h * (1 - blink * 0.95);
    const al = () => { c.beginPath(); c.moveTo(ex - w / 2, ey); c.quadraticCurveTo(ex, ey - hh, ex + w / 2, ey); c.quadraticCurveTo(ex, ey + hh * 0.8, ex - w / 2, ey); c.closePath(); };
    c.fillStyle = 'rgba(60,30,15,0.25)'; c.beginPath(); c.ellipse(ex, ey - 3, w * 0.7, h * 1.2, 0, 0, 6.283); c.fill();
    al(); c.fillStyle = '#f4ece0'; c.fill();
    c.save(); al(); c.clip();
    const ix = ex + look * w * 0.18 - w * 0.08;
    c.fillStyle = o.iris || '#3b2414'; c.beginPath(); c.arc(ix, ey, h * 0.62, 0, 6.283); c.fill();
    c.fillStyle = '#0d0603'; c.beginPath(); c.arc(ix, ey, h * 0.3, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(ix - h * 0.2, ey - h * 0.22, h * 0.15, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(80,40,20,0.35)'; c.fillRect(ex - w, ey - hh - 2, w * 2, hh * 0.5);
    c.restore();
    c.strokeStyle = '#1a0c06'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(ex - w / 2 - 2, ey + 1); c.quadraticCurveTo(ex, ey - hh - 1.5, ex + w / 2 + 1, ey - 1); c.stroke();
    c.strokeStyle = 'rgba(40,20,10,0.4)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ex - w / 2, ey + 1); c.quadraticCurveTo(ex, ey + hh * 0.85 + 1, ex + w / 2, ey); c.stroke();
    // göz kapağı kıvrımı
    c.strokeStyle = 'rgba(60,30,15,0.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex - w / 2 + 2, ey - h - 3); c.quadraticCurveTo(ex, ey - h * 1.6 - 3, ex + w / 2, ey - h - 4); c.stroke();
  };
  eye(-18, -136, 30, 9.5); eye(-60, -137, 17, 8);
  // kaşlar
  const bc = o.browCol || '#1c0f08';
  c.fillStyle = bc;
  const browP = (x0, x1, y, th, inner) => { c.beginPath(); c.moveTo(x0, y + (inner === 0 ? brow * 7 : 0)); c.quadraticCurveTo((x0 + x1) / 2, y - 7 - brow * 2, x1, y + (inner === 1 ? brow * 7 : 0)); c.lineTo(x1, y + th + (inner === 1 ? brow * 7 : 0)); c.quadraticCurveTo((x0 + x1) / 2, y - 7 + th, x0, y + th + (inner === 0 ? brow * 7 : 0)); c.closePath(); c.fill(); };
  browP(-38, 6, -158, 7, 0); browP(-72, -50, -158, 6, 1);
  // yaş çizgileri
  if (o.age) { c.strokeStyle = 'rgba(70,35,18,0.4)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-50, -178 - i * 10); c.quadraticCurveTo(-20, -184 - i * 10, 10, -178 - i * 10); c.stroke(); } c.beginPath(); c.moveTo(2, -132); c.lineTo(12, -128); c.moveTo(2, -138); c.lineTo(12, -140); c.stroke(); c.beginPath(); c.moveTo(-56, -96); c.quadraticCurveTo(-48, -76, -46, -64); c.stroke(); }
  // ağız
  const mo = o.mouth || 0;
  c.fillStyle = sk.lip; c.beginPath(); c.moveTo(-64, -70); c.quadraticCurveTo(-50, -74 - mo * 2, -34, -70); c.quadraticCurveTo(-50, -62 + mo * 10, -64, -70); c.fill();
  c.strokeStyle = 'rgba(40,15,8,0.8)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-64, -70); c.quadraticCurveTo(-50, -68 + mo * 6, -34, -70); c.stroke();
  // sakal / bıyık
  const bcol = o.beardCol || '#1a0f0a', bhi = o.beardHi || 'rgba(255,255,255,0.12)';
  if (o.beard && o.beard !== 'none') {
    const long = o.beard === 'long' ? 1 : 0;
    const bp = () => S(c, [46, -120, 44, -76, 22, -34 + long * 30, -14, -12 + long * 70, -46, -20 + long * 50, -64, -44, -70, -58, -56, -62, -40, -60, -28, -66, -18, -88, 6, -100, 34, -128]);
    c.save(); c.globalAlpha = 0.96; shade(c, bp, -60, -100, 50, 0, [[0, bcol], [1, bcol]]); c.restore(); c.save(); bp(); c.clip(); radial(c, () => { c.beginPath(); c.rect(-100, -160, 200, 260); }, -10, -60, 20, 110, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0.25)']]); c.restore();
    texture(c, bp, TEX.fine, 0.25, 'overlay');
    c.save(); bp(); c.clip(); c.strokeStyle = bhi; c.lineWidth = 1.6;
    for (let i = 0; i < 70; i++) { const bx = -70 + hn(i) * 120, by = -100 + hn(i * 3) * (110 + long * 60); c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx - 3, by + 8, bx - 2 + Math.sin(t + i) * 0.5, by + 16); c.stroke(); }
    c.restore();
    // bıyık
    c.fillStyle = bcol; c.beginPath(); c.moveTo(-76, -86); c.quadraticCurveTo(-56, -90, -40, -84); c.quadraticCurveTo(-26, -78, -28, -68); c.quadraticCurveTo(-46, -78, -60, -76); c.quadraticCurveTo(-72, -74, -78, -78); c.closePath(); c.fill();
    // ağız tekrar (sakalın üstüne hafif)
    c.strokeStyle = 'rgba(30,10,5,0.85)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-60, -68); c.quadraticCurveTo(-50, -66 + mo * 6, -40, -68); c.stroke();
  }
  // başlık
  const hw = o.headwear || 'none';
  if (hw === 'turban') {
    const col = o.hwCol || '#f1ead8', dk = o.hwDark || '#b9ad94';
    const tp = () => S(c, [-76, -176, -70, -222, -30, -258, 30, -262, 82, -226, 92, -170, 60, -150, 0, -156, -50, -160]);
    shade(c, tp, -60, -260, 90, -150, [[0, col], [0.6, col], [1, dk]]);
    c.strokeStyle = dk; c.lineWidth = 3;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-74 + i * 4, -170 - i * 18); c.quadraticCurveTo(10, -190 - i * 22 + 30, 88 - i * 6, -168 - i * 16); c.stroke(); }
    texture(c, tp, TEX.fabric, 0.18, 'multiply');
    // sarkan uç
    shade(c, () => S(c, [70, -170, 92, -120, 88, -40 + Math.sin(t * 1.5) * 4, 70, -30, 66, -110]), 60, -170, 95, -30, [[0, col], [1, dk]]);
    if (o.jewel) { radial(c, () => { c.beginPath(); c.arc(-30, -214, 10, 0, 6.283); }, -33, -217, 1, 10, [[0, '#ff9a8a'], [1, '#8a0f14']]); }
  }
  if (hw === 'helmet' || hw === 'crown') {
    const gold = o.hwCol || '#e1b04f';
    const hp = () => S(c, [-80, -168, -74, -226, -30, -266, 30, -270, 84, -230, 94, -170, 50, -160, -20, -164]);
    shade(c, hp, -60, -270, 90, -150, [[0, '#fff0b8'], [0.3, gold], [0.75, '#a2701f'], [1, '#5a3a10']]);
    outline(c, 'rgba(60,35,5,0.7)', 2.5);
    // bant + işleme
    shade(c, () => P(c, [-82, -176, 96, -176, 96, -156, -82, -156]), 0, -176, 0, -156, [[0, '#ffe7a0'], [1, '#8a5a18']]);
    c.fillStyle = 'rgba(90,50,10,0.6)'; for (let i = -78; i < 92; i += 12) { c.beginPath(); c.arc(i, -166, 3, 0, 6.283); c.fill(); }
    // mücevher
    radial(c, () => { c.beginPath(); c.ellipse(-30, -200, 12, 15, 0, 0, 6.283); }, -34, -205, 1, 14, [[0, '#ff8f8f'], [0.5, '#c0141e'], [1, '#4a0508']]);
    c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(-34, -206, 3, 0, 6.283); c.fill();
    // tepe sorgucu
    if (hw === 'crown') { c.fillStyle = '#b3141c'; S(c, [10, -268, 0, -320 + Math.sin(t * 2) * 4, 30, -360 + Math.sin(t * 2.3) * 6, 46, -300, 30, -268]); c.fill(); texture(c, () => S(c, [10, -268, 0, -320, 30, -360, 46, -300, 30, -268]), TEX.fabric, 0.3); }
    // parlama
    c.fillStyle = 'rgba(255,255,230,0.55)'; c.beginPath(); c.ellipse(-36, -238, 22, 8, -0.5, 0, 6.283); c.fill();
  }
  if (hw === 'steel') {
    const hp = () => S(c, [-78, -168, -60, -236, 10, -290, 80, -236, 92, -168, 40, -160, -20, -164]);
    shade(c, hp, -60, -280, 90, -160, [[0, '#e8eef2'], [0.4, '#9aa6b0'], [1, '#3e4850']]); outline(c, 'rgba(20,25,30,0.7)', 2.5);
    c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.ellipse(-30, -220, 16, 6, -0.7, 0, 6.283); c.fill();
  }
  if (hw === 'hair') { c.fillStyle = o.hairCol || '#1a0f0a'; S(c, [-66, -200, -50, -238, 10, -252, 72, -222, 90, -160, 66, -120, 56, -160, 30, -200, -20, -210]); c.fill(); }
  c.restore();
}

// ---------- GÖVDE (büst / tam boy) ----------
// büst: omuzlar + kıyafet. origin = boyun dibi.
function bust(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.lineJoin = 'round';
  const t = o.t || 0, br = Math.sin(t * 1.6) * 3;
  const torso = () => S(c, [-40, 0, -150, 30 + br, -230, 140, -260, 420, 270, 420, 250, 140, 170, 30 + br, 50, -4]);
  if (o.armor) {
    shade(c, torso, -200, 0, 250, 400, [[0, '#f0c66a'], [0.4, '#b8862e'], [1, '#4a3010']]);
    // lamel pullar
    c.save(); torso(); c.clip();
    for (let row = 0; row < 14; row++) for (let col = -12; col < 14; col++) {
      const px = col * 26 + (row % 2) * 13, py = 30 + row * 26;
      const g = c.createLinearGradient(px, py, px, py + 24); g.addColorStop(0, 'rgba(255,235,170,0.9)'); g.addColorStop(1, 'rgba(90,55,15,0.9)');
      c.fillStyle = g; c.beginPath(); c.roundRect(px - 11, py, 22, 26, [3, 3, 11, 11]); c.fill();
      c.strokeStyle = 'rgba(50,30,5,0.6)'; c.lineWidth = 1.5; c.stroke();
    }
    radial(c, torso, 220, 200, 50, 400, [[0, 'rgba(30,15,0,0.55)'], [1, 'rgba(30,15,0,0)']]);
    c.restore();
  } else {
    shade(c, torso, -200, 0, 250, 400, [[0, o.robeLight || '#f4efe2'], [0.5, o.robe || '#ddd3bd'], [1, o.robeDark || '#8f8670']]);
    texture(c, torso, TEX.fabric, 0.2);
    c.strokeStyle = 'rgba(80,60,40,0.35)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-120 + i * 70, 80); c.quadraticCurveTo(-110 + i * 72, 250, -140 + i * 80, 420); c.stroke(); }
  }
  // pelerin
  if (o.cloak) {
    const cl = o.cloak; const cp = () => S(c, [-46, -2, -170, 30 + br, -250, 160, -280, 430, -170, 430, -140, 150, -70, 40]);
    const cp2 = () => S(c, [56, -6, 180, 30 + br, 262, 160, 292, 430, 190, 430, 160, 150, 80, 36]);
    [cp, cp2].forEach((f, i) => { shade(c, f, -250, 0, 250, 400, [[0, cl[0]], [0.5, cl[1]], [1, cl[2]]]); texture(c, f, TEX.fabric, 0.22); });
    // altın kenar
    c.strokeStyle = o.trim || '#e5b553'; c.lineWidth = 8; c.beginPath(); c.moveTo(-70, 40); c.quadraticCurveTo(-140, 150, -170, 430); c.moveTo(80, 36); c.quadraticCurveTo(160, 150, 190, 430); c.stroke();
    c.strokeStyle = 'rgba(120,70,10,0.8)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.stroke(); c.setLineDash([]);
    if (o.fur) { c.fillStyle = o.fur; S(c, [-60, -10, -150, 20, -190, 60, -100, 70, 0, 50, 110, 70, 200, 60, 160, 20, 70, -14]); c.fill(); texture(c, () => S(c, [-60, -10, -150, 20, -190, 60, -100, 70, 0, 50, 110, 70, 200, 60, 160, 20, 70, -14]), TEX.fine, 0.5, 'overlay'); }
    if (o.brooch) { radial(c, () => { c.beginPath(); c.arc(-120, 70, 22, 0, 6.283); }, -126, 64, 2, 22, [[0, '#fff4c0'], [0.5, '#d9a43c'], [1, '#6a4410']]); radial(c, () => { c.beginPath(); c.arc(-120, 70, 9, 0, 6.283); }, -122, 67, 1, 9, [[0, '#ff9090'], [1, '#7a0a10']]); }
  }
  // yaka işlemesi
  if (o.collar) { c.strokeStyle = o.collar; c.lineWidth = 10; c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(0, 60, 50, -4); c.stroke(); }
  c.restore();
}

// tam boy figür (3/4, sola bakar). origin = ayak tabanı ortası. boy ~ 900 birim.
function person(c, x, y, s, o = {}) {
  const t = o.t || 0; c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  const robe = o.robe || ['#f2ecdc', '#d8ccb2', '#8c8068'], cloak = o.cloak, br = Math.sin(t * 1.6) * 3;
  const sway = Math.sin(t * 1.3) * (o.wind || 0.3);
  // arka kol
  const arm = (sx, sy, a1, a2, L, w, cols, hand) => {
    const ex = sx + Math.sin(a1) * L, ey = sy + Math.cos(a1) * L, hx = ex + Math.sin(a2) * L * 0.9, hy = ey + Math.cos(a2) * L * 0.9;
    c.strokeStyle = cols[2]; c.lineWidth = w + 6; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    const g = c.createLinearGradient(sx - w, sy, sx + w, sy); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]);
    c.strokeStyle = g; c.lineWidth = w; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    const sk = SKIN[o.skin || 'arab'];
    c.fillStyle = sk.base; c.beginPath(); c.arc(hx + Math.sin(a2) * 18, hy + Math.cos(a2) * 18, 22, 0, 6.283); c.fill();
    if (hand) hand(hx + Math.sin(a2) * 18, hy + Math.cos(a2) * 18);
  };
  const A = o.arms || {};
  arm(60, -700 + br, A.b1 ?? 0.15, A.b2 ?? 0.05, 190, 70, [robe[1], robe[2], 'rgba(40,25,10,0.5)'], A.bHand);
  // etek / cübbe
  const hem = (i) => Math.sin(i * 1.7 + t * 3) * 6 * (o.wind || 0.3);
  const body = () => S(c, [-80, -720 + br, -130, -500, -160, -200, -180 + sway * 20, 0 + hem(1), -60, 10 + hem(2), 60, 10 + hem(3), 180 + sway * 30, 0 + hem(4), 160, -220, 130, -500, 90, -722 + br, 0, -740 + br]);
  shade(c, body, -150, -700, 180, 0, [[0, robe[0]], [0.5, robe[1]], [1, robe[2]]]);
  texture(c, body, TEX.fabric, 0.18);
  c.save(); body(); c.clip(); c.strokeStyle = 'rgba(60,40,20,0.28)'; c.lineWidth = 5;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-90 + i * 36, -480); c.quadraticCurveTo(-110 + i * 44 + sway * 10, -240, -150 + i * 60 + sway * 20, 10); c.stroke(); }
  radial(c, body, 150, -350, 40, 400, [[0, 'rgba(40,20,0,0.35)'], [1, 'rgba(40,20,0,0)']]);
  c.restore();
  // kemer / kuşak
  if (o.sash) { shade(c, () => S(c, [-130, -470, 130, -480, 136, -420, -136, -412]), 0, -480, 0, -410, [[0, o.sash[0]], [1, o.sash[1]]]); c.fillStyle = 'rgba(255,220,140,0.6)'; for (let i = -120; i < 130; i += 22) { c.beginPath(); c.moveTo(i, -460); c.lineTo(i + 8, -446); c.lineTo(i, -432); c.lineTo(i - 8, -446); c.fill(); } }
  // dış cübbe (bişt)
  if (cloak) {
    const cl = () => S(c, [-86, -726 + br, -170, -520, -210 - sway * 10, -60, -200, 10 + hem(5), -110, 8, -100, -420, -40, -690]);
    const cr = () => S(c, [96, -724 + br, 180, -520, 220 + sway * 20, -60, 210 + sway * 30, 10 + hem(6), 120, 8, 110, -420, 50, -690]);
    [cl, cr].forEach(f => { shade(c, f, -200, -700, 220, 0, [[0, cloak[0]], [0.5, cloak[1]], [1, cloak[2]]]); texture(c, f, TEX.fabric, 0.25); });
    c.strokeStyle = o.trim || '#d8a848'; c.lineWidth = 7; c.beginPath(); c.moveTo(-40, -690); c.quadraticCurveTo(-100, -420, -110, 8); c.moveTo(50, -690); c.quadraticCurveTo(110, -420, 120, 8); c.stroke();
  }
  // ön kol
  arm(-60, -704 + br, A.f1 ?? -0.1, A.f2 ?? -0.05, 190, 72, [robe[0], robe[1], 'rgba(40,25,10,0.5)'], A.fHand);
  if (cloak) { /* kol üstü pelerin omzu */ shade(c, () => S(c, [-110, -730 + br, -20, -760 + br, -40, -640, -150, -600]), -150, -760, 0, -600, [[0, cloak[0]], [1, cloak[2]]]); }
  c.restore();
  // baş (ayrı ölçekle)
  head(c, x + (o.headDX || 0) * s * (o.face || 1), y - 740 * s + br * s, s * (o.headScale || 1.05), { ...o.headOpts, face: o.face || 1, t });
}

// ---------- SAVAŞ FİLİ (sola bakar). origin = zemin, gövde ortası ----------
function limbPoly(c, pts, ws) { // pts: [[x,y]...], ws: widths
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, w = ws[i] / 2;
    L.push([pts[i][0] + Math.cos(an) * w, pts[i][1] + Math.sin(an) * w]); R.push([pts[i][0] - Math.cos(an) * w, pts[i][1] - Math.sin(an) * w]);
  }
  c.beginPath(); c.moveTo(...L[0]); for (let i = 1; i < L.length; i++) c.lineTo(...L[i]);
  const e = pts[pts.length - 1]; c.arc(e[0], e[1], ws[ws.length - 1] / 2, Math.atan2(L[L.length - 1][1] - e[1], L[L.length - 1][0] - e[0]), Math.atan2(R[R.length - 1][1] - e[1], R[R.length - 1][0] - e[0]), true);
  for (let i = R.length - 1; i >= 0; i--) c.lineTo(...R[i]); c.closePath();
}
function bezPts(p0, p1, p2, p3, n) { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, a = 1 - t; out.push([a * a * a * p0[0] + 3 * a * a * t * p1[0] + 3 * a * t * t * p2[0] + t * t * t * p3[0], a * a * a * p0[1] + 3 * a * a * t * p1[1] + 3 * a * t * t * p2[1] + t * t * t * p3[1]]); } return out; }
function elephant(c, x, y, s, o = {}) {
  const t = o.t || 0, walk = o.walk ?? 1, kneel = clamp(o.kneel || 0);
  c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  const SK = ['#bdb8c0', '#8e8994', '#4f4a56'], SKF = ['#8f8a96', '#6a6572', '#383440'];
  const ph = t * 2.2 * walk;
  const th = -kneel * 0.17, piv = [260, -250], drop = kneel * 24;
  const toLocal = (wx, wy) => { let px = wx - piv[0], py = wy - drop - piv[1]; const cs = Math.cos(-th), sn = Math.sin(-th); return [px * cs - py * sn + piv[0], px * sn + py * cs + piv[1]]; };
  c.translate(0, drop); c.translate(...piv); c.rotate(th); c.translate(-piv[0], -piv[1]);
  const leg = (hx, hy, phase, near, front) => {
    const swing = Math.sin(phase) * 0.2 * walk, lift = Math.max(0, Math.sin(phase + Math.PI / 2)) * 28 * walk;
    let kw = [hx + Math.sin(swing) * 130, hy + 140], fw = [hx + Math.sin(swing) * 200, -lift];
    if (kneel > 0) {
      const kk = front ? [hx - 50, -40] : [hx + 40, -150], ff = front ? [hx + 130, -30] : [hx + 10, 0];
      kw = [lerp(kw[0], kk[0], kneel), lerp(kw[1], kk[1], kneel)]; fw = [lerp(fw[0], ff[0], kneel), lerp(fw[1], ff[1], kneel)];
    }
    const K = toLocal(...kw), F = toLocal(...fw), Hh = [hx, hy];
    const cols = near ? SK : SKF;
    const lp = () => limbPoly(c, [Hh, [(Hh[0] + K[0]) / 2, (Hh[1] + K[1]) / 2], K, [(K[0] + F[0]) / 2, (K[1] + F[1]) / 2], F], [150, 128, 112, 108, 112]);
    shade(c, lp, hx - 70, 0, hx + 70, 0, [[0, cols[0]], [0.55, cols[1]], [1, cols[2]]]);
    texture(c, lp, TEX.blot, 0.3);
    c.strokeStyle = 'rgba(40,35,45,0.35)'; c.lineWidth = 2.5;
    for (let i = 1; i < 5; i++) { const u = i / 5, mx = lerp(K[0], F[0], u * 0.9), my = lerp(K[1], F[1], u * 0.9); c.beginPath(); c.moveTo(mx - 38, my - 4); c.quadraticCurveTo(mx, my + 6, mx + 38, my - 4); c.stroke(); }
    c.beginPath(); c.moveTo(K[0] - 40, K[1] - 6); c.quadraticCurveTo(K[0], K[1] + 10, K[0] + 40, K[1] - 6); c.moveTo(K[0] - 34, K[1] + 8); c.quadraticCurveTo(K[0], K[1] + 22, K[0] + 34, K[1] + 8); c.stroke();
    // ayak + tırnaklar
    const fa = Math.atan2(F[1] - K[1], F[0] - K[0]) - Math.PI / 2;
    c.save(); c.translate(...F); c.rotate(fa);
    c.fillStyle = cols[2]; c.beginPath(); c.ellipse(0, 50, 60, 12, 0, 0, 6.283); c.fill();
    c.fillStyle = near ? '#ece6d8' : '#b8b2a6'; for (let k = -1; k <= 1; k++) { c.beginPath(); c.ellipse(k * 28 - 10, 42, 13, 10, 0, 0, 6.283); c.fill(); }
    if (near) { shade(c, () => P(c, [-56, -30, 56, -30, 55, -12, -55, -12]), 0, -30, 0, -12, [[0, '#ffe39a'], [1, '#8a5a18']]); }
    c.restore();
  };
  // uzak bacaklar
  leg(-180, -270, ph + Math.PI, false, true); leg(220, -280, ph, false, false);
  // kuyruk
  c.strokeStyle = SK[2]; c.lineWidth = 12; c.beginPath(); c.moveTo(338, -400); c.quadraticCurveTo(380, -300, 360 + Math.sin(t * 2) * 12, -190); c.stroke();
  c.fillStyle = '#2a2630'; c.beginPath(); c.ellipse(360 + Math.sin(t * 2) * 12, -180, 10, 22, 0, 0, 6.283); c.fill();
  // gövde
  const body = () => S(c, [-250, -500, -110, -560, 90, -560, 270, -510, 350, -400, 336, -270, 230, -215, -40, -210, -210, -250, -280, -360]);
  shade(c, body, -100, -570, 80, -200, [[0, SK[0]], [0.5, SK[1]], [1, SK[2]]]);
  texture(c, body, TEX.blot, 0.3);
  // yakın bacaklar
  leg(-150, -255, ph, true, true); leg(250, -265, ph + Math.PI, true, false);
  // çul
  const cap = () => S(c, [-170, -540, 20, -575, 210, -555, 300, -480, 292, -310, 200, -272, 10, -262, -160, -290, -200, -410]);
  shade(c, cap, -180, -575, 300, -262, [[0, '#d63c3c'], [0.5, '#a3141e'], [1, '#4f070c']]); texture(c, cap, TEX.fabric, 0.3);
  c.save(); cap(); c.clip();
  c.strokeStyle = 'rgba(240,190,90,0.5)'; c.lineWidth = 3;
  for (let i = -12; i < 12; i++) { c.beginPath(); c.moveTo(i * 60, -620); c.lineTo(i * 60 + 400, -220); c.moveTo(i * 60, -620); c.lineTo(i * 60 - 400, -220); c.stroke(); }
  for (let i = -12; i < 12; i++) for (let j = 0; j < 9; j++) { c.fillStyle = 'rgba(255,215,120,0.75)'; c.beginPath(); c.arc(i * 60 + (j % 2) * 30 - 10, -590 + j * 40, 4, 0, 6.283); c.fill(); }
  // ortada madalyon
  radial(c, () => { c.beginPath(); c.ellipse(70, -420, 70, 60, 0, 0, 6.283); }, 60, -430, 10, 70, [[0, '#ffe7a0'], [0.5, '#c9922e'], [1, '#5a3a10']]);
  radial(c, () => { c.beginPath(); c.ellipse(70, -420, 40, 34, 0, 0, 6.283); }, 64, -426, 4, 40, [[0, '#e04a4a'], [1, '#5a0a10']]);
  radial(c, cap, 260, -330, 30, 420, [[0, 'rgba(30,0,0,0.5)'], [1, 'rgba(30,0,0,0)']]);
  c.restore();
  c.strokeStyle = '#e8b64e'; c.lineWidth = 16; c.beginPath(); c.moveTo(-160, -292); c.quadraticCurveTo(10, -250, 200, -270); c.quadraticCurveTo(260, -280, 292, -310); c.stroke();
  c.strokeStyle = 'rgba(110,60,5,0.9)'; c.lineWidth = 3; c.setLineDash([6, 8]); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < 13; i++) { const u = i / 12, px = lerp(-150, 288, u), py = -288 + Math.sin(u * Math.PI) * 30 - u * 14; const swg = Math.sin(t * 3 + i * 0.6) * 6; c.strokeStyle = '#d9a43c'; c.lineWidth = 4; c.beginPath(); c.moveTo(px, py); c.lineTo(px + swg, py + 38); c.stroke(); radial(c, () => { c.beginPath(); c.ellipse(px + swg, py + 46, 8, 12, 0, 0, 6.283); }, px + swg - 2, py + 42, 1, 12, [[0, '#fff0b0'], [1, '#9a6614']]); }
  // baş
  const hd = () => S(c, [-230, -470, -270, -590, -360, -630, -450, -590, -490, -490, -485, -390, -455, -330, -380, -305, -300, -330, -240, -390]);
  shade(c, hd, -480, -620, -240, -320, [[0, SK[0]], [0.55, SK[1]], [1, SK[2]]]); texture(c, hd, TEX.blot, 0.28);
  c.strokeStyle = 'rgba(50,45,55,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-400, -612); c.quadraticCurveTo(-380, -560, -404, -520); c.stroke();
  // fildişleri
  const tuskD = (dx, sc2) => { const tp = () => { c.beginPath(); c.moveTo(-446 + dx, -360); c.quadraticCurveTo(-540 + dx, -250, -628 + dx, -318); c.quadraticCurveTo(-546 + dx, -280, -452 + dx, -326); c.closePath(); }; shade(c, tp, -620, -330, -450, -320, [[0, '#fffbea'], [0.6, '#efe4c4'], [1, '#bfae84']]); outline(c, 'rgba(120,100,60,0.6)', 2); c.strokeStyle = '#d9a43c'; c.lineWidth = 14; c.beginPath(); c.moveTo(-505 + dx, -332); c.lineTo(-494 + dx, -304); c.stroke(); c.strokeStyle = 'rgba(255,240,180,0.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-507 + dx, -330); c.lineTo(-500 + dx, -312); c.stroke(); };
  tuskD(30, 1.0);
  // hortum
  const sw = Math.sin(t * 1.3) * 0.5 + (o.trunkUp || 0), curl = 30 + Math.sin(t * 1.1) * 18;
  const tp = bezPts([-455, -380], [-500, -250 + sw * 30], [-505 + sw * 40, -110], [-445 + sw * 60, -60 - curl], 22);
  tp.push([-415 + sw * 60, -84 - curl]);
  const ws = tp.map((_, i) => lerp(92, 24, Math.pow(i / (tp.length - 1), 0.85)));
  const trunk = () => limbPoly(c, tp, ws);
  shade(c, trunk, -520, -380, -420, -60, [[0, SK[0]], [0.5, SK[1]], [1, SK[2]]]); texture(c, trunk, TEX.blot, 0.28);
  c.strokeStyle = 'rgba(40,35,45,0.35)'; c.lineWidth = 2.2;
  for (let i = 2; i < tp.length - 2; i++) { const [px, py] = tp[i], [qx, qy] = tp[i + 1]; const an = Math.atan2(qy - py, qx - px) + Math.PI / 2, w = ws[i] / 2 * 0.85; c.beginPath(); c.moveTo(px + Math.cos(an) * w, py + Math.sin(an) * w); c.quadraticCurveTo(px + Math.cos(an - Math.PI / 2) * 6, py + Math.sin(an - Math.PI / 2) * 6, px - Math.cos(an) * w, py - Math.sin(an) * w); c.stroke(); }
  tuskD(0, 1.0);
  // göz
  c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(-405, -500, 12, 9, -0.2, 0, 6.283); c.fill();
  c.fillStyle = '#6a4020'; c.beginPath(); c.arc(-407, -500, 6, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(-409, -503, 2.5, 0, 6.283); c.fill();
  c.strokeStyle = 'rgba(40,35,45,0.6)'; c.lineWidth = 3; c.beginPath(); c.arc(-405, -498, 17, Math.PI * 1.08, Math.PI * 1.9); c.stroke();
  c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-405, -498, 26 + i * 8, Math.PI * 0.2, Math.PI * 0.55); c.stroke(); }
  // alın plakası
  const plate = () => S(c, [-330, -610, -400, -625, -455, -580, -448, -540, -400, -530, -345, -555]);
  shade(c, plate, -450, -625, -330, -530, [[0, '#fff0b8'], [0.4, '#d9a43c'], [1, '#6a4410']]); outline(c, 'rgba(70,40,5,0.8)', 2.5);
  radial(c, () => { c.beginPath(); c.arc(-398, -578, 12, 0, 6.283); }, -400, -580, 1, 12, [[0, '#ff9a9a'], [1, '#7a0a10']]);
  for (let i = 0; i < 5; i++) { c.strokeStyle = '#d9a43c'; c.lineWidth = 3; c.beginPath(); c.moveTo(-440 + i * 22, -540); c.lineTo(-444 + i * 22 + Math.sin(t * 2 + i) * 3, -500); c.stroke(); c.fillStyle = '#e8b64e'; c.beginPath(); c.arc(-444 + i * 22 + Math.sin(t * 2 + i) * 3, -496, 5, 0, 6.283); c.fill(); }
  // kulak (çulun önüne düşer)
  const flap = Math.sin(t * 1.5) * 0.07;
  c.save(); c.translate(-280, -560); c.rotate(flap);
  const ear = () => S(c, [-20, 0, 70, -24, 150, 20, 170, 140, 130, 250, 50, 290, -10, 240, -40, 120]);
  shade(c, ear, -20, 0, 170, 260, [[0, '#b2acb6'], [0.5, '#88828e'], [1, '#4e4856']]); texture(c, ear, TEX.blot, 0.32);
  c.strokeStyle = 'rgba(210,140,150,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(10, 30); c.quadraticCurveTo(80, 100, 40, 230); c.moveTo(40, 60); c.quadraticCurveTo(120, 120, 110, 220); c.stroke();
  c.strokeStyle = 'rgba(40,35,45,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 20); c.quadraticCurveTo(178, 140, 132, 250); c.stroke();
  c.restore();
  // hevdec
  if (o.howdah !== false) {
    c.save(); c.translate(40, -570);
    if (o.rider) o.rider(c, 0, -110);
    const base = () => P(c, [-150, 0, 150, 0, 170, -110, -170, -110]);
    shade(c, base, 0, -110, 0, 0, [[0, '#8a4e22'], [1, '#3e1f0a']]); texture(c, base, TEX.blot, 0.3);
    c.strokeStyle = '#e1b04f'; c.lineWidth = 6; c.strokeRect(-160, -100, 320, 90);
    for (let i = -2; i <= 2; i++) { c.strokeStyle = 'rgba(225,176,79,0.7)'; c.lineWidth = 3; c.beginPath(); c.arc(i * 60, -55, 20, 0, 6.283); c.stroke(); }
    c.strokeStyle = '#d9a43c'; c.lineWidth = 9; [-150, 150].forEach(px => { c.beginPath(); c.moveTo(px, -110); c.lineTo(px * 0.95, -270); c.stroke(); });
    c.translate(0, 50); const dome = () => S(c, [-180, -320, -120, -420, 0, -470, 120, -420, 180, -320]);
    shade(c, dome, -150, -460, 150, -320, [[0, '#ffe7a0'], [0.4, '#c9922e'], [1, '#5a3a10']]); outline(c, 'rgba(70,40,5,0.8)', 3);
    c.save(); dome(); c.clip(); for (let i = -4; i <= 4; i++) { c.strokeStyle = i % 2 ? 'rgba(180,20,30,0.6)' : 'rgba(255,240,190,0.4)'; c.lineWidth = 18; c.beginPath(); c.moveTo(i * 44, -320); c.quadraticCurveTo(i * 20, -440, 0, -480); c.stroke(); } c.restore();
    c.fillStyle = '#e1b04f'; c.beginPath(); c.moveTo(-8, -470); c.lineTo(0, -520); c.lineTo(8, -470); c.fill();
    c.fillStyle = 'rgba(160,20,30,0.85)'; S(c, [-180, -320, -160, -250 + Math.sin(t * 2) * 6, -140, -320]); c.fill(); S(c, [180, -320, 160, -250 + Math.sin(t * 2 + 1) * 6, 140, -320]); c.fill();
    c.restore();
  }
  c.restore();
}

// ---------- küçük asker (orduda) ----------
function soldier(c, x, y, s, o = {}) {
  const t = o.t || 0, ph = t * 4 + (o.ph || 0);
  c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.lineCap = 'round';
  const bob = Math.abs(Math.sin(ph)) * 4 * (o.walk ?? 1);
  c.translate(0, -bob);
  // bacaklar
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 14; [0, Math.PI].forEach(o2 => { const a = Math.sin(ph + o2) * 0.4 * (o.walk ?? 1); c.beginPath(); c.moveTo(0, -90); c.lineTo(Math.sin(a) * 90, 0); c.stroke(); });
  // tunik
  const tun = o.tunic || ['#c23b2e', '#7a1a12'];
  shade(c, () => S(c, [-34, -200, 34, -200, 46, -80, -46, -80]), -40, 0, 40, 0, [[0, tun[0]], [1, tun[1]]]);
  // kalkan
  if (o.shield !== false) { radial(c, () => { c.beginPath(); c.ellipse(-30, -150, 36, 42, 0, 0, 6.283); }, -40, -165, 4, 46, [[0, '#f0c66a'], [0.5, '#a8762a'], [1, '#4a3010']]); c.strokeStyle = '#3a2410'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#7a1a12'; c.beginPath(); c.arc(-30, -150, 10, 0, 6.283); c.fill(); }
  // baş + miğfer
  const sk = SKIN[o.skin || 'habes'];
  c.fillStyle = sk.base; c.beginPath(); c.arc(0, -228, 22, 0, 6.283); c.fill();
  shade(c, () => { c.beginPath(); c.moveTo(-26, -232); c.quadraticCurveTo(0, -290, 26, -232); c.closePath(); }, -20, -280, 20, -230, [[0, '#e8eef2'], [1, '#4e5860']]);
  c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.ellipse(-8, -258, 6, 3, -0.6, 0, 6.283); c.fill();
  // mızrak + flama
  c.strokeStyle = '#5a3a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(26, -60); c.lineTo(40, -420); c.stroke();
  c.fillStyle = '#d8dde0'; c.beginPath(); c.moveTo(34, -420); c.lineTo(41, -462); c.lineTo(48, -420); c.fill();
  if (o.flag) { c.fillStyle = o.flag; c.beginPath(); c.moveTo(40, -410); for (let i = 0; i <= 6; i++) c.lineTo(40 + i * 12, -410 + Math.sin(t * 4 + i) * 4 + i * 2); for (let i = 6; i >= 0; i--) c.lineTo(40 + i * 12, -380 + Math.sin(t * 4 + i) * 4); c.fill(); }
  c.restore();
}

// ---------- EBABİL KUŞU (kırlangıç benzeri) ----------
function bird(c, x, y, s, o = {}) {
  const t = o.t || 0, fl = Math.sin(t * 14 + (o.ph || 0));
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.face || 1), s); c.lineJoin = 'round';
  // uzak kanat
  const wing = (k, dark) => { c.save(); c.rotate(k * (0.3 + fl * 0.7)); const wp = () => S(c, [0, 0, -30, -20 - fl * 10, -110, -60 - fl * 40, -170, -50 - fl * 60, -120, -10, -40, 10]); shade(c, wp, 0, -60, -160, 0, dark ? [[0, '#1a2440'], [1, '#0a1020']] : [[0, '#2e4a7a'], [0.6, '#1a2a4c'], [1, '#0a1226']]); c.strokeStyle = 'rgba(160,190,240,0.35)'; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(-30 - i * 20, -10 - i * 6); c.lineTo(-60 - i * 24, -20 - i * 10 - fl * 10 * i / 4); c.stroke(); } c.restore(); };
  wing(-1, true);
  // kuyruk (çatal)
  c.fillStyle = '#121c34'; c.beginPath(); c.moveTo(40, 0); c.lineTo(120, -18); c.lineTo(84, 4); c.lineTo(122, 22); c.closePath(); c.fill();
  // gövde
  const bd = () => S(c, [-60, -6, -30, -22, 20, -18, 52, -4, 30, 14, -20, 16, -54, 8]);
  shade(c, bd, 0, -22, 0, 16, [[0, '#2a4270'], [0.5, '#1a2a4c'], [0.55, '#e8d2b0'], [1, '#c89a6a']]);
  // baş + gaga + göz
  c.fillStyle = '#1a2a4c'; c.beginPath(); c.arc(-60, -6, 15, 0, 6.283); c.fill();
  c.fillStyle = '#b84a2a'; c.beginPath(); c.arc(-66, 0, 8, 0, 6.283); c.fill();
  c.fillStyle = '#2a1a10'; c.beginPath(); c.moveTo(-72, -8); c.lineTo(-88, -4); c.lineTo(-72, 0); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(-62, -10, 3.2, 0, 6.283); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(-63, -10, 1.8, 0, 6.283); c.fill();
  wing(1, false);
  // taşlar (gaga + pençe)
  if (o.stones) {
    const st = (sx, sy, r) => { glow(c, sx, sy, r * 2.6, 'rgba(255,140,50,A)', 0.45); radial(c, () => { c.beginPath(); c.arc(sx, sy, r, 0, 6.283); }, sx - r * 0.3, sy - r * 0.3, 1, r, [[0, '#ffd08a'], [0.5, '#c2542a'], [1, '#5a1c08']]); };
    c.strokeStyle = '#2a1a10'; c.lineWidth = 3; [[-10, 10, -10, 22], [18, 10, 18, 22]].forEach(([a1, b1, a2, b2]) => { c.beginPath(); c.moveTo(a1, b1); c.lineTo(a2, b2); c.stroke(); });
    st(-92, -4, 6); st(-10, 28, 8); st(18, 28, 8);
    c.strokeStyle = '#2a1a10'; c.lineWidth = 2.5; [-10, 18].forEach(px => { c.beginPath(); c.moveTo(px - 8, 24); c.quadraticCurveTo(px - 10, 32, px - 4, 36); c.moveTo(px + 8, 24); c.quadraticCurveTo(px + 10, 32, px + 4, 36); c.stroke(); });
  }
  c.restore();
}

// ---------- doğa ----------
function cloud(c, x, y, s, col, lit, seed = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const r = rng(seed); const puffs = []; for (let i = 0; i < 12; i++) { const u = i / 11; puffs.push([(u - 0.5) * 380 + (r() - 0.5) * 30, -Math.sin(u * Math.PI) * (40 + r() * 40), 34 + Math.sin(u * Math.PI) * (40 + r() * 30)]); }
  c.save(); c.beginPath(); c.rect(-400, -300, 800, 300 + 6); c.clip();
  const shape = () => { c.beginPath(); puffs.forEach(([px, py, pr]) => { c.moveTo(px + pr, py); c.arc(px, py, pr, 0, 6.283); }); };
  shape(); c.fillStyle = col; c.fill();
  c.save(); c.translate(-10, -14); c.scale(0.94, 0.9); shape(); c.fillStyle = lit; c.fill(); c.restore();
  c.restore();
  c.restore();
}
function mountains(c, y0, amp, seed, cols, x0 = -400, x1 = W + 400, rim = null) {
  const r = rng(seed); const pts = []; let x = x0;
  while (x <= x1) { pts.push([x, y0 - amp * (0.25 + 0.75 * r()) * (0.6 + 0.4 * Math.sin(x / 260 + seed))]); x += 70 + r() * 90; }
  const mp = () => { c.beginPath(); c.moveTo(x0, H * 2); pts.forEach(p => c.lineTo(...p)); c.lineTo(x1, H * 2); c.closePath(); };
  shade(c, mp, 0, y0 - amp, 0, y0 + 300, [[0, cols[0]], [1, cols[1]]]);
  texture(c, mp, TEX.blot, 0.22);
  // gölgeli yüzler
  c.save(); mp(); c.clip(); c.fillStyle = cols[2] || 'rgba(0,0,0,0.18)';
  for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; if (by > ay) { c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.lineTo(bx + 40, y0 + 400); c.lineTo(ax + 20, y0 + 400); c.fill(); } }
  c.restore();
  if (rim) { c.strokeStyle = rim; c.lineWidth = 3; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); }
}
function paperOverlay(alpha = 0.18) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = alpha; ctx.fillStyle = TEX.paper; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ---------- deve ----------
function camel(c, x, y, s, o = {}) {
  const t = o.t || 0; c.save(); c.translate(x, y); c.scale(s * (o.face || 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = ['#e0b47a', '#b98652', '#6e4a28'];
  const leg = (lx, ph, near) => { const a = Math.sin(t * 2 + ph) * 0.15 * (o.walk ?? 0); c.strokeStyle = near ? col[1] : col[2]; c.lineWidth = 16; c.beginPath(); c.moveTo(lx, -190); c.lineTo(lx + Math.sin(a) * 80, -95); c.lineTo(lx + Math.sin(a) * 100, 0); c.stroke(); };
  leg(-70, 0, false); leg(80, Math.PI, false);
  const body = () => S(c, [-120, -200, -90, -260, -20, -330, 40, -280, 90, -300, 140, -240, 130, -190, 0, -170]);
  shade(c, body, -100, -330, 120, -170, [[0, col[0]], [0.6, col[1]], [1, col[2]]]); texture(c, body, TEX.blot, 0.25);
  const neck = () => S(c, [-110, -230, -170, -280, -200, -360, -240, -380, -260, -360, -220, -330, -190, -250, -130, -190]);
  shade(c, neck, -260, -380, -110, -190, [[0, col[0]], [1, col[1]]]);
  c.fillStyle = col[2]; c.beginPath(); c.arc(-246, -366, 4, 0, 6.283); c.fill();
  // eyer örtüsü
  shade(c, () => S(c, [-60, -300, 60, -290, 70, -220, -60, -220]), 0, -300, 0, -220, [[0, '#b3262e'], [1, '#5a0a10']]);
  c.strokeStyle = '#e1b04f'; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, -222); c.lineTo(70, -222); c.stroke();
  leg(-50, Math.PI, true); leg(100, 0, true);
  c.restore();
}

// ---------- Kâbe (detaylı) ----------
function kaabaArt(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const A = [-120, 0], B = [70, 0], C = [70, -240], D = [-120, -240], E = [150, -26], F = [150, -264], G = [-40, -264];
  const front = () => P(c, [...A, ...B, ...C, ...D]), side = () => P(c, [...B, ...E, ...F, ...C]), top = () => P(c, [...D, ...C, ...F, ...G]);
  shade(c, front, -120, -240, 70, 0, [[0, '#1e1b22'], [1, '#0a090c']]); texture(c, front, TEX.fabric, 0.35, 'overlay');
  shade(c, side, 70, -260, 150, 0, [[0, o.sideLit || '#3a3036'], [1, '#141116']]); texture(c, side, TEX.fabric, 0.35, 'overlay');
  shade(c, top, 0, -264, 0, -240, [[0, '#5a4c44'], [1, '#3a3230']]);
  // altın kuşak + desen
  const band = () => P(c, [-120, -182, 70, -182, 70, -160, -120, -160]), band2 = () => P(c, [70, -182, 150, -204, 150, -182, 70, -160]);
  shade(c, band, 0, -182, 0, -160, [[0, '#ffe39a'], [1, '#9a6a1a']]); shade(c, band2, 0, -204, 0, -160, [[0, '#d9b060'], [1, '#6a4410']]);
  c.strokeStyle = 'rgba(90,50,5,0.7)'; c.lineWidth = 1.5; for (let i = -116; i < 68; i += 8) { c.beginPath(); c.moveTo(i, -178); c.quadraticCurveTo(i + 4, -171, i, -164); c.stroke(); }
  // kapı
  shade(c, () => P(c, [-4, -150, 44, -150, 44, -46, -4, -46]), -4, -150, 44, -46, [[0, '#e9c26a'], [1, '#7a5214']]);
  c.strokeStyle = 'rgba(80,45,5,0.8)'; c.lineWidth = 2; c.strokeRect(2, -144, 36, 92); c.beginPath(); c.moveTo(20, -144); c.lineTo(20, -52); c.stroke();
  c.strokeStyle = 'rgba(255,220,170,0.6)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(...C); c.lineTo(...B); c.moveTo(...C); c.lineTo(...F); c.lineTo(...E); c.stroke();
  c.restore();
}
function stoneHouses(c, x0, x1, base, s, seed, lit = 0.6, night = false) {
  const r = rng(seed); let x = x0; const lights = [];
  while (x < x1) {
    const w = (70 + r() * 90) * s, h = (50 + r() * 110) * s;
    const hp = () => P(c, [x, base, x + w, base, x + w, base - h, x, base - h]);
    shade(c, hp, x, base - h, x + w, base, night ? [[0, '#3a3a5a'], [1, '#1a1a30']] : [[0, '#e2c49a'], [0.6, '#c9a274'], [1, '#8a6a48']]);
    texture(c, hp, TEX.blot, 0.3);
    c.fillStyle = night ? 'rgba(10,10,30,0.4)' : 'rgba(80,50,30,0.35)'; c.fillRect(x + w * 0.7, base - h, w * 0.3, h);
    c.fillStyle = night ? '#4a4a6a' : '#f0d8b0'; c.fillRect(x - 3 * s, base - h - 6 * s, w + 6 * s, 6 * s);
    const nw = 1 + Math.floor(r() * 2);
    for (let k = 0; k < nw; k++) { const wx = x + (k + 0.4) * w / nw, wy = base - h * 0.6; const on = night && r() < lit; c.fillStyle = on ? '#ffc870' : 'rgba(50,30,15,0.7)'; c.fillRect(wx, wy, 12 * s, 16 * s); if (on) lights.push([wx + 6 * s, wy + 8 * s]); }
    x += w + r() * 8 * s;
  }
  return lights;
}
