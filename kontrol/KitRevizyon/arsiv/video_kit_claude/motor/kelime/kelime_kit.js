// ===== "Kelimeyle Çözüldü" ortak kiti: çekim sistemi, dönem şapkaları, uygulama kartları, bulmaca =====
const SC = {}, SC_CAPY = {};
function cam(c, z, x = 0, y = 0, rot = 0) {
  if (typeof EP !== 'undefined' && EP >= 75) {
    // Dönen kadrajın dört köşesi de dekorun içinde kalsın. 2 px taşma örnekleme payıdır.
    const co = Math.abs(Math.cos(rot)), si = Math.abs(Math.sin(rot));
    const halfX = ((W+4)*co + (H+4)*si)/2, halfY = ((H+4)*co + (W+4)*si)/2;
    z = Math.max(z, 2*halfX/W, 2*halfY/H);
    const maxX = Math.max(0, W/2 - halfX/z), maxY = Math.max(0, H/2 - halfY/z);
    x = clamp(x, -maxX, maxX); y = clamp(y, -maxY, maxY);
  }
  c.translate(W / 2, H / 2); c.scale(z,z); if (rot) c.rotate(rot); c.translate(-W / 2 - x,-H / 2 - y);
}
const U = (lt, s) => clamp(lt / s.d);
SC._missing = (c, lt, s) => { c.fillStyle = '#333'; c.fillRect(0, 0, W, H); txt(c, s.id, W / 2, H / 2, 80); };
const shake = (T, a = 1) => [Math.sin(T * 71) * 9 * a, Math.cos(T * 53) * 7 * a];

// ---------- uygulamanın kart dili (Solitaire: krem kart, altın kenar, taçlı kategori) ----------
const KC = { card: '#F6ECD6', edge: '#C9A24A', ink: '#2a1e14', coral: '#FF6B4A', gold: '#F2C14E', back: '#2a4a8a' };
// kelime kartı: (x,y) merkez, s ölçek (240x330 @1). o: hl, rot, back, stamp
function wcard(c, x, y, s, word, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.flip ?? 1), s);
  const fs = (word && word.length <= 2) ? 170 : 56; c.font = `${fs}px ${BIG}`; const tw = word ? c.measureText(word).width : 0, hw = Math.max(120, Math.min(260, tw / 2 + 34));   // uzun kelimede kart genişler
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 34; c.shadowOffsetY = 16; c.fillStyle = o.back ? KC.back : KC.card; rr(c, -hw, -165, hw * 2, 330, 22); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = o.hl ? KC.coral : KC.edge; c.lineWidth = o.hl ? 10 : 6; rr(c, -hw, -165, hw * 2, 330, 22); c.stroke();
  if (o.back) { c.strokeStyle = KC.gold; c.lineWidth = 3; rr(c, -hw + 20, -145, hw * 2 - 40, 290, 14); c.stroke(); txt(c, '?', 0, 6, 130, { color: KC.gold }); c.restore(); return; }
  c.strokeStyle = 'rgba(201,162,74,0.55)'; c.lineWidth = 2; rr(c, -hw + 16, -149, hw * 2 - 32, 298, 14); c.stroke();
  const sz = Math.min(fs, fs * (hw * 2 - 50) / Math.max(1, tw)); txt(c, word, 0, 4, sz, { color: KC.ink });
  if (o.sub) txt(c, o.sub, 0, 110, 24, { font: MONO, color: '#8A6A3A' });
  c.restore();
}
// taçlı kategori kartı (geniş): başlık + sayaç
function crownCard(c, x, y, s, title, count, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  glow(c, 0, 0, 520, '242,193,78', 0.35 * (o.glow ?? 1));
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = KC.card; rr(c, -400, -140, 800, 280, 30); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = KC.gold; c.lineWidth = 10; rr(c, -400, -140, 800, 280, 30); c.stroke();
  c.fillStyle = KC.gold; c.beginPath(); c.moveTo(-70, -140); c.lineTo(-70, -200); c.lineTo(-35, -165); c.lineTo(0, -215); c.lineTo(35, -165); c.lineTo(70, -200); c.lineTo(70, -140); c.closePath(); c.fill(); ink(c, 5);
  c.font = `66px ${BIG}`; const sz = Math.min(66, 66 * 700 / c.measureText(title).width); txt(c, title, 0, -10, sz, { color: KC.ink });
  if (count) { c.fillStyle = KC.ink; rr(c, -90, 52, 180, 60, 30); c.fill(); txt(c, count, 0, 84, 38, { font: MONO, color: KC.gold }); }
  c.restore();
}

// ---------- dönem şapkaları / aksesuarlar (head() sonrasında çizilir) ----------
// kind: 'fedora' | 'helmet' | 'flatcap' | 'officer' | 'beret'
function hat(c, x, y, r, kind, col, o = {}) {
  c.save(); c.translate(x, y); if (o.tilt) c.rotate(o.tilt); c.lineJoin = 'round';
  if (kind === 'fedora') {
    c.fillStyle = col; c.beginPath(); c.ellipse(0, -r * 0.72, r * 1.35, r * 0.26, 0, 0, 6.283); c.fill(); ink(c, r * 0.06);
    c.beginPath(); c.moveTo(-r * 0.78, -r * 0.75); c.quadraticCurveTo(-r * 0.8, -r * 1.45, -r * 0.2, -r * 1.42); c.quadraticCurveTo(0, -r * 1.3, r * 0.2, -r * 1.42); c.quadraticCurveTo(r * 0.8, -r * 1.45, r * 0.78, -r * 0.75); c.closePath(); c.fill(); ink(c, r * 0.06);
    c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(-r * 0.78, -r * 0.92, r * 1.56, r * 0.14);
  } else if (kind === 'helmet') {
    c.fillStyle = col; c.beginPath(); c.ellipse(0, -r * 0.5, r * 1.32, r * 0.22, 0, 0, 6.283); c.fill(); ink(c, r * 0.06);
    c.beginPath(); c.arc(0, -r * 0.5, r * 1.0, Math.PI, 0); c.closePath(); c.fill(); ink(c, r * 0.06);
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = r * 0.05; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * 0.3, -r * 0.6); c.lineTo(i * r * 0.25, -r * 1.3); c.stroke(); }
  } else if (kind === 'flatcap') {
    c.fillStyle = col; c.beginPath(); c.moveTo(-r * 0.98, -r * 0.42); c.quadraticCurveTo(-r * 0.9, -r * 1.2, r * 0.1, -r * 1.12); c.quadraticCurveTo(r * 1.0, -r * 1.0, r * 1.25, -r * 0.5); c.quadraticCurveTo(r * 0.4, -r * 0.6, -r * 0.98, -r * 0.42); c.fill(); ink(c, r * 0.06);
  } else if (kind === 'officer') {
    c.fillStyle = col; c.beginPath(); c.moveTo(-r * 1.05, -r * 0.95); c.quadraticCurveTo(0, -r * 1.55, r * 1.05, -r * 0.95); c.lineTo(r * 0.85, -r * 0.62); c.lineTo(-r * 0.85, -r * 0.62); c.closePath(); c.fill(); ink(c, r * 0.06);
    c.fillStyle = '#1B1B1B'; c.beginPath(); c.ellipse(r * 0.1, -r * 0.6, r * 0.95, r * 0.16, 0, 0, Math.PI); c.fill(); c.fillStyle = '#E2B93B'; ell(c, 0, -r * 0.95, r * 0.16, r * 0.13); c.fill(); ink(c, r * 0.03);
  } else if (kind === 'beret') {
    c.fillStyle = col; c.beginPath(); c.ellipse(r * 0.15, -r * 0.82, r * 1.05, r * 0.42, -0.15, 0, 6.283); c.fill(); ink(c, r * 0.06);
  }
  c.restore();
}
// dönem karakteri: person + şapka. P.hat = [kind, col], P.coat: palto
function man(c, x, y, s, P, o = {}) {
  const T = o.T || 0, bob = (o.bob ?? 1) * Math.sin(T * 2.2 + (o.seed || 0)) * 4 * s;
  person(c, x, y, s, P, o);
  if (P.hat) hat(c, x, y + bob, 100 * s, P.hat[0], P.hat[1], { tilt: o.tilt });
}
// karakterler (1944 İngiltere)
const PK = {
  DAWE: { shirt: '#7A5A3A', shirtS: '#5E4329', hair: '#8E8E92', style: 'bald', glasses: 1, must: 1, tie: '#7A2E2E', pants: '#4A3A2A' },
  AG1: { shirt: '#5C5F66', shirtS: '#45484E', hair: '#2A2420', style: 'slick', tie: '#1F2A44', pants: '#2E3035', hat: ['fedora', '#3B3E45'] },
  AG2: { shirt: '#6B5D4C', shirtS: '#544838', hair: '#3A2A1E', style: 'slick', must: 1, tie: '#5A1E1E', pants: '#333', hat: ['fedora', '#4A3B2E'] },
  SOL: { shirt: '#6B7042', shirtS: '#53572F', hair: '#3A2A1E', style: 'tuft', pants: '#565A35', hat: ['helmet', '#5E6338'] },
  SOL2: { shirt: '#6B7042', shirtS: '#53572F', hair: '#C9862E', style: 'tuft', pants: '#565A35', hat: ['helmet', '#5E6338'] },
  GEN: { shirt: '#6B7042', shirtS: '#53572F', hair: '#9C9CA4', style: 'bald', must: 1, tie: '#4A4F2A', pants: '#565A35', hat: ['officer', '#5E6338'] },
  BOY: { shirt: '#3E6E9E', shirtS: '#2E5478', hair: '#6B3E1E', style: 'tuft', pants: '#3A3A3A', hat: ['flatcap', '#6B5A44'] },
  KID1: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#2B211C', style: 'tuft', pants: '#333' },
  KID2: { shirt: '#3B6E5A', shirtS: '#2A5444', hair: '#C9862E', style: 'curly', pants: '#333' },
  KID3: { shirt: '#5A4A7A', shirtS: '#43375E', hair: '#3A2A1E', style: 'slick', pants: '#333' },
  READ: { shirt: '#4A5A72', shirtS: '#384558', hair: '#3A2A1E', style: 'slick', tie: '#A0522D', pants: '#333', hat: ['fedora', '#2E3440'] },
  OLD: { shirt: '#7E8A99', shirtS: '#65707E', hair: '#D8D8D8', style: 'bald', glasses: 1, pants: '#444' },
};

// ---------- gazete + bulmaca ----------
// bulmaca ızgarası: (x,y) sol üst, n x n kare, cs kare boyu; words: [{r,c,dir:'a'|'d',w,p(0..1),hl}]
function grid(c, x, y, n, cs, words = [], o = {}) {
  c.save(); c.translate(x, y);
  c.fillStyle = '#F4EEDF'; c.fillRect(0, 0, n * cs, n * cs);
  const open = new Set(); words.forEach(w => { for (let i = 0; i < w.w.length; i++) open.add(w.dir === 'a' ? `${w.r},${w.c + i}` : `${w.r + i},${w.c}`); });
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) { if (!open.has(`${r},${k}`) && hsh(r * 17 + k * 5 + (o.seed || 0)) > 0.45) { c.fillStyle = '#1B1A1E'; c.fillRect(k * cs, r * cs, cs, cs); } }
  c.strokeStyle = '#1B1A1E'; c.lineWidth = Math.max(1.5, cs * 0.05); for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * cs, 0); c.lineTo(i * cs, n * cs); c.moveTo(0, i * cs); c.lineTo(n * cs, i * cs); c.stroke(); }
  words.forEach(w => {
    const L = w.w.length, shown = Math.floor(L * clamp(w.p ?? 1) + 0.001);
    if (w.hl) { c.fillStyle = `rgba(255,197,61,${0.55 * w.hl})`; if (w.dir === 'a') c.fillRect(w.c * cs, w.r * cs, L * cs, cs); else c.fillRect(w.c * cs, w.r * cs, cs, L * cs); }
    for (let i = 0; i < shown; i++) { const cx = (w.dir === 'a' ? w.c + i : w.c) * cs + cs / 2, cy = (w.dir === 'a' ? w.r : w.r + i) * cs + cs / 2; txt(c, w.w[i], cx, cy + cs * 0.06, cs * 0.66, { font: BOLD, color: w.col || '#1B1A1E' }); }
  });
  c.restore();
}
// gazete sayfası (w x h), sol üst 0,0; body(c,w,h) içerik
function newspaper(c, w, h, title = 'THE DAILY TELEGRAPH', o = {}) {
  c.fillStyle = '#EDE4CE'; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(120,90,40,0.08)'; for (let i = 0; i < 40; i++) c.fillRect(hsh(i) * w, hsh(i * 3) * h, 60 + hsh(i * 7) * 120, 2);
  txt(c, title, w / 2, h * 0.06, w * 0.07, { font: '"Times New Roman", serif', color: '#1B1A1E' });
  c.fillStyle = '#1B1A1E'; c.fillRect(w * 0.05, h * 0.1, w * 0.9, 3); c.fillRect(w * 0.05, h * 0.115, w * 0.9, 1.5);
  if (o.date) txt(c, o.date, w / 2, h * 0.135, w * 0.025, { font: MONO, color: '#333' });
  c.fillStyle = '#9A9282'; for (let col = 0; col < 3; col++) for (let i = 0; i < 26; i++) { const yy = h * 0.17 + i * h * 0.03; if (o.hole && col === 2 && yy > h * 0.45) continue; c.fillRect(w * (0.06 + col * 0.31), yy, w * 0.26 - hsh(col * 40 + i) * w * 0.05, h * 0.009); }
}
// dramatik ışık hüzmesi + toz (her sahnede arka plan canlı kalsın)
function liveBg(c, T, col = '255,220,160', a = 0.18) { shaft(c, 200, -100, 620, 1500, 80, 360, col, a); motes(c, T, 50, col, 0.5); }
