// ===== B35 "Küsuratlı rakam" (maaş pazarlığı, çapa etkisi) =====
function slider(c, x, y, w, v, o = {}) {   // 45–60 bin bandı, v: işaret (bin)
  const lo = 45, hi = 60, px = k => x + (k - lo) / (hi - lo) * w;
  c.save(); c.fillStyle = '#1F2536'; rr(c, x - 30, y - 120, w + 60, 240, 30); c.fill(); ink(c, 6);
  c.fillStyle = '#39415A'; rr(c, x, y - 14, w, 28, 14); c.fill();
  if (v != null) { c.fillStyle = o.col || '#3DDC84'; rr(c, x, y - 14, Math.max(28, px(v) - x), 28, 14); c.fill(); }
  txt(c, '45 bin', x, y + 70, 38, { font: BOLD, color: '#9AA6C8', align: 'left' }); txt(c, '60 bin', x + w, y + 70, 38, { font: BOLD, color: '#9AA6C8', align: 'right' });
  txt(c, o.title || 'BÜTÇE', x + w / 2, y - 72, 34, { font: MONO, color: '#FFC53D', ls: 4 });
  if (v != null) { c.save(); c.translate(px(v), y); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 34, 0, 6.283); c.fill(); ink(c, 6); c.restore(); pillT(c, px(v), y - 150, (Math.round(v * 2) * 500).toLocaleString('tr-TR') + ' ₺', o.col || '#3DDC84', 54); }
  c.restore();
}
function rollNum(c, x, y, size, str, p, col = '#FFC53D') {   // slot makinesi gibi dönen rakamlar
  c.save(); c.font = `${size}px ${BIG}`; const w = c.measureText(str).width; let cx = x - w / 2;
  [...str].forEach((ch, i) => { const cw = c.measureText(ch).width, q = seg(p, i * 0.08, 0.5 + i * 0.08); let s_ = ch; if (/\d/.test(ch) && q < 1) s_ = String(Math.floor(hsh(i * 13 + Math.floor(p * 40)) * 10)); txt(c, s_, cx + cw / 2, y + (q < 1 ? Math.sin(p * 60 + i) * 6 : 0), size, { color: col, stroke: INK, sw: size * 0.14 }); cx += cw; });
  c.restore();
}
SC.m_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.15, 1.3, ease(u)), 60, 80); c.drawImage(cached('iroom', W, H, interviewRoom), 0, 0);
  person(c, 230, 1020, 1.05, PP.BOSS, { T, expr: lt > 1.4 ? 'shock' : 'neutral', arms: 'hold', look: [0.8, 0] });
  person(c, 840, 1000, 1.1, PP.E, { T, expr: 'determined', arms: 'down', look: [-0.8, 0], seed: 2 });
  c.fillStyle = '#6A5038'; c.fillRect(-20, 1300, W + 40, 40); c.restore();
  const p = seg(lt, 1.0, 2.2); if (p > 0) { glow(c, 540, 560, 600, '255,197,61', 0.35); rollNum(c, 540, 560, 190, '62.500', p); }
};
SC_CAPY.m_hook = 1600;
SC.m_duo = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#E9DCC2'], [1, '#CDBB98']]); c.fillRect(0, 0, W, H);
  [160, 920].forEach(x => { c.fillStyle = '#8A6A48'; rr(c, x - 110, 420, 220, 520, 8); c.fill(); ink(c, 6); c.fillStyle = '#D9B35A'; ell(c, x + 70, 700, 14, 14); c.fill(); });
  c.fillStyle = '#fff'; c.beginPath(); c.arc(540, 330, 80, 0, 6.283); c.fill(); ink(c, 8); c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(540, 330); c.lineTo(540 + Math.cos(T * 2 - 1.57) * 55, 330 + Math.sin(T * 2 - 1.57) * 55); c.moveTo(540, 330); c.lineTo(580, 330); c.stroke();
  c.fillStyle = '#B09468'; c.fillRect(-20, 1330, W + 40, 600);
  person(c, 360, 960, 0.95, PP.E, { T, expr: 'neutral', look: [0.6, 0] }); person(c, 720, 960, 0.95, PP.B, { T, expr: 'smile', look: [-0.6, 0], seed: 3 });
  c.restore();
  ['ECE', 'BURAK'].forEach((n, i) => { const p = easeOutBack(seg(lt, 0.9 + i * 0.35, 1.25 + i * 0.35)); if (p > 0) { c.save(); c.translate(i ? 720 : 360, 700); c.scale(p, p); pillT(c, 0, 0, n, i ? '#6FA8DC' : '#E0A526', 52); c.restore(); } });
};
SC_CAPY.m_duo = 1640;
SC.m_budget = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? s.d * 0.55;
  c.fillStyle = '#0D1020'; c.fillRect(0, 0, W, H); glow(c, 540, 800, 800, '255,197,61', 0.2);
  c.save(); cam(c, lerp(1.05, 1.35, ease(u)), 0, lerp(-60, -260, ease(u)));
  c.fillStyle = '#C8A46A'; rr(c, 140, 330, 800, 420, 20); c.fill(); ink(c, 7); c.fillStyle = '#B08A50'; rr(c, 140, 300, 300, 80, 16); c.fill(); ink(c, 7);
  txt(c, 'GİZLİ', 540, 450, 70, { color: '#C0392B', rot: -0.08, alpha: seg(lt, 0.2, 0.4) }); c.strokeStyle = '#C0392B'; c.lineWidth = 8; c.globalAlpha = seg(lt, 0.2, 0.4); rr(c, 380, 395, 320, 110, 10); c.stroke(); c.globalAlpha = 1;
  const v = lerp(45, 60, ease(seg(lt, 0.4, 1.4)));
  slider(c, 230, 640, 620, null); c.fillStyle = '#FFC53D'; c.globalAlpha = 0.9; rr(c, 230, 626, 620 * (v - 45) / 15, 28, 14); c.fill(); c.globalAlpha = 1;
  c.restore();
  [[300, PP.E], [780, PP.B]].forEach(([x, P], i) => { const p = easeOutBack(seg(lt, t2 + i * 0.12, t2 + 0.4 + i * 0.12)); if (p <= 0) return; head(c, x, 1300, 110 * p, P, { expr: 'worried', blink: blinkAt(T, i), look: [0, -0.6] }); txt(c, '?', x + 80, 1130 - Math.sin(T * 4 + i) * 10, 130 * p, { color: '#FFC53D', stroke: INK, sw: 14 }); });
};
SC_CAPY.m_budget = 1640;
function askScene(c, lt, s, T, P, q, a, aExpr, aTxt) {
  const u = U(lt, s), t2 = s.bt[1] ?? 99;
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 60); c.drawImage(cached('iroom', W, H, interviewRoom), 0, 0);
  person(c, 230, 1020, 1.05, PP.BOSS, { T, expr: 'neutral', arms: 'hold', look: [0.8, 0] });
  person(c, 840, 1000, 1.1, P, { T, expr: lt > t2 ? aExpr : 'neutral', arms: 'down', look: [-0.8, 0], seed: 2 });
  c.restore();
  bubble(c, 400, 430, 62, q, easeOutBack(seg(lt, 0.2, 0.5)) * (lt > t2 - 0.1 && a ? 1 - seg(lt, t2 - 0.1, t2 + 0.1) : 1), { tail: -0.3 });
  if (a) bubble(c, 640, 560, 66, aTxt, easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0.25, bg: '#FFF3C4' });
}
SC.m_askB = (c, lt, s, T) => askScene(c, lt, s, T, PP.B, 'Maaş beklentiniz?', 1, 'smile', 'Ne verirseniz olur :)');
SC_CAPY.m_askB = 1620;
SC.m_praise = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#FFE6EE'], [1, '#F7B7CB']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 700, '255,255,255', 0.5);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  person(c, 540, 700, 1.15, PP.B, { T, expr: 'proud', arms: 'down', look: [0, 0] });
  c.strokeStyle = '#FFD84D'; c.lineWidth = 14; ell(c, 540, 560, 120, 26); c.stroke(); glow(c, 540, 560, 240, '255,216,77', 0.5);
  c.restore();
  // İK notu
  c.save(); c.translate(540, 1420); c.rotate(-0.04); c.fillStyle = '#FFFBEA'; rr(c, -330, -150, 660, 300, 16); c.fill(); ink(c, 6); c.strokeStyle = '#B8D4F0'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-300, -80 + i * 60); c.lineTo(300, -80 + i * 60); c.stroke(); }
  const full = 'Çok mütevazı :)', n = Math.floor(seg(lt, 0.3, 1.3) * full.length); txt(c, full.slice(0, n), -280, -40, 60, { font: BOLD, color: '#2C3E72', align: 'left' }); if (n === full.length) heart(c, 250, 40, 40); c.restore();
  for (let i = 0; i < 8; i++) { const p = ((lt * 0.7 + hsh(i)) % 1); heart(c, 120 + hsh(i * 3) * 840, 1100 - p * 800, 18 + hsh(i) * 20, '#FF6B8A'); }
};
SC_CAPY.m_praise = 1080;
SC.m_askE = (c, lt, s, T) => {
  askScene(c, lt, s, T, PP.E, 'Peki siz?', 0);
  const t1 = 0.55, p = easeOutBack(seg(lt, t1, t1 + 0.3)); if (p > 0) { c.save(); c.translate(640, 560); c.scale(p, p); c.fillStyle = '#FFC53D'; rr(c, -230, -90, 460, 180, 90); c.fill(); ink(c, 7); txt(c, '62.500', 0, 8, 100, { color: INK }); c.restore(); }
  const sil = seg(lt, t1 + 0.6, t1 + 0.8); if (sil > 0) { txt(c, '. . .', 230, 760, 90, { color: '#fff', alpha: sil, stroke: INK, sw: 10 }); }
};
SC_CAPY.m_askE = 1620;
SC.m_friend = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 330, 940, 1.05, PP.F3, { T, expr: 'worried', arms: 'up', seed: 1, tilt: Math.sin(T * 8) * 0.05 });
  person(c, 760, 960, 1.0, PP.E, { T, expr: 'neutral', arms: 'down', look: [-0.7, 0] });
  c.restore();
  bubble(c, 420, 420, 64, 'Kendini kaçırttın!', easeOutBack(seg(lt, 0.3, 0.6)), { tail: -0.2 });
};
SC_CAPY.m_friend = 1720;
SC.m_research = (c, lt, s, T) => {
  const u = U(lt, s), night = Math.min(2, Math.floor(u * 3));
  c.save(); cam(c, lerp(1.12, 1.02, ease(u)), 0, -40);
  c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 540, 930, 1.2, PP.E, { T, expr: 'focus', arms: 'type', look: [0, 0.6] });
  c.fillStyle = '#C3C7D1'; rr(c, 280, 1050, 520, 300, 20); c.fill(); ink(c, 7); glow(c, 540, 1000, 520, '120,190,255', 0.3);
  c.restore();
  const nums = ['58.000', '61.000', '64.000', '63.000', '66.000', '60.500'];
  nums.forEach((nm, i) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.22, 0.5 + i * 0.22)); if (p <= 0) return; const x = 170 + (i % 3) * 370, y = 330 + Math.floor(i / 3) * 190 + Math.sin(T * 2 + i) * 8; c.save(); c.translate(x, y); c.scale(p, p); c.rotate((hsh(i) - 0.5) * 0.15); c.fillStyle = '#fff'; rr(c, -160, -70, 320, 140, 14); c.fill(); ink(c, 5); txt(c, 'İLAN ' + (i + 1), -130, -36, 24, { font: MONO, color: '#777', align: 'left' }); txt(c, nm + ' ₺', 0, 20, 52, { color: '#2C3E72' }); c.restore(); });
  c.save(); c.translate(150, 160); c.fillStyle = '#0F1230'; rr(c, -110, -44, 220, 88, 44); c.fill(); txt(c, `GECE ${night + 1}`, 0, 4, 46, { color: '#FFC53D' }); c.restore();
};
SC_CAPY.m_research = 1620;
SC.m_offerB = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2A2F45'], [1, '#161A28']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)));
  // iki telefon bildirimi
  [0, 1].forEach(i => { const p = easeOutBack(seg(lt, 0.15 + i * 0.2, 0.45 + i * 0.2)); if (p <= 0) return; c.save(); c.translate(540, 330 + i * 190); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -400, -75, 800, 150, 30); c.fill(); ink(c, 5); c.fillStyle = '#2E7CF6'; rr(c, -370, -45, 90, 90, 20); c.fill(); txt(c, '@', -325, 2, 54, { color: '#fff' }); txt(c, 'İş teklifi · ' + (i ? 'Ece' : 'Burak'), -250, -18, 36, { font: BOLD, color: INK, align: 'left' }); txt(c, 'Yeni mesaj', -250, 28, 28, { font: BOLD, color: '#777', align: 'left' }); c.restore(); });
  const sp = seg(lt, t2, t2 + 0.6); if (sp > 0) { c.globalAlpha = clamp(sp * 3); slider(c, 230, 1000, 620, 45, { col: '#FF3B5C', title: 'BURAK\'A TEKLİF' }); c.globalAlpha = 1; }
  c.restore();
  if (lt > t2) head(c, 540, 1500, 150, PP.B, { expr: 'shock', blink: 0, look: [0, -0.3] });
};
SC_CAPY.m_offerB = 1760;
SC.m_offerE = (c, lt, s, T) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1D4536'], [1, '#10261E']]); c.fillRect(0, 0, W, H); glow(c, 540, 1000, 700, '61,220,132', 0.25);
  const v = lerp(45, 58, easeOut(seg(lt, 0.15, 0.9)));
  slider(c, 230, 1000, 620, v, { col: '#3DDC84', title: 'ECE\'YE TEKLİF' });
  head(c, 540, 1500, 150, PP.E, { expr: lt > 0.8 ? 'smile' : 'neutral', blink: blinkAt(T), look: [0, -0.3] });
};
SC_CAPY.m_offerE = 1760;
SC.m_anchor = (c, lt, s, T) => {
  const u = U(lt, s), drop = easeOut(seg(lt, 0.2, 0.75)), ay = lerp(-500, 820, drop), hit = lt > 0.75 ? 1 - seg(lt, 0.75, 1.2) : 0;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0E2A47'], [1, '#081626']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(0, Math.sin(lt * 50) * 14 * hit); cam(c, lerp(1.0, 1.06, ease(u)));
  c.fillStyle = '#4B3828'; c.fillRect(-20, 1120, W + 40, 900); c.fillStyle = '#6A5038'; c.fillRect(-20, 1100, W + 40, 40);
  // zincir
  c.strokeStyle = '#9AA0AA'; c.lineWidth = 10; for (let y = -40; y < ay - 260; y += 50) { ell(c, 540, y, 16, 26); c.stroke(); }
  // çapa
  c.save(); c.translate(540, ay); c.fillStyle = '#5B6478'; c.strokeStyle = INK; c.lineWidth = 8;
  c.beginPath(); c.arc(0, -230, 40, 0, 6.283); c.stroke(); rr(c, -22, -190, 44, 360, 10); c.fill(); c.stroke(); rr(c, -120, -150, 240, 36, 14); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-200, 60); c.quadraticCurveTo(-170, 230, 0, 250); c.quadraticCurveTo(170, 230, 200, 60); c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 26; c.strokeStyle = '#5B6478'; c.stroke();
  c.fillStyle = '#FFC53D'; rr(c, -150, -60, 300, 100, 20); c.fill(); ink(c, 6); txt(c, '62.500', 0, -8, 64, { color: INK });
  c.restore();
  if (hit > 0) { for (let i = 0; i < 12; i++) { const a = Math.PI + i / 11 * Math.PI, r = (1 - hit) * 300; c.fillStyle = `rgba(220,200,170,${hit})`; c.beginPath(); c.arc(540 + Math.cos(a) * r, 1080 + Math.sin(a) * r * 0.4, 20 * hit + 6, 0, 6.283); c.fill(); } }
  // teklif oku çapaya doğru çekiliyor
  const ap = ease(seg(lt, 1.2, 2.2)); if (ap > 0) { const x = lerp(140, 380, ap); pillT(c, x, 1300, Math.round(lerp(45, 58, ap)) + ' bin', '#3DDC84', 50); c.strokeStyle = '#fff'; c.lineWidth = 8; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(x + 120, 1300); c.lineTo(500, 1120); c.stroke(); c.setLineDash([]); }
  c.restore();
};
SC_CAPY.m_anchor = 1640;
SC.m_final = (c, lt, s, T) => {
  const u = U(lt, s);
  [[0, PP.B, '45.000 ₺', '#5A2330', 4], [1, PP.E, '58.000 ₺', '#1D4536', 13]].forEach(([i, P, v, bg, n]) => {
    c.save(); c.beginPath(); c.rect(i * W / 2, 0, W / 2, H); c.clip(); c.fillStyle = bg; c.fillRect(i * W / 2, 0, W / 2, H);
    const cx = i * W / 2 + W / 4; head(c, cx, 420, 120, P, { expr: i ? 'smile' : 'sad', blink: blinkAt(T, i), look: [i ? -0.4 : 0.4, 0.4] });
    txt(c, v, cx, 640, 64, { color: '#fff', stroke: INK, sw: 10 });
    const k = Math.floor(lerp(0, n, ease(seg(lt, 0.3, s.d * 0.8)))); for (let j = 0; j < k; j++) { const y = 1300 - j * 34; c.fillStyle = '#F2C14E'; ell(c, cx + (hsh(j + i * 9) - 0.5) * 20, y, 110, 26); c.fill(); ink(c, 5); }
    c.fillStyle = '#C0903A'; ell(c, cx, 1330, 120, 30); c.fill(); c.restore();
  });
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 4, 0, 8, H);
  const p = easeOutBack(seg(lt, s.bt[0] + 1.6, s.bt[0] + 2.0)); if (p > 0) { c.save(); c.translate(540, 900); c.scale(p, p); pillT(c, 0, 0, 'AYDA +13.000 ₺', '#FFC53D', 72); c.restore(); }
};
SC_CAPY.m_final = 1600;
