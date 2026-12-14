// ===== B39 "Cuma gecesi" (başvurular geliş sırasıyla okunur, ilan erken kapanır) =====
function dayTag(c, x, y, s_, col = '#0F1230', fg = '#FFC53D', size = 46) { c.save(); c.translate(x, y); c.font = `${size}px ${BIG}`; const w = c.measureText(s_).width + size * 1.2; c.fillStyle = col; rr(c, -w / 2, -size * 0.95, w, size * 1.9, size * 0.95); c.fill(); txt(c, s_, 0, 4, size, { color: fg }); c.restore(); }
function sendBig(c, lt, P, col, label = 'GÖNDER') {
  c.fillStyle = col; c.fillRect(0, 0, W, H); glow(c, 540, 900, 700, '255,255,255', 0.2);
  const press = seg(lt, 0.7, 0.85) - seg(lt, 0.95, 1.1), pz = 1 - 0.08 * press;
  c.save(); c.translate(540, 1000); c.scale(pz, pz); c.fillStyle = 'rgba(0,0,0,0.3)'; rr(c, -320, -62, 640, 160, 80); c.fill(); c.fillStyle = '#2E7CF6'; rr(c, -320, -80 + press * 14, 640, 160, 80); c.fill(); ink(c, 7); txt(c, label, 0, 0 + press * 14, 84, { color: '#fff' }); c.restore();
  const fy = lerp(560, 960, ease(seg(lt, 0.2, 0.8))) - ease(seg(lt, 1.0, 1.3)) * 260; c.save(); c.translate(660, fy); c.rotate(-0.4); c.fillStyle = '#FBFAF6'; rr(c, -50, -280, 100, 320, 50); c.fill(); ink(c, 6); c.fillStyle = P.shirt; rr(c, -66, -450, 132, 210, 30); c.fill(); ink(c, 6); c.restore();
}
SC.c_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.2, 1.08, ease(u)), -40, -60); c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 540, 930, 1.25, PP.SE, { T, expr: 'determined', arms: 'type', look: [0, 0.6] });
  c.fillStyle = '#C3C7D1'; rr(c, 280, 1050, 520, 300, 20); c.fill(); ink(c, 7); glow(c, 540, 1000, 520, '120,190,255', 0.3); c.restore();
  const m = Math.floor(lerp(0, 30, ease(seg(lt, 0.2, s.d * 0.8))));
  c.save(); c.translate(820, 320); c.fillStyle = '#0B0E18'; rr(c, -190, -90, 380, 180, 24); c.fill(); ink(c, 6); txt(c, 'CUMA', 0, -45, 32, { font: MONO, color: '#9AA6C8' }); txt(c, `23:${String(10 + m).padStart(2, '0')}`, 0, 26, 86, { font: MONO, color: '#3DDC84' }); c.restore();
  const p = easeOutBack(seg(lt, s.d - 1.0, s.d - 0.7)); if (p > 0) { c.save(); c.translate(260, 360); c.scale(p, p); c.rotate(-0.1); pillT(c, 0, 0, 'GÖNDERİLDİ', '#3DDC84', 52); c.restore(); }
};
SC_CAPY.c_hook = 1640;
SC.c_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 40); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 300, 960, 1.0, PP.SE, { T, expr: 'neutral', arms: 'phone', look: [0.4, 0.5] }); person(c, 780, 960, 1.0, PP.O, { T, expr: 'smile', arms: 'phone', look: [-0.4, 0.5], seed: 2 }); c.restore();
  c.save(); c.translate(540, 420); const p = easeOutBack(seg(lt, 0.2, 0.5)); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -260, -110, 520, 220, 24); c.fill(); ink(c, 6); c.fillStyle = '#7B4FA0'; rr(c, -260, -110, 520, 70, [24, 24, 0, 0]); c.fill(); txt(c, 'YENİ İLAN', 0, -74, 36, { color: '#fff' }); txt(c, 'Pazarlama Asistanı', 0, 10, 44, { font: BOLD, color: INK }); txt(c, 'Son başvuru: belirtilmemiş', 0, 66, 28, { font: MONO, color: '#888' }); c.restore();
  ['SENA', 'ONUR'].forEach((n, i) => { const q = easeOutBack(seg(lt, s.bt[0] + 1.8 + i * 0.4, s.bt[0] + 2.1 + i * 0.4)); if (q > 0) { c.save(); c.translate(i ? 780 : 300, 700); c.scale(q, q); pillT(c, 0, 0, n, i ? '#7B4FA0' : '#2BA6A0', 52, '#fff'); c.restore(); } });
};
SC_CAPY.c_duo = 1720;
SC.c_onur = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.25, ease(u)), 120, 0); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 780, 960, 1.0, PP.O, { T, expr: 'smug', arms: 'cross', look: [-0.5, 0] }); c.restore();
  bubble(c, 520, 480, 56, 'Acele etme.', easeOutBack(seg(lt, 0.2, 0.5)), { tail: 0.2 });
  bubble(c, 520, 640, 56, 'CV\'yi mükemmel yaparım.', easeOutBack(seg(lt, 1.2, 1.5)), { tail: 0.2, bg: '#FFF3C4' });
};
SC_CAPY.c_onur = 1720;
SC.c_polish = (c, lt, s, T) => {
  const u = U(lt, s), day = Math.min(2, Math.floor(u * 3)), fonts = ['Arial', 'Calibri', 'Garamond', 'Helvetica', 'Georgia', 'Futura', 'Didot', 'Roboto'], cols = ['#E74C3C', '#3498DB', '#2ECC71', '#9B59B6', '#F39C12', '#1ABC9C'];
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#3B2A6E'], [1, '#1E1640']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  const k = Math.floor(lt * 5), col = cols[k % cols.length];
  c.save(); c.translate(250, 300); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 40; c.fillStyle = '#fff'; c.fillRect(0, 0, 580, 820); c.shadowColor = 'transparent'; c.fillStyle = col; c.fillRect(0, 0, 580, 120); c.font = `56px ${fonts[k % fonts.length]}, serif`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ONUR T.', 290, 62);
  for (let i = 0; i < 14; i++) { c.fillStyle = i === (k % 14) ? col : '#C9CCD6'; rr(c, 40, 170 + i * 44, 480 - hsh(i + k) * 160, 14, 7); c.fill(); } c.restore();
  // uçuşan font adları
  fonts.forEach((f, i) => { const p = ((lt * 0.8 + i / fonts.length) % 1); txt(c, f, 100 + hsh(i) * 880, 1300 - p * 1100, 34, { font: BOLD, color: '#fff', alpha: Math.sin(p * Math.PI) * 0.6 }); });
  c.restore();
  dayTag(c, 540, 220, ['CUMARTESİ', 'PAZAR', 'PAZARTESİ'][day], '#0F1230', '#FFC53D', 50);
  person(c, 880, 1500, 0.8, PP.O, { T, expr: day === 2 ? 'worried' : 'focus', arms: 'type', look: [-0.6, -0.5], sweat: day === 2 ? 1 : 0 });
};
SC_CAPY.c_polish = 1640;
SC.c_sena = (c, lt, s, T) => {
  sendBig(c, lt, PP.SE, '#2BA6A0');
  head(c, 220, 420, 130, PP.SE, { expr: 'determined', blink: blinkAt(T), look: [0.6, 0.6] });
  const p = easeOutBack(seg(lt, 1.4, 1.7)); if (p > 0) { c.save(); c.translate(560, 1330); c.rotate(-0.06); c.scale(p, p); c.strokeStyle = '#fff'; c.lineWidth = 10; rr(c, -330, -64, 660, 128, 16); c.stroke(); txt(c, 'YETERİNCE İYİ', 0, 6, 70, { color: '#fff' }); c.restore(); }
  dayTag(c, 820, 330, 'CUMA 23:40', '#0F1230', '#3DDC84', 42);
};
SC_CAPY.c_sena = 1700;
SC.c_laugh = (c, lt, s, T) => {
  const u = U(lt, s), sh = Math.sin(T * 20) * 5;
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 540, 930 + sh, 1.15, PP.O, { T, expr: 'laugh', arms: 'laugh', tilt: 0.06 }); c.restore();
  bubble(c, 540, 400, 66, 'Aceleci bu kız.', easeOutBack(seg(lt, 0.9, 1.2)), { tail: 0 });
  for (let i = 0; i < 5; i++) { const p = ((lt * 0.9 + i * 0.2) % 1); txt(c, i % 2 ? 'HA' : 'HAHA', 120 + hsh(i) * 840, 800 - p * 260, 44, { alpha: Math.sin(p * Math.PI) * 0.9, color: '#FFE9A8', stroke: INK, sw: 8 }); }
};
SC_CAPY.c_laugh = 1720;
SC.c_inbox = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[0] + 1.4;
  if (lt < t2) { c.save(); cam(c, lerp(1.0, 1.1, ease(seg(lt, 0, t2)))); c.drawImage(cached('office', W, H, office), 0, 0); person(c, 300, 1020, 1.0, PP.HR, { T, expr: 'neutral', arms: 'type', look: [0.8, 0.3] }); c.fillStyle = '#1A1C22'; rr(c, 520, 860, 500, 380, 20); c.fill(); ink(c, 7); c.fillStyle = '#fff'; rr(c, 540, 880, 460, 340, 8); c.fill(); c.restore(); dayTag(c, 540, 240, 'PAZARTESİ 09:00', '#0F1230', '#FFC53D', 46); }
  else { const l2 = lt - t2; c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H); c.fillStyle = '#2C3E72'; c.fillRect(0, 200, W, 140); txt(c, 'Başvurular', 80, 272, 54, { align: 'left', color: '#fff' });
    const n = Math.floor(lerp(0, 400, easeOut(seg(l2, 0, 1.0)))); txt(c, String(n), 540, 820, 300, { color: '#FF3B5C', stroke: INK, sw: 20, scale: 1 + 0.05 * Math.sin(T * 8) });
    for (let i = 0; i < 30; i++) { const p = ((l2 * 1.2 + hsh(i)) % 1); c.save(); c.translate(hsh(i * 7) * W, 400 + p * 1500); c.rotate((hsh(i) - 0.5) * 0.6); c.fillStyle = '#fff'; c.fillRect(-40, -28, 80, 56); ink(c, 3); c.strokeStyle = '#2E7CF6'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -28); c.lineTo(0, 4); c.lineTo(40, -28); c.stroke(); c.restore(); } }
};
SC_CAPY.c_inbox = 1500;
SC.c_order = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)));
  c.fillStyle = '#2C3E72'; c.fillRect(0, 180, W, 120); txt(c, 'Sırala: İlk gelen  ▾', 80, 242, 46, { align: 'left', color: '#fff' });
  const rows = ['Cuma 21:05 · Ali', 'Cuma 22:30 · Derya', 'Cuma 23:41 · Sena', 'Cumartesi · Kerem', 'Cumartesi · Nil', 'Pazar · Baran', 'Pazar · Ece', 'Pazartesi · ...'];
  const rd = lerp(0, rows.length, seg(lt, 0.5, s.d * 0.95));
  rows.forEach((r, i) => { const y = 380 + i * 135, on = rd > i, sena = i === 2; c.fillStyle = sena && on ? 'rgba(61,220,132,0.35)' : on ? '#fff' : '#F1F3F8'; rr(c, 60, y, 960, 115, 14); c.fill(); txt(c, `${i + 1}.`, 100, y + 58, 40, { font: MONO, color: '#8A90A0', align: 'left' }); txt(c, r, 180, y + 58, 42, { font: BOLD, color: on ? INK : '#A0A4B0', align: 'left' }); if (on) { c.fillStyle = '#2E7CF6'; c.beginPath(); c.arc(970, y + 58, 14, 0, 6.283); c.fill(); } });
  c.restore();
  const ey = 380 + Math.min(rows.length - 1, rd) * 135 + 58; c.save(); c.translate(40, ey); c.fillStyle = '#fff'; ell(c, 0, 0, 34, 22); c.fill(); ink(c, 5); c.fillStyle = INK; c.beginPath(); c.arc(4, 0, 10, 0, 6.283); c.fill(); c.restore();
};
SC_CAPY.c_order = 1620;
SC.c_eight = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 2.5;
  c.fillStyle = '#121624'; c.fillRect(0, 0, W, H);
  const z = lt < t2 ? lerp(1.0, 1.05, ease(seg(lt, 0, t2))) : lerp(1.05, 2.3, ease(seg(lt, t2, t2 + 0.6)));
  const zq = lt < t2 ? 0 : ease(seg(lt, t2, t2 + 0.6)); c.save(); cam(c, z, lerp(0, 285 - 540, zq), lerp(0, 450 - 960, zq));
  const pick = [2, 7, 13, 19, 26, 33, 38, 45];
  for (let i = 0; i < 50; i++) { const x = 115 + (i % 6) * 170, y = 330 + Math.floor(i / 6) * 120, on = pick.includes(i) && seg(lt, 0.6 + pick.indexOf(i) * 0.15, 0.7 + pick.indexOf(i) * 0.15) > 0; c.fillStyle = on ? '#3DDC84' : '#2A3044'; rr(c, x - 70, y - 45, 140, 90, 12); c.fill(); if (on) { ink(c, 4); head(c, x, y, 30, i === 7 ? PP.SE : [PP.A, PP.EL, PP.B, PP.C, PP.MR, PP.Z, PP.E][i % 7], { expr: 'smile' }); } }
  c.restore();
  if (lt < t2) { txt(c, 'İLK 50', 540, 220, 60, { color: '#9AA6C8' }); const p = easeOutBack(seg(lt, 1.8, 2.1)); if (p > 0) { c.save(); c.translate(540, 1600); c.scale(p, p); pillT(c, 0, 0, '8 MÜLAKAT', '#3DDC84', 70); c.restore(); } }
  else { const p = easeOutBack(seg(lt, t2 + 0.5, t2 + 0.8)); if (p > 0) { c.save(); c.translate(540, 1500); c.scale(p, p); pillT(c, 0, 0, 'SENA', '#2BA6A0', 80, '#fff'); c.restore(); } }
};
SC_CAPY.c_eight = 1760;
SC.c_closed = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#46506A'], [1, '#2A3044']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  c.save(); c.translate(540, 820); c.fillStyle = '#fff'; rr(c, -380, -260, 760, 520, 30); c.fill(); ink(c, 7); c.fillStyle = '#7B4FA0'; rr(c, -380, -260, 760, 110, [30, 30, 0, 0]); c.fill(); txt(c, 'Pazarlama Asistanı', 0, -204, 50, { color: '#fff' }); for (let i = 0; i < 5; i++) { c.fillStyle = '#C9CCD6'; rr(c, -320, -100 + i * 60, 560 - hsh(i) * 200, 20, 10); c.fill(); } c.restore();
  const sp = seg(lt, 0.4, 0.65); if (sp > 0) { c.save(); c.translate(540, 820); c.rotate(-0.2); const k = lerp(2.4, 1, easeOut(sp)); c.scale(k, k); c.globalAlpha = sp; c.strokeStyle = '#FF3B5C'; c.lineWidth = 16; rr(c, -320, -90, 640, 180, 20); c.stroke(); txt(c, 'KAPANDI', 0, 8, 120, { color: '#FF3B5C' }); c.restore(); }
  c.restore();
  dayTag(c, 540, 300, 'SALI 12:00', '#0F1230', '#FFC53D', 50);
};
SC_CAPY.c_closed = 1560;
SC.c_late = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 2.4;
  if (lt < t2) { sendBig(c, lt, PP.O, '#4A3270'); head(c, 220, 420, 130, PP.O, { expr: 'proud', blink: blinkAt(T), look: [0.6, 0.6] }); dayTag(c, 820, 330, 'SALI 20:15', '#0F1230', '#FFC53D', 42); }
  else { const l2 = lt - t2; c.fillStyle = '#2A1820'; c.fillRect(0, 0, W, H); glow(c, 540, 800, 700, '255,59,92', 0.3);
    const p = easeOutBack(seg(l2, 0, 0.3)); c.save(); c.translate(540, 760); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -420, -220, 840, 440, 30); c.fill(); ink(c, 7); c.fillStyle = '#FF3B5C'; c.beginPath(); c.arc(0, -110, 60, 0, 6.283); c.fill(); txt(c, '!', 0, -104, 90, { color: '#fff' }); txt(c, 'Bu ilan artık', 0, 20, 54, { font: BOLD, color: INK }); txt(c, 'başvuru kabul etmiyor.', 0, 100, 54, { font: BOLD, color: INK }); c.restore();
    head(c, 540, 1350, 150, PP.O, { expr: 'shock', blink: 0, look: [0, -0.6], sweat: 1 }); }
};
SC_CAPY.c_late = 1640;
