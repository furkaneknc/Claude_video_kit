// ===== B45 "Yarım saat erken" (sonu yorumda: işi kim aldı? cevap sonraki videoda) =====
function wallClock(c, x, y, r, hh, mm, o = {}) {
  c.save(); c.translate(x, y); c.fillStyle = o.bg || '#fff'; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill(); ink(c, r * 0.07);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.strokeStyle = INK; c.lineWidth = r * 0.04; c.beginPath(); c.moveTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8); c.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); c.stroke(); }
  const am = mm / 60 * 6.283, ah = (hh % 12 + mm / 60) / 12 * 6.283; c.lineCap = 'round';
  c.strokeStyle = INK; c.lineWidth = r * 0.09; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ah) * r * 0.5, -Math.cos(ah) * r * 0.5); c.stroke();
  c.strokeStyle = o.hand || '#D8453B'; c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(am) * r * 0.75, -Math.cos(am) * r * 0.75); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(0, 0, r * 0.07, 0, 6.283); c.fill(); c.restore();
}
function hhmm(m) { const h = Math.floor(m / 60), mi = Math.floor(m % 60); return `${h}:${String(mi).padStart(2, '0')}`; }
function reception(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#D9E4EC'], [1, '#B8C8D4']]); c.fillRect(0, 0, W, H);
  c.fillStyle = '#2C3E72'; rr(c, 200, 230, 680, 120, 16); c.fill(); txt(c, 'NOVA YAZILIM', 540, 292, 62, { color: '#fff' });
  c.fillStyle = '#7D93A6'; c.fillRect(-20, 1330, W + 40, 600);
  c.fillStyle = '#E9EEF2'; rr(c, 520, 1020, 520, 320, 20); c.fill(); ink(c, 6); c.fillStyle = '#C9A26A'; c.fillRect(520, 1020, 520, 40);
}
SC.r_hook = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6;
  c.fillStyle = '#E9D9B5'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, -40);
  c.save(); c.translate(150, 300); c.rotate(-0.02); c.fillStyle = '#FFF8D6'; c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 30; c.fillRect(0, 0, 780, 760); c.shadowColor = 'transparent';
  c.strokeStyle = '#9EC3E6'; c.lineWidth = 3; for (let y = 140; y < 760; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(780, y); c.stroke(); }
  txt(c, 'Aday: Emre', 60, 80, 48, { align: 'left', color: '#2C3E72' });
  const p = seg(lt, t2, t2 + 0.9), str = 'Geliş: 10:30 (randevu 11:00)'; c.save(); c.font = `46px ${BIG}`; c.beginPath(); c.rect(60, 200, c.measureText(str).width * p + 4, 120); c.clip(); txt(c, str, 60, 270, 46, { align: 'left', color: '#C0392B' }); c.restore();
  const q = easeOutBack(seg(lt, t2 + 1.0, t2 + 1.3)); if (q > 0) { c.save(); c.translate(390, 520); c.scale(q, q); txt(c, '+ ya da − ?', 0, 0, 110, { color: INK }); c.restore(); }
  c.restore(); c.restore();
  wallClock(c, 880, 300, 120, 10, 30);
};
SC_CAPY.r_hook = 1640;
SC.r_duo = (c, lt, s, T) => {
  [[0, PP.EM, 'EMRE', '#3A2A1A', '#E07A3F'], [1, PP.Z, 'ZEYNEP', '#4A1E2A', '#D8453B']].forEach(([i, P, n, bg, col]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = bg; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4, p = easeOutBack(seg(lt, 0.1 + i * 0.2, 0.4 + i * 0.2)); c.save(); c.translate(cx, 860); c.scale(p, p); person(c, 0, 0, 1.0, P, { T, expr: 'smile', arms: 'down', seed: i }); c.restore();
    pillT(c, cx, 600, n, col, 52, '#fff'); c.restore(); });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 4, 0, 8, H);
  const e = easeOutBack(seg(lt, s.bt[1] ?? 1.8, (s.bt[1] ?? 1.8) + 0.3)); if (e > 0) { c.save(); c.translate(540, 330); c.scale(e, e); wallClock(c, 0, 0, 120, 11, 0); pillT(c, 0, 175, 'RANDEVU 11:00', '#FFC53D', 44); c.restore(); }
};
SC_CAPY.r_duo = 1640;
SC.r_emre = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 20); c.drawImage(cached('reception', W, H, reception), 0, 0);
  person(c, 800, 880, 0.9, PP.SE, { T, expr: 'neutral', arms: 'down', look: [-0.6, 0] }); person(c, 300, 900, 1.05, PP.EM, { T, expr: 'proud', arms: 'hips', look: [0.5, 0] }); c.restore();
  wallClock(c, 540, 520, 100, 10, 30);
  bubble(c, 300, 600, 50, '"Erken gelen yol alır."', easeOutBack(seg(lt, s.d * 0.45, s.d * 0.55)), { tail: -0.1 });
};
SC_CAPY.r_emre = 1720;
SC.r_call = (c, lt, s, T) => {
  const u = U(lt, s), ring = lt < s.d * 0.6;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2C3550'], [1, '#161B2C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0);
  person(c, 200, 760, 0.75, PP.BOSS, { T, expr: 'neutral', arms: 'point', seed: 1 }); person(c, 880, 760, 0.75, PP.C, { T, expr: 'neutral', arms: 'cross', seed: 3 });
  person(c, 540, 700, 0.9, PP.HR, { T, expr: ring ? 'shock' : 'worried', arms: 'phone', look: [0, 0.4] });
  c.fillStyle = '#7A5A3A'; rr(c, 40, 1080, 1000, 120, 20); c.fill(); ink(c, 7); c.fillStyle = '#5C4128'; c.fillRect(60, 1200, 960, 600);
  for (let i = 0; i < 4; i++) { c.save(); c.translate(180 + i * 240, 1130); c.rotate((hsh(i) - 0.5) * 0.2); c.fillStyle = '#fff'; c.fillRect(-70, -30, 140, 60); c.restore(); }
  c.restore();
  if (ring) for (let k = 0; k < 3; k++) { const p = ((lt * 1.4 + k / 3) % 1); c.strokeStyle = `rgba(255,197,61,${0.8 * (1 - p)})`; c.lineWidth = 6; c.beginPath(); c.arc(640, 620, 50 + p * 140, -1.2, 0.4); c.stroke(); }
  bubble(c, 540, 330, 54, '"Adayınız geldi."', easeOutBack(seg(lt, s.d * 0.4, s.d * 0.5)), { tail: 0, bg: '#FFF3C4' });
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { c.save(); c.translate(540, 1500); c.scale(p, p); pillT(c, 0, 0, 'TOPLANTI SÜRÜYOR', '#FFC53D', 50); c.restore(); }
};
SC_CAPY.r_call = 1700;
SC.r_cut = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.5, run = ease(seg(lt, 0.2, t2));
  c.fillStyle = '#1D2236'; c.fillRect(0, 0, W, H);
  // uçuşan notlar
  for (let i = 0; i < 12; i++) { const q = seg(lt, 0.3 + hsh(i) * 0.5, 2.0 + hsh(i)); if (q <= 0) continue; c.save(); c.translate(540 + (hsh(i * 3) - 0.5) * 900 * q, 900 - 500 * q + 900 * q * q); c.rotate(q * 8 * (hsh(i) - 0.5)); c.fillStyle = '#fff'; c.fillRect(-60, -80, 120, 160); for (let j = 0; j < 5; j++) { c.fillStyle = '#C9CCD6'; c.fillRect(-45, -60 + j * 26, 90 - hsh(i + j) * 30, 8); } c.restore(); }
  person(c, lerp(540, 900, run), 820, 1.0, PP.HR, { T, expr: 'worried', arms: 'phone', sweat: 1, bob: 2 });
  const p = easeOutBack(seg(lt, t2, t2 + 0.3)); if (p > 0) { c.save(); c.translate(540, 360); c.rotate(-0.06); c.scale(p, p); c.strokeStyle = '#FF3B5C'; c.lineWidth = 12; rr(c, -360, -80, 720, 160, 16); c.stroke(); txt(c, 'HAZIRLIK YOK', 0, 6, 84, { color: '#FF3B5C' }); c.restore(); }
};
SC_CAPY.r_cut = 1640;
SC.r_wait = (c, lt, s, T) => {
  const u = U(lt, s), m = lerp(630, 660, seg(lt, 0, s.d)), fid = Math.sin(T * 6) * 8;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#C9D3DA'], [1, '#A8B5BF']]); c.fillRect(0, 0, W, H); c.fillStyle = '#7D8B96'; c.fillRect(0, 1300, W, 700);
  for (let i = 0; i < 3; i++) { c.fillStyle = '#5B6B78'; rr(c, 140 + i * 280, 1080, 220, 40, 12); c.fill(); ink(c, 5); c.fillRect(160 + i * 280, 1120, 16, 180); c.fillRect(324 + i * 280, 1120, 16, 180); }
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0); person(c, 530 + fid, 860, 1.0, PP.EM, { T, expr: u > 0.5 ? 'worried' : 'neutral', arms: 'cross', look: [0.6, -0.5] }); c.restore();
  wallClock(c, 820, 380, 120, Math.floor(m / 60), m % 60); txt(c, hhmm(m), 820, 560, 56, { font: MONO, color: INK });
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(260, 380); c.scale(p, p); pillT(c, 0, 0, '30 DK KORİDOR', '#FFC53D', 46); c.restore(); }
};
SC_CAPY.r_wait = 1640;
SC.r_cafe = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 40); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 540, 900, 1.1, PP.Z, { T, expr: 'smile', arms: 'phone', look: [0.3, 0.6] }); c.restore();
  c.save(); c.translate(820, 420); c.fillStyle = '#fff'; rr(c, -160, -90, 320, 180, 24); c.fill(); ink(c, 6); txt(c, '10:45', 0, 0, 90, { font: MONO, color: '#2C3E72' }); c.restore();
  const p = easeOutBack(seg(lt, 0.5, 0.8)); if (p > 0) { c.save(); c.translate(260, 420); c.scale(p, p); pillT(c, 0, 0, 'NOTLARINA BAKIYOR', '#3DDC84', 40); c.restore(); }
};
SC_CAPY.r_cafe = 1700;
SC.r_door = (c, lt, s, T) => {
  const u = U(lt, s), walk = ease(seg(lt, 0, s.d * 0.7));
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 20); c.drawImage(cached('reception', W, H, reception), 0, 0);
  person(c, 800, 880, 0.9, PP.SE, { T, expr: 'smile', arms: 'down', look: [-0.6, 0] }); person(c, lerp(-100, 300, walk), 900, 1.05, PP.Z, { T, expr: 'smile', arms: 'down', look: [0.5, 0] }); c.restore();
  wallClock(c, 540, 520, 100, 10, 55, { hand: '#3DDC84' });
  const p = easeOutBack(seg(lt, s.d * 0.5, s.d * 0.65)); if (p > 0) { c.save(); c.translate(540, 700); c.scale(p, p); pillT(c, 0, 0, '5 DK ÖNCE', '#3DDC84', 50); c.restore(); }
};
SC_CAPY.r_door = 1720;
SC.r_split = (c, lt, s, T) => {
  const u = U(lt, s), tilt = Math.sin(T * 1.8) * 0.12;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1A1F3A'], [1, '#0B0E1E']]); c.fillRect(0, 0, W, H); glow(c, 540, 800, 700, '255,197,61', 0.18);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -20);
  c.save(); c.translate(540, 760); c.fillStyle = '#C9A26A'; c.fillRect(-14, 0, 28, 460); ink(c, 5); c.rotate(tilt); c.fillStyle = '#8E6640'; rr(c, -400, -16, 800, 32, 10); c.fill(); ink(c, 5);
  [-1, 1].forEach((sd, i) => { c.save(); c.translate(sd * 360, 0); c.rotate(-tilt); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, 180); c.moveTo(0, 0); c.lineTo(90, 180); c.stroke(); c.fillStyle = '#DDD'; ell(c, 0, 190, 130, 30); c.fill(); ink(c, 5); head(c, 0, 90, 70, i ? PP.Z : PP.EM, { expr: 'neutral', blink: blinkAt(T, i) }); c.restore(); });
  c.restore(); c.restore();
  person(c, 540, 1300, 0.55, PP.HR, { T, expr: 'focus', arms: 'cross', look: [Math.sin(T * 1.8), -0.6] });
  const p = easeOutBack(seg(lt, s.bt[1] ?? 1.3, (s.bt[1] ?? 1.3) + 0.3)); if (p > 0) { c.save(); c.translate(540, 380); c.scale(p, p); pillT(c, 0, 0, 'İKİ İSİM, TEK KADRO', '#FFC53D', 54); c.restore(); }
};
SC_CAPY.r_split = 1700;
SC.r_vote = (c, lt, s, T) => {
  const u = U(lt, s), pick = Math.sin(T * 2.4);
  [[0, PP.EM, 'EMRE', '#3A2A1A', '#E07A3F', '10:30'], [1, PP.Z, 'ZEYNEP', '#4A1E2A', '#D8453B', '10:55']].forEach(([i, P, n, bg, col, tm]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = bg; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4, z = 1 + 0.06 * Math.max(0, i ? pick : -pick); c.save(); c.translate(cx, 820); c.scale(z, z); person(c, 0, 0, 0.95, P, { T, expr: 'neutral', arms: 'down', seed: i }); c.restore();
    pillT(c, cx, 420, n, col, 64, '#fff'); txt(c, tm, cx, 540, 50, { font: MONO, color: '#fff' }); c.restore(); });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 5, 0, 10, H);
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 820); c.scale(q, q); c.fillStyle = '#FFC53D'; c.beginPath(); c.arc(0, 0, 90, 0, 6.283); c.fill(); ink(c, 7); txt(c, '?', 0, 6, 130, { color: INK }); c.restore(); }
};
SC_CAPY.r_vote = 1640;
