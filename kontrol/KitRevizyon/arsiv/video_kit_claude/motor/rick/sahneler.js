// ===== B34 "Kelimesi kelimesine" sahneleri. SC[id](c, lt, s, T): lt çekim içi saniye, s = {d, bt:[cümle başlangıçları]} =====
const SC = {}, SC_CAPY = {};
function cam(c, z, x = 0, y = 0, rot = 0) { c.translate(W / 2, H / 2); c.scale(z, z); if (rot) c.rotate(rot); c.translate(-W / 2 - x, -H / 2 - y); }
const U = (lt, s) => clamp(lt / s.d);
SC._missing = (c, lt, s) => { c.fillStyle = '#333'; c.fillRect(0, 0, W, H); txt(c, s.id, W / 2, H / 2, 80); };

// ---------- ortak dekorlar ----------
function nightRoom(c) {   // Deniz'in odası, gece
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1B2350'], [0.6, '#2A2F63'], [1, '#191C3A']]); c.fillRect(0, 0, W, H);
  // pencere
  c.save(); rr(c, 120, 260, 560, 720, 18); c.clip(); c.fillStyle = lin(c, 0, 260, 0, 980, [[0, '#0E1235'], [1, '#3A2F72']]); c.fillRect(120, 260, 560, 720);
  c.fillStyle = '#F6F1D9'; c.beginPath(); c.arc(560, 380, 54, 0, 6.283); c.fill(); glow(c, 560, 380, 220, '246,241,217', 0.35);
  for (let i = 0; i < 9; i++) { const bx = 110 + i * 66, bh = 160 + hsh(i) * 260; c.fillStyle = '#151838'; c.fillRect(bx, 980 - bh, 60, bh); for (let j = 0; j < 12; j++) if (hsh(i * 31 + j) > 0.55) { c.fillStyle = 'rgba(255,214,120,0.85)'; c.fillRect(bx + 8 + (j % 3) * 17, 990 - bh + 14 + Math.floor(j / 3) * 34, 9, 14); } }
  c.restore(); c.strokeStyle = '#11132B'; c.lineWidth = 22; rr(c, 120, 260, 560, 720, 18); c.stroke(); c.beginPath(); c.moveTo(400, 260); c.lineTo(400, 980); c.moveTo(120, 620); c.lineTo(680, 620); c.lineWidth = 14; c.stroke();
  // raf + bitki
  c.fillStyle = '#141633'; c.fillRect(760, 520, 260, 18); [[790, '#D8453B', 120], [830, '#E2B93B', 140], [868, '#3BA272', 110], [905, '#5B7BD5', 130]].forEach(([x, col, h]) => { c.fillStyle = col; c.fillRect(x, 520 - h, 32, h); c.strokeStyle = '#0B0C1E'; c.lineWidth = 4; c.strokeRect(x, 520 - h, 32, h); });
  // masa
  c.fillStyle = '#5B3A2A'; c.fillRect(-20, 1330, W + 40, 40); c.fillStyle = '#3D261B'; c.fillRect(-20, 1370, W + 40, 600);
}
function deskLamp(c, x, y, on = 1) { c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y - 220); c.lineTo(x - 60, y - 330); c.stroke(); c.fillStyle = '#E2B93B'; c.beginPath(); c.moveTo(x - 140, y - 300); c.lineTo(x - 20, y - 380); c.lineTo(x + 10, y - 300); c.closePath(); c.fill(); ink(c, 6); if (on) { shaft(c, x - 60, y - 310, x - 60, y + 40, 60, 260, '255,205,120', 0.22); glow(c, x - 60, y - 300, 260, '255,200,110', 0.45); } c.fillStyle = INK; ell(c, x, y + 6, 70, 18); c.fill(); }
function ilanScreen(c, w, h, lt, sel = 0, kwHL = 0) {   // ilan (sol) | CV (sağ)
  c.fillStyle = '#EEF1F7'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#2C3E72'; c.fillRect(0, 0, w, 34); txt(c, 'İLAN', w * 0.25, 18, 18, { color: '#fff' }); txt(c, 'CV', w * 0.75, 18, 18, { color: '#fff' });
  c.fillStyle = '#C9CEDA'; c.fillRect(w / 2 - 1, 34, 2, h);
  const kw = ['Excel', 'Raporlama', 'Müşteri ilişkileri'];
  for (let i = 0; i < 7; i++) { const y = 60 + i * 32; if (i % 2 === 1) { const k = kw[(i - 1) / 2 % 3]; c.font = `17px ${BOLD}`; const ww = c.measureText(k).width; if (kwHL > 0) { c.fillStyle = `rgba(255,197,61,${kwHL})`; rr(c, 14, y - 12, ww + 12, 24, 5); c.fill(); } txt(c, k, 20, y, 17, { font: BOLD, align: 'left', color: '#222' }); c.fillStyle = '#B5BBC8'; rr(c, 30 + ww, y - 5, w / 2 - 60 - ww, 10, 5); c.fill(); }
    else { c.fillStyle = '#B5BBC8'; rr(c, 20, y - 5, w / 2 - 40 - hsh(i) * 60, 10, 5); c.fill(); } }
  if (sel > 0) { c.fillStyle = 'rgba(60,130,255,0.35)'; c.fillRect(12, 44, (w / 2 - 24), 230 * sel); }
}

// ---------- 1. KANCA: ilanı kopyalıyor ----------
SC.hook = (c, lt, s, T) => {
  const sub = lt < 1.55 ? 0 : 1;
  if (!sub) {   // ekran yakın plan
    c.save(); cam(c, lerp(1.0, 1.12, ease(seg(lt, 0, 1.55))), 0, 0, -0.03);
    c.fillStyle = '#0E1022'; c.fillRect(0, 0, W, H);
    glow(c, W / 2, H / 2, 900, '90,140,255', 0.35);
    c.save(); c.translate(70, 520); c.fillStyle = '#23252D'; rr(c, -20, -20, 980, 760, 30); c.fill();
    c.save(); rr(c, 0, 0, 940, 720, 12); c.clip(); c.scale(940 / 480, 720 / 296 * 0.82); ilanScreen(c, 480, 360, lt, easeOut(seg(lt, 0.05, 0.55)), 0); c.restore();
    // kopyalanan satırlar sağa uçuyor
    for (let i = 0; i < 6; i++) { const p = ease(seg(lt, 0.7 + i * 0.09, 1.2 + i * 0.09)); if (p <= 0) continue; const x0 = 60, y0 = 140 + i * 78, x1 = 520, y1 = 150 + i * 78, x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 120; c.fillStyle = p < 1 ? 'rgba(60,130,255,0.9)' : '#3A3F52'; rr(c, x, y - 9, 380 - hsh(i) * 120, 18, 9); c.fill(); }
    c.restore();
    // tuş kapakları
    [['CTRL', 0.35, 240], ['C', 0.5, 470], ['V', 1.0, 690]].forEach(([k, t0, x]) => { const p = easeOutBack(seg(lt, t0, t0 + 0.25)), out = seg(lt, t0 + 0.55, t0 + 0.7); if (p <= 0 || out >= 1) return; c.save(); c.translate(x, 1360 + (1 - p) * 80); c.scale(p * (1 - out), p * (1 - out)); c.fillStyle = '#F4F4F6'; rr(c, -95, -85, 190, 170, 26); c.fill(); c.fillStyle = '#C9CBD3'; rr(c, -95, 50, 190, 35, 14); c.fill(); ink(c, 7); rr(c, -95, -85, 190, 170, 26); ink(c, 7); txt(c, k, 0, -10, k.length > 1 ? 54 : 90, { color: INK }); c.restore(); });
    c.restore();
  } else {      // Deniz, gece, ekran ışığı
    const l2 = lt - 1.55;
    c.save(); cam(c, lerp(1.18, 1.08, ease(seg(l2, 0, 2))), -40, -60);
    c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0);
    deskLamp(c, 940, 1335, 1);
    person(c, 540, 930, 1.25, PP.D, { T, expr: 'determined', arms: 'type', look: [0, 0.6] });
    // laptop arkası
    c.fillStyle = '#C3C7D1'; rr(c, 280, 1050, 520, 300, 20); c.fill(); ink(c, 7); c.fillStyle = '#A8ADB9'; c.beginPath(); c.arc(540, 1200, 34, 0, 6.283); c.fill();
    glow(c, 540, 1000, 520, '120,190,255', 0.3);
    c.restore();
    motes(c, T, 30, '200,220,255', 0.35);
  }
};
SC_CAPY.hook = 1640;

// ---------- 2. KULE: tek kadro ----------
function towerWorld(c) {   // 1080 x 2900
  c.fillStyle = lin(c, 0, 0, 0, 2900, [[0, '#3B2A6E'], [0.35, '#B24A79'], [0.62, '#FF8A5B'], [0.8, '#FFC27A'], [1, '#FFD9A0']]); c.fillRect(0, 0, W, 2900);
  glow(c, 820, 2050, 520, '255,240,190', 0.75);
  c.fillStyle = 'rgba(255,255,255,0.18)'; [[180, 600, 220], [800, 900, 180], [300, 1500, 260]].forEach(([x, y, w]) => { ell(c, x, y, w, 40); c.fill(); ell(c, x + w * 0.4, y - 30, w * 0.5, 45); c.fill(); });
  for (let L = 0; L < 2; L++) for (let i = 0; i < 12; i++) { const bx = i * 100 - 40 + L * 50, bh = (L ? 500 : 800) + hsh(i + L * 20) * (L ? 300 : 500); c.fillStyle = L ? '#7A3D6E' : '#93507A'; if (!L) c.fillStyle = '#A55A7E'; c.fillRect(bx, 2900 - bh, 92, bh); }
  // ana kule
  const x0 = 330, x1 = 750, top = 380;
  c.fillStyle = lin(c, x0, 0, x1, 0, [[0, '#2B3A6E'], [0.55, '#3E5596'], [1, '#22305C']]); c.beginPath(); c.moveTo(x0, 2900); c.lineTo(x0 + 30, top); c.lineTo(x1 - 30, top); c.lineTo(x1, 2900); c.closePath(); c.fill(); ink(c, 8);
  for (let y = top + 60; y < 2860; y += 54) for (let x = x0 + 50; x < x1 - 40; x += 46) { const on = hsh(x * 0.37 + y * 0.11) > 0.45; c.fillStyle = on ? 'rgba(255,214,140,0.9)' : 'rgba(140,170,230,0.35)'; c.fillRect(x, y, 28, 34); }
  c.fillStyle = '#1E2A52'; c.fillRect(x0 + 10, top - 60, x1 - x0 - 20, 70); ink(c, 6); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(540, top - 60); c.lineTo(540, top - 240); c.stroke(); c.fillStyle = '#FF3B3B'; c.beginPath(); c.arc(540, top - 246, 14, 0, 6.283); c.fill();
  // zemin
  c.fillStyle = '#4A2C4F'; c.fillRect(0, 2760, W, 140);
}
SC.tower = (c, lt, s, T) => {
  const u = ease(seg(lt, 0.1, s.d * 0.8)), oy = lerp(-980, 0, u);   // aşağıdan yukarı tilt
  c.save(); c.translate(0, oy); c.drawImage(cached('tower', W, 2900, towerWorld), 0, 0);
  // pankart
  const bp = easeOutBack(seg(lt, (s.bt[0] || 0) + 0.6, (s.bt[0] || 0) + 1.0)); if (bp > 0) { c.save(); c.translate(540, 470); c.scale(bp, bp); c.rotate(Math.sin(T * 2) * 0.02); c.fillStyle = '#FFC53D'; rr(c, -230, -70, 460, 140, 18); c.fill(); ink(c, 8); txt(c, '1 KADRO', 0, 6, 92, { color: INK }); c.restore(); glow(c, 540, 470, 380, '255,200,80', 0.4 * bp); }
  // iki küçük karakter
  person(c, 400, 2560, 0.55, PP.D, { T, expr: 'neutral', look: [0.3, -1] }); person(c, 680, 2560, 0.55, PP.K, { T, expr: 'smug', look: [-0.3, -1], seed: 2 });
  c.restore();
  motes(c, T, 25, '255,220,170', 0.5);
};
SC_CAPY.tower = 1180;

// ---------- 3. KAAN: üç gün ----------
SC.kaan = (c, lt, s, T) => {
  const u = U(lt, s), day = Math.min(2, Math.floor(u * 3)), ph = (u * 3) % 1, sky = Math.sin(ph * Math.PI);
  c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 30, 0);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1F6F78'], [1, '#164E57']]); c.fillRect(0, 0, W, H);
  // pencere: gün/gece döngüsü
  c.save(); rr(c, 560, 260, 420, 560, 16); c.clip(); c.fillStyle = `rgb(${lerp(20, 120, sky)},${lerp(24, 190, sky)},${lerp(60, 255, sky)})`; c.fillRect(560, 260, 420, 560);
  const ang = ph * Math.PI; c.fillStyle = sky > 0.2 ? '#FFE27A' : '#F2F0E0'; c.beginPath(); c.arc(770 - Math.cos(ang) * 200, 760 - Math.sin(ang) * 420, 44, 0, 6.283); c.fill();
  c.restore(); c.strokeStyle = '#0F3439'; c.lineWidth = 18; rr(c, 560, 260, 420, 560, 16); c.stroke();
  glow(c, 770, 540, 600, '255,230,170', 0.25 * sky);
  // GÜN etiketi
  c.save(); c.translate(770, 900); c.fillStyle = '#0F3439'; rr(c, -130, -46, 260, 92, 46); c.fill(); txt(c, `GÜN ${day + 1}`, 0, 4, 54, { color: '#FFC53D', scale: 1 + 0.2 * (1 - seg(ph, 0, 0.15)) }); c.restore();
  // monitör + CV
  c.fillStyle = '#1A1C22'; rr(c, 60, 820, 560, 420, 22); c.fill(); ink(c, 7);
  c.save(); rr(c, 80, 840, 520, 380, 10); c.clip(); c.fillStyle = '#E9ECF3'; c.fillRect(80, 840, 520, 380); c.translate(205, 848); cvFancy(c, 270, 382, clamp(u * 1.1), 0, T); c.restore();
  c.fillStyle = '#1A1C22'; c.fillRect(320, 1240, 40, 90); rr(c, 240, 1320, 200, 24, 10); c.fill();
  person(c, 800, 1060, 1.05, PP.K, { T, expr: day === 2 ? 'smug' : 'focus', arms: 'type', look: [-0.8, 0.3], sweat: day === 1 ? 1 : 0 });
  c.fillStyle = '#6E4A35'; c.fillRect(-20, 1330, W + 40, 30); c.fillStyle = '#4C3326'; c.fillRect(-20, 1360, W + 40, 600);
  for (let i = 0; i <= day; i++) { const x = 500 + i * 70, p = easeOutBack(seg(u * 3, i, i + 0.15)); c.save(); c.translate(x, 1330); c.scale(p, p); c.fillStyle = '#F3F1EA'; rr(c, -26, -70, 52, 70, 8); c.fill(); ink(c, 5); c.fillStyle = '#7A4B2A'; c.fillRect(-20, -64, 40, 10); c.restore(); }
  c.restore();
};
SC_CAPY.kaan = 1560;

// ---------- 4. SÜSLÜ CV ----------
SC.fancy = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#2A1E4A'], [1, '#4A2560']]); c.fillRect(0, 0, W, H);
  glow(c, 540, 860, 800, '255,150,200', 0.3); motes(c, T, 40, '255,210,240', 0.55);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0, lerp(-0.05, -0.02, u));
  const w = 760, h = w * 1.414, x = (W - w) / 2, y = 200;
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 60; c.shadowOffsetY = 20; c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.shadowColor = 'transparent';
  c.save(); c.translate(x, y); cvFancy(c, w, h, clamp(seg(lt, 0.05, s.d * 0.85)), 0, T); c.restore();
  // parıltılar
  for (let i = 0; i < 6; i++) { const p = seg(lt, 0.3 + i * 0.25, 0.8 + i * 0.25); if (p <= 0 || p >= 1) continue; const sx = x + hsh(i) * w, sy = y + hsh(i * 3) * h, r = 40 * Math.sin(p * Math.PI); c.save(); c.translate(sx, sy); c.rotate(p); c.fillStyle = '#FFF6C9'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr_ = k % 2 ? r * 0.25 : r; c.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } c.fill(); c.restore(); }
  c.restore();
  person(c, 900, 1600, 0.9, PP.K, { T, expr: 'proud', arms: 'hips', look: [-0.6, -0.4] });
};
SC_CAPY.fancy = 1330;

// ---------- 5. DÜZ CV ----------
SC.plain = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#5D6470'], [1, '#3C424C']]); c.fillRect(0, 0, W, H);
  shaft(c, 540, -100, 540, 1500, 120, 420, '230,235,245', 0.16);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, 0, 0.02);
  const w = 720, h = w * 1.414, x = (W - w) / 2, y = 230;
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 50; c.shadowOffsetY = 18; c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.shadowColor = 'transparent';
  c.save(); c.translate(x, y); cvPlain(c, w, h, clamp(seg(lt, 0, 0.9))); c.restore();
  c.restore();
  // "SÜS YOK" damgası
  const sp = seg(lt, (s.bt[0] || 0) + 1.0, (s.bt[0] || 0) + 1.25); if (sp > 0) { c.save(); c.translate(780, 380); c.rotate(0.18); const k = lerp(2, 1, easeOut(sp)); c.scale(k, k); c.globalAlpha = sp; c.strokeStyle = '#555'; c.lineWidth = 9; rr(c, -150, -55, 300, 110, 14); c.stroke(); txt(c, 'SÜS YOK', 0, 4, 54, { color: '#555' }); c.restore(); }
  person(c, 170, 1600, 0.9, PP.D, { T, expr: 'neutral', arms: 'down', look: [0.6, -0.4] });
};
SC_CAPY.plain = 1330;

// ---------- 6. ARKADAŞLAR GÜLÜYOR ----------
function cafe(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#7A3B2B'], [1, '#5A2A1F']]); c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 6, 1200);
  [[220, 0.8], [540, 1], [860, 0.8]].forEach(([x, k]) => { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 300); c.stroke(); c.fillStyle = '#E2B93B'; c.beginPath(); c.moveTo(x - 70, 360); c.quadraticCurveTo(x, 260, x + 70, 360); c.closePath(); c.fill(); ink(c, 5); glow(c, x, 380, 420 * k, '255,190,100', 0.45); });
  c.fillStyle = '#3A1D14'; c.fillRect(0, 1380, W, 600); c.fillStyle = '#8A5A3A'; rr(c, 60, 1340, 960, 60, 20); c.fill(); ink(c, 6);
}
SC.friends = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[0] + 0.85;
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40);
  c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  const laugh = lt > 0.15, sh = laugh ? Math.sin(T * 22) * 6 : 0;
  person(c, 230, 960 + sh, 0.95, PP.F1, { T, expr: laugh ? 'laugh' : 'smile', arms: 'laugh', tilt: -0.08 + sh * 0.01, seed: 1 });
  person(c, 540, 900 - sh, 1.0, PP.F2, { T, expr: laugh ? 'laugh' : 'smile', arms: 'hold', tilt: 0.05, seed: 2 });
  person(c, 850, 960 + sh, 0.95, PP.F3, { T, expr: laugh ? 'laugh' : 'smile', arms: 'point', tilt: 0.08, seed: 3 });
  // F2'nin elindeki CV → market fişi
  const rp = seg(lt, t2 + 0.2, t2 + 0.9);
  c.save(); c.translate(540, 1150); c.rotate(-0.06); c.fillStyle = '#fff'; const rh = lerp(240, 620, ease(rp)); c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.lineTo(90, rh); for (let i = 0; i < 9; i++) c.lineTo(90 - (i + 0.5) * 20, rh + (i % 2 ? 0 : 14)); c.lineTo(-90, rh); c.closePath(); c.fill(); ink(c, 5);
  if (rp <= 0) { c.fillStyle = INK; c.fillRect(-60, 20, 120, 10); for (let i = 0; i < 8; i++) { c.fillStyle = '#AAA'; c.fillRect(-70, 50 + i * 22, 140 - hsh(i) * 60, 8); } }
  else { txt(c, 'MARKET', 0, 34, 30, { color: INK }); for (let i = 0; i < Math.floor(rh / 34) - 2; i++) { txt(c, ['Ekmek', 'Süt', 'Yumurta', 'Excel', 'Peynir', 'Çay', 'Simit', 'CRM', 'Su', 'Elma', 'Dosya', 'Kalem', 'Zeytin', 'Makarna', 'Pilav', 'Un', 'Tuz', 'Şeker'][i % 18], -74, 74 + i * 32, 20, { font: MONO, color: '#333', align: 'left' }); txt(c, (hsh(i) * 90 + 5).toFixed(2), 74, 74 + i * 32, 20, { font: MONO, color: '#333', align: 'right' }); } }
  c.restore();
  c.restore();
  bubble(c, 540, 330, 66, 'Bu CV mi, market fişi mi?', easeOutBack(seg(lt, t2 - 0.6, t2 - 0.25)), { tail: 0.05 });
  if (laugh) for (let i = 0; i < 5; i++) { const p = ((lt * 0.9 + i * 0.2) % 1); txt(c, i % 2 ? 'HA' : 'HAHA', 100 + hsh(i) * 880, 760 - p * 260, 44, { alpha: Math.sin(p * Math.PI) * 0.9, color: '#FFE9A8', rot: (hsh(i * 3) - 0.5) * 0.5, stroke: INK, sw: 8 }); }
};
SC_CAPY.friends = 1720;

// ---------- 7. TELEFON: kalpler ----------
SC.phone = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#FF8FA3'], [1, '#C2456B']]); c.fillRect(0, 0, W, H); glow(c, 540, 900, 900, '255,255,255', 0.25);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0, 0.04 * Math.sin(lt));
  c.fillStyle = '#111'; rr(c, 230, 220, 620, 1260, 80); c.fill(); ink(c, 8);
  c.save(); rr(c, 255, 245, 570, 1210, 60); c.clip(); c.fillStyle = '#ECE5DD'; c.fillRect(255, 245, 570, 1210);
  c.fillStyle = '#128C7E'; c.fillRect(255, 245, 570, 150); txt(c, 'Mezunlar 2026', 540, 330, 40, { color: '#fff' });
  c.fillStyle = '#fff'; rr(c, 290, 440, 470, 560, 24); c.fill(); txt(c, 'Kaan', 320, 480, 28, { font: BOLD, color: '#2C3E72', align: 'left' }); cvThumb(c, 525, 740, 300, 'K', { T });
  txt(c, 'Yeni CV hazır!', 320, 960, 30, { font: BOLD, color: INK, align: 'left' });
  const n = Math.floor(lerp(3, 147, ease(seg(lt, 0.2, s.d * 0.9)))); c.fillStyle = '#fff'; rr(c, 300, 1010, 220, 70, 35); c.fill(); ink(c, 3); heart(c, 345, 1046, 20); txt(c, String(n), 410, 1046, 36, { color: INK, align: 'left' });
  c.restore(); c.restore();
  for (let i = 0; i < 28; i++) { const t0 = hsh(i) * s.d * 0.9, p = seg(lt, t0, t0 + 1.3); if (p <= 0 || p >= 1) continue; const x = 300 + hsh(i * 7) * 480 + Math.sin(p * 6 + i) * 30, y = 1100 - p * 900; heart(c, x, y, 26 + hsh(i * 3) * 30, ['#FF3B5C', '#FF6B8A', '#FFFFFF'][i % 3]); }
};
SC_CAPY.phone = 1640;

// ---------- 8. ANAHTAR KELİMELER ----------
SC.chips = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#0E1022'; c.fillRect(0, 0, W, H); glow(c, W / 2, 900, 900, '90,140,255', 0.3);
  c.save(); cam(c, lerp(1.06, 1.0, ease(u)), 0, 0, 0.02);
  c.save(); c.translate(70, 420); c.fillStyle = '#23252D'; rr(c, -20, -20, 980, 860, 30); c.fill();
  c.save(); rr(c, 0, 0, 940, 820, 12); c.clip(); c.fillStyle = '#EEF1F7'; c.fillRect(0, 0, 940, 820);
  c.fillStyle = '#2C3E72'; c.fillRect(0, 0, 940, 60); txt(c, 'İLAN', 235, 32, 30, { color: '#fff' }); txt(c, 'CV', 705, 32, 30, { color: '#fff' }); c.fillStyle = '#C9CEDA'; c.fillRect(468, 60, 4, 760);
  const kws = ['Excel', 'Raporlama', 'Müşteri ilişkileri', 'Takım çalışması', 'CRM'];
  kws.forEach((k, i) => { const y = 130 + i * 140, hp = seg(lt, 0.1 + i * 0.12, 0.3 + i * 0.12); c.font = `30px ${BOLD}`; const ww = c.measureText(k).width; c.fillStyle = `rgba(255,197,61,${hp})`; rr(c, 24, y - 22, ww + 20, 44, 8); c.fill(); txt(c, k, 34, y, 30, { font: BOLD, align: 'left', color: '#222' }); c.fillStyle = '#B5BBC8'; rr(c, 24, y + 38, 400, 14, 7); c.fill(); rr(c, 24, y + 64, 300, 14, 7); c.fill();
    // CV tarafında yerine oturan kelime
    const p = seg(lt, 0.6 + i * 0.32, 1.1 + i * 0.32);
    if (p >= 1) { c.fillStyle = 'rgba(61,220,132,0.4)'; rr(c, 494, y - 22, ww + 20, 44, 8); c.fill(); txt(c, k, 504, y, 30, { font: BOLD, align: 'left', color: '#222' }); }
    c.fillStyle = '#D5D9E2'; rr(c, 494, y + 38, 380, 14, 7); c.fill(); });
  c.restore(); c.restore();
  // uçan çipler
  kws.forEach((k, i) => { const p = ease(seg(lt, 0.6 + i * 0.32, 1.1 + i * 0.32)); if (p <= 0 || p >= 1) return; const y = 420 + 130 + i * 140, x = lerp(70 + 34, 70 + 504, p), yy = y - Math.sin(p * Math.PI) * 160; c.save(); c.translate(x, yy); c.rotate(Math.sin(p * Math.PI) * 0.15); c.font = `34px ${BOLD}`; const ww = c.measureText(k).width; c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 20; c.fillStyle = '#FFC53D'; rr(c, -10, -26, ww + 20, 52, 10); c.fill(); c.shadowColor = 'transparent'; ink(c, 4); txt(c, k, 0, 0, 34, { font: BOLD, align: 'left', color: INK }); c.restore(); });
  c.restore();
  person(c, 880, 1640, 0.85, PP.D, { T, expr: 'focus', arms: 'type', look: [-0.6, -0.5] });
};
SC_CAPY.chips = 1420;

// ---------- 9. GÖNDER ----------
function sendHalf(c, lt, y0, P, col, kind, T) {
  c.save(); rr(c, 0, y0, W, H / 2 - 6, 0); c.clip(); c.fillStyle = col; c.fillRect(0, y0, W, H / 2); glow(c, 540, y0 + 480, 600, '255,255,255', 0.2);
  const press = seg(lt, 0.7, 0.85) - seg(lt, 0.95, 1.1), pz = 1 - 0.08 * press;
  c.save(); c.translate(540, y0 + 520); c.scale(pz, pz); c.fillStyle = 'rgba(0,0,0,0.3)'; rr(c, -300, -70 + 18, 600, 150, 75); c.fill(); c.fillStyle = '#2E7CF6'; rr(c, -300, -80 + press * 14, 600, 150, 75); c.fill(); ink(c, 7); txt(c, 'GÖNDER', 0, -4 + press * 14, 74, { color: '#fff' }); c.restore();
  // parmak
  const fy = lerp(y0 + 140, y0 + 470, ease(seg(lt, 0.2, 0.8))) - ease(seg(lt, 1.0, 1.3)) * 200; c.save(); c.translate(640, fy); c.rotate(-0.4); c.fillStyle = '#FBFAF6'; rr(c, -45, -260, 90, 300, 45); c.fill(); ink(c, 6); c.fillStyle = P.shirt; rr(c, -60, -420, 120, 200, 30); c.fill(); ink(c, 6); c.restore();
  // kâğıt uçak
  const ap = seg(lt, 1.0, 1.8); if (ap > 0) { c.save(); c.translate(lerp(540, 1250, ap), y0 + 420 - ap * 380); c.rotate(-0.5); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(70, 0); c.lineTo(-60, -40); c.lineTo(-30, 0); c.lineTo(-60, 40); c.closePath(); c.fill(); ink(c, 5); c.restore(); }
  head(c, 170, y0 + 210, 90, P, { expr: kind === 'K' ? 'smug' : 'determined', blink: blinkAt(T, kind === 'K' ? 1 : 0), look: [0.7, 0.5] });
  c.restore();
}
SC.send = (c, lt, s, T) => {
  sendHalf(c, lt, 0, PP.K, '#2C3E72', 'K', T); sendHalf(c, lt - 0.05, H / 2 + 6, PP.D, '#2F8F6B', 'D', T);
  c.fillStyle = '#0B0B0F'; c.fillRect(0, H / 2 - 6, W, 12);
};
SC_CAPY.send = 960;

// ---------- 10. GÖZ: yazılım ----------
function serverRoom(c) {
  c.fillStyle = '#05070E'; c.fillRect(0, 0, W, H);
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 6; i++) { const k = 1 - i * 0.14, x = 540 + side * (560 * k + 40), w = 170 * k, h = 1250 * k, y = 940 - h / 2; c.fillStyle = `rgb(${18 + i * 2},${22 + i * 3},${36 + i * 4})`; c.fillRect(x - w / 2, y, w, h); c.strokeStyle = '#0A0C16'; c.lineWidth = 4; c.strokeRect(x - w / 2, y, w, h); }
  c.fillStyle = lin(c, 0, 1300, 0, H, [[0, '#0A1020'], [1, '#03050A']]); c.fillRect(0, 1350, W, 600);
}
SC.eye = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? s.d * 0.55, op = easeOutBack(seg(lt, t2 - 0.1, t2 + 0.35));
  c.save(); cam(c, lerp(1.0, 1.22, ease(u)), 0, -30);
  c.drawImage(cached('server', W, H, serverRoom), 0, 0);
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 6; i++) { const k = 1 - i * 0.14, x = 540 + side * (560 * k + 40), h = 1250 * k, y = 940 - h / 2; for (let j = 0; j < 14; j++) { const on = hsh(i * 50 + j + side * 7 + Math.floor(T * 6 + j)) > 0.5; c.fillStyle = on ? (j % 3 ? '#35F0C8' : '#FF5A5A') : '#1A2030'; c.fillRect(x - 40 * k, y + 60 * k + j * h / 15, 12 * k, 8 * k); } }
  // makine
  c.fillStyle = '#20263A'; rr(c, 290, 560, 500, 760, 60); c.fill(); ink(c, 8); c.fillStyle = '#151A2A'; rr(c, 340, 1120, 400, 40, 20); c.fill();
  txt(c, 'ATS', 540, 1230, 64, { color: '#7C8AB8' });
  // göz
  c.save(); c.translate(540, 820); c.fillStyle = '#0B0E18'; ell(c, 0, 0, 190, 190); c.fill(); ink(c, 8);
  const ry = 150 * Math.max(0.04, clamp(op)); c.save(); ell(c, 0, 0, 170, ry); c.clip(); c.fillStyle = '#E9FFFB'; c.fillRect(-180, -180, 360, 360); const lx = Math.sin(T * 1.6) * 40 * clamp(op); c.fillStyle = '#16C7B7'; ell(c, lx, 0, 80, 80); c.fill(); c.fillStyle = '#04110F'; ell(c, lx, 0, 38, 38); c.fill(); c.fillStyle = '#fff'; ell(c, lx + 22, -24, 12, 12); c.fill(); c.restore();
  ell(c, 0, 0, 170, ry); ink(c, 8); c.restore();
  glow(c, 540, 820, 700, '40,230,210', 0.45 * clamp(op));
  // gelen kâğıt uçaklar
  for (let i = 0; i < 2; i++) { const p = seg(lt, 0.0 + i * 0.25, 0.9 + i * 0.25); if (p <= 0 || p >= 1) continue; c.save(); c.translate(lerp(i ? 1150 : -100, 540, ease(p)), lerp(300, 1140, ease(p))); c.rotate(i ? 2.3 : 0.9); c.scale(1 - p * 0.6, 1 - p * 0.6); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(70, 0); c.lineTo(-60, -40); c.lineTo(-30, 0); c.lineTo(-60, 40); c.closePath(); c.fill(); ink(c, 5); c.restore(); }
  c.restore();
  // insan değil: sönen insan silueti
  const hp = seg(lt, 0.2, 0.5) * (1 - seg(lt, t2 - 0.6, t2 - 0.2)); if (hp > 0) { c.save(); c.globalAlpha = hp; head(c, 540, 820, 150, PP.HR, { expr: 'neutral' }); c.strokeStyle = '#FF3B3B'; c.lineWidth = 26; c.lineCap = 'round'; const xp = seg(lt, 0.6, 0.9); c.beginPath(); c.moveTo(380, 660); c.lineTo(lerp(380, 700, xp), lerp(660, 980, xp)); c.stroke(); c.restore(); }
};
SC_CAPY.eye = 1540;

// ---------- 11. TARAMA ----------
SC.scan = (c, lt, s, T) => {
  const u = U(lt, s), sy = lerp(200, 1380, ease(seg(lt, 0.15, s.d * 0.75)));
  c.fillStyle = '#071018'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(53,240,200,0.08)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.save(); cam(c, lerp(1.0, 1.05, u));
  const w = 760, h = w * 1.414, x = (W - w) / 2, y = 180;
  c.fillStyle = '#fff'; c.fillRect(x, y, w, h);
  c.save(); c.beginPath(); c.rect(x, sy, w, h); c.clip(); c.translate(x, y); cvFancy(c, w, h, 1, 0, T); c.restore();
  c.save(); c.beginPath(); c.rect(x, y, w, sy - y); c.clip(); c.translate(x, y); cvFancy(c, w, h, 1, 1, T); c.restore();
  // tarama çizgisi
  c.fillStyle = 'rgba(53,240,200,0.25)'; c.fillRect(x - 40, sy - 60, w + 80, 60); c.fillStyle = '#35F0C8'; c.fillRect(x - 60, sy - 4, w + 120, 8); glow(c, 540, sy, 500, '53,240,200', 0.4);
  c.restore();
  // etiketler
  [['RENK', 0.4, 380], ['İKON', 0.9, 560], ['FOTO', 1.3, 740]].forEach(([k, t0, yy]) => { const p = easeOutBack(seg(lt, t0, t0 + 0.3)); if (p <= 0) return; c.save(); c.translate(860, yy); c.scale(p, p); c.fillStyle = '#FF3B5C'; rr(c, -150, -46, 300, 92, 20); c.fill(); ink(c, 5); txt(c, k + ': YOK', 0, 4, 40, { color: '#fff' }); c.restore(); });
  const mp = easeOutBack(seg(lt, (s.bt[0] || 0) + 1.7, (s.bt[0] || 0) + 2.0)); if (mp > 0) { c.save(); c.translate(540, 1500); c.scale(mp, mp); c.fillStyle = '#35F0C8'; rr(c, -300, -50, 600, 100, 50); c.fill(); txt(c, 'SADECE METİN', 0, 4, 52, { color: '#04110F' }); c.restore(); }
};
SC_CAPY.scan = 1720;

// ---------- 12. AYRIŞTIRMA: sütunlar karışıyor ----------
SC.parse = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#05080C'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, u));
  // iki sütun → fermuar gibi karışma
  const mix = ease(seg(lt, 0.2, 1.1));
  for (let i = 0; i < 8; i++) { const left = i % 2 === 0, x0 = left ? 120 : 600, y0 = 230 + Math.floor(i / 2) * 70, x1 = 140, y1 = 230 + i * 48; const x = lerp(x0, x1, mix), y = lerp(y0, y1, mix) + (mix > 0.9 ? (hsh(i + Math.floor(T * 12)) - 0.5) * 8 : 0); c.fillStyle = left ? '#5B7BD5' : '#E9A23B'; rr(c, x, y, 360 + (left ? 0 : 160) * (1 - mix) + mix * 400, 26, 13); c.fill(); }
  // terminal çıktısı
  const lines = ['> AD SOYAD: Satış KAAN Excel Uzmanı İletişim', '> DENEYİM: ????? Y. 2024 Tel', '> BECERİLER: [ boş ]', '> E-POSTA: foto.png'];
  let y = 760; const typ = seg(lt, 0.7, s.d * 0.95) * lines.join('').length; let acc = 0;
  lines.forEach((L, i) => { const n = clamp(typ - acc, 0, L.length); acc += L.length; if (n <= 0) return; c.save(); const gl = (i === 0 || i === 2) && hsh(Math.floor(T * 15) + i) > 0.7 ? (hsh(i * 9 + Math.floor(T * 15)) - 0.5) * 30 : 0; txt(c, L.slice(0, Math.floor(n)), 70 + gl, y + i * 110, 38, { font: MONO, align: 'left', color: i === 2 ? '#FF5A5A' : '#35F0C8' }); c.restore(); });
  c.restore();
  if (hsh(Math.floor(T * 10)) > 0.75) { c.fillStyle = 'rgba(255,60,90,0.15)'; c.fillRect(0, hsh(Math.floor(T * 30)) * H, W, 60); }
  head(c, 900, 1620, 120, PP.K, { expr: 'smug', blink: blinkAt(T, 1), look: [-0.5, -0.5] });
};
SC_CAPY.parse = 1350;

// ---------- 13-14. EŞLEŞME SKORU ----------
function gauge(c, lt, val, col, kind, T, d) {
  c.fillStyle = '#0B0E18'; c.fillRect(0, 0, W, H); glow(c, 540, 1000, 800, col === 'r' ? '255,60,80' : '61,220,132', 0.35);
  const v = val * ease(seg(lt, 0.2, Math.min(1.4, d * 0.7))), C = col === 'r' ? '#FF3B5C' : '#3DDC84';
  c.save(); c.translate(540, 1080); c.lineCap = 'round';
  c.strokeStyle = '#1F2536'; c.lineWidth = 70; c.beginPath(); c.arc(0, 0, 360, Math.PI, 0); c.stroke();
  c.strokeStyle = C; c.beginPath(); c.arc(0, 0, 360, Math.PI, Math.PI + Math.PI * v / 100); c.stroke();
  const a = Math.PI + Math.PI * v / 100 + (col === 'r' ? Math.sin(T * 30) * 0.02 * (1 - seg(lt, 1.2, 1.6)) : 0); c.strokeStyle = '#fff'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 300, Math.sin(a) * 300); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 30, 0, 6.283); c.fill();
  txt(c, '%' + Math.round(v), 0, 170, 190, { color: C }); txt(c, 'EŞLEŞME', 0, 300, 44, { font: MONO, color: '#7C8AB8', ls: 6 });
  c.restore();
  cvThumb(c, 540, 470, 240, kind, { gray: kind === 'K' ? 1 : 0, hl: kind === 'D' ? 1 : 0, T, rot: kind === 'K' ? -0.06 : 0.05 });
  const sp = easeOutBack(seg(lt, 1.3, 1.6)); if (sp > 0) { c.save(); c.translate(720, 380); c.scale(sp, sp); c.fillStyle = C; c.beginPath(); c.arc(0, 0, 70, 0, 6.283); c.fill(); ink(c, 6); c.strokeStyle = '#fff'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); if (kind === 'K') { c.moveTo(-28, -28); c.lineTo(28, 28); c.moveTo(28, -28); c.lineTo(-28, 28); } else { c.moveTo(-30, 0); c.lineTo(-8, 24); c.lineTo(32, -24); } c.stroke(); c.restore(); }
  head(c, kind === 'K' ? 200 : 880, 1600, 120, kind === 'K' ? PP.K : PP.D, { expr: kind === 'K' ? 'smug' : 'neutral', blink: blinkAt(T), look: [kind === 'K' ? 0.6 : -0.6, -0.4] });
}
SC.score = (c, lt, s, T) => gauge(c, lt, 12, 'r', 'K', T, s.d);
SC.score2 = (c, lt, s, T) => { gauge(c, lt, 94, 'g', 'D', T, s.d); if (lt > 1.2) for (let i = 0; i < 30; i++) { const p = seg(lt, 1.2 + hsh(i) * 0.4, 2.6 + hsh(i) * 0.4); if (p <= 0 || p >= 1) continue; c.save(); c.translate(540 + (hsh(i * 3) - 0.5) * 1000 * p, 1080 - 600 * Math.sin(p * 2) + p * p * 500); c.rotate(p * 10 + i); c.fillStyle = ['#3DDC84', '#FFC53D', '#5B9BFF', '#fff'][i % 4]; c.fillRect(-10, -5, 20, 10); c.restore(); } };
SC_CAPY.score = 1780; SC_CAPY.score2 = 1780;

// ---------- 15. SABAH: İK listeyi açıyor ----------
function office(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#F6E7C8'], [1, '#E9CFA3']]); c.fillRect(0, 0, W, H);
  c.fillStyle = '#BFE3FF'; rr(c, 80, 200, 520, 700, 12); c.fill(); c.fillStyle = '#FFE9A8'; c.beginPath(); c.arc(480, 360, 60, 0, 6.283); c.fill(); c.strokeStyle = '#C9A26A'; c.lineWidth = 18; rr(c, 80, 200, 520, 700, 12); c.stroke(); c.beginPath(); c.moveTo(340, 200); c.lineTo(340, 900); c.stroke();
  shaft(c, 340, 550, 900, 1600, 260, 520, '255,240,200', 0.35);
  c.fillStyle = '#3DA35D'; ell(c, 900, 900, 90, 160); c.fill(); ink(c, 5); c.fillStyle = '#C0643A'; rr(c, 840, 1000, 120, 140, 14); c.fill(); ink(c, 5);
  c.fillStyle = '#B88A5A'; c.fillRect(-20, 1330, W + 40, 34); c.fillStyle = '#8E6640'; c.fillRect(-20, 1364, W + 40, 600);
}
function listRows(c, x, y, w, rowH, offset, n0, T, focusTop) {
  const names = ['Deniz A.', 'Elif K.', 'Burak T.', 'Selin Ö.', 'Mert Y.', 'Ayşe D.', 'Can B.', 'Zeynep S.', 'Emre K.', 'Ceren A.'];
  for (let i = 0; i < 260; i++) { const yy = y + i * rowH - offset; if (yy < y - rowH || yy > y + 1600) continue; const last = i === 247, top = i === 0; const sc = top ? 94 : last ? 12 : Math.max(14, Math.round(91 - i * 0.32 - hsh(i) * 3));
    c.fillStyle = top && focusTop ? 'rgba(61,220,132,0.35)' : (last ? 'rgba(255,59,92,0.18)' : (i % 2 ? '#F4F6FA' : '#FFFFFF')); c.fillRect(x, yy, w, rowH - 4);
    txt(c, `#${i + 1}`, x + 24, yy + rowH / 2, rowH * 0.36, { font: MONO, align: 'left', color: '#8A90A0' }); txt(c, top ? 'Deniz A.' : last ? 'Kaan Y.' : names[i % 10], x + w * 0.22, yy + rowH / 2, rowH * 0.42, { font: BOLD, align: 'left', color: INK }); txt(c, '%' + sc, x + w - 30, yy + rowH / 2, rowH * 0.42, { align: 'right', color: top ? '#1E9E57' : last ? '#E0324F' : '#333' }); }
}
SC.list = (c, lt, s, T) => {
  const t2 = s.bt[0] + 1.3;
  if (lt < t2) {
    c.save(); cam(c, lerp(1.0, 1.08, ease(seg(lt, 0, t2))), 0, 0);
    c.drawImage(cached('office', W, H, office), 0, 0);
    person(c, 300, 1020, 1.0, PP.HR, { T, expr: 'neutral', arms: 'type', look: [0.8, 0.3] });
    c.fillStyle = '#1A1C22'; rr(c, 520, 860, 500, 380, 20); c.fill(); ink(c, 7); c.save(); rr(c, 540, 880, 460, 340, 8); c.clip(); c.fillStyle = '#fff'; c.fillRect(540, 880, 460, 340); listRows(c, 540, 880, 460, 56, 0, 0, T, lt > t2 - 0.6); c.restore();
    c.fillStyle = '#1A1C22'; c.fillRect(750, 1240, 40, 90);
    // kahve buharı
    c.fillStyle = '#F3F1EA'; rr(c, 120, 1250, 70, 80, 10); c.fill(); ink(c, 5); for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(255,255,255,${0.6 - i * 0.15})`; c.lineWidth = 6; c.beginPath(); for (let k = 0; k < 20; k++) c.lineTo(140 + i * 14 + Math.sin(T * 3 + k * 0.5 + i) * 10, 1240 - k * 8); c.stroke(); }
    c.restore();
  } else {
    const l2 = lt - t2; c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H);
    c.save(); cam(c, lerp(1.15, 1.25, ease(seg(l2, 0, 1.5))), 0, -300); listRows(c, 60, 300, 960, 120, 0, 0, T, true); c.restore();
    glow(c, 540, 470, 500, '61,220,132', 0.3 * seg(l2, 0, 0.3));
  }
};
SC_CAPY.list = 1450;

// ---------- 16. EN DİPTE ----------
SC.bottom = (c, lt, s, T) => {
  const p = seg(lt, 0, Math.min(1.3, s.d * 0.7)), off = 247 * 120 * (1 - Math.pow(1 - p, 4)) - 700 * (1 - p) * 0;
  c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H);
  c.save(); if (p < 1) { c.filter = `blur(${Math.round(18 * Math.sin(p * Math.PI))}px)`; }
  listRows(c, 60, 800, 960, 120, off, 0, T, false); c.restore(); c.filter = 'none';
  const dim = seg(lt, 1.3, 1.8); if (dim > 0) { c.fillStyle = `rgba(10,10,20,${0.55 * dim})`; c.fillRect(0, 0, W, 800 + 247 * 120 - off - 4); c.fillRect(0, 800 + 248 * 120 - off, W, H); glow(c, 540, 800 + 247 * 120 - off + 58, 500, '255,59,92', 0.25 * dim); }
  const thud = lt > 1.3 ? Math.sin((lt - 1.3) * 40) * 10 * (1 - seg(lt, 1.3, 1.6)) : 0; c.translate(0, thud);
};
SC_CAPY.bottom = 1520;

// ---------- 17. FİNAL: kimse açmayacak ----------
SC.final = (c, lt, s, T) => {
  const u = U(lt, s), iris = lerp(1150, 0, ease(seg(lt, s.d - 1.0, s.d - 0.05)));
  c.fillStyle = '#0B0A10'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 0);
  // arşiv rafı + yığın
  c.fillStyle = '#17141E'; for (let i = 0; i < 5; i++) c.fillRect(0, 300 + i * 300, W, 24);
  for (let i = 0; i < 14; i++) { c.fillStyle = ['#3A3442', '#2E2A36', '#443C4E'][i % 3]; c.fillRect(40 + (i % 7) * 145, 140 + Math.floor(i / 7) * 300, 120, 160); }
  for (let i = 0; i < 9; i++) { c.save(); c.translate(540 + (hsh(i) - 0.5) * 120, 1420 - i * 22); c.rotate((hsh(i * 3) - 0.5) * 0.2); c.fillStyle = i % 2 ? '#D9D4C7' : '#CFC8B8'; c.fillRect(-300, -14, 600, 28); c.restore(); }
  c.save(); c.translate(540, 1080); c.rotate(-0.08); cvThumb(c, 0, 0, 420, 'K', { T: 0 }); c.restore();
  c.fillStyle = '#A7884F'; c.save(); c.translate(540, 1000); c.rotate(-0.08); c.fillRect(-60, -320, 120, 40); c.restore();
  // örümcek ağı
  c.strokeStyle = 'rgba(230,230,240,0.45)'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(760, 800); c.lineTo(760 + Math.cos(k * 0.5 - 0.2) * 260, 800 + Math.sin(k * 0.5 - 0.2) * 260); c.stroke(); } for (let r = 60; r < 260; r += 50) { c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(760 + Math.cos(k * 0.5 - 0.2) * r, 800 + Math.sin(k * 0.5 - 0.2) * r); c.stroke(); }
  // OKUNMADI damgası
  const sp = seg(lt, 0.35, 0.6); if (sp > 0) { c.save(); c.translate(540, 1080); c.rotate(-0.25); const k = lerp(2.2, 1, easeOut(sp)); c.scale(k, k); c.globalAlpha = sp; c.strokeStyle = '#FF3B5C'; c.lineWidth = 12; rr(c, -250, -70, 500, 140, 16); c.stroke(); txt(c, 'OKUNMADI', 0, 6, 78, { color: '#FF3B5C' }); c.restore(); }
  c.restore();
  shaft(c, 540, -100, 540, 1300, 80, 460, '255,230,190', 0.25);
  motes(c, T, 50, '255,230,190', 0.5, 200, 200, 680, 1300);
  // ışık daralıyor
  if (iris < 1149) { c.save(); c.fillStyle = '#000'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.moveTo(540 + Math.max(1, iris), 1080); c.arc(540, 1080, Math.max(1, iris), 0, 6.283, true); c.closePath(); c.fill('evenodd'); c.restore(); }
};
SC_CAPY.final = 1620;

function interviewRoom(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#9FB7C9'], [1, '#7D95A8']]); c.fillRect(0, 0, W, H);
  c.fillStyle = '#DCEBF5'; rr(c, 620, 220, 380, 560, 10); c.fill(); c.strokeStyle = '#5F7486'; c.lineWidth = 16; rr(c, 620, 220, 380, 560, 10); c.stroke(); c.beginPath(); c.moveTo(810, 220); c.lineTo(810, 780); c.stroke();
  shaft(c, 810, 500, 300, 1500, 180, 420, '255,250,235', 0.22);
  c.fillStyle = '#F3E6C8'; rr(c, 120, 300, 300, 220, 8); c.fill(); c.strokeStyle = '#6B5432'; c.lineWidth = 12; rr(c, 120, 300, 300, 220, 8); c.stroke(); c.fillStyle = '#E58D5C'; c.beginPath(); c.moveTo(140, 500); c.lineTo(240, 380); c.lineTo(320, 470); c.lineTo(360, 420); c.lineTo(400, 500); c.closePath(); c.fill();
  c.fillStyle = '#6A5038'; c.fillRect(-20, 1300, W + 40, 40); c.fillStyle = '#4B3828'; c.fillRect(-20, 1340, W + 40, 620);
}

function homeRoom(c) {   // sıcak mutfak
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#F2C27A'], [1, '#D99A55']]); c.fillRect(0, 0, W, H);
  for (let y = 300; y < 900; y += 70) for (let x = 0; x < W; x += 70) { c.fillStyle = (x + y) / 70 % 2 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)'; c.fillRect(x, y, 68, 68); }
  c.fillStyle = '#8A4E2B'; c.fillRect(0, 900, W, 30); c.fillStyle = '#B5703F'; c.fillRect(0, 930, W, 380);
  c.fillStyle = '#DDD'; rr(c, 760, 760, 160, 140, 20); c.fill(); ink(c, 6); c.strokeStyle = '#999'; c.lineWidth = 10; c.beginPath(); c.moveTo(900, 790); c.lineTo(980, 760); c.stroke();
  glow(c, 540, 200, 700, '255,230,170', 0.4);
  c.fillStyle = '#7A4A2A'; c.fillRect(-20, 1330, W + 40, 600);
}

// ---- ortak (B40/B37 kitinden, B41+ için) ----
function chat(c, x, y, w, h, title, msgs, lt) {   // msgs: [kim(0 ben,1 karşı), metin, t0]
  c.save(); c.translate(x, y); c.fillStyle = '#111'; rr(c, -20, -20, w + 40, h + 40, 60); c.fill(); ink(c, 7);
  c.save(); rr(c, 0, 0, w, h, 44); c.clip(); c.fillStyle = '#ECE5DD'; c.fillRect(0, 0, w, h); c.fillStyle = '#2C3E72'; c.fillRect(0, 0, w, 130); txt(c, title, w / 2, 72, 40, { color: '#fff' });
  let yy = 190; msgs.forEach(([me, m, t0]) => { const p = easeOutBack(seg(lt, t0, t0 + 0.3)); if (p <= 0) return; c.font = `40px ${BOLD}`; const lines = m.split('\n'), mw = Math.max(...lines.map(l => c.measureText(l).width)) + 60, mh = 30 + lines.length * 52; c.save(); c.translate(!me ? w - 30 - mw : 30, yy); c.scale(p, p); c.fillStyle = !me ? '#DCF8C6' : '#fff'; rr(c, 0, 0, mw, mh, 22); c.fill(); lines.forEach((l, i) => txt(c, l, 30, 40 + i * 52, 40, { font: BOLD, color: INK, align: 'left' })); c.restore(); yy += mh + 30; });
  c.restore(); c.restore();
}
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
