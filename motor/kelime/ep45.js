// ===== B45 "D-Day bulmacası" (1944). Palet: savaş dönemi, gece mavisi + sıcak lamba sarısı + haki =====
const CODE = ['UTAH', 'OMAHA', 'OVERLORD', 'MULBERRY', 'NEPTUNE'];
const CW = [{ r: 1, c: 1, dir: 'a', w: 'UTAH' }, { r: 3, c: 0, dir: 'a', w: 'OMAHA' }, { r: 0, c: 7, dir: 'd', w: 'OVERLORD' }, { r: 8, c: 2, dir: 'a', w: 'MULBERRY' }, { r: 4, c: 3, dir: 'd', w: 'NEPTUNE' }];
const gridW = (p = [1, 1, 1, 1, 1], hl = [0, 0, 0, 0, 0]) => CW.map((w, i) => ({ ...w, p: p[i], hl: hl[i] }));

// ---------- dekorlar ----------
function woodTable(c) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#3A2618'], [1, '#22160E']]); c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo(0, i * 70 + hsh(i) * 30); c.bezierCurveTo(300, i * 70 + 20, 700, i * 70 - 20, W, i * 70 + hsh(i * 3) * 30); c.stroke(); } }
function nightStreet(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0B1024'], [1, '#1A2140']]); c.fillRect(0, 0, W, H);
  // tuğla ev
  c.fillStyle = '#5A2E24'; c.fillRect(120, 300, 840, 1300); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let r = 0; r < 40; r++) { c.beginPath(); c.moveTo(120, 300 + r * 34); c.lineTo(960, 300 + r * 34); c.stroke(); for (let k = 0; k < 12; k++) { const x = 120 + k * 72 + (r % 2) * 36; c.beginPath(); c.moveTo(x, 300 + r * 34); c.lineTo(x, 334 + r * 34); c.stroke(); } }
  // kapı
  c.fillStyle = '#1E3B2E'; rr(c, 380, 700, 320, 640, [160, 160, 0, 0]); c.fill(); ink(c, 8); c.strokeStyle = '#142A20'; c.lineWidth = 6; rr(c, 420, 800, 100, 200, 8); c.stroke(); rr(c, 560, 800, 100, 200, 8); c.stroke(); rr(c, 420, 1060, 100, 220, 8); c.stroke(); rr(c, 560, 1060, 100, 220, 8); c.stroke();
  c.fillStyle = '#D9B35A'; ell(c, 650, 1040, 14, 14); c.fill(); txt(c, '12', 540, 760, 50, { font: BOLD, color: '#D9B35A' });
  // pencere ışığı
  c.fillStyle = '#F2C66B'; rr(c, 180, 760, 150, 220, 6); c.fill(); rr(c, 750, 760, 150, 220, 6); c.fill(); c.strokeStyle = '#2A1A10'; c.lineWidth = 10; [180, 750].forEach(x => { rr(c, x, 760, 150, 220, 6); c.stroke(); c.beginPath(); c.moveTo(x + 75, 760); c.lineTo(x + 75, 980); c.moveTo(x, 870); c.lineTo(x + 150, 870); c.stroke(); });
  c.fillStyle = '#3E3E46'; c.fillRect(0, 1340, W, 600); c.fillStyle = '#2C2C33'; for (let i = 0; i < 8; i++) c.fillRect(i * 150, 1340, 4, 600);
}
function mapChannel(c, T, ships = 1, arrows = 0) {
  c.fillStyle = '#20476B'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 2; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(0, i * 100); c.lineTo(W, i * 100); c.moveTo(i * 60, 0); c.lineTo(i * 60, H); c.stroke(); }
  // İngiltere (üst) ve Fransa (alt)
  c.fillStyle = '#D9C9A0'; c.beginPath(); c.moveTo(-50, 0); c.lineTo(W + 50, 0); c.lineTo(W + 50, 520); c.bezierCurveTo(900, 600, 760, 560, 620, 640); c.bezierCurveTo(480, 700, 300, 620, 160, 700); c.bezierCurveTo(60, 740, 0, 690, -50, 720); c.closePath(); c.fill(); ink(c, 6);
  c.fillStyle = '#CFBF94'; c.beginPath(); c.moveTo(-50, H); c.lineTo(W + 50, H); c.lineTo(W + 50, 1300); c.bezierCurveTo(900, 1260, 780, 1340, 640, 1300); c.bezierCurveTo(520, 1270, 420, 1190, 360, 1240); c.bezierCurveTo(260, 1320, 120, 1260, -50, 1290); c.closePath(); c.fill(); ink(c, 6);
  txt(c, 'İNGİLTERE', 540, 300, 60, { font: BOLD, color: '#6B5A3A', ls: 10 }); txt(c, 'FRANSA', 540, 1600, 60, { font: BOLD, color: '#6B5A3A', ls: 10 }); txt(c, 'NORMANDİYA', 470, 1380, 34, { font: MONO, color: '#8A6A3A' });
  // gemiler
  const n = Math.floor(40 * ships); for (let i = 0; i < n; i++) { const x = 140 + hsh(i) * 800, y = 720 + hsh(i * 3) * 140 + Math.sin(T * 2 + i) * 4; c.fillStyle = '#2A2F3A'; c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x + 18, y); c.lineTo(x + 12, y + 10); c.lineTo(x - 12, y + 10); c.closePath(); c.fill(); c.fillRect(x - 3, y - 12, 6, 12); }
  if (arrows > 0) { c.strokeStyle = '#E8473B'; c.fillStyle = '#E8473B'; c.lineWidth = 16; c.lineCap = 'round'; [[300, 880, 330, 1250], [540, 880, 520, 1230], [780, 880, 720, 1270]].forEach(([x0, y0, x1, y1], i) => { const p = clamp(arrows * 1.6 - i * 0.25); if (p <= 0) return; const xe = lerp(x0, x1, p), ye = lerp(y0, y1, p); c.beginPath(); c.moveTo(x0, y0); c.lineTo(xe, ye); c.stroke(); const a = Math.atan2(ye - y0, xe - x0); c.beginPath(); c.moveTo(xe + Math.cos(a) * 30, ye + Math.sin(a) * 30); c.lineTo(xe + Math.cos(a + 2.4) * 34, ye + Math.sin(a + 2.4) * 34); c.lineTo(xe + Math.cos(a - 2.4) * 34, ye + Math.sin(a - 2.4) * 34); c.closePath(); c.fill(); }); }
}
function study(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2B2030'], [1, '#1A131C']]); c.fillRect(0, 0, W, H);
  for (let r = 0; r < 4; r++) { c.fillStyle = '#4A3222'; c.fillRect(60, 250 + r * 230, 960, 20); for (let k = 0; k < 22; k++) { const bw = 30 + hsh(r * 50 + k) * 18, x = 70 + k * 43; c.fillStyle = ['#7A2E2E', '#2E4A6B', '#3B6E5A', '#8A6A3A', '#5A4A7A'][Math.floor(hsh(k + r * 7) * 5)]; c.fillRect(x, 250 + r * 230 - 150 - hsh(k * 3 + r) * 40, bw, 150 + hsh(k * 3 + r) * 40); } }
  c.fillStyle = '#5B3A22'; c.fillRect(-20, 1280, W + 40, 60); c.fillStyle = '#3D2616'; c.fillRect(-20, 1340, W + 40, 600);
}
function classroom(c) {
  c.fillStyle = '#C9B98F'; c.fillRect(0, 0, W, H); c.fillStyle = '#2E3B2E'; rr(c, 90, 230, 900, 480, 10); c.fill(); c.strokeStyle = '#6B4A2A'; c.lineWidth = 22; rr(c, 90, 230, 900, 480, 10); c.stroke();
  txt(c, 'Strand School · 1944', 540, 300, 40, { font: BOLD, color: 'rgba(255,255,255,0.75)' });
  c.fillStyle = '#8A6A48'; c.fillRect(-20, 1330, W + 40, 600);
}
function campBg(c, T) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#9EC1D9'], [0.55, '#E8D9B0'], [1, '#B7A56E']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { const x = 60 + i * 160, y = 760 + (i % 2) * 40; c.fillStyle = i % 2 ? '#6B7042' : '#5E6338'; c.beginPath(); c.moveTo(x - 90, y + 130); c.lineTo(x, y); c.lineTo(x + 90, y + 130); c.closePath(); c.fill(); ink(c, 5); c.fillStyle = '#2E301E'; c.beginPath(); c.moveTo(x - 18, y + 130); c.lineTo(x, y + 60); c.lineTo(x + 18, y + 130); c.fill(); }
  c.fillStyle = '#A89660'; c.fillRect(0, 900, W, 1100);
  // jeep
  const jx = 700 + Math.sin(T * 0.6) * 20; c.fillStyle = '#5E6338'; rr(c, jx - 130, 980, 260, 90, 14); c.fill(); ink(c, 6); c.fillStyle = '#1B1B1B'; ell(c, jx - 80, 1075, 34, 34); c.fill(); ell(c, jx + 80, 1075, 34, 34); c.fill(); txt(c, '★', jx, 1022, 50, { color: '#F3F1EA' });
}
function fence(c, y0 = 1100) { c.strokeStyle = '#4A3A2A'; c.lineWidth = 14; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 100 + 20, y0); c.lineTo(i * 100 + 20, y0 + 400); c.stroke(); } c.strokeStyle = '#8A8A8A'; c.lineWidth = 4; for (let r = 0; r < 4; r++) { c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + 60 + r * 90 + Math.sin(x * 0.2) * 6); c.stroke(); } }

// ---------- çekimler ----------
SC.paper = (c, lt, s, T) => {   // gazete masaya düşer, bulmacada 5 kelime parlar
  const u = U(lt, s); woodTable(c);
  c.save(); cam(c, lerp(0.9, 2.3, ease(u)), lerp(0, 180, ease(u)), lerp(0, 130, ease(u)), lerp(-0.06, 0, ease(u)));
  const drop = easeOutBack(seg(lt, 0, 0.45)); c.translate(W / 2, H / 2 - (1 - drop) * 400); c.rotate(-0.08 + 0.05 * drop); c.translate(-450, -620);
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 50; c.fillStyle = '#EDE4CE'; c.fillRect(0, 0, 900, 1240); c.shadowColor = 'transparent'; newspaper(c, 900, 1240, 'THE DAILY TELEGRAPH', { hole: 1, date: 'LONDON · 1944' });
  grid(c, 560, 600, 11, 28, gridW([1, 1, 1, 1, 1], CODE.map((_, i) => seg(lt, 0.8 + i * 0.18, 1.0 + i * 0.18))));
  c.restore(); glow(c, 700, 1100, 500, '255,197,61', 0.25 * seg(lt, 0.8, 1.6)); vignette(c, 0.5);
  // ilk karede yüz: gazeteye eğilen okurun kafası (ön plan)
  const hp = easeOut(seg(lt, 0, 0.35)); head(c, 170, 1560 + (1 - hp) * 200, 190, PK.READ, { expr: lt > 0.9 ? 'shock' : 'focus', look: [0.7, -0.6], blink: blinkAt(T, 1) }); hat(c, 170, 1560 + (1 - hp) * 200, 190, 'fedora', '#2E3440');
};
SC_CAPY.paper = 1600;
SC.door = (c, lt, s, T) => {   // ajanlar kapıyı çalıyor (bt[1] = "kapısına istihbarat")
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2, knock = lt > t2 ? Math.max(0, Math.sin((lt - t2) * 18)) : 0;
  c.save(); const [kx, ky] = lt > t2 ? shake(T, 0.6 * (1 - seg(lt, t2, t2 + 0.6))) : [0, 0]; c.translate(kx, ky); cam(c, lerp(1.0, 1.18, ease(u)), 0, 120);
  nightStreet(c);
  glow(c, 540, 780, 420, '242,198,107', 0.25 + 0.15 * Math.sin(T * 9));
  man(c, 300, 1080, 0.95, PK.AG1, { T, expr: 'determined', arms: lt > t2 ? 'point' : 'down', look: [0.6, -0.2] });
  man(c, 800, 1090, 0.9, PK.AG2, { T, expr: 'focus', arms: 'cross', look: [-0.5, -0.2], seed: 2 });
  c.restore();
  if (lt > t2) { const p = easeOutBack(seg(lt, t2, t2 + 0.25)); txt(c, 'TAK TAK!', 560, 560, 120 * p, { color: '#FFC53D', stroke: INK, sw: 18, rot: -0.08 }); }
  shaft(c, 540, -100, 540, 1400, 30, 300, '180,200,255', 0.12);
};
SC_CAPY.door = 1620;
SC.map = (c, lt, s, T) => {   // 1944: Manş, gemiler toplanıyor; "günler kaldı": takvim
  const u = U(lt, s), t2 = s.bt[1] ?? 1.3;
  c.save(); cam(c, lerp(1.25, 1.0, ease(u)), 0, lerp(-80, 40, ease(u))); mapChannel(c, T, seg(lt, 0, t2 + 0.6), seg(lt, t2 + 0.2, t2 + 1.4)); c.restore();
  const p = easeOutBack(seg(lt, 0.05, 0.4)); txt(c, '1944', 540, 470, 200 * p, { color: '#FFC53D', stroke: INK, sw: 22 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(830, 1000); c.scale(q, q); c.rotate(0.06); c.fillStyle = '#F4EEDF'; rr(c, -120, -150, 240, 300, 16); c.fill(); ink(c, 7); c.fillStyle = '#C0392B'; rr(c, -120, -150, 240, 80, [16, 16, 0, 0]); c.fill(); txt(c, 'HAZİRAN', 0, -110, 40, { color: '#fff' }); const d = Math.max(1, 6 - Math.floor((lt - t2) * 3)); txt(c, String(d), 0, 40, 150, { color: INK }); c.restore(); }
};
SC_CAPY.map = 1700;
SC.secret = (c, lt, s, T) => {   // general "şşş", ÇOK GİZLİ damgası
  const u = U(lt, s); c.fillStyle = '#1A1E2C'; c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '255,214,140', 0.3);
  c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 100);
  man(c, 540, 820, 1.25, PK.GEN, { T, expr: 'determined', arms: 'down', look: [0, 0.2] });
  c.fillStyle = '#FBFAF6'; ell(c, 548, 905, 20, 20); c.fill(); ink(c, 4); c.fillRect(540, 860, 14, 46);
  c.restore();
  const p = easeOutBack(seg(lt, 0.35, 0.6)); c.save(); c.translate(540, 1330); c.scale(p * 1.1, p * 1.1); c.rotate(-0.12); c.strokeStyle = '#D8453B'; c.lineWidth = 12; rr(c, -330, -80, 660, 160, 14); c.stroke(); txt(c, 'ÇOK GİZLİ', 0, 6, 104, { color: '#D8453B' }); c.restore();
};
SC_CAPY.secret = 1660;
SC.reader = (c, lt, s, T) => {   // trende gazete okuyan adam, bulmacayı dolduruyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4;
  c.fillStyle = '#4A3A2E'; c.fillRect(0, 0, W, H);
  // pencereden akan manzara
  c.save(); rr(c, 60, 240, 960, 520, 30); c.clip(); c.fillStyle = '#9EC1D9'; c.fillRect(60, 240, 960, 520); for (let i = 0; i < 14; i++) { const x = ((i * 180 - T * 600) % 1300 + 1300) % 1300 - 100; c.fillStyle = '#5E7A4A'; c.beginPath(); c.arc(x, 700, 90 + hsh(i) * 50, Math.PI, 0); c.fill(); c.fillStyle = '#4B3A2A'; c.fillRect(x - 6, 690, 12, 80); } c.restore(); c.strokeStyle = '#2A1E16'; c.lineWidth = 24; rr(c, 60, 240, 960, 520, 30); c.stroke();
  c.save(); cam(c, lt < t2 ? lerp(1.0, 1.1, seg(lt, 0, t2)) : lerp(1.6, 1.75, seg(lt, t2, s.d)), lt < t2 ? 0 : 120, lt < t2 ? 80 : 420);
  man(c, 540, 980, 1.0, PK.READ, { T, expr: lt > t2 ? 'shock' : 'focus', arms: 'hold', look: [0, 0.6] });
  c.save(); c.translate(540, 1300); c.rotate(-0.04); c.fillStyle = '#EDE4CE'; c.fillRect(-300, -170, 600, 400); ink(c, 5); c.translate(-300, -170); newspaper(c, 600, 400, 'DAILY TELEGRAPH');
  const p = seg(lt, t2 + 0.1, s.d); grid(c, 330, 120, 9, 26, [{ r: 2, c: 1, dir: 'a', w: 'UTAH', p, hl: p }]); c.restore();
  c.restore();
};
SC_CAPY.reader = 1660;
SC.words = (c, lt, s, T) => {   // beş kart masaya tek tek düşer (her kelime kendi cümle başında)
  const u = U(lt, s); woodTable(c); glow(c, 540, 900, 800, '255,214,140', 0.22);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 0);
  const pos = [[300, 560, -0.08], [780, 560, 0.07], [540, 900, -0.03], [300, 1240, 0.06], [780, 1240, -0.07]];
  CODE.forEach((w, i) => { const t0 = s.bt[i] ?? i * 0.7, p = seg(lt, t0 - 0.12, t0 + 0.18); if (p <= 0) return; const [x, y, r] = pos[i]; const e = easeOutBack(p); wcard(c, x, y - (1 - e) * 300, lerp(1.7, 1.05, e), w, { rot: r * e, hl: lt < t0 + 0.6 ? 1 : 0 }); if (p < 1) glow(c, x, y, 260, '255,214,140', 0.4 * (1 - p)); });
  c.restore();
  const last = s.bt[4] ?? 3; if (lt > last + 0.2) txt(c, '2 MAYIS → 1 HAZİRAN', 540, 1580, 46, { font: MONO, color: '#FFC53D', alpha: seg(lt, last + 0.2, last + 0.5) });
};
SC_CAPY.words = 1740;
SC.category = (c, lt, s, T) => {   // kartlar taçlı kategori kartına toplanır: ÇIKARMA KOD ADLARI 5/5
  const u = U(lt, s); woodTable(c); liveBg(c, T);
  const n = CODE.filter((_, i) => lt > 0.55 + i * 0.24).length;
  CODE.forEach((w, i) => { const p = ease(seg(lt, 0.2 + i * 0.24, 0.55 + i * 0.24)), x0 = 160 + i * 190, y0 = 1250; if (p < 1) wcard(c, lerp(x0, 540, p), lerp(y0, 560, p), lerp(0.78, 0.2, p), w, { rot: (i - 2) * 0.05 * (1 - p) }); });
  crownCard(c, 540, 560, easeOutBack(seg(lt, 0, 0.35)) * (1 + 0.06 * Math.max(0, Math.sin((lt - 0.55) * 30)) * (lt < 1.6 ? 1 : 0)), 'ÇIKARMA KOD ADLARI', `${n}/5`, { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  if (n === 5) { const p = easeOutBack(seg(lt, 1.5, 1.8)); man(c, 290, 1180, 0.95 * p, PK.GEN, { T, expr: 'shock', arms: 'up' }); man(c, 790, 1190, 0.92 * p, PK.AG1, { T, expr: 'shock', arms: 'up', seed: 4 }); }
};
SC_CAPY.category = 1760;
SC.dawe = (c, lt, s, T) => {   // Leonard Dawe çalışma odasında bulmaca hazırlıyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), lerp(-30, 30, u), 60); study(c);
  glow(c, 760, 1000, 500, '255,214,140', 0.4); man(c, 540, 930, 1.1, PK.DAWE, { T, expr: 'smile', arms: 'type', look: [0, 0.6] });
  c.save(); c.translate(540, 1300); c.rotate(-0.03); grid(c, -160, -40, 9, 36, [{ r: 1, c: 1, dir: 'a', w: 'KRAL' }, { r: 4, c: 2, dir: 'a', w: 'ÇAY' }], { seed: 4 }); c.restore();
  c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); c.save(); c.translate(540, 420); c.scale(p, p); pillT(c, 0, 0, 'LEONARD DAWE', '#F6ECD6', 60, INK); txt(c, 'okul müdürü · bulmaca yazarı', 0, 80, 36, { font: BOLD, color: '#F6ECD6' }); c.restore();
};
SC_CAPY.dawe = 1700;
SC.arrest = (c, lt, s, T) => {   // flaşlar, ajanlar Dawe'ı kollarından tutuyor
  const u = U(lt, s); c.fillStyle = '#0E1022'; c.fillRect(0, 0, W, H);
  c.save(); const [kx, ky] = shake(T, 0.5 * (1 - seg(lt, 0, 0.5))); c.translate(kx, ky); cam(c, lerp(1.25, 1.05, ease(u)), 0, 80);
  nightStreet(c); c.fillStyle = 'rgba(10,12,30,0.45)'; c.fillRect(0, 0, W, H);
  man(c, 540, 1000, 1.05, PK.DAWE, { T, expr: 'shock', arms: 'up', sweat: 1 });
  man(c, 240, 1030, 1.0, PK.AG1, { T, expr: 'determined', arms: 'point', look: [0.8, 0] }); man(c, 840, 1030, 1.0, PK.AG2, { T, expr: 'determined', arms: 'hips', look: [-0.8, 0], seed: 3 });
  c.restore();
  [0.15, 0.55, 0.9].forEach(t => { const q = 1 - Math.abs(lt - t) / 0.12; if (q > 0) { c.fillStyle = `rgba(255,255,255,${0.75 * q})`; c.fillRect(0, 0, W, H); } });
  shaft(c, 540, -200, 540, 1500, 40, 420, '255,240,200', 0.2);
};
SC_CAPY.arrest = 1640;
function interroRoom(c, T) { c.fillStyle = '#0B0B10'; c.fillRect(0, 0, W, H); shaft(c, 540, 150, 540, 1500, 40, 520, '255,226,150', 0.35); c.fillStyle = '#2A2016'; c.fillRect(140, 1250, 800, 40); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(540, 0); c.lineTo(540, 150); c.stroke(); c.fillStyle = '#3A3A3A'; c.beginPath(); c.moveTo(460, 190); c.lineTo(620, 190); c.lineTo(580, 140); c.lineTo(500, 140); c.closePath(); c.fill(); glow(c, 540, 200, 120, '255,226,150', 0.9); }
SC.interro = (c, lt, s, T) => {   // sorgu: ajan masaya vuruyor, yüzü kızarıyor
  const u = U(lt, s); interroRoom(c, T);
  c.save(); const hit = seg(lt, 0.3, 0.38); const [kx, ky] = shake(T, 0.8 * hit * (1 - seg(lt, 0.38, 0.8))); c.translate(kx, ky); cam(c, lerp(1.1, 1.3, ease(u)), 60, 40);
  man(c, 780, 980, 1.1, PK.AG1, { T, expr: 'determined', arms: 'point', look: [-0.8, 0], face: lt > 0.3 ? '#F2B3A8' : undefined });
  man(c, 300, 1000, 1.0, PK.DAWE, { T, expr: 'worried', arms: 'down', look: [0.8, 0], sweat: 1, seed: 2 });
  c.restore();
  bubble(c, 640, 560, 64, 'Kime çalışıyorsun?!', easeOutBack(seg(lt, 0.15, 0.4)), { tail: 0.3, bg: '#FFF3C4' });
};
SC_CAPY.interro = 1680;
SC.swear = (c, lt, s, T) => {   // Dawe elini kaldırıp yemin ediyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1; interroRoom(c, T);
  c.save(); cam(c, lerp(1.2, 1.5, ease(u)), -40, -40); man(c, 540, 960, 1.15, PK.DAWE, { T, expr: lt > t2 ? 'sad' : 'worried', arms: 'up', look: [0, -0.2], sweat: 1 }); c.restore();
  if (lt > t2) bubble(c, 540, 440, 62, 'Hiçbir şey bilmiyorum!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0 });
};
SC_CAPY.swear = 1680;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: üç şüpheli, kart arkası "?" + YORUMLARA YAZ
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  txt(c, 'KİM KOYDU?', 540, 360, 120, { color: '#FFC53D', stroke: INK, sw: 18, scale: easeOutBack(seg(lt, 0, 0.3)) });
  const sus = [[220, PK.AG2, 'CASUS?'], [540, PK.DAWE, 'DAWE?'], [860, PK.SOL, 'BAŞKASI?']];
  sus.forEach(([x, P, l], i) => { const p = easeOutBack(seg(lt, 0.25 + i * 0.2, 0.55 + i * 0.2)); if (p <= 0) return; c.save(); c.translate(x, 0); c.scale(p, p); c.translate(-x, 0); c.save(); c.filter = 'brightness(0.35)'; man(c, x, 780, 0.7, P, { T, expr: 'neutral', seed: i }); c.restore(); pillT(c, x, 1120, l, '#F6ECD6', 44, INK); c.restore(); });
  [0, 1, 2].forEach(i => { const p = easeOutBack(seg(lt, 0.9 + i * 0.12, 1.2 + i * 0.12)); if (p > 0) wcard(c, 300 + i * 240, 1330, 0.5 * p, '', { back: 1, rot: (i - 1) * 0.08 + Math.sin(T * 3 + i) * 0.03 }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1600;
SC.forty = (c, lt, s, T) => {   // takvim 1944 → 1984, yaşlı adam kameraların önünde
  const u = U(lt, s), yr = Math.round(lerp(1944, 1984, ease(seg(lt, 0, 0.9))));
  c.fillStyle = '#1E2436'; c.fillRect(0, 0, W, H); liveBg(c, T, '200,220,255', 0.12);
  txt(c, String(yr), 540, 470, 210, { color: '#FFC53D', stroke: INK, sw: 22 });
  if (lt > 0.8) { const p = easeOutBack(seg(lt, 0.8, 1.1)); c.save(); cam(c, lerp(1.0, 1.12, u), 0, 0); man(c, 540, 1050 + (1 - p) * 300, 1.05, PK.OLD, { T, expr: 'proud', arms: 'down' });
    [[160, 1300], [920, 1300]].forEach(([x, y], i) => { c.fillStyle = '#2A2A2A'; rr(c, x - 70, y - 50, 140, 100, 10); c.fill(); ink(c, 5); ell(c, x + (i ? -70 : 70), y, 30, 30); c.fillStyle = '#555'; c.fill(); ink(c, 4); if (Math.sin(T * 7 + i * 2) > 0.92) glow(c, x, y, 200, '255,255,255', 0.9); });
    c.restore(); }
};
SC_CAPY.forty = 1700;
SC.class = (c, lt, s, T) => {   // Dawe bulmacayı öğrencilere uzatıyor, eller kalkıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 60); classroom(c);
  c.save(); c.translate(540, 470); grid(c, -150, -150, 9, 34, [{ r: 2, c: 1, dir: 'a', w: '????' }, { r: 5, c: 0, dir: 'a', w: '?????' }]); c.restore();
  man(c, 180, 960, 0.95, PK.DAWE, { T, expr: 'smile', arms: 'point', look: [0.8, 0] });
  [[480, PK.KID1], [700, PK.KID2], [910, PK.BOY]].forEach(([x, P], i) => man(c, x, 1150, 0.72, P, { T, expr: lt > t2 ? 'grin' : 'focus', arms: lt > t2 + i * 0.15 ? 'up' : 'down', look: [-0.6, -0.4], seed: i + 2 }));
  c.fillStyle = '#6B4A2A'; c.fillRect(380, 1400, 640, 30); c.restore();
};
SC_CAPY.class = 1740;
SC.camp = (c, lt, s, T) => {   // okul çitinin hemen arkasında asker kampı
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), lerp(-80, 80, ease(u)), 0); campBg(c, T);
  [[200, PK.SOL], [430, PK.SOL2], [640, PK.SOL]].forEach(([x, P], i) => man(c, x + Math.sin(T + i) * 6, 1010, 0.6, P, { T, expr: i === 1 ? 'laugh' : 'smile', arms: i === 1 ? 'laugh' : 'down', look: [i === 0 ? 0.6 : -0.6, 0], seed: i }));
  fence(c, 1150); c.restore();
  const p = easeOutBack(seg(lt, 0.4, 0.7)); c.save(); c.translate(540, 420); c.scale(p, p); pillT(c, 0, 0, 'ASKER KAMPI', '#F6ECD6', 64, INK); c.restore();
};
SC_CAPY.camp = 1740;
SC.kid = (c, lt, s, T) => {   // 14 yaşında çocuk, çitten askerleri dinliyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.05, 1.25, ease(u)), 60, 60); campBg(c, T);
  [[640, PK.SOL], [860, PK.SOL2]].forEach(([x, P], i) => man(c, x, 1010, 0.62, P, { T, expr: 'smile', arms: i ? 'point' : 'down', look: [-0.6, 0], seed: i }));
  fence(c, 1150); man(c, 330, 1250, 0.95, PK.BOY, { T, expr: 'focus', arms: 'hold', look: [0.9, 0] }); c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); c.save(); c.translate(330, 520); c.scale(p, p); pillT(c, 0, 0, '14 YAŞINDA', '#FF6B4A', 60, '#fff'); c.restore();
};
SC_CAPY.kid = 1760;
SC.final = (c, lt, s, T) => {   // askerlerin balonundaki kelimeler → çocuğun bulmacasına akar; döngü
  const u = U(lt, s); woodTable(c); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.25, ease(u)), 0, 100);
  CODE.forEach((w, i) => { const p = ease(seg(lt, 0.1 + i * 0.22, 0.6 + i * 0.22)), x0 = 180 + i * 180, y0 = 360 + (i % 2) * 120; bubble(c, lerp(x0, 540, p), lerp(y0, 1000, p), 40, w, 1 - p * 0.6, { tail: 0 }); });
  c.save(); c.translate(540, 1050); grid(c, -286, -286, 11, 52, gridW(CODE.map((_, i) => seg(lt, 0.5 + i * 0.22, 0.9 + i * 0.22)), CODE.map((_, i) => seg(lt, 0.9 + i * 0.22, 1.1 + i * 0.22)))); c.restore();
  c.save(); c.translate(820 - Math.sin(T * 9) * 20, 1380); c.rotate(-0.6); c.fillStyle = '#E2B93B'; c.fillRect(-12, -150, 24, 260); ink(c, 5); c.fillStyle = INK; c.beginPath(); c.moveTo(-12, 110); c.lineTo(12, 110); c.lineTo(0, 150); c.fill(); c.restore();
  c.restore();
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1740;
