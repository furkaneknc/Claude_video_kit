// ===== KISSA VAKTİ — ortak çekirdek (core.js) =====
const W = 1080, H = 1920;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const SERIF = '"DejaVu Serif", Georgia, serif';
const SANS = '"DejaVu Sans", Arial, sans-serif';
const GOLD = '#f2c46d', CREAM = '#fbf1d9';

// ---------- yardımcılar ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeIn = t => t * t * t;
const easeOutBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hn(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function vnoise(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hn(i), hn(i + 1), u); }
const frac = x => x - Math.floor(x);

// ---------- önceden hesaplananlar ----------
const STARS = (() => { const r = rng(7), a = []; for (let i = 0; i < 280; i++) a.push({ x: r() * W, y: r() * H * 0.62, r: 0.6 + r() * r() * 2.6, p: r() * 6.28, s: 0.5 + r() * 2 }); return a; })();
const GRAIN = (() => { const tiles = []; for (let k = 0; k < 4; k++) { const g = document.createElement('canvas'); g.width = g.height = 256; const gc = g.getContext('2d'); const id = gc.createImageData(256, 256); const r = rng(100 + k); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); tiles.push(ctx.createPattern(g, 'repeat')); } return tiles; })();
const VIGNETTE = (() => { const v = document.createElement('canvas'); v.width = W; v.height = H; const vc = v.getContext('2d'); const g = vc.createRadialGradient(W / 2, H * 0.48, H * 0.25, W / 2, H * 0.5, H * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.62)'); vc.fillStyle = g; vc.fillRect(0, 0, W, H); return v; })();
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; const octx = OFF.getContext('2d');

// ---------- temel çizim parçaları ----------
function skyGrad(c, stops, y0 = 0, y1 = H) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g; c.fillRect(-W, -H, W * 3, H * 3);
}
function stars(c, t, alpha) {
  if (alpha <= 0) return;
  c.fillStyle = '#fff';
  for (const s of STARS) {
    c.globalAlpha = alpha * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.s + s.p)));
    c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill();
  }
  c.globalAlpha = 1;
}
function glow(c, x, y, r, col, a = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
  const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  c.globalCompositeOperation = op;
}
function moon(c, x, y, r) {
  glow(c, x, y, r * 4.2, 'rgba(170,190,255,A)', 0.22);
  glow(c, x, y, r * 1.9, 'rgba(230,225,255,A)', 0.30);
  const g = c.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r);
  g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#e9dfc4');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(160,150,130,0.18)';
  [[-.3, -.2, .22], [.25, .15, .16], [-.05, .4, .12], [.35, -.35, .1]].forEach(([a, b, s]) => { c.beginPath(); c.arc(x + a * r, y + b * r, s * r, 0, 6.283); c.fill(); });
}
function hills(c, y0, amp, freq, seed, ox, col, x0 = -300, x1 = W + 300) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x0, H * 2);
  for (let x = x0; x <= x1; x += 16) {
    const n = vnoise((x + ox) * freq + seed) * 0.7 + vnoise((x + ox) * freq * 2.7 + seed * 3) * 0.3;
    c.lineTo(x, y0 - amp * n);
  }
  c.lineTo(x1, H * 2); c.closePath(); c.fill();
}
function mist(c, y, h, alpha, t, col = '150,170,230') {
  for (let i = 0; i < 7; i++) {
    const x = frac(hn(i * 3.1) + t * (0.006 + hn(i) * 0.01)) * (W + 900) - 450;
    const yy = y + (hn(i * 7.7) - 0.5) * h;
    const rx = 380 + hn(i * 1.3) * 300;
    const g = c.createRadialGradient(x, yy, 0, x, yy, rx);
    g.addColorStop(0, `rgba(${col},${alpha})`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.save(); c.translate(x, yy); c.scale(1, 0.28); c.translate(-x, -yy);
    c.fillRect(x - rx, yy - rx, rx * 2, rx * 2); c.restore();
  }
}
function water(c, yTop, yBot, colTop, colBot, t, o = {}) {
  const g = c.createLinearGradient(0, yTop, 0, yBot); g.addColorStop(0, colTop); g.addColorStop(1, colBot);
  c.fillStyle = g; c.fillRect(-W, yTop, W * 3, yBot - yTop + H);
  const r = rng(o.seed || 3);
  c.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const v = r(); const y = yTop + (yBot - yTop) * v * v;
    const len = 8 + 70 * v; const dir = r() < .5 ? 1 : -1;
    const x = ((r() * W * 1.6 + t * (6 + 26 * v) * dir) % (W * 1.6) + W * 1.6) % (W * 1.6) - W * 0.3;
    c.strokeStyle = o.line || 'rgba(190,210,255,1)';
    c.globalAlpha = (0.08 + 0.22 * v) * (o.lineA || 1);
    c.lineWidth = 1 + 2.5 * v;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y); c.stroke();
  }
  c.globalAlpha = 1;
  if (o.reflX !== undefined) {
    const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    let k = 0;
    for (let y = yTop + 2; y < yBot; y += 11, k++) {
      const d = (y - yTop) / (yBot - yTop);
      const w = (o.reflW || 40) * (0.4 + d * 2.2) * (0.35 + 0.65 * vnoise(k * 0.9 + t * 1.7));
      c.fillStyle = o.reflCol || 'rgba(255,240,200,0.25)';
      c.globalAlpha = (1 - d * 0.7);
      c.fillRect(o.reflX - w / 2 + Math.sin(k * 1.3 + t * 2) * 8, y, w, 4);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = op;
  }
}
function torchFlame(c, x, y, s, t, seed) {
  const f = 0.75 + 0.5 * vnoise(t * 9 + seed * 13);
  glow(c, x, y, 120 * s * f, 'rgba(255,140,50,A)', 0.42);
  glow(c, x, y, 40 * s * f, 'rgba(255,210,120,A)', 0.8);
  c.fillStyle = '#ffd27a';
  c.beginPath(); c.moveTo(x - 7 * s, y + 4 * s);
  c.quadraticCurveTo(x - 9 * s, y - 10 * s * f, x + Math.sin(t * 7 + seed) * 4 * s, y - 26 * s * f);
  c.quadraticCurveTo(x + 9 * s, y - 10 * s * f, x + 7 * s, y + 4 * s); c.closePath(); c.fill();
}
function embers(c, x, y, s, t, seed, n = 4) {
  c.fillStyle = '#ffb255';
  for (let i = 0; i < n; i++) {
    const p = frac(t * 0.5 + hn(seed * 10 + i));
    const ex = x + Math.sin(hn(i + seed) * 20 + p * 5) * 22 * s;
    const ey = y - p * 170 * s;
    c.globalAlpha = (1 - p) * 0.9;
    c.beginPath(); c.arc(ex, ey, 2.2 * s, 0, 6.283); c.fill();
  }
  c.globalAlpha = 1;
}

// ---------- zincir ----------
function drawChain(c, x0, y0, x1, y1, sag, L, th, o = {}) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / L);
  const P = u => { let x = lerp(x0, x1, u), y = lerp(y0, y1, u) + sag * 4 * u * (1 - u); if (o.bulge) y += o.bulge * Math.exp(-Math.pow((x - o.bx) / (o.bw || 220), 2)); return [x, y]; };
  for (let i = 0; i <= n; i++) {
    const u = i / n, [x, y] = P(u), [xa, ya] = P(Math.min(1, u + 0.001)), ang = Math.atan2(ya - y, xa - x);
    c.save(); c.translate(x, y); c.rotate(ang);
    if (i % 2 === 0) {
      c.lineWidth = th; c.strokeStyle = o.dark || '#20242d';
      c.beginPath(); c.ellipse(0, 0, L * 0.62, L * 0.33, 0, 0, 6.283); c.stroke();
      c.lineWidth = th * 0.28; c.strokeStyle = o.hi || 'rgba(200,210,230,0.65)';
      c.beginPath(); c.ellipse(0, -th * 0.15, L * 0.62, L * 0.33, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    } else {
      c.fillStyle = o.dark || '#20242d';
      c.beginPath(); c.roundRect(-L * 0.68, -th * 0.55, L * 1.36, th * 1.1, th * 0.55); c.fill();
      c.fillStyle = o.hi || 'rgba(200,210,230,0.65)';
      c.fillRect(-L * 0.5, -th * 0.5, L, th * 0.22);
    }
    c.restore();
    if (o.floats && i % o.floats === 0 && i > 0 && i < n) {
      c.fillStyle = '#3a2615'; c.beginPath(); c.roundRect(x - L * 0.9, y + th * 0.4, L * 1.8, th * 1.3, th * 0.5); c.fill();
      c.fillStyle = 'rgba(242,196,109,0.25)'; c.fillRect(x - L * 0.8, y + th * 0.45, L * 1.6, th * 0.25);
    }
  }
}

// ---------- splash ----------
function splash(c, x, y, s, p) {
  if (p <= 0 || p >= 1) return;
  const r = rng(77);
  c.strokeStyle = `rgba(230,240,255,${(1 - p) * 0.7})`; c.lineWidth = 4 * s;
  c.beginPath(); c.ellipse(x, y, 60 * s + p * 260 * s, 12 * s + p * 40 * s, 0, 0, 6.283); c.stroke();
  for (let i = 0; i < 40; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 2.2, v = 0.4 + r() * 0.8;
    const px = x + Math.cos(a) * v * p * 260 * s, py = y + Math.sin(a) * v * p * 330 * s + 520 * p * p * s;
    c.fillStyle = `rgba(235,245,255,${(1 - p) * 0.9})`;
    c.beginPath(); c.arc(px, py, (3 + r() * 5) * s * (1 - p * 0.5), 0, 6.283); c.fill();
  }
}

// ---------- yazılar ----------
function spacedText(c, text, x, y, size, o = {}) {
  c.save();
  c.font = `${o.weight || 'bold'} ${size}px ${o.font || SERIF}`;
  c.letterSpacing = (o.spacing || 0) + 'px';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = o.blur || 30; }
  if (o.stroke) { c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.lineWidth = o.sw || 8; c.strokeText(text, x, y); }
  c.fillStyle = o.color || CREAM; c.fillText(text, x, y);
  c.restore();
}
function drawCaption(c, t) {
  const cap = CAPS.find(k => t >= k[0] && t < k[1]); if (!cap) return;
  const a = Math.min(seg(t, cap[0], cap[0] + 0.15), 1 - seg(t, cap[1] - 0.15, cap[1]));
  const pop = 0.92 + 0.08 * easeOutBack(seg(t, cap[0], cap[0] + 0.25));
  const size = 60; c.save(); c.font = `bold ${size}px ${SANS}`;
  // kelimelere ayır, *altın* işaretli
  const words = []; let gold = false;
  cap[2].split(' ').forEach(w => { let g = gold, out = ''; for (const ch of w) { if (ch === '*') { gold = !gold; if (gold) g = true; } else out += ch; } words.push({ w: out, g: g || gold }); });
  const sp = c.measureText(' ').width, maxW = 920, lines = [[]]; let lw = 0;
  words.forEach(o => { const ww = c.measureText(o.w).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...o, ww }); lw += ww + sp; });
  const cy = 1250, lh = size * 1.22, y0 = cy - (lines.length - 1) * lh / 2;
  c.translate(W / 2, cy); c.scale(pop, pop); c.translate(-W / 2, -cy);
  c.globalAlpha = a; c.textBaseline = 'middle'; c.lineJoin = 'round';
  lines.forEach((ln, li) => {
    const tw = ln.reduce((s, o) => s + o.ww, 0) + sp * (ln.length - 1); let x = W / 2 - tw / 2; const y = y0 + li * lh;
    ln.forEach(o => {
      c.strokeStyle = 'rgba(0,0,0,0.9)'; c.lineWidth = 12; c.strokeText(o.w, x, y);
      c.fillStyle = o.g ? GOLD : '#ffffff'; c.fillText(o.w, x, y); x += o.ww + sp;
    });
  });
  c.restore();
}

// ---------- kamera ----------
function cam(c, cx, cy, z, dx = 0, dy = 0) { c.translate(W / 2 + dx, H / 2 + dy); c.scale(z, z); c.translate(-cx, -cy); }
function shake(t, t0, dur, amp) { const p = seg(t, t0, t0 + dur); if (p <= 0 || p >= 1) return [0, 0]; const k = amp * (1 - p); return [(vnoise(t * 40) - .5) * 2 * k, (vnoise(t * 40 + 50) - .5) * 2 * k]; }
