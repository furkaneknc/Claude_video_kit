// ===== B54 "Kraliçenin şifreli mektupları" (Mary Stuart, 1578–84 → 2023). Palet: bordo + eski altın + mum ışığı ↔ modern ekran mavisi =====
const P54 = {
  PI: { shirt: '#2E2E35', shirtS: '#22222A', hair: '#9C9CA4', style: 'curly', glasses: 1, pants: '#2E2E35' },
  CS: { shirt: '#2E5A8A', shirtS: '#22446A', hair: '#2B211C', style: 'bald', must: 1, glasses: 1, pants: '#333' },
  AS: { shirt: '#5A6B3B', shirtS: '#45522C', hair: '#141210', style: 'slick', glasses: 1, pants: '#333' },
  MQ: { shirt: '#5A1E2E', shirtS: '#441622', hair: '#8A4A2A', style: 'bun', pants: '#5A1E2E' },
  WG: { shirt: '#1E1E26', shirtS: '#141418', hair: '#2B211C', style: 'slick', must: 1, pants: '#1E1E26' },
};
const BOR = '#5A1E2E', OGOLD = '#D9A84A', SCR = '#0E2A4A';
// kendi çizimimiz: şifre sembolleri (geometrik + harf benzeri)
function csym(c, x, y, s, k, col = '#3A2414') { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 5; c.lineCap = 'round'; const L = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
  switch (k % 12) { case 0: c.beginPath(); c.arc(0, 0, 14, 0, 6.283); c.stroke(); break; case 1: L(-14, 14, 0, -16, 14, 14); break; case 2: L(-14, -14, 14, 14); L(14, -14, -14, 14); break; case 3: c.strokeRect(-12, -12, 24, 24); break; case 4: L(-14, 0, 14, 0); L(0, -14, 0, 14); c.beginPath(); c.arc(0, 0, 5, 0, 6.283); c.fill(); break;
    case 5: c.beginPath(); c.arc(0, 4, 14, Math.PI, 0); c.stroke(); L(0, 4, 0, -16); break; case 6: L(-12, -16, 12, -16, -12, 16, 12, 16); break; case 7: c.beginPath(); c.arc(-6, 0, 10, 0, 6.283); c.stroke(); L(4, -16, 4, 16); break; case 8: L(-14, 16, -14, -16, 14, 16, 14, -16); break; case 9: c.beginPath(); c.moveTo(-14, -10); c.bezierCurveTo(14, -20, -14, 20, 14, 10); c.stroke(); break; case 10: L(0, -16, 14, 0, 0, 16, -14, 0, 0, -16); break; default: L(-14, -14, 14, -14); L(0, -14, 0, 16); L(-8, 6, 8, 6); }
  c.restore(); }
function cipherPage(c, x, y, w, h, s, T, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.fillStyle = '#EADBB8'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(120,80,30,0.12)'; for (let i = 0; i < 20; i++) { ell(c, (hsh(i) - 0.5) * w, (hsh(i * 3) - 0.5) * h, 30 + hsh(i) * 60, 20); c.fill(); }
  const rows = o.rows ?? 12, per = o.per ?? 10; for (let r = 0; r < rows; r++) for (let k = 0; k < per; k++) { const a = o.reveal !== undefined ? clamp(o.reveal * rows * per - (r * per + k)) : 1; if (a <= 0) continue; const id = r * per + k, dec = o.decode !== undefined && hsh(id * 3) < o.decode;
    const xx = -w / 2 + 40 + k * (w - 80) / (per - 1), yy = -h / 2 + 50 + r * (h - 90) / (rows - 1); if (dec) txt(c, 'abcdefghilmnoprstu'[id % 18], xx, yy + 2, 30, { font: '"Times New Roman", serif', color: '#1F2A44' }); else csym(c, xx, yy, 0.8, id * 7 + r, '#3A2414'); }
  c.restore(); }
function archiveBg(c, T) { c.fillStyle = '#2A2420'; c.fillRect(0, 0, W, H); for (let r = 0; r < 6; r++) { c.fillStyle = '#4A3A2E'; c.fillRect(0, 160 + r * 200, W, 18); for (let i = 0; i < 16; i++) { c.fillStyle = ['#7A6A4A', '#5A4A6B', '#6B3B3B', '#8A7A5A'][(i + r) % 4]; c.fillRect(20 + i * 66, 40 + r * 200, 54, 120); ink(c, 2); } } liveBg(c, T, '255,220,160', 0.16); }
function queenHead(c, x, y, r, T, o = {}) { // kraliçe: kendi çizimimiz — yüz + taç + fırfırlı yaka
  c.save(); c.translate(x, y); c.fillStyle = '#F4EEDF'; for (let i = 0; i < 18; i++) { const a = Math.PI * (0.05 + i / 17 * 0.9); c.save(); c.rotate(0); c.beginPath(); c.ellipse(Math.cos(a) * r * 1.25, r * 0.95 + Math.sin(a) * r * 0.35, r * 0.22, r * 0.3, a, 0, 6.283); c.fill(); ink(c, r * 0.03); c.restore(); } c.restore();
  head(c, x, y, r, P54.MQ, { expr: o.expr || 'neutral', look: o.look || [0, 0], blink: blinkAt(T, 2.6) });
  c.save(); c.translate(x, y - r * 0.95); c.fillStyle = OGOLD; c.beginPath(); c.moveTo(-r * 0.6, 0); c.lineTo(-r * 0.7, -r * 0.55); c.lineTo(-r * 0.3, -r * 0.25); c.lineTo(0, -r * 0.7); c.lineTo(r * 0.3, -r * 0.25); c.lineTo(r * 0.7, -r * 0.55); c.lineTo(r * 0.6, 0); c.closePath(); c.fill(); ink(c, r * 0.04); [-0.7, 0, 0.7].forEach(k => { c.fillStyle = '#B8322A'; ell(c, k * r * 0.5, -r * 0.18, r * 0.07, r * 0.07); c.fill(); }); c.restore(); }

SC.hook = (c, lt, s, T) => {   // üç panel: piyanist · bilgisayarcı · astrofizikçi
  const u = U(lt, s); c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H);
  const P = [[P54.PI, '#3A2E4A', 'PİYANİST'], [P54.CS, '#1E3A5A', 'BİLGİSAYARCI'], [P54.AS, '#22304A', 'ASTROFİZİKÇİ']];
  P.forEach(([pp, bg, lab], i) => { const p = easeOut(seg(lt, i * 0.35, i * 0.35 + 0.4)); if (p <= 0) return; const y0 = 140 + i * 470; c.save(); c.beginPath(); c.rect(40 + (1 - p) * 1000, y0, 1000, 440); c.clip(); c.fillStyle = bg; c.fillRect(0, y0, W, 440); liveBg(c, T, '255,230,180', 0.12);
    if (i === 0) { c.fillStyle = '#141418'; c.fillRect(560, y0 + 250, 440, 160); for (let k = 0; k < 14; k++) { c.fillStyle = '#F4EEDF'; c.fillRect(575 + k * 30, y0 + 330, 26, 70); } }
    if (i === 1) { c.fillStyle = '#9AA4B0'; c.beginPath(); c.moveTo(580, y0 + 400); c.lineTo(980, y0 + 400); c.lineTo(950, y0 + 370); c.lineTo(610, y0 + 370); c.fill(); c.fillStyle = '#222'; rr(c, 620, y0 + 170, 320, 200, 10); c.fill(); for (let k = 0; k < 5; k++) { c.fillStyle = '#3DDC84'; c.fillRect(650, y0 + 200 + k * 30, 120 + hsh(k + Math.floor(T * 3)) * 140, 10); } }
    if (i === 2) { c.strokeStyle = '#C9C9D0'; c.lineWidth = 30; c.beginPath(); c.moveTo(640, y0 + 380); c.lineTo(900, y0 + 160); c.stroke(); for (let k = 0; k < 20; k++) { c.fillStyle = '#fff'; c.fillRect(600 + hsh(k) * 420, y0 + 20 + hsh(k * 3) * 200, 4, 4); } }
    head(c, 280, y0 + 250, 130, pp, { expr: 'focus', look: [0.7, 0], blink: blinkAt(T + i, 2.5) }); c.restore(); pillT(c, 780 - (1 - p) * 0, y0 + 60, lab, '#F4EEDF', 40); });
  c.strokeStyle = '#F4EEDF'; c.lineWidth = 6; P.forEach((_, i) => { c.strokeRect(40, 140 + i * 470, 1000, 440); });
};
SC_CAPY.hook = 1720;
SC.archive = (c, lt, s, T) => {   // Fransız arşivi: "İTALYA" klasörü çekilir, şifreli sayfa çıkar
  const u = U(lt, s), t2 = s.bt[1] ?? 1.8; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); archiveBg(c, T);
  const pull = ease(seg(lt, 0.2, 0.9)); c.save(); c.translate(540, 1060 - pull * 160); c.rotate(-0.05 * pull); c.fillStyle = '#C9A46A'; rr(c, -300, -380, 600, 760, 12); c.fill(); ink(c, 6); c.fillStyle = '#F4EEDF'; rr(c, -180, -330, 360, 90, 8); c.fill(); ink(c, 3); txt(c, 'ITALIE', 0, -284, 52, { font: '"Times New Roman", serif', color: INK }); c.restore();
  if (lt > 0.8) cipherPage(c, 540, 1200, 620, 640, easeOutBack(seg(lt, 0.8, 1.2)) * 0.9, T, { rot: 0.04, rows: 8, per: 8 }); c.restore();
  txt(c, 'FRANSA · ARŞİV', 540, 250, 76 * easeOutBack(seg(lt, 0, 0.3)), { color: OGOLD, stroke: INK, sw: 12 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 380); c.scale(q, q); c.rotate(-0.05); pillT(c, 0, 0, 'YANLIŞ KLASÖR?', '#B8322A', 50, '#fff'); c.restore(); }
};
SC_CAPY.archive = 1690;
SC.symbols = (c, lt, s, T) => {   // semboller yağar, sayaç 200
  const t2 = s.bt[1] ?? 0.8; c.fillStyle = '#EADBB8'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.1);
  for (let i = 0; i < 70; i++) { const p = ease(seg(lt, i * 0.02, i * 0.02 + 0.5)); if (p <= 0) continue; csym(c, 80 + (i % 10) * 102, 300 + Math.floor(i / 10) * 150 - (1 - p) * 200, 1.4 * p, i * 5 + 1); }
  const n = Math.floor(ease(seg(lt, Math.min(t2, 0.6), s.d * 0.9)) * 200); c.save(); c.translate(540, 1420); c.fillStyle = '#1B1A1E'; rr(c, -260, -100, 520, 200, 20); c.fill(); ink(c, 6); txt(c, String(n), 0, 6, 120, { font: MONO, color: OGOLD }); c.restore(); txt(c, 'FARKLI SEMBOL', 540, 1580, 50, { color: INK, alpha: seg(lt, 0.4, 0.7) });
};
SC_CAPY.symbols = 1720;
SC.crack = (c, lt, s, T) => {   // ekran: semboller harfe dönüşüyor, ilerleme çubuğu
  const u = U(lt, s); c.fillStyle = SCR; c.fillRect(0, 0, W, H); liveBg(c, T, '80,200,255', 0.16);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); c.fillStyle = '#0A1A2E'; rr(c, 80, 280, 920, 1100, 24); c.fill(); c.strokeStyle = '#3DDC84'; c.lineWidth = 4; rr(c, 80, 280, 920, 1100, 24); c.stroke();
  cipherPage(c, 540, 780, 820, 820, 0.95, T, { rows: 10, per: 9, decode: ease(seg(lt, 0.2, s.d)) }); const pr = ease(seg(lt, 0.1, s.d)); c.fillStyle = '#1E3A5A'; rr(c, 140, 1260, 800, 50, 25); c.fill(); c.fillStyle = '#3DDC84'; rr(c, 140, 1260, 800 * pr, 50, 25); c.fill(); txt(c, `%${Math.round(pr * 100)}`, 540, 1350, 46, { font: MONO, color: '#3DDC84' }); c.restore();
  txt(c, 'ŞİFRE KIRILIYOR', 540, 200, 76, { color: '#3DDC84', alpha: 0.6 + 0.4 * Math.sin(T * 6) });
};
SC_CAPY.crack = 1640;
SC.french = (c, lt, s, T) => {   // dil FRANSIZCA, yazan bir kadın (soru işaretli silüet)
  const t2 = s.bt[1] ?? 1.2; c.fillStyle = BOR; c.fillRect(0, 0, W, H); liveBg(c, T, '255,220,160', 0.2);
  const q = easeOutBack(seg(lt, 0, 0.3)); c.save(); c.translate(540, 420); c.scale(q, q); pillT(c, 0, 0, 'FRANSIZCA', '#F4EEDF', 76); c.restore();
  if (lt > t2) { const p = easeOutBack(seg(lt, t2, t2 + 0.35)); c.save(); c.translate(540, 1000); c.scale(p, p); c.fillStyle = '#1B1A1E'; ell(c, 0, -120, 150, 160); c.fill(); c.beginPath(); c.moveTo(-260, 380); c.quadraticCurveTo(-200, 40, 0, 40); c.quadraticCurveTo(200, 40, 260, 380); c.fill(); ell(c, 0, -290, 70, 60); c.fill(); txt(c, '?', 0, -110, 170, { color: OGOLD }); c.restore(); txt(c, 'BİR KADIN', 540, 1480, 90 * p, { color: OGOLD, stroke: INK, sw: 12 }); }
};
SC_CAPY.french = 1680;
SC.clues = (c, lt, s, T) => {   // üç ipucu kartı: ESARET · OĞLUM · WALSINGHAM
  const t2 = s.bt[1] ?? 0.9, t3 = s.bt[2] ?? 2; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.16);
  txt(c, '3 İPUCU', 540, 330, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: OGOLD, stroke: INK, sw: 14 });
  [['ESARET', t2, 620], ['OĞLUM', t2 + 0.35, 960], ['WALSINGHAM', t3, 1300]].forEach(([w, t0, y], i) => { const p = easeOutBack(seg(lt, t0, t0 + 0.3)); if (p > 0) wcard(c, 540, y, 0.72 * p, w, { rot: (i - 1) * 0.04, hl: i === 2, sub: i === 2 ? 'casus şefi' : '' }); });
};
SC_CAPY.clues = 1660;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "KİM YAZDI?" + üç ipucu kartı
  const t2 = s.bt[1] ?? 1.5; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'KİM YAZDI?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  ['ESARET', 'OĞLUM', 'WALSINGHAM'].forEach((w, i) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.12, 0.5 + i * 0.12)); if (p > 0) wcard(c, 540, 770 + i * 265, 0.64 * p, w, { rot: (i - 1) * 0.03 }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // perde açılır: kraliçe portresi + MARY STUART
  const t2 = s.bt[1] ?? 1.3; c.fillStyle = BOR; c.fillRect(0, 0, W, H); glow(c, 540, 800, 600, '255,220,150', 0.4);
  c.save(); c.translate(540, 820); c.fillStyle = OGOLD; rr(c, -340, -440, 680, 880, 20); c.fill(); ink(c, 8); c.fillStyle = '#2A1E2A'; rr(c, -300, -400, 600, 800, 12); c.fill(); c.restore();
  queenHead(c, 540, 760, 190, T, { expr: 'neutral' });
  const op = ease(seg(lt, 0, 0.8)); c.fillStyle = '#7A1E2E'; c.fillRect(0, 0, W / 2 * (1 - op), H); c.fillRect(W - W / 2 * (1 - op), 0, W / 2 * (1 - op), H);
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1380); c.scale(q, q); pillT(c, 0, 0, 'MARY STUART', OGOLD, 80); c.restore(); }
  txt(c, 'İSKOÇ KRALİÇESİ', 540, 250, 70, { color: '#F4EEDF', stroke: INK, sw: 10, alpha: seg(lt, 0.3, 0.6) });
};
SC_CAPY.reveal = 1640;
SC.queen = (c, lt, s, T) => {   // parmaklıklı pencere: 19 yıl; mum söner
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4; c.fillStyle = '#1E1820'; c.fillRect(0, 0, W, H); c.fillStyle = '#3A3040'; rr(c, 300, 260, 480, 560, 12); c.fill(); c.fillStyle = 'rgba(160,190,230,0.35)'; c.fillRect(320, 280, 440, 520);
  c.strokeStyle = '#141418'; c.lineWidth = 18; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(360 + i * 90, 270); c.lineTo(360 + i * 90, 810); c.stroke(); } shaft(c, 540, 280, 400, 1500, 200, 500, '200,220,255', 0.18);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); man(c, 540, 1100, 0.95, P54.MQ, { T, expr: 'sad', arms: 'hold', look: [0, -0.5] }); c.restore();
  const yr = Math.round(lerp(0, 19, ease(seg(lt, 0, t2)))); txt(c, `${yr} YIL`, 540, 180, 110, { font: MONO, color: OGOLD, stroke: INK, sw: 12 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1460); c.scale(q, q); pillT(c, 0, 0, '1587', '#B8322A', 70, '#fff'); c.restore(); }
};
SC_CAPY.queen = 1650;
SC.letters = (c, lt, s, T) => {   // mektup yığını: 50+ ve 400+ YIL
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1; c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  const n = Math.floor(ease(seg(lt, 0, t2)) * 55); for (let i = 0; i < Math.min(n, 30); i++) { c.save(); c.translate(540 + (hsh(i) - 0.5) * 300, 1250 - i * 18); c.rotate((hsh(i * 3) - 0.5) * 0.3); c.fillStyle = i % 2 ? '#EADBB8' : '#E2D0A8'; c.fillRect(-200, -60, 400, 120); ink(c, 3); c.fillStyle = BOR; ell(c, 0, 0, 24, 24); c.fill(); c.restore(); }
  txt(c, `${n}+`, 540, 360, 160, { font: MONO, color: OGOLD, stroke: INK, sw: 14 }); txt(c, 'MEKTUP', 540, 490, 56, { color: '#F4EEDF' });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 700); c.scale(q, q); pillT(c, 0, 0, '400+ YIL OKUNAMADI', '#B8322A', 54, '#fff'); c.restore(); }
};
SC_CAPY.letters = 1700;
SC.final = (c, lt, s, T) => {   // 2023: üç amatör sevinçle, mektuplar uçuşur; döngü flaşı
  const u = U(lt, s); c.fillStyle = SCR; c.fillRect(0, 0, W, H); liveBg(c, T, '255,230,160', 0.22);
  for (let i = 0; i < 12; i++) { const p = (lt * 0.5 + hsh(i)) % 1; c.save(); c.translate(100 + hsh(i * 3) * 880, 1500 - p * 1300); c.rotate(p * 4 + i); c.fillStyle = '#EADBB8'; c.fillRect(-70, -45, 140, 90); ink(c, 3); c.restore(); }
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); [P54.PI, P54.CS, P54.AS].forEach((P, i) => man(c, 230 + i * 310, 1100, 0.85, P, { T, expr: 'laugh', arms: 'up', seed: i, look: [0, -0.3] })); c.restore();
  txt(c, '2023', 540, 330, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: OGOLD, stroke: INK, sw: 20 }); const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(540, 480); c.scale(q, q); pillT(c, 0, 0, 'ÇÖZÜLDÜ', '#3DDC84', 60); c.restore(); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1680;
