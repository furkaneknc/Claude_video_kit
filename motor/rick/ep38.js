// ===== B38 "7 saniye" (CV'ye ilk bakış + F okuma deseni) =====
function cvPage(c, w, kind, page = 1, o = {}) {   // kind 'A' uzun, 'E' kısa. (0,0) sol üst, genişlik w, oran 1.414
  const sc = w / 600, h = 848; c.save(); c.scale(sc, sc);
  c.fillStyle = '#fff'; c.fillRect(0, 0, 600, h);
  const line = (x, y, l, col = '#C3C6CE', th = 12) => { c.fillStyle = col; rr(c, x, y - th / 2, l, th, th / 2); c.fill(); };
  if (kind === 'A' && page === 1) {
    txt(c, 'ARDA K.', 50, 70, 46, { align: 'left', color: INK }); line(50, 110, 300, '#9AA0AA', 10);
    txt(c, 'HAKKIMDA', 50, 170, 28, { align: 'left', color: '#5B7BD5' });
    for (let i = 0; i < 12; i++) line(50, 210 + i * 30, 500 - (i % 4 === 3 ? 160 : hsh(i) * 40));
    txt(c, 'EĞİTİM', 50, 600, 28, { align: 'left', color: '#5B7BD5' }); for (let i = 0; i < 4; i++) line(50, 640 + i * 30, 420 - hsh(i + 9) * 120);
    txt(c, '1 / 2', 550, 820, 22, { font: MONO, color: '#999', align: 'right' });
  } else if (kind === 'A') {
    txt(c, 'DENEYİM', 50, 70, 28, { align: 'left', color: '#5B7BD5' }); for (let i = 0; i < 6; i++) line(50, 110 + i * 30, 480 - hsh(i + 3) * 100);
    const hy = 330; if (o.hl) { c.fillStyle = `rgba(255,197,61,${0.55 * o.hl})`; rr(c, 40, hy - 26, 520, 52, 10); c.fill(); }
    txt(c, 'Satışları %40 artırdım', 50, hy, 34, { font: BOLD, align: 'left', color: INK });
    for (let i = 0; i < 8; i++) line(50, 400 + i * 30, 480 - hsh(i + 13) * 140);
    txt(c, 'BECERİLER', 50, 680, 28, { align: 'left', color: '#5B7BD5' }); for (let i = 0; i < 3; i++) line(50, 720 + i * 30, 360);
    txt(c, '2 / 2', 550, 820, 22, { font: MONO, color: '#999', align: 'right' });
  } else {
    txt(c, 'ELİF Y.', 50, 70, 46, { align: 'left', color: INK }); line(50, 110, 300, '#9AA0AA', 10);
    if (o.hl) { c.fillStyle = `rgba(255,197,61,${0.55 * o.hl})`; rr(c, 40, 140, 520, 56, 10); c.fill(); }
    txt(c, 'Satışları %30 artırdım', 50, 168, 36, { font: BOLD, align: 'left', color: INK });
    txt(c, 'DENEYİM', 50, 250, 28, { align: 'left', color: '#E06C9F' }); for (let i = 0; i < 5; i++) line(50, 290 + i * 30, 460 - hsh(i + 20) * 120);
    txt(c, 'EĞİTİM', 50, 480, 28, { align: 'left', color: '#E06C9F' }); for (let i = 0; i < 3; i++) line(50, 520 + i * 30, 380);
    txt(c, 'BECERİLER', 50, 640, 28, { align: 'left', color: '#E06C9F' }); for (let i = 0; i < 3; i++) line(50, 680 + i * 30, 330);
  }
  c.restore();
}
// F deseni ısı haritası (sayfa koordinatı 600x848), p: 0..1 açılma
function heatF(c, w, p, extra = []) {
  const sc = w / 600; c.save(); c.scale(sc, sc);
  const spots = [[150, 80, 170, 0.0], [330, 80, 150, 0.08], [500, 90, 110, 0.16], [120, 200, 130, 0.25], [280, 210, 110, 0.32], [90, 330, 100, 0.42], [80, 450, 90, 0.52], [80, 560, 80, 0.62], ...extra];
  spots.forEach(([x, y, r, t0]) => { const a = seg(p, t0, t0 + 0.25); if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,30,30,${0.85 * a})`); g.addColorStop(0.45, `rgba(255,190,0,${0.65 * a})`); g.addColorStop(1, 'rgba(60,255,120,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); });
  c.restore();
}
function sheetAt(c, x, y, w, kind, page, o = {}) { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = '#fff'; c.fillRect(0, 0, w, w * 1.414); c.shadowColor = 'transparent'; cvPage(c, w, kind, page, o); if (o.heat != null) heatF(c, w, o.heat, o.extra || []); if (o.cold) { c.fillStyle = `rgba(80,150,255,${0.35 * o.cold})`; c.fillRect(0, 0, w, w * 1.414); } c.restore(); }
SC.f_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#0D1020'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.3, 1.6, ease(u)), 0, -300, -0.03); sheetAt(c, 160, 360, 760, 'A', 2, { hl: seg(lt, 0.3, 0.8) }); c.restore();
  shaft(c, 540, -100, 540, 1300, 80, 360, '255,230,170', 0.2); motes(c, T, 40, '255,230,190', 0.5);
  const p = easeOutBack(seg(lt, 1.3, 1.6)); if (p > 0) { c.save(); c.translate(540, 1400); c.scale(p, p); c.fillStyle = '#fff'; ell(c, 0, 0, 120, 70); c.fill(); ink(c, 8); c.fillStyle = INK; c.beginPath(); c.arc(0, 0, 36, 0, 6.283); c.fill(); c.strokeStyle = '#FF3B5C'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-120, -90); c.lineTo(120, 90); c.stroke(); c.restore(); }
};
SC_CAPY.f_hook = 1620;
SC.f_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u))); c.drawImage(cached('office', W, H, office), 0, 0);
  person(c, 330, 960, 0.95, PP.A, { T, expr: 'smug', look: [0.5, 0] }); person(c, 750, 960, 0.95, PP.EL, { T, expr: 'neutral', look: [-0.5, 0], seed: 2 }); c.restore();
  ['ARDA', 'ELİF'].forEach((n, i) => { const p = easeOutBack(seg(lt, 0.4 + i * 0.3, 0.7 + i * 0.3)); if (p > 0) { c.save(); c.translate(i ? 750 : 330, 700); c.scale(p, p); pillT(c, 0, 0, n, i ? '#E06C9F' : '#5B7BD5', 52, '#fff'); c.restore(); } });
};
SC_CAPY.f_duo = 1640;
SC.f_arda = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#26345F'], [1, '#141C36']]); c.fillRect(0, 0, W, H); glow(c, 600, 700, 700, '120,150,255', 0.25);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 60, -60);
  sheetAt(c, 470, 330, 470, 'A', 2, { rot: 0.06 }); sheetAt(c, 400, 300, 480, 'A', 1, { rot: -0.03 });
  // uzayan "Hakkımda" vurgusu
  const hp = seg(lt, s.bt[0] + 1.3, s.bt[0] + 2.4); if (hp > 0) { c.save(); c.translate(400, 300); c.rotate(-0.03); c.strokeStyle = '#FFC53D'; c.lineWidth = 8; rr(c, 20, 75, 440, 360 * hp, 10); c.stroke(); c.restore(); }
  c.restore();
  person(c, 200, 1320, 0.9, PP.A, { T, expr: 'proud', arms: 'hips', look: [0.6, -0.4] });
};
SC_CAPY.f_arda = 1700;
SC.f_page2 = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#26345F'], [1, '#141C36']]); c.fillRect(0, 0, W, H);
  const fl = ease(seg(lt, 0, 0.5));
  c.save(); cam(c, lerp(1.05, 1.25, ease(seg(lt, 0.5, s.d))), 0, lerp(0, -180, ease(seg(lt, 0.5, s.d))));
  sheetAt(c, 180, 300, 720, 'A', 2, { hl: seg(lt, s.bt[0] + 1.0, s.bt[0] + 1.6) });
  if (fl < 1) { c.save(); c.translate(180, 300); c.scale(1 - fl, 1); c.fillStyle = '#fff'; c.fillRect(0, 0, 720, 1018); cvPage(c, 720, 'A', 1); c.restore(); }
  c.restore();
  const p = easeOutBack(seg(lt, s.bt[0] + 1.4, s.bt[0] + 1.8)); if (p > 0) { c.save(); c.translate(820, 560); c.rotate(0.12); c.scale(p, p); c.fillStyle = '#3DDC84'; c.beginPath(); c.arc(0, 0, 110, 0, 6.283); c.fill(); ink(c, 7); txt(c, '%40', 0, 6, 80, { color: '#04110F' }); c.restore(); }
  txt(c, 'SAYFA 2', 540, 230, 44, { font: MONO, color: '#9AA6C8', ls: 6, alpha: seg(lt, 0.4, 0.7) });
};
SC_CAPY.f_page2 = 1680;
SC.f_elif = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#5E2A4A'], [1, '#2E1426']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '255,150,200', 0.25);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, -80); sheetAt(c, 230, 300, 620, 'E', 1, { hl: seg(lt, s.bt[0] + 1.6, s.bt[0] + 2.0) }); c.restore();
  const p = easeOutBack(seg(lt, s.bt[0] + 1.8, s.bt[0] + 2.2)); if (p > 0) { c.save(); c.translate(860, 340); c.rotate(-0.12); c.scale(p, p); c.fillStyle = '#FFC53D'; c.beginPath(); c.arc(0, 0, 100, 0, 6.283); c.fill(); ink(c, 7); txt(c, '%30', 0, 6, 72, { color: INK }); c.restore(); }
  person(c, 880, 1380, 0.85, PP.EL, { T, expr: 'determined', arms: 'down', look: [-0.6, -0.5] });
};
SC_CAPY.f_elif = 1700;
SC.f_praise = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('iroom', W, H, interviewRoom), 0, 0);
  person(c, 300, 950, 1.05, PP.BOSS, { T, expr: 'smile', arms: 'up' });
  person(c, 780, 980, 1.0, PP.A, { T, expr: 'proud', arms: 'hold', seed: 2 });
  c.save(); c.translate(780, 1140); c.rotate(0.05); c.fillStyle = '#fff'; c.fillRect(-90, -60, 180, 250); c.fillRect(-70, -40, 180, 250); ink(c, 4); c.restore();
  c.restore();
  bubble(c, 380, 420, 66, 'Ne kadar detaylı!', easeOutBack(seg(lt, s.bt[0] + 1.3, s.bt[0] + 1.6)), { tail: -0.25 });
  for (let i = 0; i < 6; i++) { const p = ((lt * 0.8 + hsh(i)) % 1); txt(c, '★', 150 + hsh(i * 3) * 780, 900 - p * 500, 50, { color: '#FFC53D', alpha: Math.sin(p * Math.PI) }); }
};
SC_CAPY.f_praise = 1700;
SC.f_pile = (c, lt, s, T) => {
  const u = U(lt, s), n = Math.floor(lerp(4, 60, ease(seg(lt, 0.2, s.d * 0.9))));
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, lerp(0, -200, ease(u))); c.drawImage(cached('office', W, H, office), 0, 0);
  person(c, 260, 1040, 0.95, PP.HR, { T, expr: 'worried', arms: 'down', look: [0.8, -0.6], sweat: 1 });
  for (let i = 0; i < n; i++) { c.save(); c.translate(700 + (hsh(i) - 0.5) * 40, 1310 - i * 16); c.rotate((hsh(i * 3) - 0.5) * 0.12); c.fillStyle = i % 2 ? '#fff' : '#F1F3F8'; c.fillRect(-170, -8, 340, 16); c.strokeStyle = '#C9CCD6'; c.lineWidth = 2; c.strokeRect(-170, -8, 340, 16); c.restore(); }
  c.restore();
  const p = easeOutBack(seg(lt, 0.8, 1.1)); if (p > 0) { c.save(); c.translate(700, 250); c.scale(p, p); pillT(c, 0, 0, Math.floor(lerp(40, 312, seg(lt, 0.8, s.d))) + ' CV', '#FF3B5C', 64, '#fff'); c.restore(); }
};
SC_CAPY.f_pile = 1620;
SC.f_timer = (c, lt, s, T) => {
  const v = Math.min(7.4, lerp(0, 7.4, seg(lt, 0.3, s.d * 0.85)));
  c.fillStyle = '#0B0E18'; c.fillRect(0, 0, W, H); glow(c, 540, 820, 700, '255,197,61', 0.25);
  // arkada hızla geçen CV'ler
  for (let i = 0; i < 4; i++) { const p = ((lt * 1.6 + i / 4) % 1); c.save(); c.globalAlpha = 0.25; c.translate(lerp(-300, 1380, p), 1350); c.rotate(-0.1); c.fillStyle = '#fff'; c.fillRect(-120, -170, 240, 340); c.restore(); }
  c.save(); c.translate(540, 780); c.fillStyle = '#F4F4F6'; c.beginPath(); c.arc(0, 0, 300, 0, 6.283); c.fill(); ink(c, 12); c.fillStyle = INK; rr(c, -40, -380, 80, 70, 12); c.fill();
  c.strokeStyle = '#FFC53D'; c.lineWidth = 40; c.beginPath(); c.arc(0, 0, 240, -Math.PI / 2, -Math.PI / 2 + v / 7.4 * 6.283 * 0.123 * 8.13); c.stroke();
  const a = -Math.PI / 2 + v / 60 * 6.283 * 8; c.strokeStyle = '#FF3B5C'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 220, Math.sin(a) * 220); c.stroke();
  txt(c, v.toFixed(1).replace('.', ',') + ' sn', 0, 90, 100, { color: INK }); c.restore();
};
SC_CAPY.f_timer = 1520;
SC.f_heat = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#121624'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u))); sheetAt(c, 190, 260, 700, 'E', 1, { heat: seg(lt, 0.2, 1.8) });
  // F harfi
  const fp = seg(lt, s.bt[0] + 1.1, s.bt[0] + 1.6); if (fp > 0) { c.save(); c.globalAlpha = fp; c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 30; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(260, 1150); c.lineTo(260, 330); c.lineTo(820, 330); c.moveTo(260, 520); c.lineTo(640, 520); c.stroke(); c.restore(); }
  c.restore();
  const p = easeOutBack(seg(lt, s.bt[0] + 1.3, s.bt[0] + 1.7)); if (p > 0) { c.save(); c.translate(880, 1250); c.scale(p, p); c.fillStyle = '#FF3B3B'; c.beginPath(); c.arc(0, 0, 100, 0, 6.283); c.fill(); ink(c, 7); txt(c, 'F', 0, 8, 120, { color: '#fff' }); c.restore(); }
};
SC_CAPY.f_heat = 1640;
SC.f_heatA = (c, lt, s, T) => {
  const t2 = s.bt[1] ?? 1.6;
  c.fillStyle = '#121624'; c.fillRect(0, 0, W, H);
  if (lt < t2) { c.save(); cam(c, lerp(1.0, 1.1, ease(seg(lt, 0, t2)))); sheetAt(c, 190, 260, 700, 'A', 1, { heat: seg(lt, 0.1, 1.2) }); c.restore(); txt(c, 'HAKKIMDA', 540, 200, 46, { font: MONO, color: '#FF6B6B', ls: 4, alpha: seg(lt, 0.8, 1.1) }); }
  else { const l2 = lt - t2; c.save(); cam(c, lerp(1.2, 1.45, ease(seg(l2, 0, 2))), 0, -260); sheetAt(c, 190, 260, 700, 'A', 2, { cold: seg(l2, 0.1, 0.6), hl: 0.4 }); c.restore();
    for (let i = 0; i < 26; i++) { const p = ((l2 * 0.4 + hsh(i)) % 1); txt(c, '❄', hsh(i * 7) * W, p * H, 30 + hsh(i) * 30, { color: '#CFE6FF', alpha: 0.7 }); }
    const p = easeOutBack(seg(l2, 0.5, 0.9)); if (p > 0) { c.save(); c.translate(540, 330); c.scale(p, p); pillT(c, 0, 0, 'SOĞUK BÖLGE', '#6FA8FF', 64); c.restore(); } }
};
SC_CAPY.f_heatA = 1640;
SC.f_heatE = (c, lt, s, T) => {
  c.fillStyle = '#121624'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.35, ease(seg(lt, 0.3, 1.6))), 0, lerp(0, -330, ease(seg(lt, 0.3, 1.6)))); sheetAt(c, 190, 260, 700, 'E', 1, { heat: seg(lt, 0, 0.6), hl: 1 }); c.restore();
  const p = easeOutBack(seg(lt, 1.0, 1.3)); if (p > 0) { c.save(); c.translate(540, 1240); c.scale(p, p); pillT(c, 0, 0, '1. SANİYE', '#FF3B3B', 70, '#fff'); c.restore(); }
};
SC_CAPY.f_heatE = 1700;
SC.f_final = (c, lt, s, T) => {
  const u = U(lt, s);
  [[0, PP.A, '%40', false], [1, PP.EL, '%30', true]].forEach(([i, P, v, seen]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = seen ? '#1D4536' : '#1E2638'; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4; if (seen) glow(c, cx, 800, 500, '61,220,132', 0.35);
    head(c, cx, 420, 120, P, { expr: seen ? 'smile' : 'sad', blink: blinkAt(T, i), look: [i ? -0.4 : 0.4, 0.4] });
    c.save(); c.translate(cx, 830); const sc = seen ? 1 + 0.04 * Math.sin(T * 4) : 0.9; c.scale(sc, sc); c.fillStyle = seen ? '#3DDC84' : '#5D6470'; c.beginPath(); c.arc(0, 0, 160, 0, 6.283); c.fill(); ink(c, 8); txt(c, v, 0, 8, 110, { color: seen ? '#04110F' : '#2A2F3E' }); c.restore();
    // göz
    c.save(); c.translate(cx, 1130); c.fillStyle = '#fff'; ell(c, 0, 0, 90, seen ? 54 : 8); c.fill(); ink(c, 6); if (seen) { c.fillStyle = INK; c.beginPath(); c.arc(0, 0, 26, 0, 6.283); c.fill(); } c.restore();
    txt(c, seen ? 'OKUNDU' : 'OKUNMADI', cx, 1260, 46, { color: seen ? '#3DDC84' : '#8A90A0', alpha: seg(lt, 0.6, 1.0) });
    c.restore(); });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 4, 0, 8, H);
};
SC_CAPY.f_final = 1600;
