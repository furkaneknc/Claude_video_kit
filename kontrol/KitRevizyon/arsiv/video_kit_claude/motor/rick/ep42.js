// ===== B42 "Tek belge" (CV'deki boşluğu tarih uzatarak saklamak SGK dökümünde ortaya çıkar; dürüst tek satır kazanır) =====
const RED = '#FF3B5C', GRN = '#3DDC84';
function timeline(c, x, y, w, P, o = {}) {   // 2021..2025 çizelgesi; o.stretch 0..1 boşluğu kapatır, o.gap boşluk rengi alfa
  const yr = v => x + (v - 2021) / 4 * w; c.save();
  c.strokeStyle = '#5C6680'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  for (let v = 2021; v <= 2025; v++) { c.fillStyle = '#5C6680'; c.fillRect(yr(v) - 3, y - 16, 6, 32); txt(c, String(v), yr(v), y + 50, 30, { font: BOLD, color: '#9AA6C8' }); }
  const st = o.stretch || 0;
  c.fillStyle = P.shirt; rr(c, yr(2021), y - 70, yr(2023) - yr(2021) + (yr(2024) - yr(2023)) * st, 50, 25); c.fill(); ink(c, 4);
  c.fillStyle = P.shirt; rr(c, yr(2024), y - 70, yr(2025) - yr(2024), 50, 25); c.fill(); ink(c, 4);
  if (o.gap) { c.save(); c.globalAlpha = o.gap * (1 - st); c.setLineDash([14, 10]); c.strokeStyle = o.gapCol || '#FFC53D'; c.lineWidth = 5; rr(c, yr(2023) + 6, y - 70, yr(2024) - yr(2023) - 12, 50, 25); c.stroke(); c.setLineDash([]); txt(c, o.gapLabel || 'BOŞLUK', (yr(2023) + yr(2024)) / 2, y - 110, 30, { color: o.gapCol || '#FFC53D' }); c.restore(); }
  c.restore();
}
function sgkDoc(c, x, y, w, h, lt, o = {}) {   // hizmet dökümü tablosu
  c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillStyle = '#FBFAF6'; c.fillRect(0, 0, w, h); c.shadowColor = 'transparent';
  c.fillStyle = '#1F3A5F'; c.fillRect(0, 0, w, 100); txt(c, 'HİZMET DÖKÜMÜ', 30, 52, 40, { align: 'left', color: '#fff' }); txt(c, 'PDF', w - 30, 52, 30, { align: 'right', font: MONO, color: '#BFD0FF' });
  txt(c, 'Dönem', 40, 150, 26, { align: 'left', font: BOLD, color: '#667' }); txt(c, 'Prim günü', w - 40, 150, 26, { align: 'right', font: BOLD, color: '#667' });
  const rows = o.rows || [['2021', '360'], ['2022', '360'], ['2023', '90'], ['2023–24', '0'], ['2024', '270']];
  rows.forEach(([d, g], i) => { const ry = 200 + i * 80, a = seg(lt, (o.t0 || 0) + i * 0.12, (o.t0 || 0) + i * 0.12 + 0.2); if (a <= 0) return; c.globalAlpha = a; const bad = o.hl === i;
    if (bad) { c.fillStyle = `rgba(255,59,92,${0.18 + 0.1 * Math.sin(lt * 8)})`; c.fillRect(10, ry - 34, w - 20, 68); }
    txt(c, d, 40, ry, 34, { align: 'left', font: MONO, color: INK }); txt(c, g, w - 40, ry, 38, { align: 'right', font: MONO, color: bad ? RED : INK }); c.fillStyle = '#E2E4EA'; c.fillRect(30, ry + 38, w - 60, 2); c.globalAlpha = 1; });
  c.restore();
}
SC.s_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1B1426'], [1, '#0A0710']]); c.fillRect(0, 0, W, H); glow(c, 540, 760, 700, '255,59,92', 0.15 + 0.1 * seg(lt, 1.4, 2));
  const sl = ease(seg(lt, 0, 0.7)); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, -40); sgkDoc(c, lerp(1200, 170, sl), 360, 740, 640, lt, { t0: 0.4, hl: lt > 1.3 ? 3 : -1 }); c.restore();
  const p = easeOutBack(seg(lt, 1.7, 2.0)); if (p > 0) { c.save(); c.translate(540, 1200); c.rotate(-0.1); c.scale(p * 1.0, p * 1.0); c.strokeStyle = RED; c.lineWidth = 14; rr(c, -330, -80, 660, 160, 16); c.stroke(); txt(c, 'UYUŞMUYOR', 0, 6, 92, { color: RED }); c.restore(); }
};
SC_CAPY.s_hook = 1640;
SC.s_duo = (c, lt, s, T) => {
  [[0, PP.EM, 'KEREM', '#3A2A1A', '#E07A3F'], [1, PP.E, 'ECE', '#1E3A4A', '#E0A526']].forEach(([i, P, n, bg, col]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = bg; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4, p = easeOutBack(seg(lt, 0.1 + i * 0.2, 0.4 + i * 0.2)); c.save(); c.translate(cx, 820); c.scale(p, p); person(c, 0, 0, 1.0, P, { T, expr: i ? 'neutral' : 'smug', arms: i ? 'down' : 'hips', seed: i }); c.restore();
    pillT(c, cx, 560, n, col, 52, '#fff'); c.restore(); });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 4, 0, 8, H);
  const e = easeOutBack(seg(lt, 1.0, 1.3)); if (e > 0) { c.save(); c.translate(540, 300); c.scale(e, e); c.fillStyle = '#fff'; rr(c, -260, -70, 520, 140, 24); c.fill(); ink(c, 6); txt(c, 'AYNI İLAN', 0, 4, 60, { color: INK }); c.restore(); }
};
SC_CAPY.s_duo = 1640;
SC.s_gap = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40);
  head(c, 160, 560, 70, PP.EM, { expr: 'neutral', blink: blinkAt(T) }); timeline(c, 260, 600, 720, PP.EM, { gap: seg(lt, 0.8, 1.2), gapCol: '#FFC53D' });
  head(c, 160, 1000, 70, PP.E, { expr: 'neutral', blink: blinkAt(T, 1) }); timeline(c, 260, 1040, 720, PP.E, { gap: seg(lt, 1.0, 1.4), gapCol: '#FFC53D' });
  c.restore();
  const p = easeOutBack(seg(lt, 1.5, 1.8)); if (p > 0) { c.save(); c.translate(540, 300); c.scale(p, p); pillT(c, 0, 0, '1 YIL BOŞLUK', '#FFC53D', 66); c.restore(); }
};
SC_CAPY.s_gap = 1560;
SC.s_stretch = (c, lt, s, T) => {
  const u = U(lt, s), st = ease(seg(lt, 0.6, s.d * 0.75));
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#3A2A1A'], [1, '#1A120A']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.1, 1.2, ease(u)), 0, -120); timeline(c, 180, 800, 720, PP.EM, { stretch: st, gap: 1 }); c.restore();
  // tarih kutusu: Mart 2023 → Mart 2024
  const yrN = Math.round(lerp(2023, 2024, st)); c.save(); c.translate(540, 1180); c.fillStyle = '#fff'; rr(c, -340, -90, 680, 180, 24); c.fill(); ink(c, 6); txt(c, 'İşten ayrılış:', 0, -40, 36, { font: BOLD, color: '#888' }); txt(c, `Mart ${yrN}`, 0, 30, 70, { font: MONO, color: st > 0.95 ? RED : INK }); c.restore();
  head(c, 540, 450, 100, PP.EM, { expr: 'smug', blink: blinkAt(T), look: [0, 0.6] });
  const p = easeOutBack(seg(lt, s.d * 0.78, s.d * 0.9)); if (p > 0) { c.save(); c.translate(540, 1420); c.scale(p, p); pillT(c, 0, 0, 'BOŞLUK YOK', '#3DDC84', 60); c.restore(); }
};
SC_CAPY.s_stretch = 1640;
SC.s_honest = (c, lt, s, T) => {
  const u = U(lt, s), full = 'Babamın bakımı için\n1 yıl ara verdim.', n = Math.floor(seg(lt, 1.0, s.d * 0.9) * full.length);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 40); c.drawImage(cached('homeRoom', W, H, homeRoom), 0, 0); c.restore();
  c.save(); c.translate(140, 260); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 30; c.fillStyle = '#fff'; c.fillRect(0, 0, 800, 620); c.shadowColor = 'transparent';
  txt(c, 'ECE Y.', 40, 60, 46, { align: 'left', color: '#2C3E72' }); for (let i = 0; i < 4; i++) { c.fillStyle = '#C9CCD6'; rr(c, 40, 130 + i * 44, 600 - hsh(i) * 200, 16, 8); c.fill(); }
  c.fillStyle = 'rgba(224,165,38,0.25)'; c.fillRect(20, 330, 760, 150);
  full.slice(0, n).split('\n').forEach((L, i) => txt(c, L, 40, 375 + i * 62, 46, { align: 'left', font: BOLD, color: INK }));
  for (let i = 0; i < 2; i++) { c.fillStyle = '#C9CCD6'; rr(c, 40, 520 + i * 44, 500 - hsh(i + 9) * 200, 16, 8); c.fill(); } c.restore();
  person(c, 540, 1100, 0.95, PP.E, { T, expr: 'determined', arms: 'type', look: [0, -0.7] });
  if (n >= full.length) { const p = easeOutBack(seg(lt, s.d * 0.9, s.d)); heart(c, 900, 900, 50 * p); }
};
SC_CAPY.s_honest = 1700;
SC.s_laugh = (c, lt, s, T) => {
  const u = U(lt, s), sh = Math.sin(T * 20) * 5;
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 540, 930 + sh, 1.15, PP.EM, { T, expr: 'laugh', arms: 'laugh', tilt: 0.06 }); c.restore();
  bubble(c, 540, 420, 64, 'Kim kontrol edecek?', easeOutBack(seg(lt, 0.7, 1.0)), { tail: 0 });
};
SC_CAPY.s_laugh = 1720;
SC.s_edevlet = (c, lt, s, T) => {
  const u = U(lt, s), dl = seg(lt, 1.2, 2.2);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#B8222C'], [1, '#6E1018']]); c.fillRect(0, 0, W, H); glow(c, 540, 800, 700, '255,255,255', 0.12);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, -40); c.translate(540, 900);
  c.fillStyle = '#111'; rr(c, -300, -560, 600, 1120, 70); c.fill(); ink(c, 7); c.fillStyle = '#F4F5F8'; rr(c, -270, -520, 540, 1040, 46); c.fill();
  c.fillStyle = '#C8202A'; rr(c, -270, -520, 540, 160, [46, 46, 0, 0]); c.fill(); txt(c, 'e-Devlet', 0, -440, 56, { color: '#fff' });
  c.fillStyle = '#fff'; rr(c, -230, -300, 460, 140, 24); c.fill(); ink(c, 4); txt(c, 'SGK Tescil ve', 0, -255, 36, { font: BOLD, color: INK }); txt(c, 'Hizmet Dökümü', 0, -205, 40, { color: '#C8202A' });
  c.fillStyle = '#E5E7EE'; rr(c, -200, -80, 400, 50, 25); c.fill(); c.fillStyle = '#2E7CF6'; rr(c, -200, -80, 400 * dl, 50, 25); c.fill(); txt(c, dl < 1 ? 'İndiriliyor…' : 'PDF hazır', 0, -54, 30, { font: BOLD, color: INK });
  if (dl >= 1) { const p = easeOutBack(seg(lt, 2.2, 2.5)); c.save(); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -150, 20, 300, 380, 12); c.fill(); ink(c, 5); txt(c, 'PDF', 0, 120, 70, { color: '#C8202A' }); for (let i = 0; i < 5; i++) { c.fillStyle = '#C9CCD6'; c.fillRect(-110, 200 + i * 36, 220 - hsh(i) * 80, 12); } c.restore(); }
  c.restore();
  const p = easeOutBack(seg(lt, 0.4, 0.7)); if (p > 0) { c.save(); c.translate(540, 230); c.scale(p, p); pillT(c, 0, 0, 'İŞE GİRİŞTE İSTENİR', '#FFC53D', 50); c.restore(); }
};
SC_CAPY.s_edevlet = 1720;
SC.s_days = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#0E1220'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.25, ease(seg(lt, 0.2, s.d))), 0, 40); sgkDoc(c, 170, 300, 740, 640, 10, { hl: 3 }); c.restore();
  // CV iddiası kartı
  const p = easeOutBack(seg(lt, 0.5, 0.8)); if (p > 0) { c.save(); c.translate(540, 1300); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -380, -110, 760, 220, 24); c.fill(); ink(c, 6); txt(c, "Kerem'in Sivi'si:", 0, -55, 34, { font: BOLD, color: '#888' }); txt(c, 'Mart 2024\'e kadar çalıştım', 0, 20, 44, { font: BOLD, color: INK }); c.restore(); }
  const q = seg(lt, 1.2, 1.5); if (q > 0) { c.save(); c.globalAlpha = q; c.strokeStyle = RED; c.lineWidth = 12; c.beginPath(); c.moveTo(180, 1300); c.lineTo(900, 1300); c.stroke(); c.restore(); txt(c, '0 GÜN', 540, 1500, 96, { color: RED, alpha: q, scale: lerp(1.6, 1, easeOutBack(q)) }); }
};
SC_CAPY.s_days = 1700;
SC.s_cancel = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2A0E14'], [1, '#12060A']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40); chat(c, 200, 260, 680, 620, 'İK · Kerem', [[1, 'Teklifimizi geri\nçekiyoruz.', 0.2]], lt); c.restore();
  const sh = lt > 0.6 && lt < 1.2 ? Math.sin(T * 60) * 8 : 0;
  person(c, 540 + sh, 1150, 1.0, PP.EM, { T, expr: 'shock', arms: 'phone', sweat: 1, bob: 0 });
  const p = easeOutBack(seg(lt, 0.8, 1.1)); if (p > 0) { c.save(); c.translate(540, 1000); c.rotate(-0.12); c.scale(p, p); c.strokeStyle = RED; c.lineWidth = 12; rr(c, -260, -70, 520, 140, 14); c.stroke(); txt(c, 'İPTAL', 0, 6, 90, { color: RED }); c.restore(); }
};
SC_CAPY.s_cancel = 1740;
SC.s_final = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); c.drawImage(cached('interviewRoom', W, H, interviewRoom), 0, 0);
  person(c, 300, 900, 1.0, PP.E, { T, expr: 'smile', arms: 'down', look: [0.6, 0] }); person(c, 790, 900, 1.0, PP.HR, { T, expr: 'smile', arms: 'point', look: [-0.6, 0], seed: 2 }); c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(540, 330); c.scale(p, p); c.fillStyle = '#FFF3C4'; rr(c, -420, -80, 840, 160, 24); c.fill(); ink(c, 6); txt(c, '"Babamın bakımı için 1 yıl…"', 0, 4, 44, { font: BOLD, color: INK }); c.restore(); }
  const q = easeOutBack(seg(lt, 1.3, 1.6)); if (q > 0) { c.save(); c.translate(540, 560); c.rotate(-0.05); c.scale(q, q); pillT(c, 0, 0, 'İŞE ALINDI', GRN, 76); c.restore(); }
};
SC_CAPY.s_final = 1720;
