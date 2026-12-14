// ===== B40 "Tek cümle" (teklif pazarlığı: ilk teklif tavanın altında) =====
function chat(c, x, y, w, h, title, msgs, lt) {   // msgs: [kim(0 ben,1 karşı), metin, t0]
  c.save(); c.translate(x, y); c.fillStyle = '#111'; rr(c, -20, -20, w + 40, h + 40, 60); c.fill(); ink(c, 7);
  c.save(); rr(c, 0, 0, w, h, 44); c.clip(); c.fillStyle = '#ECE5DD'; c.fillRect(0, 0, w, h); c.fillStyle = '#2C3E72'; c.fillRect(0, 0, w, 130); txt(c, title, w / 2, 72, 40, { color: '#fff' });
  let yy = 190; msgs.forEach(([me, m, t0]) => { const p = easeOutBack(seg(lt, t0, t0 + 0.3)); if (p <= 0) return; c.font = `40px ${BOLD}`; const lines = m.split('\n'), mw = Math.max(...lines.map(l => c.measureText(l).width)) + 60, mh = 30 + lines.length * 52; c.save(); c.translate(!me ? w - 30 - mw : 30, yy); c.scale(p, p); c.fillStyle = !me ? '#DCF8C6' : '#fff'; rr(c, 0, 0, mw, mh, 22); c.fill(); lines.forEach((l, i) => txt(c, l, 30, 40 + i * 52, 40, { font: BOLD, color: INK, align: 'left' })); c.restore(); yy += mh + 30; });
  c.restore(); c.restore();
}
function range(c, x, y, w, marks, o = {}) {   // 45–60 bin çubuğu; marks: [değer, etiket, renk, alfa]
  const px = v => x + (v - 45) / 15 * w; c.save();
  c.fillStyle = '#39415A'; rr(c, x, y - 16, w, 32, 16); c.fill();
  if (o.gap) { c.fillStyle = `rgba(255,197,61,${0.6 * o.gap})`; rr(c, px(50), y - 16, px(58) - px(50), 32, 4); c.fill(); }
  txt(c, '45 bin', x, y + 70, 36, { font: BOLD, color: '#9AA6C8', align: 'left' }); txt(c, '60 bin', x + w, y + 70, 36, { font: BOLD, color: '#9AA6C8', align: 'right' });
  marks.forEach(([v, lab, col, a], i) => { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.fillStyle = col; c.fillRect(px(v) - 5, y - 70, 10, 140); pillT(c, px(v), y - 130 - (i % 2) * 0, lab, col, 44); c.restore(); });
  c.restore();
}
SC.t_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1D4536'], [1, '#0E241B']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '61,220,132', 0.25);
  c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, -60); chat(c, 220, 260, 640, 900, 'İK · Teklif', [[1, 'Teklifimiz: 50.000 ₺', 0.1], [0, '54 bin olabilir mi?', 0.6]], lt); c.restore();
  const p = easeOutBack(seg(lt, 1.6, 1.9)); if (p > 0) { c.save(); c.translate(540, 1300); c.scale(p, p); c.rotate(-0.04); pillT(c, 0, 0, '+4.000 ₺ / AY', '#FFC53D', 84); c.restore(); }
};
SC_CAPY.t_hook = 1620;
SC.t_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  [[0, PP.MR, 'MERT', '#1E3A5F'], [1, PP.Z, 'ZEYNEP', '#4A1E2A']].forEach(([i, P, n, bg]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = bg; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4; head(c, cx, 460, 130, P, { expr: 'smile', blink: blinkAt(T, i) }); pillT(c, cx, 680, n, i ? '#D8453B' : '#4C9A5B', 48, '#fff');
    const p = easeOutBack(seg(lt, 0.4 + i * 0.15, 0.7 + i * 0.15)); if (p > 0) { c.save(); c.translate(cx, 980); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -220, -120, 440, 240, 24); c.fill(); ink(c, 6); txt(c, 'TEKLİF', 0, -60, 34, { font: MONO, color: '#888' }); txt(c, '50.000 ₺', 0, 20, 74, { color: '#2C3E72' }); c.restore(); }
    c.restore(); });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 4, 0, 8, H);
  const e = easeOutBack(seg(lt, 1.4, 1.7)); if (e > 0) { c.save(); c.translate(540, 980); c.scale(e, e); c.fillStyle = '#FFC53D'; c.beginPath(); c.arc(0, 0, 56, 0, 6.283); c.fill(); ink(c, 6); txt(c, '=', 0, 4, 80, { color: INK }); c.restore(); }
};
SC_CAPY.t_duo = 1560;
SC.t_mert = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2E6ACF'], [1, '#173A7A']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u))); chat(c, 220, 220, 640, 760, 'İK · Teklif', [[1, 'Teklifimiz: 50.000 ₺', 0], [0, 'Kabul ediyorum!!', 0.5]], lt); c.restore();
  person(c, 540, 1300, 0.95, PP.MR, { T, expr: 'laugh', arms: 'up', bob: 3 });
  for (let i = 0; i < 30; i++) { const p = ((lt * 0.6 + hsh(i)) % 1); c.save(); c.translate(hsh(i * 7) * W, -50 + p * 1500); c.rotate(p * 12 + i); c.fillStyle = ['#FFC53D', '#3DDC84', '#FF6B8A'][i % 3]; c.fillRect(-12, -6, 24, 12); c.restore(); }
};
SC_CAPY.t_mert = 1700;
SC.t_wait = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, -40); c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 520, 930, 1.2, PP.Z, { T, expr: 'focus', arms: 'cross', look: [-0.5, -0.6] }); c.restore();
  c.save(); c.translate(820, 330); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 110, 0, 6.283); c.fill(); ink(c, 8); const a = lt * 6; c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 80, Math.sin(a) * 80); c.moveTo(0, 0); c.lineTo(Math.cos(a / 12) * 55, Math.sin(a / 12) * 55); c.stroke(); c.restore();
  const p = easeOutBack(seg(lt, 0.6, 0.9)); if (p > 0) { c.save(); c.translate(820, 520); c.scale(p, p); pillT(c, 0, 0, '24 SAAT', '#FFC53D', 44); c.restore(); }
};
SC_CAPY.t_wait = 1640;
SC.t_zmsg = (c, lt, s, T) => {
  const u = U(lt, s), full = '54 bin olabilir mi?', n = Math.floor(seg(lt, 0.4, s.d * 0.8) * full.length);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#4A1E2A'], [1, '#2A1018']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, -60); chat(c, 220, 220, 640, 900, 'İK · Teklif', [[1, 'Teklifimiz: 50.000 ₺', 0], [0, full.slice(0, Math.max(1, n)), 0.3]], lt); c.restore();
  head(c, 540, 1500, 140, PP.Z, { expr: 'determined', blink: blinkAt(T), look: [0, -0.6] });
};
SC_CAPY.t_zmsg = 1720;
SC.t_mom = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('home', W, H, homeRoom), 0, 0);
  person(c, 330, 950, 1.05, PP.M, { T, expr: 'shock', arms: 'up', tilt: Math.sin(T * 8) * 0.04 });
  person(c, 770, 980, 0.95, PP.Z, { T, expr: 'neutral', arms: 'phone', look: [-0.6, 0.2], seed: 2 }); c.restore();
  bubble(c, 480, 420, 60, 'Teklifi geri çekerler!', easeOutBack(seg(lt, s.bt[0] + 1.0, s.bt[0] + 1.3)), { tail: -0.25 });
};
SC_CAPY.t_mom = 1720;
SC.t_secret = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1;
  c.fillStyle = '#0D1020'; c.fillRect(0, 0, W, H); glow(c, 540, 800, 800, '255,197,61', 0.2);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, -80);
  c.fillStyle = '#C8A46A'; rr(c, 140, 330, 800, 520, 20); c.fill(); ink(c, 7); c.fillStyle = '#B08A50'; rr(c, 140, 300, 300, 80, 16); c.fill(); ink(c, 7);
  const op = seg(lt, 0.3, 0.6); txt(c, 'GİZLİ', 540, 430, 70, { color: '#C0392B', rot: -0.08, alpha: op });
  c.fillStyle = '#1F2536'; rr(c, 190, 520, 700, 280, 24); c.fill();
  range(c, 230, 700, 620, [[50, '50 TEKLİF', '#9AA6C8', seg(lt, 0.6, 0.9)], [58, 'TAVAN 58', '#3DDC84', seg(lt, t2 + 0.6, t2 + 1.0)]], { gap: 0 });
  c.restore();
  person(c, 860, 1540, 0.8, PP.HR, { T, expr: 'smug', arms: 'cross', look: [-0.6, -0.5] });
};
SC_CAPY.t_secret = 1480;
SC.t_ceiling = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#26314F'], [1, '#141A2C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)));
  const base = 1350, k = 45, sc = 22, top = base - (58 - 30) * sc, off = base - (50 - 30) * sc * ease(seg(lt, 0.2, 0.9));
  c.fillStyle = '#5B7BD5'; rr(c, 400, off, 280, base - off, [20, 20, 0, 0]); c.fill(); ink(c, 6); txt(c, 'İLK TEKLİF', 540, off + 70, 40, { color: '#fff', alpha: seg(lt, 0.8, 1.0) }); txt(c, '50 bin', 540, off + 120, 36, { font: BOLD, color: '#DDE6FF', alpha: seg(lt, 0.8, 1.0) });
  c.strokeStyle = '#3DDC84'; c.lineWidth = 10; c.setLineDash([30, 20]); c.beginPath(); c.moveTo(120, top); c.lineTo(960, top); c.stroke(); c.setLineDash([]); txt(c, 'TAVAN · 58 bin', 760, top - 46, 46, { color: '#3DDC84', alpha: seg(lt, 0.4, 0.7) });
  const gp = seg(lt, 1.2, 1.6); if (gp > 0) { c.fillStyle = `rgba(255,197,61,${0.45 * gp})`; c.fillRect(400, top, 280, base - (50 - 30) * sc - top); txt(c, 'PAZARLIK', 540, (top + base - 20 * sc) / 2 - 20, 40, { color: '#FFC53D', alpha: gp }); txt(c, 'PAYI', 540, (top + base - 20 * sc) / 2 + 30, 40, { color: '#FFC53D', alpha: gp }); }
  c.fillStyle = '#39415A'; c.fillRect(100, base, 880, 14);
  c.restore();
};
SC_CAPY.t_ceiling = 1620;
SC.t_reply = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1D4536'], [1, '#0E241B']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '61,220,132', 0.3);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -60); chat(c, 220, 220, 640, 900, 'İK · Teklif', [[1, 'Teklifimiz: 50.000 ₺', 0], [0, '54 bin olabilir mi?', 0], [1, '54 olur. Hoş geldiniz!', 0.5]], lt); c.restore();
  person(c, 540, 1350, 0.9, PP.Z, { T, expr: lt > 0.9 ? 'laugh' : 'neutral', arms: lt > 0.9 ? 'up' : 'phone', bob: 2 });
};
SC_CAPY.t_reply = 1760;
SC.t_grow = (c, lt, s, T) => {
  const u = U(lt, s), yrs = [1, 2, 3, 4, 5], M = yrs.map(y => 50 * Math.pow(1.3, y - 1)), Z = yrs.map(y => 54 * Math.pow(1.3, y - 1));
  c.fillStyle = '#121624'; c.fillRect(0, 0, W, H);
  const x0 = 140, x1 = 980, y0 = 1350, y1 = 420, mx = 160, px = i => lerp(x0, x1, i / 4), py = v => lerp(y0, y1, (v - 40) / (mx - 40)), pr = seg(lt, 0.3, s.d * 0.75);
  c.strokeStyle = '#2A3044'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(px(i), y0); c.lineTo(px(i), y1); c.stroke(); txt(c, (i + 1) + '. yıl', px(i), y0 + 50, 34, { font: BOLD, color: '#7C8AB8' }); }
  [[M, '#5B7BD5', PP.MR], [Z, '#FF6B8A', PP.Z]].forEach(([arr, col, P]) => { c.strokeStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); const n = pr * 4; for (let i = 0; i <= Math.floor(n); i++) c.lineTo(px(i), py(arr[i])); if (n < 4) { const i = Math.floor(n), f = n - i; c.lineTo(lerp(px(i), px(i + 1), f), lerp(py(arr[i]), py(arr[i + 1]), f)); } c.stroke();
    const i = Math.min(3, Math.floor(n)), f = n - i, hx = lerp(px(i), px(i + 1), Math.min(1, f)), hy = lerp(py(arr[i]), py(arr[i + 1] ?? arr[i]), Math.min(1, f)); head(c, hx, hy - 70, 48, P, { expr: col === '#FF6B8A' ? 'smile' : 'neutral' }); });
  const n = pr * 4, yi = Math.min(4, Math.round(n)), gap = Math.round((Z[yi] - M[yi]) * 1000 / 100) * 100;
  c.save(); c.translate(540, 260); pillT(c, 0, 0, `FARK: ayda ${gap.toLocaleString('tr-TR')} ₺`, '#FFC53D', 56); c.restore();
  txt(c, 'örnek: her yıl %30 zam', 540, 1480, 32, { font: MONO, color: '#7C8AB8' });
};
SC_CAPY.t_grow = 1640;
