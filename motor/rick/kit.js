// ===== Rick Clips tarzı çizim kiti: yuvarlak beyaz kafalı 2D karakterler + ışıklı flat dünyalar =====
const W = 1080, H = 1920, INK = '#17151A';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, easeOut = t => 1 - Math.pow(1 - t, 3);
const easeOutBack = t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function hsh(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.2832); }
function ink(c, w = 5) { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
function lin(c, x0, y0, x1, y1, st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; }
function glow(c, x, y, r, col, a = 1, comp = 'lighter') { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.globalCompositeOperation = comp; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function vignette(c, a = 0.55) { const g = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function shaft(c, x0, y0, x1, y1, w0, w1, col, a) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; const dx = y1 - y0, dy = -(x1 - x0), L = Math.hypot(dx, dy); c.beginPath(); c.moveTo(x0 + dx / L * w0, y0 + dy / L * w0); c.lineTo(x1 + dx / L * w1, y1 + dy / L * w1); c.lineTo(x1 - dx / L * w1, y1 - dy / L * w1); c.lineTo(x0 - dx / L * w0, y0 - dy / L * w0); c.fill(); c.restore(); }
function motes(c, T, n, col = '255,230,180', a = 0.6, x0 = 0, y0 = 0, w = W, h = H) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = x0 + ((hsh(i) * w + T * 14 * (hsh(i * 2) - 0.5) * 3) % w + w) % w, y = y0 + ((hsh(i * 5) * h - T * 16 * (0.3 + hsh(i * 3))) % h + h) % h, r = 1.5 + hsh(i * 9) * 3.5; c.fillStyle = `rgba(${col},${a * (0.35 + 0.65 * Math.abs(Math.sin(T * 1.3 + i)))})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } c.restore(); }
function txt(c, s, x, y, size, o = {}) {
  c.save(); c.globalAlpha *= (o.alpha ?? 1); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.scale !== undefined) c.scale(o.scale, o.scale);
  c.font = `${size}px ${o.font || BIG}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (o.ls) c.letterSpacing = o.ls + 'px';
  if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.sw || 10; c.strokeText(s, 0, 0); }
  c.fillStyle = o.color || '#fff'; c.fillText(s, 0, 0); c.restore();
}
const BIG = '"SB", sans-serif', BOLD = '"SBB", sans-serif', MONO = '"SM", monospace';
const _cache = {};
function cached(key, w, h, fn) { if (!_cache[key]) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); _cache[key] = cv; } return _cache[key]; }
const blinkAt = (T, seed = 0) => { const p = (T + seed * 1.7) % 3.3; return p < 0.13 ? 1 - Math.abs(p - 0.065) / 0.065 : 0; };

// ---------- karakterler ----------
// P: { shirt, shirtS, hair, style:'tuft'|'slick'|'bun'|'curly'|'cap'|'bald', glasses, pants }
const PP = {
  D: { shirt: '#2F8F6B', shirtS: '#1E6A4E', hair: '#2B211C', style: 'tuft', glasses: 1, pants: '#2A2F3E' },      // Deniz: yeşil kazak, gözlük
  K: { shirt: '#2C3E72', shirtS: '#1D2B52', hair: '#3A2A1E', style: 'slick', tie: '#D8453B', pants: '#22283A' }, // Kaan: lacivert ceket, kırmızı kravat
  F1: { shirt: '#E07A3F', shirtS: '#B55B26', hair: '#1E1A18', style: 'curly', pants: '#333' },
  F2: { shirt: '#8E5BC9', shirtS: '#6A3E9C', hair: '#C9862E', style: 'bun2', pants: '#333' },
  F3: { shirt: '#E2B93B', shirtS: '#B38F22', hair: '#1E1A18', style: 'cap', cap: '#D8453B', pants: '#333' },
  E: { shirt: '#E0A526', shirtS: '#B07F14', hair: '#3B2418', style: 'long' },
  B: { shirt: '#6FA8DC', shirtS: '#4C84B8', hair: '#8A5A34', style: 'tuft' },
  S: { shirt: '#2BA6A0', shirtS: '#1D7D78', hair: '#A8492A', style: 'long' },
  M: { shirt: '#7B4FA0', shirtS: '#5A3778', hair: '#9C9CA4', style: 'bun', glasses: 1 },
  EM: { shirt: '#E07A3F', shirtS: '#B55B26', hair: '#1E1A18', style: 'slick' },
  C: { shirt: '#C8453B', shirtS: '#9C3029', hair: '#2A1E14', style: 'curly' },
  BOSS: { shirt: '#5D6470', shirtS: '#454B55', hair: '#555', style: 'bald', glasses: 1, must: 1, tie: '#2C3E72' },
  A: { shirt: '#5B7BD5', shirtS: '#3F5DB0', hair: '#2A1E14', style: 'curly', pants: '#2A2F3E' },
  EL: { shirt: '#E06C9F', shirtS: '#B84D7C', hair: '#1E1A18', style: 'long', pants: '#2A2F3E' },
  SE: { shirt: '#2BA6A0', shirtS: '#1D7D78', hair: '#3B2418', style: 'bun2', pants: '#2A2F3E' },
  O: { shirt: '#7B4FA0', shirtS: '#5A3778', hair: '#2B211C', style: 'tuft', glasses: 1, pants: '#2A2F3E' },
  MR: { shirt: '#4C9A5B', shirtS: '#357244', hair: '#3A2A1E', style: 'slick', pants: '#2A2F3E' },
  Z: { shirt: '#D8453B', shirtS: '#A9322A', hair: '#6B3E26', style: 'long', pants: '#2A2F3E' },
  HR: { shirt: '#C8566A', shirtS: '#9C3C4F', hair: '#5A3A28', style: 'bun', glasses: 1, pants: '#333' },
};
// o: expr, look[x,y], blink, tilt, shade(0..1 sol/sağ ışık), mouthOpen
function head(c, x, y, r, P, o = {}) {
  const ex = o.expr || 'neutral', lk = o.look || [0, 0], bl = o.blink || 0;
  c.save(); c.translate(x, y); if (o.tilt) c.rotate(o.tilt);
  // arka saç
  if (P.style === 'long') { c.fillStyle = P.hair; rr(c, -r * 1.06, -r * 0.25, r * 2.12, r * 1.45, [r * 0.3, r * 0.3, r * 0.5, r * 0.5]); c.fill(); ink(c, r * 0.06); }
  if (P.style === 'bun') { c.fillStyle = P.hair; ell(c, 0, -r * 1.02, r * 0.38, r * 0.32); c.fill(); ink(c, r * 0.06); }
  if (P.style === 'bun2') { c.fillStyle = P.hair; ell(c, -r * 0.85, -r * 0.6, r * 0.3, r * 0.3); c.fill(); ink(c, r * 0.06); ell(c, r * 0.85, -r * 0.6, r * 0.3, r * 0.3); c.fill(); ink(c, r * 0.06); }
  // yüz
  c.fillStyle = o.face || '#FBFAF6'; ell(c, 0, 0, r, r * 0.97); c.fill();
  c.save(); ell(c, 0, 0, r, r * 0.97); c.clip(); c.fillStyle = 'rgba(70,60,90,0.14)'; c.beginPath(); c.arc(-r * 0.25 * (o.shade ?? 1), -r * 0.15, r * 1.08, 0, 6.283); c.arc(r * 0.6 * (o.shade ?? 1), r * 0.4, r * 1.6, 0, 6.283, true); c.fill('evenodd'); c.restore();
  ell(c, 0, 0, r, r * 0.97); ink(c, r * 0.06);
  // ön saç
  c.fillStyle = P.hair;
  if (P.style === 'tuft') { c.beginPath(); c.moveTo(-r * 0.9, -r * 0.35); c.quadraticCurveTo(-r * 0.95, -r * 1.05, 0, -r * 1.02); c.quadraticCurveTo(r * 0.95, -r * 1.05, r * 0.9, -r * 0.35); c.quadraticCurveTo(r * 0.55, -r * 0.62, r * 0.25, -r * 0.5); c.lineTo(r * 0.1, -r * 0.72); c.lineTo(-r * 0.1, -r * 0.52); c.quadraticCurveTo(-r * 0.5, -r * 0.7, -r * 0.9, -r * 0.35); c.fill(); ink(c, r * 0.06);
    c.beginPath(); c.moveTo(-r * 0.05, -r * 0.98); c.quadraticCurveTo(r * 0.1, -r * 1.35, r * 0.35, -r * 1.25); c.quadraticCurveTo(r * 0.15, -r * 1.12, r * 0.18, -r * 0.98); c.fill(); ink(c, r * 0.05); }
  if (P.style === 'slick') { c.beginPath(); c.moveTo(-r * 0.95, -r * 0.2); c.quadraticCurveTo(-r * 1.0, -r * 1.12, r * 0.2, -r * 1.08); c.quadraticCurveTo(r * 1.05, -r * 1.0, r * 0.95, -r * 0.25); c.quadraticCurveTo(r * 0.7, -r * 0.7, -r * 0.2, -r * 0.62); c.quadraticCurveTo(-r * 0.7, -r * 0.6, -r * 0.95, -r * 0.2); c.fill(); ink(c, r * 0.06);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = r * 0.05; c.beginPath(); c.moveTo(-r * 0.5, -r * 0.85); c.quadraticCurveTo(0, -r * 1.02, r * 0.5, -r * 0.82); c.stroke(); }
  if (P.style === 'bun' || P.style === 'bun2' || P.style === 'long') { c.beginPath(); c.moveTo(-r * 0.92, -r * 0.25); c.quadraticCurveTo(-r * 0.9, -r * 1.02, 0, -r * 1.0); c.quadraticCurveTo(r * 0.9, -r * 1.02, r * 0.92, -r * 0.25); c.quadraticCurveTo(r * 0.5, -r * 0.65, 0, -r * 0.62); c.quadraticCurveTo(-r * 0.5, -r * 0.65, -r * 0.92, -r * 0.25); c.fill(); ink(c, r * 0.06); }
  if (P.style === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.112); ell(c, Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88, r * 0.27, r * 0.27); c.fill(); ink(c, r * 0.05); } }
  if (P.style === 'cap') { c.fillStyle = P.cap; c.beginPath(); c.arc(0, -r * 0.3, r * 0.98, Math.PI * 1.03, Math.PI * 1.97); c.closePath(); c.fill(); ink(c, r * 0.06); rr(c, -r * 0.1, -r * 0.42, r * 1.3, r * 0.18, r * 0.08); c.fill(); ink(c, r * 0.05); }
  if (P.style === 'bald') { c.fillStyle = P.hair; c.beginPath(); c.moveTo(-r * 0.98, -r * 0.05); c.quadraticCurveTo(-r * 1.05, -r * 0.5, -r * 0.75, -r * 0.62); c.lineTo(-r * 0.7, -r * 0.2); c.closePath(); c.fill(); c.beginPath(); c.moveTo(r * 0.98, -r * 0.05); c.quadraticCurveTo(r * 1.05, -r * 0.5, r * 0.75, -r * 0.62); c.lineTo(r * 0.7, -r * 0.2); c.closePath(); c.fill(); }
  // kaşlar: [iç, dış] dikey kayma (eksi = yukarı)
  const BR = { neutral: [0, 0], smile: [-0.03, -0.03], shock: [-0.15, -0.12], laugh: [-0.06, -0.04], determined: [0.09, -0.06], focus: [0.07, -0.04], sad: [-0.11, 0.05], worried: [-0.11, 0.05], proud: [-0.06, -0.06], grin: [-0.04, -0.04] };
  c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = r * 0.09;
  [-1, 1].forEach(sd => { let b = BR[ex] || [0, 0]; if (ex === 'smug') b = sd < 0 ? [0.03, 0.03] : [-0.13, -0.08]; const ox = lk[0] * r * 0.06, by = -r * 0.33;
    c.beginPath(); c.moveTo(sd * r * 0.17 + ox, by + b[0] * r); c.lineTo(sd * r * 0.48 + ox, by + b[1] * r); c.stroke(); });
  // gözler
  const er = r * (ex === 'shock' ? 0.12 : 0.095);
  [-1, 1].forEach(sd => { const exx = sd * r * 0.32 + lk[0] * r * 0.1, eyy = -r * 0.06 + lk[1] * r * 0.08;
    if (ex === 'laugh') { c.lineWidth = r * 0.07; c.beginPath(); c.arc(exx, eyy + r * 0.04, r * 0.11, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else if (bl > 0.5) { c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(exx - er, eyy); c.lineTo(exx + er, eyy); c.stroke(); }
    else { c.fillStyle = INK; ell(c, exx, eyy, er, er * (ex === 'smug' ? 0.6 : 1)); c.fill(); c.fillStyle = '#fff'; ell(c, exx + er * 0.35, eyy - er * 0.35, er * 0.28, er * 0.28); c.fill(); } });
  if (P.glasses) { c.lineWidth = r * 0.05; c.strokeStyle = INK; [-1, 1].forEach(sd => { ell(c, sd * r * 0.32 + lk[0] * r * 0.05, -r * 0.06, r * 0.22, r * 0.2); c.stroke(); }); c.beginPath(); c.moveTo(-r * 0.1, -r * 0.08); c.lineTo(r * 0.1, -r * 0.08); c.stroke(); }
  // ağız
  c.lineWidth = r * 0.07; c.strokeStyle = INK; const my = r * 0.42, mo = o.mouth || 0;
  if (ex === 'smile' || ex === 'proud') { c.beginPath(); c.arc(lk[0] * r * 0.08, my - r * 0.18, r * 0.24, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
  else if (ex === 'smug') { c.beginPath(); c.moveTo(-r * 0.18, my); c.quadraticCurveTo(r * 0.05, my + r * 0.06, r * 0.25, my - r * 0.1); c.stroke(); }
  else if (ex === 'laugh' || ex === 'grin') { c.fillStyle = '#3A1E22'; c.beginPath(); c.moveTo(-r * 0.32, my - r * 0.08); c.quadraticCurveTo(0, my + r * (0.42 + mo * 0.15), r * 0.32, my - r * 0.08); c.closePath(); c.fill(); ink(c, r * 0.06); c.fillStyle = '#E9727E'; c.save(); c.clip(); ell(c, 0, my + r * 0.25 + mo * r * 0.1, r * 0.16, r * 0.1); c.fill(); c.restore(); c.fillStyle = '#fff'; c.fillRect(-r * 0.22, my - r * 0.06, r * 0.44, r * 0.07); }
  else if (ex === 'shock') { c.fillStyle = '#3A1E22'; ell(c, 0, my, r * 0.12, r * 0.16); c.fill(); ink(c, r * 0.05); }
  else if (ex === 'sad' || ex === 'worried') { c.beginPath(); c.arc(0, my + r * 0.16, r * 0.18, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
  else if (ex === 'determined' || ex === 'focus') { c.beginPath(); c.moveTo(-r * 0.14, my); c.lineTo(r * 0.14, my - r * 0.02); c.stroke(); }
  else { c.beginPath(); c.moveTo(-r * 0.13, my); c.quadraticCurveTo(0, my + r * 0.05, r * 0.13, my); c.stroke(); }
  if (P.must) { c.fillStyle = '#555'; c.beginPath(); c.moveTo(0, r * 0.28); c.quadraticCurveTo(-r * 0.3, r * 0.2, -r * 0.42, r * 0.42); c.quadraticCurveTo(-r * 0.2, r * 0.32, 0, r * 0.36); c.quadraticCurveTo(r * 0.2, r * 0.32, r * 0.42, r * 0.42); c.quadraticCurveTo(r * 0.3, r * 0.2, 0, r * 0.28); c.fill(); }
  if (o.sweat) { c.fillStyle = '#8FD3FF'; c.beginPath(); c.moveTo(r * 0.8, -r * 0.5); c.quadraticCurveTo(r * 0.95, -r * 0.25, r * 0.8, -r * 0.2); c.quadraticCurveTo(r * 0.65, -r * 0.25, r * 0.8, -r * 0.5); c.fill(); ink(c, r * 0.03); }
  c.restore();
}
// gövde: (x,y) boyun noktası, s ölçek (kafa yarıçapı ~ 100*s). arms: 'down'|'type'|'point'|'hips'|'phone'|'laugh'|'up'|'cross'
function body(c, x, y, s, P, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const arms = o.arms || 'down', T = o.T || 0;
  if (o.legs !== false) { c.strokeStyle = INK; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, 230); c.lineTo(-40, 380); c.moveTo(34, 230); c.lineTo(40, 380); c.stroke(); c.strokeStyle = P.pants; c.lineWidth = 24; c.stroke(); c.fillStyle = INK; ell(c, -48, 388, 30, 14); c.fill(); ell(c, 48, 388, 30, 14); c.fill(); }
  // gövde
  c.fillStyle = P.shirt; c.beginPath(); c.moveTo(-70, 10); c.quadraticCurveTo(-95, 20, -95, 70); c.lineTo(-88, 240); c.quadraticCurveTo(0, 262, 88, 240); c.lineTo(95, 70); c.quadraticCurveTo(95, 20, 70, 10); c.quadraticCurveTo(0, -8, -70, 10); c.fill();
  c.save(); c.clip(); c.fillStyle = P.shirtS; c.fillRect(30, -20, 120, 300); c.restore(); ink(c, 6);
  if (P.tie) { c.fillStyle = '#F3F1EA'; c.beginPath(); c.moveTo(-32, 6); c.lineTo(0, 60); c.lineTo(32, 6); c.closePath(); c.fill(); ink(c, 4); c.fillStyle = P.tie; c.beginPath(); c.moveTo(-10, 14); c.lineTo(10, 14); c.lineTo(16, 120); c.lineTo(0, 140); c.lineTo(-16, 120); c.closePath(); c.fill(); ink(c, 4); }
  else { c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 36, 0.3, Math.PI - 0.3); c.stroke(); }
  // kollar
  const arm = (sd, ex, ey, hx, hy) => { c.strokeStyle = INK; c.lineWidth = 34; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(sd * 78, 40); c.quadraticCurveTo(ex, ey, hx, hy); c.stroke(); c.strokeStyle = P.shirt; c.lineWidth = 24; c.stroke(); c.fillStyle = '#FBFAF6'; ell(c, hx, hy, 19, 19); c.fill(); ink(c, 4.5); };
  const w = Math.sin(T * 14), w2 = Math.sin(T * 14 + 2);
  if (arms === 'down') { arm(-1, -110, 140, -100, 225); arm(1, 110, 140, 100, 225); }
  else if (arms === 'type') { arm(-1, -120, 150, -60 + w * 8, 215 + Math.max(0, w) * 10); arm(1, 120, 150, 60 + w2 * 8, 215 + Math.max(0, w2) * 10); }
  else if (arms === 'point') { arm(-1, -110, 140, -100, 225); arm(1, 170, 40, 230, -20); }
  else if (arms === 'hips') { arm(-1, -160, 120, -80, 170); arm(1, 160, 120, 80, 170); }
  else if (arms === 'phone') { arm(-1, -110, 140, -100, 225); arm(1, 130, 160, 40, 90); }
  else if (arms === 'laugh') { const b = Math.sin(T * 18) * 8; arm(-1, -140, 150 + b, -40, 180 + b); arm(1, 140, 150 + b, 40, 180 + b); }
  else if (arms === 'up') { arm(-1, -150, -20, -160, -110 + Math.sin(T * 9) * 10); arm(1, 150, -20, 160, -110 - Math.sin(T * 9) * 10); }
  else if (arms === 'cross') { arm(-1, -60, 160, 60, 110); arm(1, 60, 160, -60, 120); }
  else if (arms === 'hold') { arm(-1, -120, 160, -60, 130); arm(1, 120, 160, 60, 130); }
  c.restore();
}
// tam karakter: (x,y) kafa merkezi, s ölçek (kafa yarıçapı 100*s)
function person(c, x, y, s, P, o = {}) {
  const T = o.T || 0, bob = (o.bob ?? 1) * Math.sin(T * 2.2 + (o.seed || 0)) * 4 * s;
  if (o.body !== false) body(c, x, y + 95 * s + bob * 0.5, s, P, o);
  head(c, x, y + bob, 100 * s, P, { ...o, blink: o.blink ?? blinkAt(T, o.seed || 0) });
}

// ---------- nesneler ----------
function laptop(c, x, y, s, screenFn, o = {}) {   // (x,y) menteşe ortası
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#2A2C33'; rr(c, -260, -330, 520, 330, 22); c.fill(); ink(c, 6);
  c.save(); rr(c, -240, -312, 480, 296, 10); c.clip(); c.fillStyle = '#F4F6FA'; c.fillRect(-240, -312, 480, 296); if (screenFn) { c.translate(-240, -312); screenFn(c, 480, 296); } c.restore();
  c.fillStyle = '#B9BCC6'; c.beginPath(); c.moveTo(-300, 0); c.lineTo(300, 0); c.lineTo(330, 34); c.lineTo(-330, 34); c.closePath(); c.fill(); ink(c, 6);
  c.restore();
}
// CV kâğıtları (w x h alana çizer, sol üst 0,0)
function cvFancy(c, w, h, p = 1, gray = 0, T = 0) {   // p: öğelerin belirme ilerlemesi 0..1
  const sc = w / 600; c.save(); c.scale(sc, sc); const H_ = h / sc;
  c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 600, H_);
  const col = (a, b) => gray ? `rgb(${lerp(a[0], 150, gray)},${lerp(a[1], 150, gray)},${lerp(a[2], 150, gray)})` : `rgb(${a[0]},${a[1]},${a[2]})`;
  const k = i => easeOutBack(seg(p, i * 0.08, i * 0.08 + 0.3));
  // kenar sütunu
  let q = k(0); if (q > 0) { c.save(); c.globalAlpha = clamp(q); c.fillStyle = col([44, 62, 114]); c.fillRect(0, 0, 220 * clamp(q), H_); c.restore(); }
  q = k(1); if (q > 0 && gray < 0.9) { c.save(); c.translate(110, 130); c.scale(q, q); c.globalAlpha = 1 - gray; c.fillStyle = col([240, 180, 80]); c.beginPath(); c.arc(0, 0, 72, 0, 6.283); c.fill(); c.fillStyle = '#FBFAF6'; c.beginPath(); c.arc(0, -8, 34, 0, 6.283); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.fillStyle = '#3A2A1E'; c.beginPath(); c.arc(0, -22, 30, Math.PI, 0); c.fill(); c.fillStyle = col([44, 62, 114]); c.beginPath(); c.arc(0, 60, 44, Math.PI, 0); c.fill(); c.restore(); }
  // ikonlar + yetenek çubukları
  const icols = [[231, 76, 60], [46, 204, 113], [241, 196, 15], [155, 89, 182]];
  for (let i = 0; i < 4; i++) { q = k(2 + i * 0.5); if (q <= 0) continue; const y = 260 + i * 70; c.save(); c.globalAlpha = clamp(q) * (1 - gray * 0.95); c.fillStyle = col(icols[i]); c.beginPath(); c.arc(40, y, 18 * q, 0, 6.283); c.fill(); c.restore();
    c.fillStyle = gray ? `rgba(255,255,255,${0.35 * (1 - gray)})` : 'rgba(255,255,255,0.35)'; rr(c, 70, y - 8, 125, 16, 8); c.fill(); c.fillStyle = col(icols[i]); c.save(); c.globalAlpha = 1 - gray * 0.97; rr(c, 70, y - 8, 125 * clamp(seg(p, 0.35 + i * 0.08, 0.7 + i * 0.08)) * (0.5 + hsh(i) * 0.5), 16, 8); c.fill(); c.restore(); }
  // başlık
  q = k(3); if (q > 0) { const g = c.createLinearGradient(240, 0, 600, 0); g.addColorStop(0, col([231, 76, 60])); g.addColorStop(0.5, col([241, 156, 40])); g.addColorStop(1, col([155, 89, 182])); c.save(); c.globalAlpha = clamp(q); c.fillStyle = g; c.fillRect(220, 0, 380, 150 * clamp(q)); c.restore(); txt(c, 'KAAN Y.', 410, 62, 52, { color: '#fff', alpha: clamp(q) }); txt(c, 'Satış Uzmanı', 410, 108, 26, { font: BOLD, color: '#fff', alpha: clamp(q) }); }
  // sağ metin blokları
  for (let i = 0; i < 5; i++) { q = k(4 + i * 0.4); if (q <= 0) continue; const y = 200 + i * 130; c.save(); c.globalAlpha = clamp(q); c.fillStyle = col([[231, 76, 60], [46, 160, 113], [241, 156, 15], [155, 89, 182], [52, 152, 219]][i]); rr(c, 250, y, 120, 22, 11); c.fill(); c.fillStyle = '#C9CCD6'; for (let j = 0; j < 3; j++) { rr(c, 250, y + 40 + j * 24, 300 - j * 50 - hsh(i + j) * 60, 11, 5); c.fill(); } c.restore(); }
  // yıldız/rozet
  q = k(6); if (q > 0 && gray < 0.95) { c.save(); c.translate(540, 1000 > H_ ? H_ - 60 : 760); c.scale(q, q); c.rotate(T * 0.8); c.globalAlpha = 1 - gray; c.fillStyle = col([241, 196, 15]); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? 18 : 40; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.restore(); }
  c.restore();
}
function cvPlain(c, w, h, p = 1, hl = 0) {   // hl: anahtar kelime vurgusu 0..1
  const sc = w / 600; c.save(); c.scale(sc, sc); const H_ = h / sc;
  c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 600, H_);
  const a = i => clamp(seg(p, i * 0.06, i * 0.06 + 0.2));
  txt(c, 'DENİZ A.', 300, 70, 46, { color: INK, alpha: a(0) }); txt(c, 'deniz@mail.com · 0532 000 00 00', 300, 112, 20, { font: MONO, color: '#555', alpha: a(0) });
  c.fillStyle = INK; c.globalAlpha = a(1); c.fillRect(50, 140, 500, 3); c.globalAlpha = 1;
  const kw = ['Excel', 'Raporlama', 'Müşteri ilişkileri', 'Takım çalışması', 'CRM'];
  let y = 190, n = 0;
  ['DENEYİM', 'BECERİLER', 'EĞİTİM'].forEach((hd, s) => {
    txt(c, hd, 50, y, 24, { align: 'left', color: INK, alpha: a(2 + s * 3) }); y += 40;
    for (let j = 0; j < (s === 1 ? 2 : 3); j++) {
      const al = a(3 + s * 3 + j * 0.5); c.globalAlpha = al;
      if (s === 1 || (s === 0 && j === 1)) { const words = s === 1 ? (j ? kw.slice(3) : kw.slice(0, 3)) : ['Raporlama']; let x = 50; c.font = `22px ${BOLD}`; words.forEach(wd => { const ww = c.measureText(wd).width + 24; if (hl > 0) { c.fillStyle = `rgba(61,220,132,${0.55 * hl})`; rr(c, x - 4, y - 18, ww, 36, 8); c.fill(); } txt(c, '• ' + wd, x, y, 22, { font: BOLD, align: 'left', color: '#222' }); x += ww + 18; n++; }); }
      else { c.fillStyle = '#B9BBC2'; rr(c, 50, y - 6, 480 - hsh(s * 7 + j) * 160, 12, 6); c.fill(); }
      c.globalAlpha = 1; y += 40;
    }
    y += 20;
  });
  c.restore();
}
function cvThumb(c, x, y, w, kind, o = {}) { const h = w * 1.414; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#fff'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent'; c.translate(-w / 2, -h / 2); if (kind === 'K') cvFancy(c, w, h, 1, o.gray || 0, o.T || 0); else cvPlain(c, w, h, 1, o.hl || 0); c.restore(); c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; c.strokeRect(-w / 2, -h / 2, w, h); c.restore(); }
function bubble(c, x, y, s, str, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.scale(p, p); c.font = `${s}px ${BIG}`; const w = c.measureText(str).width + s * 1.2, h = s * 1.9; c.fillStyle = o.bg || '#fff'; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); ink(c, 6); c.fillStyle = o.bg || '#fff'; c.beginPath(); c.moveTo((o.tail || -0.25) * w, h / 2 - 3); c.lineTo((o.tail || -0.25) * w - 10, h / 2 + 40); c.lineTo((o.tail || -0.25) * w + 30, h / 2 - 3); c.fill(); c.beginPath(); c.moveTo((o.tail || -0.25) * w, h / 2); c.lineTo((o.tail || -0.25) * w - 10, h / 2 + 40); c.lineTo((o.tail || -0.25) * w + 30, h / 2); ink(c, 6); txt(c, str, 0, 2, s, { color: INK }); c.restore(); }
function heart(c, x, y, r, col = '#FF3B5C') { c.save(); c.translate(x, y); c.scale(r / 20, r / 20); c.fillStyle = col; c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-30, -2, -18, -26, 0, -10); c.bezierCurveTo(18, -26, 30, -2, 0, 18); c.fill(); c.restore(); }

function pillT(c, x, y, s, bg, size, fg = '#0B0B0F') { c.save(); c.font = `${size}px ${BIG}`; const w = c.measureText(s).width + size; c.fillStyle = bg; rr(c, x - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85); c.fill(); ink(c, 5); txt(c, s, x, y + 3, size, { color: fg }); c.restore(); }
