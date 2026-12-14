// ===== B36 "Beş şartın üçü" (ilan şartları bir dilek listesidir) =====
const REQ = ['3 yıl deneyim', 'İngilizce', 'Photoshop', 'Ehliyet', 'Yüksek lisans'], HAS = [0, 1, 1, 1, 0];   // Selin: İngilizce, Photoshop, ehliyet var
function reqCard(c, x, y, w, lt, o = {}) {   // ilan kartı + şart listesi
  const h = 170 + REQ.length * 96;
  c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = '#fff'; rr(c, 0, 0, w, h, 26); c.fill(); c.shadowColor = 'transparent'; ink(c, 6);
  c.fillStyle = '#7B4FA0'; rr(c, 0, 0, w, 120, [26, 26, 0, 0]); c.fill(); txt(c, 'İLAN · Pazarlama Uzmanı', w / 2, 62, 40, { color: '#fff' });
  REQ.forEach((r, i) => { const yy = 180 + i * 96, a = seg(lt, (o.t0 || 0) + i * 0.12, (o.t0 || 0) + 0.2 + i * 0.12); c.globalAlpha = a; txt(c, r, 120, yy, 44, { font: BOLD, color: INK, align: 'left' });
    const m = o.marks ? easeOutBack(seg(lt, o.marks + i * 0.15, o.marks + 0.3 + i * 0.15)) : 0;
    if (o.wish) { const st = seg(lt, o.wish + i * 0.15, o.wish + 0.35 + i * 0.15); c.save(); c.translate(64, yy); c.rotate(st * 3); c.fillStyle = st > 0 ? '#FFC53D' : '#C9CCD6'; c.beginPath(); for (let k = 0; k < 10; k++) { const ang = k * Math.PI / 5 - Math.PI / 2, rr_ = k % 2 ? 11 : 26; c.lineTo(Math.cos(ang) * rr_, Math.sin(ang) * rr_); } c.fill(); c.restore(); }
    else if (m > 0) { c.save(); c.translate(64, yy); c.scale(m, m); c.fillStyle = HAS[i] ? '#3DDC84' : '#FF3B5C'; c.beginPath(); c.arc(0, 0, 28, 0, 6.283); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); if (HAS[i]) { c.moveTo(-12, 0); c.lineTo(-3, 10); c.lineTo(13, -10); } else { c.moveTo(-10, -10); c.lineTo(10, 10); c.moveTo(10, -10); c.lineTo(-10, 10); } c.stroke(); c.restore(); }
    else { c.fillStyle = '#C9CCD6'; c.beginPath(); c.arc(64, yy, 12, 0, 6.283); c.fill(); }
    c.globalAlpha = 1; });
  c.restore(); return h;
}
SC.s_hook = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[0] + 2.4;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#3B2A6E'], [1, '#1E1640']]); c.fillRect(0, 0, W, H); glow(c, 540, 700, 800, '180,140,255', 0.3);
  c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, -80, -0.02); reqCard(c, 150, 260, 780, lt, { marks: 0.3 }); c.restore();
  const p = easeOutBack(seg(lt, t2, t2 + 0.3)); if (p > 0) { c.save(); c.translate(540, 1240); c.scale(p, p); const pr = seg(lt, t2 + 0.4, t2 + 0.5) - seg(lt, t2 + 0.6, t2 + 0.7); c.fillStyle = '#2E7CF6'; rr(c, -260, -70 + pr * 10, 520, 140, 70); c.fill(); ink(c, 7); txt(c, 'BAŞVUR', 0, 4 + pr * 10, 70, { color: '#fff' }); c.restore(); }
  person(c, 860, 1560, 0.85, PP.S, { T, expr: lt > t2 ? 'determined' : 'worried', arms: 'down', look: [-0.6, -0.5] });
};
SC_CAPY.s_hook = 1700;
SC.s_ad = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#EDE6F7'], [1, '#C9B8E6']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0, 0.02); reqCard(c, 150, 330, 780, lt, { t0: 0.2 });
  // ince yazı: "olmazsa olmaz"
  txt(c, '* hepsi zorunludur', 540, 1170, 36, { font: MONO, color: '#7B4FA0', alpha: seg(lt, 1.2, 1.5) }); c.restore();
};
SC_CAPY.s_ad = 1480;
SC.s_selin = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#BDE7E4'], [1, '#7CC3BE']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)));
  person(c, 300, 760, 1.15, PP.S, { T, expr: lt > s.bt[0] + 1.6 ? 'worried' : 'neutral', arms: 'down', look: [0.6, 0.2] });
  c.save(); c.translate(560, 330); c.scale(0.62, 0.62); reqCard(c, 0, 0, 780, lt, { t0: -5, marks: 0.3 }); c.restore();
  c.restore();
};
SC_CAPY.s_selin = 1640;
SC.s_mom = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('home', W, H, homeRoom), 0, 0);
  person(c, 330, 950, 1.05, PP.M, { T, expr: 'worried', arms: 'hips' });
  person(c, 770, 980, 0.95, PP.S, { T, expr: 'sad', arms: 'phone', look: [-0.6, 0.2], seed: 2 });
  c.restore();
  bubble(c, 470, 400, 54, 'Boşuna uğraşma kızım,', easeOutBack(seg(lt, 0.2, 0.5)), { tail: -0.25 });
  bubble(c, 470, 560, 54, 'seni çağırmazlar.', easeOutBack(seg(lt, 1.2, 1.5)), { tail: -0.25 });
};
SC_CAPY.s_mom = 1720;
SC.s_class = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#46506A'], [1, '#2A3044']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  [[200, PP.F1], [540, PP.F2], [880, PP.F3]].forEach(([x, P], i) => {
    const sh = Math.sin(T * 6 + i) * 0.12 * seg(lt, 0.4, 0.6);
    person(c, x, 820, 0.85, P, { T, expr: 'sad', arms: 'down', tilt: sh, seed: i });
    // kapanan laptop
    const cl = ease(seg(lt, 0.6 + i * 0.25, 1.0 + i * 0.25)); c.save(); c.translate(x, 1230); c.fillStyle = '#B9BCC6'; rr(c, -150, 0, 300, 26, 8); c.fill(); ink(c, 5); c.save(); c.scale(1, Math.cos(cl * Math.PI * 0.5) * 0.98 + 0.02); c.fillStyle = '#2A2C33'; rr(c, -140, -190, 280, 190, 12); c.fill(); ink(c, 5); c.fillStyle = '#9CC6F4'; rr(c, -125, -175, 250, 160, 6); c.fill(); c.restore(); c.restore();
  });
  c.restore();
  const p = easeOutBack(seg(lt, s.bt[0] + 1.4, s.bt[0] + 1.7)); if (p > 0) { c.save(); c.translate(540, 360); c.rotate(-0.05); c.scale(p, p); c.fillStyle = '#FF3B5C'; rr(c, -360, -70, 720, 140, 20); c.fill(); ink(c, 6); txt(c, 'BAŞVURU YOK', 0, 6, 74, { color: '#fff' }); c.restore(); }
};
SC_CAPY.s_class = 1640;
SC.s_send = (c, lt, s, T) => {
  c.fillStyle = '#2BA6A0'; c.fillRect(0, 0, W, H); glow(c, 540, 900, 700, '255,255,255', 0.25);
  const press = seg(lt, 0.7, 0.85) - seg(lt, 0.95, 1.1), pz = 1 - 0.08 * press;
  c.save(); c.translate(540, 1000); c.scale(pz, pz); c.fillStyle = 'rgba(0,0,0,0.3)'; rr(c, -320, -62, 640, 160, 80); c.fill(); c.fillStyle = '#2E7CF6'; rr(c, -320, -80 + press * 14, 640, 160, 80); c.fill(); ink(c, 7); txt(c, 'GÖNDER', 0, 0 + press * 14, 84, { color: '#fff' }); c.restore();
  const fy = lerp(560, 960, ease(seg(lt, 0.2, 0.8))) - ease(seg(lt, 1.0, 1.3)) * 260; c.save(); c.translate(660, fy); c.rotate(-0.4); c.fillStyle = '#FBFAF6'; rr(c, -50, -280, 100, 320, 50); c.fill(); ink(c, 6); c.fillStyle = PP.S.shirt; rr(c, -66, -450, 132, 210, 30); c.fill(); ink(c, 6); c.restore();
  const ap = seg(lt, 1.0, 1.9); if (ap > 0) { c.save(); c.translate(lerp(540, 1250, ap), 900 - ap * 600); c.rotate(-0.5); c.scale(1.4, 1.4); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(70, 0); c.lineTo(-60, -40); c.lineTo(-30, 0); c.lineTo(-60, 40); c.closePath(); c.fill(); ink(c, 5); c.restore(); }
  head(c, 220, 420, 130, PP.S, { expr: 'determined', blink: blinkAt(T), look: [0.6, 0.6] });
};
SC_CAPY.s_send = 1560;
SC.s_box = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6;
  if (lt < t2) {   // İK ofisi
    c.save(); cam(c, lerp(1.0, 1.1, ease(seg(lt, 0, t2))), 0, 0); c.drawImage(cached('office', W, H, office), 0, 0);
    person(c, 300, 1020, 1.0, PP.HR, { T, expr: 'worried', arms: 'type', look: [0.8, 0.3], sweat: 1 });
    c.fillStyle = '#1A1C22'; rr(c, 520, 860, 500, 380, 20); c.fill(); ink(c, 7); c.fillStyle = '#fff'; rr(c, 540, 880, 460, 340, 8); c.fill(); txt(c, '?', 770, 1050, 160, { color: '#C9CCD6' });
    c.restore();
  } else {          // boş gelen kutusu
    const l2 = lt - t2; c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H);
    c.save(); cam(c, lerp(1.0, 1.08, ease(seg(l2, 0, 2))));
    c.fillStyle = '#2C3E72'; c.fillRect(0, 200, W, 140); txt(c, 'Başvurular (2)', 80, 272, 54, { align: 'left', color: '#fff' });
    ['Oğuz T. · 2 şart', 'Selin K. · 3 şart'].forEach((n, i) => { const p = easeOutBack(seg(l2, 0.2 + i * 0.35, 0.5 + i * 0.35)); if (p <= 0) return; c.save(); c.translate(540, 450 + i * 160); c.scale(1, p); c.fillStyle = '#fff'; rr(c, -480, -65, 960, 130, 16); c.fill(); c.strokeStyle = '#D5D9E2'; c.lineWidth = 3; c.stroke(); txt(c, n, -430, 0, 48, { font: BOLD, align: 'left', color: INK }); c.restore(); });
    // boşluk + yuvarlanan çalı
    const tx = lerp(-200, 1300, seg(l2, 0.3, 2.4)); c.save(); c.translate(tx, 1100); c.rotate(l2 * 6); c.strokeStyle = '#B08A50'; c.lineWidth = 6; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(0, 0, 40 + k * 7, k, k + 4); c.stroke(); } c.restore();
    c.restore();
  }
};
SC_CAPY.s_box = 1640;
SC.s_dream = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.8;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#26314F'], [1, '#141A2C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)));
  // hayal bulutu
  const cp = easeOutBack(seg(lt, 0.1, 0.5)); c.save(); c.translate(540, 620); c.scale(cp, cp); c.fillStyle = '#F4F6FB'; [[-260, 0, 200], [0, -80, 240], [260, 0, 200], [-120, 120, 180], [140, 120, 190]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }); c.restore();
  // pelerinli süper aday
  const fade = lt < t2 ? 1 : 1, flick = lt < t2 && lt > 0.8 ? 0.5 + 0.5 * Math.sin(lt * 30) : 1;
  c.save(); c.globalAlpha = cp * flick; c.fillStyle = '#C0392B'; c.beginPath(); c.moveTo(480, 640); c.lineTo(420, 900); c.lineTo(660, 900); c.lineTo(600, 640); c.closePath(); c.fill(); ink(c, 5);
  person(c, 540, 560, 0.75, { shirt: '#2E7CF6', shirtS: '#1D5BC0', hair: '#222', style: 'slick', pants: '#1D2B52' }, { T, expr: 'proud', arms: 'hips', legs: false });
  REQ.forEach((r, i) => { const a = (i / 5) * 6.283 + T * 0.6; txt(c, r, 540 + Math.cos(a) * 330, 620 + Math.sin(a) * 200, 30, { font: BOLD, color: '#7B4FA0' }); }); c.restore();
  // "BÖYLE BİRİ YOK"
  if (lt < t2) { const p = easeOutBack(seg(lt, 1.0, 1.3)); if (p > 0) { c.save(); c.translate(540, 1000); c.rotate(-0.1); c.scale(p, p); c.strokeStyle = '#FF3B5C'; c.lineWidth = 12; rr(c, -300, -70, 600, 140, 16); c.stroke(); txt(c, 'BÖYLE BİRİ YOK', 0, 6, 66, { color: '#FF3B5C' }); c.restore(); } }
  c.restore();
  if (lt >= t2) person(c, 540, 1140, 1.0, PP.BOSS, { T, expr: 'smile', arms: 'cross', look: [0, -0.8] });
};
SC_CAPY.s_dream = 1720;
SC.s_one = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#E9ECF3'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)));
  txt(c, '3+ ŞART · BAŞVURAN', 540, 300, 44, { font: MONO, color: '#7C8AB8', ls: 4 });
  const p = easeOutBack(seg(lt, 0.4, 0.8)); c.save(); c.translate(540, 520); c.scale(p, p); c.fillStyle = 'rgba(61,220,132,0.35)'; rr(c, -480, -80, 960, 160, 20); c.fill(); ink(c, 5); txt(c, '#1   Selin K.', -430, 4, 60, { align: 'left', color: INK }); txt(c, '3/5', 420, 4, 60, { align: 'right', color: '#1E9E57' }); c.restore();
  for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(0,0,0,0.05)'; rr(c, 60, 680 + i * 140, 960, 120, 16); c.fill(); }
  c.restore();
  head(c, 540, 1550, 140, PP.S, { expr: 'smile', blink: blinkAt(T), look: [0, -0.5] }); glow(c, 540, 520, 600, '61,220,132', 0.3 * p);
};
SC_CAPY.s_one = 1300;
SC.s_call = (c, lt, s, T) => {
  const u = U(lt, s), ring = Math.sin(T * 40) * 0.08 * (1 - seg(lt, 1.6, 1.8));
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); c.drawImage(cached('home', W, H, homeRoom), 0, 0);
  person(c, 540, 900, 1.15, PP.S, { T, expr: lt > 1.0 ? 'shock' : 'neutral', arms: 'phone', look: [0.6, 0.4] });
  c.restore();
  c.save(); c.translate(760, 560); c.rotate(ring); c.fillStyle = '#111'; rr(c, -110, -200, 220, 400, 34); c.fill(); ink(c, 6); c.fillStyle = '#3DDC84'; rr(c, -95, -185, 190, 370, 26); c.fill(); txt(c, 'Pazarlama', 0, -90, 32, { font: BOLD, color: '#04110F' }); txt(c, 'A.Ş. İK', 0, -50, 32, { font: BOLD, color: '#04110F' }); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 100, 44, 0, 6.283); c.fill(); txt(c, '✆', 0, 104, 50, { color: '#3DDC84' }); c.restore();
  if (lt < 1.8) for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(255,255,255,${0.8 - k * 0.25})`; c.lineWidth = 8; c.beginPath(); c.arc(760, 560, 260 + k * 50 + (lt * 120) % 50, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(760, 560, 260 + k * 50 + (lt * 120) % 50, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
};
SC_CAPY.s_call = 1640;
SC.s_wish = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1B1340'], [1, '#3B2A6E']]); c.fillRect(0, 0, W, H); motes(c, T, 60, '255,230,160', 0.7);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0, -0.02); reqCard(c, 150, 330, 780, lt, { wish: 0.6 });
  const tp = easeOutBack(seg(lt, s.bt[0] + 1.6, s.bt[0] + 1.9)); if (tp > 0) { c.save(); c.translate(540, 300); c.rotate(-0.04); c.scale(tp, tp); pillT(c, 0, 0, 'DİLEK LİSTESİ', '#FFC53D', 70); c.restore(); }
  c.restore();
};
SC_CAPY.s_wish = 1520;
SC.s_final = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = '#16141E'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)));
  c.fillStyle = '#fff'; c.fillRect(0, 200, W, 130); txt(c, 'Taslaklar (3)', 80, 268, 54, { align: 'left', color: INK });
  ['Başvuru · Pazarlama Uzmanı', 'Başvuru · Pazarlama Uzmanı', 'Başvuru · Pazarlama Uzmanı'].forEach((n, i) => { c.fillStyle = '#2A2735'; rr(c, 60, 400 + i * 170, 960, 140, 16); c.fill(); txt(c, n, 110, 470 + i * 170, 42, { font: BOLD, color: '#8A8698', align: 'left' }); txt(c, 'gönderilmedi', 980, 470 + i * 170, 30, { font: MONO, color: '#FF5A5A', align: 'right' }); });
  // kilit
  const p = easeOutBack(seg(lt, 0.8, 1.1)); if (p > 0) { c.save(); c.translate(540, 1200); c.scale(p, p); c.fillStyle = '#FF3B5C'; rr(c, -110, -60, 220, 180, 26); c.fill(); ink(c, 7); c.strokeStyle = INK; c.lineWidth = 26; c.beginPath(); c.arc(0, -60, 70, Math.PI, 0); c.stroke(); c.strokeStyle = '#FF3B5C'; c.lineWidth = 14; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 20, 22, 0, 6.283); c.fill(); c.restore(); }
  c.restore();
};
SC_CAPY.s_final = 1620;
