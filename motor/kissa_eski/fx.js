// ---------- yeni efekt katmanları ----------
const SM = document.createElement('canvas'); SM.width = 270; SM.height = 480; const smx = SM.getContext('2d');
const SM2 = document.createElement('canvas'); SM2.width = 135; SM2.height = 240; const sm2 = SM2.getContext('2d');
const HALF = document.createElement('canvas'); HALF.width = 540; HALF.height = 960; const hx = HALF.getContext('2d');
const HALF2 = document.createElement('canvas'); HALF2.width = 540; HALF2.height = 960; const hx2 = HALF2.getContext('2d');
const COPY = document.createElement('canvas'); COPY.width = W; COPY.height = H; const cpx = COPY.getContext('2d');

function bloom(amount, wide = 0.6) {
  if (amount <= 0) return;
  smx.clearRect(0, 0, 270, 480); smx.filter = 'brightness(0.78) contrast(2.4) blur(4px)'; smx.drawImage(cv, 0, 0, 270, 480); smx.filter = 'none';
  sm2.clearRect(0, 0, 135, 240); sm2.filter = 'blur(6px)'; sm2.drawImage(SM, 0, 0, 135, 240); sm2.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingQuality = 'high';
  ctx.globalAlpha = amount; ctx.drawImage(SM, 0, 0, W, H);
  ctx.globalAlpha = amount * wide; ctx.drawImage(SM2, 0, 0, W, H);
  ctx.restore();
}
// katmanı yarım çözünürlükte çizip bulanıklaştır (alan derinliği)
function dofLayer(px, drawFn, alpha = 1) {
  if (px < 0.3) { ctx.save(); ctx.globalAlpha = alpha; drawFn(ctx); ctx.restore(); return; }
  hx.setTransform(1, 0, 0, 1, 0, 0); hx.clearRect(0, 0, 540, 960); hx.setTransform(0.5, 0, 0, 0.5, 0, 0); drawFn(hx);
  hx2.setTransform(1, 0, 0, 1, 0, 0); hx2.clearRect(0, 0, 540, 960); hx2.filter = `blur(${px / 2}px)`; hx2.drawImage(HALF, 0, 0); hx2.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.drawImage(HALF2, 0, 0, W, H); ctx.restore();
}
function heatShimmer(y0, y1, amp, t) {
  cpx.clearRect(0, 0, W, H); cpx.drawImage(cv, 0, 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let y = y0; y < y1; y += 6) {
    const k = Math.sin((y - y0) / (y1 - y0) * Math.PI);
    const dx = Math.sin(y * 0.045 + t * 7) * amp * k + Math.sin(y * 0.11 - t * 4) * amp * 0.4 * k;
    ctx.drawImage(COPY, 0, y, W, 6, dx, y, W, 6);
  }
  ctx.restore();
}
function godRays(c, x, y, len, angC, spread, n, t, col, alpha, seed = 1) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y);
  for (let i = 0; i < n; i++) {
    const a = angC + (hn(i * 3.3 + seed) - 0.5) * spread + Math.sin(t * 0.3 + i) * 0.015;
    const w = 0.012 + hn(i * 7.1 + seed) * 0.05;
    const fl = 0.55 + 0.45 * vnoise(t * 0.6 + i * 2.1);
    const g = c.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
    g.addColorStop(0, col.replace('A', alpha * fl)); g.addColorStop(1, col.replace('A', 0));
    c.fillStyle = g; c.beginPath(); c.moveTo(0, 0);
    c.lineTo(Math.cos(a - w) * len, Math.sin(a - w) * len); c.lineTo(Math.cos(a + w) * len, Math.sin(a + w) * len); c.closePath(); c.fill();
  }
  c.restore();
}
function lightLeak(t, col, alpha) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 2; i++) {
    const x = W * (0.15 + 0.7 * vnoise(t * 0.15 + i * 10)), y = H * (0.2 + 0.5 * vnoise(t * 0.12 + i * 20 + 5)), r = 700 + 300 * i;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', alpha)); g.addColorStop(1, col.replace('A', 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}
function rings(c, x, y, t, t0, period, life, maxR, squash, col, lw = 6, arcs = false, r0 = 0) {
  if (t < t0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const kmax = Math.floor((t - t0) / period);
  for (let k = Math.max(0, kmax - Math.ceil(life / period)); k <= kmax; k++) {
    const age = t - t0 - k * period; if (age < 0 || age > life) continue;
    const p = age / life, r = r0 + easeOut(p) * (maxR - r0);
    const path = () => { c.beginPath(); if (arcs) { const sp = 0.75; c.ellipse(x, y, r, r * squash, 0, -sp, sp); c.moveTo(x - r * Math.cos(sp), y - r * squash * Math.sin(sp)); c.ellipse(x, y, r, r * squash, 0, Math.PI + sp, Math.PI - sp, true); } else c.ellipse(x, y, r, r * squash, 0, 0, 6.283); };
    c.strokeStyle = col.replace('A', Math.pow(1 - p, 1.6) * 0.9); c.lineWidth = lw * (1 - p * 0.7); path(); c.stroke();
    c.strokeStyle = col.replace('A', Math.pow(1 - p, 1.6) * 0.25); c.lineWidth = lw * 4 * (1 - p * 0.7); path(); c.stroke();
  }
  c.restore();
}
function motes(c, t, n, seed, x, y, w, h, col, size = 2.5, alpha = 0.8) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const px = x + frac(hn(i + seed) + t * 0.008 * (0.5 + hn(i * 2 + seed))) * w;
    const py = y + frac(hn(i * 3 + seed) - t * 0.012 * (0.3 + hn(i * 5 + seed))) * h + Math.sin(t * 0.8 + i) * 8;
    const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7));
    c.fillStyle = col.replace('A', alpha * tw);
    c.beginPath(); c.arc(px, py, size * (0.5 + hn(i * 9 + seed)), 0, 6.283); c.fill();
  }
  c.restore();
}
function sandWind(c, t, n, seed, y0, y1, col) {
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const sp = 260 + hn(i + seed) * 520;
    const x = frac(hn(i * 2 + seed) + t * sp / (W * 1.4)) * W * 1.4 - W * 0.2;
    const y = y0 + hn(i * 3 + seed) * (y1 - y0) + Math.sin(t * 3 + i) * 6;
    c.strokeStyle = col.replace('A', 0.15 + 0.35 * hn(i * 7 + seed)); c.lineWidth = 1 + hn(i * 5 + seed) * 2.5;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 14 - sp * 0.03, y + 1); c.stroke();
  }
  c.restore();
}
function birds(c, cx, cy, rx, ry, n, t, seed, s, col) {
  c.save(); c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const a = t * (0.35 + hn(i + seed) * 0.25) + hn(i * 2 + seed) * 6.283;
    const r = 0.6 + 0.4 * hn(i * 3 + seed);
    const x = cx + Math.cos(a) * rx * r + Math.sin(t * 0.7 + i) * 20, y = cy + Math.sin(a) * ry * r + Math.cos(t * 0.9 + i) * 14;
    const fl = Math.sin(t * 11 + i * 1.3) * 0.6, sz = s * (0.6 + 0.5 * hn(i * 4 + seed));
    c.lineWidth = 2.6 * sz;
    c.beginPath(); c.moveTo(x - 12 * sz, y - 6 * sz * fl - 3 * sz); c.quadraticCurveTo(x - 5 * sz, y - 2 * sz, x, y); c.quadraticCurveTo(x + 5 * sz, y - 2 * sz, x + 12 * sz, y - 6 * sz * fl - 3 * sz); c.stroke();
  }
  c.restore();
}
function revealText(c, text, x, y, size, p, o = {}) {
  if (p <= 0) return;
  c.save(); c.font = `${o.weight || 'bold'} ${size}px ${o.font || SERIF}`; c.textBaseline = 'middle'; c.textAlign = 'left';
  const chars = [...text], sp = o.spacing || 0;
  const ws = chars.map(ch => c.measureText(ch).width);
  const tw = ws.reduce((a, b) => a + b, 0) + sp * (chars.length - 1);
  let cx = x - tw / 2; const n = chars.length, k = p * (n + 4);
  chars.forEach((ch, i) => {
    const a = clamp(k - i - 0) * (o.alpha === undefined ? 1 : o.alpha);
    if (a > 0) {
      const sc = 1 + (1 - easeOut(clamp(k - i))) * 0.5;
      c.save(); c.translate(cx + ws[i] / 2, y); c.scale(sc, sc); c.globalAlpha = a;
      if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = (o.blur || 30) * (1 + (1 - clamp(k - i)) * 2); }
      if (o.stroke) { c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.lineWidth = o.sw || 8; c.strokeText(ch, -ws[i] / 2, 0); }
      c.fillStyle = o.color || CREAM; c.fillText(ch, -ws[i] / 2, 0); c.restore();
    }
    cx += ws[i] + sp;
  });
  c.restore();
}

