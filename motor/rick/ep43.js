// ===== B43 "Telefonu açmadı" (İK'nın ilk araması aslında ilk mülakat; hazır değilsen geri ara) =====
function phoneCall(c, x, y, s, name, lt, o = {}) {   // gelen arama ekranı; o.decline: reddet basma anı
  c.save(); c.translate(x, y); c.scale(s, s); const ring = Math.sin(lt * 30) * (o.ring ?? 1) * 0.03; c.rotate(ring);
  c.fillStyle = '#111'; rr(c, -260, -500, 520, 1000, 64); c.fill(); ink(c, 7);
  c.fillStyle = lin(c, 0, -480, 0, 480, [[0, '#2B3A67'], [1, '#121A33']]); rr(c, -235, -470, 470, 940, 44); c.fill();
  txt(c, o.sub || 'Gelen arama', 0, -360, 30, { font: BOLD, color: '#9AA6C8' }); txt(c, name, 0, -300, 46, { color: '#fff' });
  c.fillStyle = '#FBFAF6'; c.beginPath(); c.arc(0, -120, 90, 0, 6.283); c.fill(); txt(c, '?', 0, -116, 90, { color: '#2B3A67' });
  for (let k = 0; k < 3; k++) { const p = ((lt * 0.9 + k / 3) % 1); c.strokeStyle = `rgba(255,255,255,${0.5 * (1 - p)})`; c.lineWidth = 5; c.beginPath(); c.arc(0, -120, 90 + p * 120, 0, 6.283); c.stroke(); }
  const dp = o.decline || 0, ap = o.accept || 0;
  c.fillStyle = '#FF3B5C'; c.beginPath(); c.arc(-120, 330, 62 * (1 - 0.15 * dp), 0, 6.283); c.fill(); txt(c, '✕', -120, 332, 54, { color: '#fff' });
  c.fillStyle = '#3DDC84'; c.beginPath(); c.arc(120, 330, 62 * (1 - 0.15 * ap), 0, 6.283); c.fill(); txt(c, '✆', 120, 334, 60, { color: '#fff' });
  c.restore();
}
function noteLine(c, x, y, str, p, col = INK, size = 58) { if (p <= 0) return; c.save(); c.beginPath(); c.font = `${size}px ${BIG}`; const w = c.measureText(str).width; c.rect(x, y - size, w * p + 4, size * 2); c.clip(); txt(c, str, x, y, size, { align: 'left', color: col, font: BIG }); c.restore(); }
SC.p_hook = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#14203A'], [1, '#090E1C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, -40); phoneCall(c, 540, 860, 1.0, 'Bilinmeyen numara', lt, { ring: lt < 0.8 ? 1 : 0, decline: seg(lt, 0.6, 0.75) - seg(lt, 0.8, 0.95) }); c.restore();
  if (lt > 0.85) { c.fillStyle = `rgba(0,0,0,${0.55 * seg(lt, 0.85, 1.0)})`; c.fillRect(0, 0, W, H); }
  const p = easeOutBack(seg(lt, t2 + 0.1, t2 + 0.4)); if (p > 0) { c.save(); c.translate(540, 860); c.rotate(-0.1); c.scale(p, p); c.strokeStyle = '#3DDC84'; c.lineWidth = 14; rr(c, -340, -90, 680, 180, 16); c.stroke(); txt(c, 'İŞE ALINDI', 0, 6, 100, { color: '#3DDC84' }); c.restore(); }
};
SC_CAPY.p_hook = 1640;
SC.p_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 60); c.drawImage(cached('office', W, H, office), 0, 0);
  person(c, 540, 1000, 1.0, PP.HR, { T, expr: 'neutral', arms: 'phone', look: [0, -0.4] }); c.restore();
  [[PP.MR, 'MERT', 240, '#4C9A5B'], [PP.S, 'SELİN', 840, '#2BA6A0']].forEach(([P, n, x, col], i) => { const p = easeOutBack(seg(lt, 0.3 + i * 0.35, 0.6 + i * 0.35)); if (p <= 0) return; c.save(); c.translate(x, 470); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -170, -190, 340, 380, 30); c.fill(); ink(c, 6); head(c, 0, -40, 90, P, { expr: 'neutral', blink: blinkAt(T, i) }); pillT(c, 0, 120, n, col, 44, '#fff'); c.restore();
    const r = (lt * 1.2 + i * 0.5) % 1; c.strokeStyle = `rgba(255,255,255,${0.7 * (1 - r)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, 470, 190 + r * 80, 0, 6.283); c.stroke(); });
  const q = easeOutBack(seg(lt, 1.3, 1.6)); if (q > 0) { c.save(); c.translate(540, 220); c.scale(q, q); pillT(c, 0, 0, 'AYNI GÜN · AYNI İK', '#FFC53D', 48); c.restore(); }
};
SC_CAPY.p_duo = 1720;
SC.p_bus = (c, lt, s, T) => {
  const u = U(lt, s), sh = Math.sin(T * 9) * 6;
  c.save(); cam(c, lerp(1.1, 1.25, ease(u)), 0, -60, Math.sin(T * 5) * 0.01); busCity(c, T); c.drawImage(cached('bus', W, H, busInside), 0, 0);
  person(c, 540, 830 + sh, 1.1, PP.MR, { T, expr: lt > 1.2 ? 'shock' : 'neutral', arms: 'phone', look: [0.5, 0], bob: 0 }); c.restore();
  bubble(c, 540, 330, 70, 'Alo, kim?', easeOutBack(seg(lt, (s.bt[1] ?? 1.1) + 0.2, (s.bt[1] ?? 1.1) + 0.5)), { tail: 0 });
};
SC_CAPY.p_bus = 1700;
SC.p_noise = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#1B1F2E'; c.fillRect(0, 0, W, H);
  // ses dalgası (gürültü)
  c.save(); c.strokeStyle = '#FF6B8A'; c.lineWidth = 6; c.beginPath(); for (let x = 0; x <= W; x += 8) { const a = 120 * (0.4 + hsh(Math.floor(x / 8) + Math.floor(T * 20))) ; c.lineTo(x, 520 + Math.sin(x * 0.05 + T * 20) * a * 0.5); } c.stroke(); c.restore();
  const frags = ['…şirk…', '…ilanı…', '…mülak…', '…yarın…'];
  frags.forEach((f, i) => { const a = seg(lt, 0.2 + i * 0.35, 0.4 + i * 0.35) * (1 - seg(lt, 0.7 + i * 0.35, 1.1 + i * 0.35)); if (a > 0) txt(c, f, 280 + (i % 2) * 520, 740 + i * 70, 76, { color: '#fff', alpha: a, rot: (hsh(i) - 0.5) * 0.3 }); });
  head(c, 290, 1180, 160, PP.MR, { expr: 'worried', blink: blinkAt(T), look: [0.5, 0], sweat: 1 }); head(c, 800, 1180, 150, PP.HR, { expr: lt > s.d * 0.6 ? 'sad' : 'neutral', blink: blinkAt(T, 2), look: [-0.5, 0] });
  bubble(c, 360, 940, 60, 'Hangi şirketti?', easeOutBack(seg(lt, s.d * 0.55, s.d * 0.65)), { tail: -0.2 });
};
SC_CAPY.p_noise = 1600;
SC.p_meet = (c, lt, s, T) => {
  const u = U(lt, s), buzz = lt < s.d * 0.6 ? Math.sin(T * 70) * 6 : 0, flip = seg(lt, s.d * 0.55, s.d * 0.7);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2C3550'], [1, '#161B2C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, 0);
  person(c, 220, 760, 0.8, PP.BOSS, { T, expr: 'neutral', arms: 'point', seed: 1 }); person(c, 540, 700, 0.8, PP.S, { T, expr: 'focus', arms: 'down', look: [-0.6, 0] }); person(c, 860, 760, 0.8, PP.C, { T, expr: 'neutral', arms: 'cross', seed: 3 });
  c.fillStyle = '#7A5A3A'; rr(c, 40, 1080, 1000, 120, 20); c.fill(); ink(c, 7); c.fillStyle = '#5C4128'; c.fillRect(60, 1200, 960, 600);
  c.save(); c.translate(560 + buzz, 1130); c.scale(1, 1 - 2 * flip > -1 ? Math.abs(1 - 2 * flip) : 1); c.fillStyle = flip > 0.5 ? '#222' : '#2B3A67'; rr(c, -110, -40, 220, 80, 16); c.fill(); ink(c, 5); if (flip < 0.5) txt(c, 'İK arıyor', 0, 2, 30, { font: BOLD, color: '#fff' }); c.restore();
  c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(540, 260); c.scale(p, p); pillT(c, 0, 0, 'TOPLANTIDA', '#FFC53D', 56); c.restore(); }
};
SC_CAPY.p_meet = 1640;
SC.p_msg = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1D6E69'], [1, '#0E3A37']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40); chat(c, 200, 260, 680, 860, 'İK · Selin', [[1, 'Cevapsız arama', 0], [0, 'Merhaba, toplantıdaydım.\nOn dakika sonra\narayabilir miyim?', 0.9], [1, 'Tabii, bekliyorum.', s.d * 0.8]], lt); c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(540, 1350); c.scale(p, p); pillT(c, 0, 0, '5 DAKİKA SONRA', '#FFC53D', 56); c.restore(); }
};
SC_CAPY.p_msg = 1640;
SC.p_quiet = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.12, 1.0, ease(u)), 0, -20); c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 540, 880, 1.1, PP.S, { T, expr: 'smile', arms: 'phone', look: [0, 0.5] });
  c.fillStyle = '#C3C7D1'; rr(c, 280, 1050, 520, 290, 20); c.fill(); ink(c, 7); glow(c, 540, 1000, 520, '120,190,255', 0.3);
  c.save(); c.translate(320, 1080); c.fillStyle = '#fff'; rr(c, 0, 0, 440, 230, 10); c.fill(); c.fillStyle = '#2C3E72'; c.fillRect(0, 0, 440, 46); txt(c, 'İLAN', 20, 24, 26, { align: 'left', color: '#fff' }); for (let i = 0; i < 4; i++) { c.fillStyle = i === 1 ? '#FFC53D' : '#C9CCD6'; rr(c, 20, 70 + i * 38, 360 - hsh(i) * 120, 14, 7); c.fill(); } c.restore();
  c.restore();
  const p = easeOutBack(seg(lt, 0.4, 0.7)); if (p > 0) { c.save(); c.translate(230, 300); c.scale(p, p); pillT(c, 0, 0, 'SESSİZ ODA', '#3DDC84', 46); c.restore(); }
  const q = easeOutBack(seg(lt, s.d * 0.55, s.d * 0.7)); if (q > 0) { c.save(); c.translate(820, 300); c.scale(q, q); pillT(c, 0, 0, 'İLAN ÖNÜNDE', '#FFC53D', 46); c.restore(); }
};
SC_CAPY.p_quiet = 1700;
SC.p_notes = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4, t3 = s.bt[2] ?? 2.4;
  c.fillStyle = '#E9D9B5'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40); c.translate(140, 280); c.rotate(-0.02);
  c.fillStyle = '#FFF8D6'; c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 30; c.fillRect(0, 0, 800, 720); c.shadowColor = 'transparent';
  c.strokeStyle = '#9EC3E6'; c.lineWidth = 3; for (let y = 140; y < 720; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(800, y); c.stroke(); } c.strokeStyle = '#E58B8B'; c.beginPath(); c.moveTo(90, 0); c.lineTo(90, 720); c.stroke();
  txt(c, 'Ön görüşme notları', 120, 80, 44, { align: 'left', color: '#2C3E72' });
  noteLine(c, 120, 300, 'Mert: dağınık', seg(lt, t2, t2 + 0.6), '#C0392B', 70); noteLine(c, 120, 480, 'Selin: hazırlıklı', seg(lt, t3, t3 + 0.6), '#1E8449', 70);
  const a = seg(lt, t2 + 0.6, t2 + 0.8); if (a > 0) txt(c, '✗', 680, 300, 90, { color: '#C0392B', alpha: a }); const b = seg(lt, t3 + 0.6, t3 + 0.8); if (b > 0) txt(c, '✓', 700, 480, 90, { color: '#1E8449', alpha: b });
  c.restore();
  person(c, 870, 1170, 0.6, PP.HR, { T, expr: 'focus', arms: 'type', look: [-0.6, -0.6] });
};
SC_CAPY.p_notes = 1640;
SC.p_final = (c, lt, s, T) => {
  const u = U(lt, s), m = ease(seg(lt, 0.8, 1.8));
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#14203A'], [1, '#090E1C']]); c.fillRect(0, 0, W, H); glow(c, 540, 760, 700, '255,197,61', 0.25);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, -40);
  c.globalAlpha = 1 - m; phoneCall(c, 540, 800, 0.8, 'İK', lt, { ring: 0.5, sub: 'Ön görüşme' }); c.globalAlpha = m;
  c.drawImage(cached('interviewRoom', W, H, interviewRoom), 0, 0); person(c, 300, 900, 1.0, PP.S, { T, expr: 'smile', arms: 'down', look: [0.6, 0] }); person(c, 790, 900, 1.0, PP.HR, { T, expr: 'smile', arms: 'point', look: [-0.6, 0], seed: 2 });
  c.globalAlpha = 1; c.restore();
  const p = easeOutBack(seg(lt, 1.6, 1.9)); if (p > 0) { c.save(); c.translate(540, 330); c.scale(p, p); c.fillStyle = '#FBFAF6'; rr(c, -420, -110, 840, 220, 30); c.fill(); ink(c, 7); txt(c, 'İLK TELEFON', 0, -40, 54, { color: INK }); txt(c, '= İLK MÜLAKAT', 0, 34, 64, { color: '#E0A526' }); c.restore(); }
};
SC_CAPY.p_final = 1720;
