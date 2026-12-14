// ===== B37 "Otobüsteki mail" (mülakattan sonra teşekkür + fikir maili eşitliği bozar) =====
function busInside(c) {
  c.fillStyle = '#3A4256'; c.fillRect(0, 0, W, 180); c.fillRect(0, 980, W, 1000);
  for (let i = 0; i < 2; i++) { c.fillStyle = '#2B3142'; c.fillRect(i * 560 - 10, 180, 30, 800); }
  c.fillStyle = '#C9CED8'; c.fillRect(0, 150, W, 26); for (let x = 80; x < W; x += 200) { c.strokeStyle = '#C9CED8'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 176); c.lineTo(x, 260); c.stroke(); c.beginPath(); c.arc(x, 290, 30, 0, 6.283); c.stroke(); }
  c.fillStyle = '#2F5D9E'; rr(c, 40, 1000, 1000, 330, 40); c.fill(); ink(c, 7);
}
function busCity(c, T) {   // camdan akan şehir
  c.save(); c.beginPath(); c.rect(0, 180, W, 800); c.clip();
  c.fillStyle = lin(c, 0, 180, 0, 980, [[0, '#FFB46B'], [1, '#FF7E6B']]); c.fillRect(0, 180, W, 800); glow(c, 800, 700, 400, '255,240,190', 0.6);
  for (let L = 0; L < 2; L++) for (let i = 0; i < 14; i++) { const sp = L ? 500 : 260, x = ((i * 140 + hsh(i + L * 30) * 60 - T * sp) % 1960 + 1960) % 1960 - 300, h = (L ? 260 : 420) + hsh(i * 3 + L) * 200; c.fillStyle = L ? '#7A3D6E' : '#B25A7A'; c.fillRect(x, 980 - h, 120, h); }
  c.restore();
}
SC.e_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.15, 1.3, ease(u)), 0, -80); busCity(c, T); c.drawImage(cached('bus', W, H, busInside), 0, 0);
  person(c, 540, 830, 1.1, PP.EM, { T: T, expr: 'focus', arms: 'phone', look: [0.4, 0.7], bob: 2.5 });
  c.restore();
  // telefon ekranı: 3 cümle
  const p = easeOutBack(seg(lt, 0.4, 0.8)); if (p > 0) { c.save(); c.translate(540, 1500); c.scale(p, p); c.fillStyle = '#111'; rr(c, -330, -170, 660, 340, 40); c.fill(); ink(c, 6); c.fillStyle = '#fff'; rr(c, -305, -145, 610, 290, 26); c.fill();
    for (let i = 0; i < 3; i++) { const q = seg(lt, 1.0 + i * 0.6, 1.5 + i * 0.6); c.fillStyle = '#2E7CF6'; rr(c, -270, -90 + i * 80, 520 * q - hsh(i) * 80 * q, 26, 13); c.fill(); txt(c, (i + 1) + '.', -290, -77 + i * 80, 26, { font: MONO, color: '#777' }); }
    c.restore(); }
};
SC_CAPY.e_hook = 1790;
SC.e_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u))); c.drawImage(cached('iroom', W, H, interviewRoom), 0, 0);
  person(c, 330, 960, 0.95, PP.EM, { T, expr: 'neutral', look: [0.5, 0] }); person(c, 750, 960, 0.95, PP.C, { T, expr: 'smug', look: [-0.5, 0], seed: 2 });
  c.restore();
  ['EMRE', 'CAN'].forEach((n, i) => { const p = easeOutBack(seg(lt, s.bt[0] + 1.6 + i * 0.4, s.bt[0] + 1.9 + i * 0.4)); if (p > 0) { c.save(); c.translate(i ? 750 : 330, 700); c.scale(p, p); pillT(c, 0, 0, n, i ? '#C8453B' : '#E07A3F', 52, '#fff'); c.restore(); } });
};
SC_CAPY.e_duo = 1640;
SC.e_score = (c, lt, s, T) => {
  c.fillStyle = '#1B2033'; c.fillRect(0, 0, W, H);
  [[0, PP.EM, 'EMRE'], [1, PP.C, 'CAN']].forEach(([i, P, n]) => { const x = i ? 780 : 300, p = easeOutBack(seg(lt, 0.1 + i * 0.2, 0.45 + i * 0.2)); if (p <= 0) return;
    c.save(); c.translate(x, 900); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -210, -330, 420, 660, 30); c.fill(); ink(c, 6); head(c, 0, -170, 100, P, { expr: 'neutral', blink: blinkAt(T, i) }); txt(c, n, 0, -20, 44, { font: MONO, color: '#777' });
    const v = Math.round(lerp(0, 8, easeOut(seg(lt, 0.5, 1.4)))); txt(c, String(v), -30, 150, 190, { color: '#2E7CF6' }); txt(c, '/10', 95, 190, 60, { color: '#999' }); c.restore(); });
  const eq = easeOutBack(seg(lt, 1.5, 1.8)); if (eq > 0) { c.save(); c.translate(540, 900); c.scale(eq, eq); c.fillStyle = '#FFC53D'; c.beginPath(); c.arc(0, 0, 70, 0, 6.283); c.fill(); ink(c, 6); txt(c, '=', 0, 4, 100, { color: INK }); c.restore(); }
};
SC_CAPY.e_score = 1560;
SC.e_boss = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 40); c.drawImage(cached('iroom', W, H, interviewRoom), 0, 0);
  person(c, 540, 900, 1.2, PP.BOSS, { T, expr: 'worried', arms: 'up', look: [Math.sin(T * 3) * 0.8, 0], tilt: Math.sin(T * 3) * 0.06 });
  c.restore();
  [0, 1].forEach(i => { const fl = Math.sin(T * 3) * (i ? -1 : 1) > 0; cvThumb(c, i ? 870 : 210, 460, 170, i ? 'K' : 'D', { rot: (i ? 0.1 : -0.1) + Math.sin(T * 3 + i) * 0.05, T }); if (fl) glow(c, i ? 870 : 210, 460, 200, '255,230,140', 0.3); });
  bubble(c, 540, 300, 60, 'Yarın bakarız...', easeOutBack(seg(lt, s.bt[0] + 1.4, s.bt[0] + 1.7)), { tail: 0 });
};
SC_CAPY.e_boss = 1660;
SC.e_can = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#5B2A86'], [1, '#2B124A']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '255,120,200', 0.35);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  person(c, 540, 820, 1.15, PP.C, { T, expr: 'laugh', arms: 'up', bob: 3 });
  c.restore();
  for (let i = 0; i < 40; i++) { const p = ((lt * 0.6 + hsh(i)) % 1); c.save(); c.translate(hsh(i * 7) * W, -50 + p * 1500); c.rotate(p * 12 + i); c.fillStyle = ['#FFC53D', '#3DDC84', '#5B9BFF', '#FF6B8A'][i % 4]; c.fillRect(-12, -6, 24, 12); c.restore(); }
  const p = easeOutBack(seg(lt, s.bt[0] + 1.3, s.bt[0] + 1.6)); if (p > 0) { c.save(); c.translate(540, 360); c.scale(p, p); c.rotate(-0.05); pillT(c, 0, 0, 'İŞ BENDE!', '#FFC53D', 90); c.restore(); }
};
SC_CAPY.e_can = 1600;
SC.e_bus = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.8;
  c.fillStyle = '#ECE5DD'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.05, ease(u)), 0, 0, 0.01);
  c.fillStyle = '#fff'; c.fillRect(0, 160, W, 140); txt(c, 'Yeni mail · İK Müdürü', 70, 232, 44, { font: BOLD, color: INK, align: 'left' });
  const lines = ['Zaman ayırdığınız için teşekkürler.', 'Bahsettiğiniz Excel sorununu düşündüm,', 'bir fikrim var: raporları tek tabloda', 'birleştirip haftalık otomatik...', 'Emre'];
  const full = lines.join(''), n = seg(lt, 0.3, s.d * 0.9) * full.length; let acc = 0;
  lines.forEach((L, i) => { const k = clamp(n - acc, 0, L.length); acc += L.length; if (k <= 0) return; const hl = i === 1 || i === 2; txt(c, L.slice(0, Math.floor(k)), 70, 420 + i * 86, 46, { font: BOLD, color: hl && lt > t2 ? '#1E5BC0' : '#222', align: 'left' }); });
  const cur = Math.floor(T * 3) % 2; if (cur) { c.fillStyle = '#2E7CF6'; c.fillRect(70 + 10, 1000, 6, 50); }
  c.restore();
  head(c, 880, 1620, 140, PP.EM, { expr: 'focus', blink: blinkAt(T), look: [-0.6, -0.6] });
};
SC_CAPY.e_bus = 1300;
SC.e_friend = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, -40); busCity(c, T); c.drawImage(cached('bus', W, H, busInside), 0, 0);
  const sh = Math.sin(T * 20) * 5 * seg(lt, s.bt[0] + 1.0, s.bt[0] + 1.2);
  person(c, 330, 830 + sh, 1.0, PP.F2, { T, expr: 'laugh', arms: 'point', tilt: 0.08 });
  person(c, 760, 830, 1.0, PP.EM, { T, expr: 'neutral', arms: 'phone', look: [0.3, 0.7], seed: 2 });
  c.restore();
  bubble(c, 420, 340, 62, 'Yalakalık bu ya!', easeOutBack(seg(lt, s.bt[0] + 1.1, s.bt[0] + 1.4)), { tail: -0.2 });
};
SC_CAPY.e_friend = 1720;
function folder(c, x, y, P, name, o = {}) {
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.fillStyle = '#D9B36A'; rr(c, -200, -260, 400, 520, 16); c.fill(); ink(c, 6); c.fillStyle = '#C9A15A'; rr(c, -200, -300, 160, 60, 12); c.fill(); ink(c, 6);
  c.fillStyle = '#fff'; rr(c, -170, -230, 340, 300, 10); c.fill(); head(c, -90, -150, 50, P, { expr: 'neutral' }); txt(c, name, 20, -150, 40, { align: 'left', color: INK }); txt(c, '8/10', 0, -20, 80, { color: '#2E7CF6' });
  if (o.mail) { const p = easeOutBack(o.mail); if (p > 0) { c.save(); c.translate(40, 140); c.rotate(0.12); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -170, -90, 340, 180, 10); c.fill(); ink(c, 5); c.strokeStyle = '#2E7CF6'; c.lineWidth = 5; c.beginPath(); c.moveTo(-170, -90); c.lineTo(0, 20); c.lineTo(170, -90); c.stroke(); c.restore(); c.save(); c.translate(150, 60); c.scale(p, p); c.fillStyle = '#FFE066'; c.beginPath(); c.arc(0, 0, 50, 0, 6.283); c.fill(); ink(c, 5); c.fillStyle = '#999'; c.fillRect(-20, 45, 40, 30); c.restore(); glow(c, 150, 60, 220, '255,224,102', 0.5 * p); } }
  c.restore();
}
SC.e_files = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 2, t3 = s.bt[2] ?? 3.5;
  c.fillStyle = '#6A5038'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 120) { c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(0, y, W, 4); }
  shaft(c, 540, -100, 540, 1400, 200, 600, '255,240,200', 0.18);
  const focus = lt < t2 ? 0 : lt < t3 ? 1 : 2;   // 0 ikisi, 1 Can, 2 Emre
  c.save(); cam(c, focus === 0 ? lerp(1.0, 1.05, ease(seg(lt, 0, t2))) : 1.25, focus === 1 ? 260 : focus === 2 ? -260 : 0, -40);
  folder(c, 290, 820, PP.EM, 'Emre', { rot: -0.04, mail: seg(lt, t3 + 0.3, t3 + 0.7) }); folder(c, 790, 820, PP.C, 'Can', { rot: 0.04 });
  c.restore();
  if (focus === 1) txt(c, 'sadece mülakat', 540, 380, 54, { font: BOLD, color: '#fff', stroke: INK, sw: 10, alpha: seg(lt, t2 + 0.2, t2 + 0.5) });
  if (focus === 2) txt(c, '+ mülakat sonrası fikir', 540, 380, 54, { font: BOLD, color: '#FFE066', stroke: INK, sw: 10, alpha: seg(lt, t3 + 0.5, t3 + 0.8) });
};
SC_CAPY.e_files = 1620;
SC.e_call = (c, lt, s, T) => {
  const ring = Math.sin(T * 40) * 0.08 * seg(lt, 0.5, 0.6);
  c.save(); busCity(c, T); c.drawImage(cached('bus', W, H, busInside), 0, 0);
  person(c, 540, 830, 1.1, PP.EM, { T, expr: lt > 0.9 ? 'shock' : 'neutral', arms: 'phone', look: [0.4, 0.7] }); c.restore();
  c.save(); c.translate(780, 520); c.rotate(ring); c.fillStyle = '#111'; rr(c, -100, -180, 200, 360, 30); c.fill(); ink(c, 6); c.fillStyle = '#3DDC84'; rr(c, -86, -166, 172, 332, 22); c.fill(); txt(c, 'İK Müdürü', 0, -80, 30, { font: BOLD, color: '#04110F' }); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 90, 40, 0, 6.283); c.fill(); c.restore();
  for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(255,255,255,${0.8 - k * 0.25})`; c.lineWidth = 8; const r = 240 + k * 50 + (lt * 120) % 50; c.beginPath(); c.arc(780, 520, r, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(780, 520, r, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
};
SC_CAPY.e_call = 1640;
SC.e_final = (c, lt, s, T) => {
  const u = U(lt, s), tip = ease(seg(lt, 0.9, 1.7)) * 0.22;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1E2A44'], [1, '#0E1424']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '255,224,102', 0.2);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  c.fillStyle = '#C9A15A'; c.fillRect(520, 600, 40, 700); rr(c, 380, 1280, 320, 50, 20); c.fill(); ink(c, 6);
  c.save(); c.translate(540, 620); c.rotate(-tip); c.fillStyle = '#C9A15A'; rr(c, -420, -18, 840, 36, 18); c.fill(); ink(c, 6);
  [[-1, PP.C], [1, PP.EM]].forEach(([sd, P]) => { c.save(); c.translate(sd * 380, 0); c.rotate(tip); c.strokeStyle = '#C9A15A'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(-120, 260); c.moveTo(0, 0); c.lineTo(120, 260); c.stroke(); c.fillStyle = '#C9A15A'; c.beginPath(); c.ellipse(0, 270, 160, 40, 0, 0, Math.PI); c.fill(); ink(c, 5); head(c, 0, 190, 70, P, { expr: sd > 0 ? 'smile' : 'neutral' }); if (sd > 0) { const p = easeOutBack(seg(lt, 0.4, 0.8)); if (p > 0) { c.save(); c.translate(80, 120); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -70, -45, 140, 90, 8); c.fill(); ink(c, 4); c.strokeStyle = '#2E7CF6'; c.lineWidth = 4; c.beginPath(); c.moveTo(-70, -45); c.lineTo(0, 10); c.lineTo(70, -45); c.stroke(); c.restore(); } } c.restore(); });
  c.restore(); c.restore();
};
SC_CAPY.e_final = 1600;
