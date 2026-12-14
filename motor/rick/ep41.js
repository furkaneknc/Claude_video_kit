// ===== B41 "Gizli kelime" (ilanın en altındaki talimat: önce talimatı okuyan elenmez) =====
const ORG = '#FF8A1F';
function ilanDoc(c, x, y, w, h, o = {}) {   // uzun ilan kâğıdı; o.note: alttaki not görünürlüğü, o.glow
  c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = '#FBFAF6'; c.fillRect(0, 0, w, h); c.shadowColor = 'transparent';
  c.fillStyle = '#2C3E72'; c.fillRect(0, 0, w, 110); txt(c, 'İŞ İLANI', 40, 56, 46, { align: 'left', color: '#fff' }); txt(c, 'Satış Uzmanı', w - 40, 58, 36, { align: 'right', font: BOLD, color: '#BFD0FF' });
  const sec = ['Aranan nitelikler', 'Görev tanımı', 'Yan haklar', 'Başvuru'];
  let yy = 170; for (let k = 0; k < 4 && yy < h - 120; k++) { txt(c, sec[k], 40, yy, 34, { align: 'left', font: BOLD, color: '#2C3E72' }); yy += 50; for (let i = 0; i < 5 && yy < h - 120; i++) { c.fillStyle = '#C9CCD6'; rr(c, 40, yy - 8, (w - 80) * (0.6 + 0.4 * hsh(k * 7 + i)), 16, 8); c.fill(); yy += 38; } yy += 30; }
  if (o.note) { c.globalAlpha = o.note; if (o.glow) glow(c, w / 2, h - 60, 320, '255,138,31', 0.5 * o.glow); txt(c, 'Not: Mesajınıza "turuncu" yazın.', 40, h - 60, o.noteSize || 22, { align: 'left', font: MONO, color: o.glow ? ORG : '#9AA0AE' }); c.globalAlpha = 1; }
  c.restore();
}
function magnifier(c, x, y, r, z, drawFn) {   // drawFn sahneyi çizer, (x,y) etrafında z kat büyütülmüş gösterilir
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.clip(); c.fillStyle = '#fff'; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.translate(x, y); c.scale(z, z); c.translate(-x, -y); drawFn(); c.restore();
  c.strokeStyle = INK; c.lineWidth = 22; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.strokeStyle = '#C9CED8'; c.lineWidth = 10; c.stroke();
  c.strokeStyle = INK; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + r * 0.72, y + r * 0.72); c.lineTo(x + r * 1.25, y + r * 1.25); c.stroke(); c.strokeStyle = '#6B4A2E'; c.lineWidth = 32; c.stroke();
}
function miniCV(c, x, y, w, name, col, stars, rot) { const h = w * 1.414; c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 30; c.fillStyle = '#fff'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h * 0.16); txt(c, name, 0, -h / 2 + h * 0.08, w * 0.1, { color: '#fff' });
  for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 === 0 ? col : '#C9CCD6'; rr(c, -w * 0.4, -h / 2 + h * 0.24 + i * h * 0.075, w * (i % 3 === 0 ? 0.4 : 0.8 - hsh(i + stars) * 0.25), h * 0.022, 4); c.fill(); }
  for (let i = 0; i < stars; i++) { c.fillStyle = '#FFC53D'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? w * 0.025 : w * 0.06; c.lineTo(w * 0.3 - i * w * 0.14 + Math.cos(a) * r, h * 0.4 + Math.sin(a) * r); } c.fill(); }
  c.restore(); }
SC.g_hook = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1A1F3A'], [1, '#0B0E1E']]); c.fillRect(0, 0, W, H); glow(c, 540, 1000, 800, '255,138,31', 0.12 + 0.1 * seg(lt, 1.2, 2));
  const sy = lerp(260, -900, ease(seg(lt, 0, 1.4)));   // ilan aşağı kayar
  const draw = () => ilanDoc(c, 190, sy, 700, 2000, { note: 1, glow: seg(lt, 1.3, 1.8), noteSize: 22 });
  draw();
  const mx = 445, my = sy + 1940, p = easeOutBack(seg(lt, 1.2, 1.6));
  if (p > 0) { c.save(); c.translate(mx, my); c.scale(p, p); c.translate(-mx, -my); magnifier(c, mx, my, 330, 1.85, draw); c.restore(); }
  const q = easeOutBack(seg(lt, 2.0, 2.3)); if (q > 0) { c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, 'KİMSE OKUMADI', '#FF3B5C', 60, '#fff'); c.restore(); }
};
SC_CAPY.g_hook = 1640;
SC.g_count = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6;
  c.fillStyle = '#10142A'; c.fillRect(0, 0, W, H);
  const lit = [3, 17, 28, 41, 55, 62, 77, 84, 96];
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40);
  for (let i = 0; i < 100; i++) { const col = i % 10, row = Math.floor(i / 10), x = 135 + col * 90, y = 330 + row * 100, a = seg(lt, i * 0.012, i * 0.012 + 0.2);
    if (a <= 0) continue; const on = lit.includes(i) && lt > t2 + 0.3 + lit.indexOf(i) * 0.12, dim = lt > t2 + 0.2 && !on;
    c.save(); c.globalAlpha = a * (dim ? 0.25 : 1); if (on) glow(c, x, y, 80, '255,138,31', 0.7);
    head(c, x, y, 34, [PP.B, PP.EL, PP.A, PP.S, PP.O, PP.MR, PP.Z, PP.SE, PP.C][i % 9], { expr: on ? 'smile' : 'neutral', blink: blinkAt(T, i) }); c.restore(); }
  c.restore();
  const n = lt < t2 ? Math.round(100 * seg(lt, 0, 1.2)) : lit.filter((_, k) => lt > t2 + 0.3 + k * 0.12).length;
  c.save(); c.translate(540, 230); pillT(c, 0, 0, lt < t2 + 0.3 ? `${lt < t2 ? n : 100} BAŞVURU` : `${n} KİŞİ FARK ETTİ`, lt < t2 + 0.3 ? '#FFFFFF' : ORG, 60); c.restore();
};
SC_CAPY.g_count = 1560;
SC.g_berk = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 60); c.drawImage(cached('cafe', W, H, cafe), 0, 0);
  person(c, 540, 900, 1.15, PP.B, { T, expr: lt > 1.2 ? 'grin' : 'focus', arms: 'phone', look: [0.4, 0.6] }); c.restore();
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { c.save(); c.translate(540, 420); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -300, -120, 600, 240, 26); c.fill(); ink(c, 6); txt(c, 'Satış Uzmanı', 0, -50, 50, { color: INK }); const k = seg(lt, 0.5, 1.2); c.fillStyle = '#E5E7EE'; rr(c, -240, 20, 480, 50, 25); c.fill(); c.fillStyle = '#3DDC84'; rr(c, -240, 20, 480 * k, 50, 25); c.fill(); txt(c, k < 1 ? 'Gönderiliyor…' : 'GÖNDERİLDİ', 0, 46, 32, { font: BOLD, color: INK }); c.restore(); }
  const q = easeOutBack(seg(lt, 1.3, 1.6)); if (q > 0) { c.save(); c.translate(820, 640); c.rotate(0.08); c.scale(q, q); pillT(c, 0, 0, '12 SANİYE', '#FFC53D', 48); c.restore(); }
};
SC_CAPY.g_berk = 1700;
SC.g_defne = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, -30); c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 540, 900, 1.15, PP.EL, { T, expr: 'focus', arms: 'type', look: [0, 0.4 + 0.3 * Math.sin(T * 3)] });
  c.fillStyle = '#C3C7D1'; rr(c, 280, 1030, 520, 300, 20); c.fill(); ink(c, 7); glow(c, 540, 1000, 520, '120,190,255', 0.3); c.restore();
  // yan panel: ilan kayıyor, kaydırma çubuğu inişi
  c.save(); c.translate(60, 220); c.fillStyle = 'rgba(10,14,30,0.85)'; rr(c, 0, 0, 330, 520, 24); c.fill(); c.beginPath(); c.rect(10, 10, 290, 500); c.clip();
  ilanDoc(c, 20, 20 - seg(lt, 0.3, s.d * 0.9) * 1500, 270, 2000, { note: 1, noteSize: 13 }); c.restore();
  const sb = seg(lt, 0.3, s.d * 0.9); c.fillStyle = ORG; rr(c, 370, 240 + sb * 440, 12, 60, 6); c.fill();
  const p = easeOutBack(seg(lt, 1.0, 1.3)); if (p > 0) { c.save(); c.translate(780, 330); c.scale(p, p); pillT(c, 0, 0, 'SONUNA KADAR', ORG, 46); c.restore(); }
};
SC_CAPY.g_defne = 1690;
SC.g_note = (c, lt, s, T) => {
  const u = U(lt, s), full = 'Mesajınıza "turuncu" yazın.', n = Math.floor(seg(lt, 0.9, 2.0) * full.length);
  c.fillStyle = '#0B0E1E'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, -60);
  c.fillStyle = '#FBFAF6'; rr(c, 90, 520, 900, 520, 26); c.fill(); ink(c, 7); glow(c, 540, 780, 560, '255,138,31', 0.25 + 0.15 * Math.sin(T * 4));
  txt(c, 'Not:', 150, 620, 46, { align: 'left', font: MONO, color: '#9AA0AE' });
  const words = full.slice(0, n); c.font = `50px ${MONO}`; txt(c, words, 150, 760, 50, { align: 'left', font: MONO, color: INK });
  if (n >= full.length) { c.save(); c.strokeStyle = ORG; c.lineWidth = 10; const sw = c.measureText('Mesajınıza "').width, tw = c.measureText('turuncu').width, pr = seg(lt, 2.1, 2.5); c.beginPath(); c.moveTo(150 + sw, 800); c.lineTo(150 + sw + tw * pr, 800); c.stroke(); c.restore(); }
  c.restore();
  const p = easeOutBack(seg(lt, 2.4, 2.7)); if (p > 0) { c.save(); c.translate(540, 1240); c.scale(p, p); c.rotate(-0.05); pillT(c, 0, 0, 'TURUNCU', ORG, 110, '#fff'); c.restore(); }
};
SC_CAPY.g_note = 1640;
SC.g_strong = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.3;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#24324F'], [1, '#121A2C']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40);
  miniCV(c, 330, 780, 400, 'BERK K.', PP.B.shirt, 3, -0.05); miniCV(c, 780, 800, 320, 'DEFNE A.', PP.EL.shirt, 1, 0.05);
  c.restore();
  head(c, 330, 360, 90, PP.B, { expr: 'smug', blink: blinkAt(T) }); head(c, 780, 420, 76, PP.EL, { expr: 'worried', blink: blinkAt(T, 1) });
  const p = easeOutBack(seg(lt, t2 + 0.2, t2 + 0.5)); if (p > 0) { c.save(); c.translate(330, 1180); c.scale(p, p); pillT(c, 0, 0, '3 YIL DENEYİM', '#FFC53D', 56); c.restore(); }
  const q = easeOutBack(seg(lt, t2 + 0.6, t2 + 0.9)); if (q > 0) { c.save(); c.translate(780, 1180); c.scale(q, q); pillT(c, 0, 0, '1 YIL', '#9AA6C8', 50); c.restore(); }
};
SC_CAPY.g_strong = 1560;
SC.g_search = (c, lt, s, T) => {
  const u = U(lt, s), word = 'turuncu', n = Math.floor(seg(lt, 1.6, 2.4) * word.length);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); c.drawImage(cached('office', W, H, office), 0, 0); c.restore();
  person(c, 300, 1020, 0.95, PP.HR, { T, expr: 'focus', arms: 'type', look: [0.8, -0.3] });
  c.save(); c.translate(560, 380); c.fillStyle = '#fff'; rr(c, 0, 0, 470, 700, 26); c.fill(); ink(c, 7); c.fillStyle = '#2C3E72'; rr(c, 0, 0, 470, 90, [26, 26, 0, 0]); c.fill(); txt(c, 'Gelen kutusu · 100', 235, 48, 34, { color: '#fff' });
  c.fillStyle = '#EEF0F5'; rr(c, 24, 110, 422, 70, 35); c.fill(); txt(c, word.slice(0, n) + (Math.floor(T * 3) % 2 ? '|' : ''), 70, 147, 36, { align: 'left', font: MONO, color: ORG });
  for (let i = 0; i < 8; i++) { const y = 210 + i * 60; c.fillStyle = '#C9CCD6'; rr(c, 30, y, 380 - hsh(i) * 120, 20, 10); c.fill(); }
  c.restore();
  const p = easeOutBack(seg(lt, 0.4, 0.7)); if (p > 0) { c.save(); c.translate(300, 560); c.scale(p, p); c.fillStyle = '#FBFAF6'; c.beginPath(); c.arc(0, 0, 120, 0, 6.283); c.fill(); ink(c, 7); txt(c, 'Ctrl', 0, -26, 44, { color: INK }); txt(c, '+ F', 0, 36, 54, { color: ORG }); c.restore(); }
};
SC_CAPY.g_search = 1700;
SC.g_cut = (c, lt, s, T) => {
  const u = U(lt, s), k = seg(lt, 0.2, s.d * 0.85), n = Math.round(lerp(100, 9, ease(k)));
  c.fillStyle = '#1A0F16'; c.fillRect(0, 0, W, H); glow(c, 540, 1500, 600, '255,59,92', 0.2);
  for (let i = 0; i < 60; i++) { const st = hsh(i) * 0.8, p = seg(k, st, st + 0.25); if (p <= 0 || p >= 1) continue; const x0 = 120 + hsh(i * 3) * 840, y = lerp(200, 1450, ease(p)), x = lerp(x0, 540, ease(p)); c.save(); c.translate(x, y); c.rotate(p * 6 + i); c.globalAlpha = 1 - p * 0.3; c.fillStyle = '#fff'; c.fillRect(-60, -40, 120, 80); c.strokeStyle = '#999'; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, -40); c.lineTo(0, 5); c.lineTo(60, -40); c.stroke(); c.restore(); }
  // çöp kutusu
  c.save(); c.translate(540, 1530); c.fillStyle = '#5A6070'; rr(c, -170, -150, 340, 280, 26); c.fill(); ink(c, 7); c.fillStyle = '#7A8090'; rr(c, -200, -190, 400, 50, 20); c.fill(); ink(c, 6); for (let i = -1; i <= 1; i++) { c.strokeStyle = '#3A3F4C'; c.lineWidth = 12; c.beginPath(); c.moveTo(i * 80, -100); c.lineTo(i * 80, 90); c.stroke(); } c.restore();
  // Berk'in maili
  const bp = seg(lt, s.d * 0.45, s.d * 0.75); if (bp > 0 && bp < 1) { const y = lerp(300, 1450, ease(bp)); c.save(); c.translate(lerp(760, 540, bp), y); c.rotate(bp * 3); c.fillStyle = '#fff'; c.fillRect(-90, -60, 180, 120); ink(c, 5); head(c, 0, 0, 40, PP.B, { expr: 'shock' }); c.restore(); }
  c.save(); c.translate(540, 260); pillT(c, 0, 0, `${n} BAŞVURU`, n <= 9 ? ORG : '#fff', 76); c.restore();
  if (lt > s.d * 0.6) { txt(c, '91 ELENDİ', 540, 420, 64, { color: '#FF3B5C', rot: -0.06, alpha: seg(lt, s.d * 0.6, s.d * 0.7) }); }
};
SC_CAPY.g_cut = 1060;
SC.g_interview = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.12, 1.0, ease(u)), 0, 0); c.drawImage(cached('interviewRoom', W, H, interviewRoom), 0, 0);
  person(c, 300, 900, 1.0, PP.EL, { T, expr: 'smile', arms: 'down', look: [0.6, 0] }); person(c, 790, 900, 1.0, PP.HR, { T, expr: 'smile', arms: 'point', look: [-0.6, 0], seed: 2 }); c.restore();
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { c.save(); c.translate(540, 330); c.scale(p, p); c.rotate(-0.04); pillT(c, 0, 0, 'MÜLAKAT', '#3DDC84', 80); c.restore(); }
  for (let i = 0; i < 18; i++) { const q = ((lt * 0.5 + hsh(i)) % 1); c.save(); c.translate(hsh(i * 7) * W, -40 + q * 900); c.rotate(q * 10 + i); c.fillStyle = [ORG, '#FFC53D', '#3DDC84'][i % 3]; c.fillRect(-10, -5, 20, 10); c.restore(); }
};
SC_CAPY.g_interview = 1720;
SC.g_final = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2A1608'], [1, '#120A04']]); c.fillRect(0, 0, W, H); glow(c, 540, 760, 800, '255,138,31', 0.35);
  c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, -40);
  head(c, 300, 560, 120, PP.B, { expr: 'sad', blink: blinkAt(T), look: [0.5, 0.3] }); head(c, 780, 560, 120, PP.EL, { expr: 'proud', blink: blinkAt(T, 1), look: [-0.4, 0] });
  txt(c, '3 YIL DENEYİM', 300, 780, 40, { color: '#9AA6C8' }); c.strokeStyle = '#FF3B5C'; c.lineWidth = 8; c.beginPath(); c.moveTo(150, 780); c.lineTo(450, 780); c.stroke(); txt(c, 'TALİMATI OKUDU', 780, 780, 40, { color: ORG });
  c.restore();
  const p = easeOutBack(seg(lt, 0.6, 1.0)); if (p > 0) { c.save(); c.translate(540, 1080); c.scale(p, p); c.fillStyle = '#FBFAF6'; rr(c, -360, -110, 720, 220, 30); c.fill(); ink(c, 7); txt(c, 'İLK ŞART', 0, -40, 44, { color: '#9AA0AE' }); txt(c, 'TALİMATI OKUMAK', 0, 30, 64, { color: ORG }); c.restore(); }
};
SC_CAPY.g_final = 1560;
