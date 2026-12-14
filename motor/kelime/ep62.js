// ===== B62 "Kart masasından kalkmayan kont" (Sandwich Kontu, 1760'lar Londra). Mekân: mumlu kart kulübü, yeşil çuha masa; palet: zümrüt yeşili + mum altını + kızarmış ekmek =====
const P62 = {
  EARL: { shirt: '#8E2626', shirtS: '#6A1A1A', hair: '#EDEDE8', style: 'curly', pants: '#3A2A20', tie: '#F4EEDF' },
  SERV: { shirt: '#2A2A30', shirtS: '#1E1E24', hair: '#D8D8D8', style: 'slick', pants: '#2A2A30', tie: '#F4EEDF' },
  G1: { shirt: '#2F4A6B', shirtS: '#223854', hair: '#E8E4DC', style: 'curly', pants: '#3A2A20' },
  G2: { shirt: '#5A3A5A', shirtS: '#432A43', hair: '#E8E4DC', style: 'curly', must: 1, pants: '#3A2A20' },
};
function sandwich(c, x, y, s, open = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#D8A060'; rr(c, -110, 20 + open * 40, 220, 40, 16); c.fill(); ink(c, 4); c.fillStyle = '#8E3A2A'; rr(c, -100, 0, 200, 26, 10); c.fill(); ink(c, 3); c.fillStyle = '#6A9A3A'; for (let k = 0; k < 6; k++) { ell(c, -90 + k * 36, -4, 20, 8); c.fill(); } c.fillStyle = '#E0AE6E'; rr(c, -110, -40 - open * 40, 220, 40, 16); c.fill(); ink(c, 4); c.fillStyle = 'rgba(120,70,30,0.4)'; for (let k = 0; k < 8; k++) ell(c, -80 + k * 22, -22 - open * 40, 3, 2), c.fill(); c.restore(); }
function clubTable(c, T) { bgClub(c, T, { table: false }); }
function frontTable(c) { c.fillStyle = '#5A3A22'; ell(c, 540, 1500, 600, 190); c.fill(); c.fillStyle = '#2F6B4A'; ell(c, 540, 1480, 560, 160); c.fill(); ink(c, 5); for (let k = 0; k < 7; k++) { c.save(); c.translate(300 + k * 80, 1470 + (k % 2) * 30); c.rotate((hsh(k) - 0.5) * 0.8); c.fillStyle = '#F6ECD6'; rr(c, -30, -44, 60, 88, 8); c.fill(); c.strokeStyle = '#C9A24A'; c.lineWidth = 3; c.stroke(); c.restore(); } c.fillStyle = '#C9A24A'; for (let k = 0; k < 12; k++) { ell(c, 720 + (k % 4) * 30, 1530 + Math.floor(k / 4) * 10, 18, 7); c.fill(); } }
function stack(c, x, y, s, n = 5) { for (let i = 0; i < n; i++) { c.save(); c.translate(x + i * 3, y - i * 5); c.rotate((hsh(i) - 0.5) * 0.2); c.fillStyle = '#F6ECD6'; rr(c, -40 * s, -58 * s, 80 * s, 116 * s, 8); c.fill(); c.strokeStyle = '#C9A24A'; c.lineWidth = 3; c.stroke(); c.restore(); } }

SC.hook = (c, lt, s, T) => {   // kont masada, iskambil elinde, kalkmıyor; diğerleri bekliyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); clubTable(c, T);
  man(c, 540, 1080, 1.05, P62.EARL, { T, expr: 'focus', arms: 'hold', look: [0, 0.5] }); man(c, 200, 1150, 0.8, P62.G1, { T, expr: 'smug', arms: 'cross', look: [0.6, 0], seed: 2 }); man(c, 880, 1150, 0.8, P62.G2, { T, expr: 'neutral', arms: 'hold', look: [-0.6, 0], seed: 3 }); frontTable(c); c.restore();
  for (let i = 0; i < 3; i++) wcard(c, 470 + i * 60, 1300, 0.28, '', { back: 1, rot: (i - 1) * 0.25 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, 'KALKMIYOR', '#FFC53D', 70); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // bugünkü kafe menüsü (kara tahta), bir satır gizli
  const u = U(lt, s); c.save(); cam(c, 1.2, 0, 0); bgClub(c, T, { table: false }); c.restore(); dimOver(c, 0.6);
  c.save(); c.translate(540, 820); c.scale(lerp(0.9, 1.0, easeOut(u)), lerp(0.9, 1.0, easeOut(u))); c.fillStyle = '#6A4A30'; rr(c, -380, -480, 760, 960, 20); c.fill(); ink(c, 6); c.fillStyle = '#23302A'; rr(c, -350, -450, 700, 900, 12); c.fill();
  txt(c, 'MENÜ', 0, -360, 80, { color: '#F4EEDF', font: '"Caveat", cursive' }); ['Çorba', 'Tost', '?', 'Salata', 'Kahve'].forEach((w, i) => { const y = -220 + i * 130; if (w === '?') { wcard(c, 0, y, 0.38, '', { back: 1 }); } else { txt(c, w, -200, y, 64, { color: '#E8E4DC', font: '"Caveat", cursive', align: 'left' }); c.setLineDash([6, 10]); c.strokeStyle = 'rgba(232,228,220,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, y); c.lineTo(250, y); c.stroke(); c.setLineDash([]); } }); c.restore();
  txt(c, 'HER MENÜDE', 540, 200, 84 * easeOutBack(seg(lt, 0.4, 0.7)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1760'lar, Londra: kulüp salonu
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); clubTable(c, T); c.restore();
  txt(c, "1760'LAR", 540, 1100, 150 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1250); c.scale(q, q); pillT(c, 0, 0, 'LONDRA', '#2F4A3A', 56, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.cards = (c, lt, s, T) => {   // saat hızla döner, kart yığınları büyür; sayaç 24 SAAT
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 120); clubTable(c, T); c.restore(); dimOver(c, 0.35);
  const h = Math.floor(ease(seg(lt, 0, s.d)) * 24); c.save(); c.translate(540, 520); c.fillStyle = '#F4EEDF'; ell(c, 0, 0, 170, 170); c.fill(); ink(c, 8); for (let k = 0; k < 12; k++) { const a = k * 0.5236; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(a) * 140, Math.sin(a) * 140); c.lineTo(Math.cos(a) * 158, Math.sin(a) * 158); c.stroke(); } const a = lt * 14; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 120, Math.sin(a) * 120); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a / 12) * 80, Math.sin(a / 12) * 80); c.stroke(); c.restore();
  stack(c, 260, 1300, 1, 2 + Math.floor(h / 3)); stack(c, 820, 1300, 1, 2 + Math.floor(h / 4));
  c.fillStyle = '#1B1A1E'; rr(c, 300, 780, 480, 130, 20); c.fill(); ink(c, 5); txt(c, `${h} SAAT`, 540, 848, 76, { font: MONO, color: lt > t2 ? '#FF6B4A' : '#FFC53D' });
};
SC_CAPY.cards = 1720;
SC.hungry = (c, lt, s, T) => {   // midesi guruldar; uzakta yemek tepsisi; kalkarsa oyun biter
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, lerp(1.1, 1.2, ease(u)), 0, 40); clubTable(c, T); man(c, 540, 1050, 1.1, P62.EARL, { T, expr: lt > t2 ? 'worried' : 'sad', arms: 'hold', look: [0.6, -0.2] }); frontTable(c); c.restore();
  bubble(c, 300, 560, 70, 'GURUL!', easeOutBack(seg(lt, 0.1, 0.4)) * (1 + 0.06 * Math.sin(T * 16)), { tail: 0.3 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(820, 420); c.scale(q, q); c.fillStyle = '#C9A24A'; ell(c, 0, 0, 130, 40); c.fill(); ink(c, 4); c.fillStyle = '#B8C0C8'; c.beginPath(); c.arc(0, -10, 110, Math.PI, 0); c.fill(); ink(c, 4); c.restore(); txt(c, 'KALKARSA: OYUN BİTER', 540, 260, 56 * q, { color: '#FF6B4A', stroke: INK, sw: 10 }); }
};
SC_CAPY.hungry = 1720;
SC.greasy = (c, lt, s, T) => {   // yağlı parmak izi kartın üstünde
  const u = U(lt, s); c.save(); cam(c, 1.3, 0, 200); clubTable(c, T); c.restore(); dimOver(c, 0.5);
  c.save(); c.translate(540, 880); c.scale(lerp(1.0, 1.1, ease(u)), lerp(1.0, 1.1, ease(u))); c.fillStyle = '#F6ECD6'; rr(c, -200, -290, 400, 580, 26); c.fill(); c.strokeStyle = '#C9A24A'; c.lineWidth = 8; c.stroke(); txt(c, 'K', -140, -220, 70, { color: '#B8322A' }); c.fillStyle = '#B8322A'; heart(c, 0, 0, 90, '#B8322A');
  const p = seg(lt, 0.3, 0.8); c.globalAlpha = p; c.fillStyle = 'rgba(160,110,30,0.45)'; for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(60, 120, 30 + k * 9, 40 + k * 11, 0.4, 0, 6.283); c.lineWidth = 4; c.strokeStyle = 'rgba(140,90,20,0.5)'; c.stroke(); } ell(c, 60, 120, 80, 100, 0.4); c.fill(); c.restore();
  txt(c, 'YAĞ!', 540, 300, 110 * easeOutBack(seg(lt, 0.5, 0.8)), { color: '#FF6B4A', stroke: INK, sw: 14 });
};
SC_CAPY.greasy = 1720;
SC.order = (c, lt, s, T) => {   // kont parmağını kaldırır; uşak eğilerek gelir
  const u = U(lt, s); c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 40); clubTable(c, T);
  man(c, 380, 1050, 1.0, P62.EARL, { T, expr: 'smug', arms: 'point', look: [0.6, 0] }); man(c, 800, 1060, 0.95, P62.SERV, { T, expr: 'focus', arms: 'hold', look: [-0.6, 0.2], tilt: 0.12, seed: 4 }); frontTable(c); c.restore();
  pillT(c, 800, 300, 'UŞAK', '#2A2A30', 56, '#fff'); bubble(c, 380, 560, 66, 'Bir emrim var!', easeOutBack(seg(lt, 0.1, 0.4)), { tail: -0.2 });
};
SC_CAPY.order = 1720;
SC.merge = (c, lt, s, T) => {   // BİRLEŞTİR: EKMEK + ET + EKMEK → ? (uygulamanın birleştirme mantığı)
  const t2 = s.bt[1] ?? 0.9; c.save(); cam(c, 1.2, 0, 160); clubTable(c, T); c.restore(); dimOver(c, 0.6);
  const a = easeOutBack(seg(lt, 0, 0.3)), b = easeOutBack(seg(lt, 0.2, 0.5)); const m = ease(seg(lt, t2 + 0.6, t2 + 1.2));
  const xs = [lerp(200, 540, m), 540, lerp(880, 540, m)]; [['EKMEK', a], ['ET', b], ['EKMEK', lt > t2 ? easeOutBack(seg(lt, t2, t2 + 0.3)) : 0]].forEach(([w, p], i) => { if (p > 0 && m < 1) wcard(c, xs[i], 760, 0.72 * p * (1 - m * 0.4), w, { rot: (i - 1) * 0.06 }); });
  if (m < 0.9) { txt(c, '+', 370, 760, 100 * a * (1 - m), { color: '#FFC53D', stroke: INK, sw: 10 }); if (lt > t2) txt(c, '+', 710, 760, 100 * (1 - m), { color: '#FFC53D', stroke: INK, sw: 10 }); }
  if (m > 0.5) { const q = easeOutBack(seg(lt, t2 + 1.0, t2 + 1.4)); glow(c, 540, 760, 400, '255,197,61', 0.6 * q); wcard(c, 540, 760, 0.8 * q, '', { back: 1 }); sandwich(c, 540, 1180, 1.6 * q); }
};
SC_CAPY.merge = 1640;
SC.table = (c, lt, s, T) => {   // masadakiler gülüyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); clubTable(c, T);
  man(c, 540, 1050, 1.0, P62.EARL, { T, expr: 'focus', arms: 'hold', look: [0, 0.4] }); sandwich(c, 540, 1240, 0.8); man(c, 200, 1120, 0.85, P62.G1, { T, expr: 'laugh', arms: 'laugh', look: [0.6, 0], seed: 2 }); man(c, 880, 1120, 0.85, P62.G2, { T, expr: 'laugh', arms: 'laugh', look: [-0.6, 0], seed: 3 }); frontTable(c); c.restore();
  txt(c, 'HA HA HA', 540, 300, 100 * easeOutBack(seg(lt, 0.1, 0.4)), { color: '#F4EEDF', stroke: INK, sw: 12, rot: Math.sin(T * 10) * 0.03 });
};
SC_CAPY.table = 1720;
SC.table2 = (c, lt, s, T) => {   // sonra hepsi aynısını istiyor
  const t2 = s.bt[1] ?? 0.9; c.save(); cam(c, 1.12, 0, 40); clubTable(c, T);
  man(c, 200, 1100, 0.9, P62.G1, { T, expr: lt > t2 ? 'grin' : 'shock', arms: 'up', look: [0.6, 0], seed: 2 }); man(c, 880, 1100, 0.9, P62.G2, { T, expr: lt > t2 ? 'grin' : 'shock', arms: 'up', look: [-0.6, 0], seed: 3 }); man(c, 540, 1060, 0.95, P62.EARL, { T, expr: 'smug', arms: 'hold', look: [0, 0.3] }); frontTable(c); c.restore();
  if (lt > t2) { bubble(c, 300, 520, 64, 'Bize de!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0.2 }); bubble(c, 780, 420, 64, 'Onunkinden!', easeOutBack(seg(lt, t2 + 0.2, t2 + 0.5)), { tail: -0.2 }); }
  for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, t2 + 0.4 + i * 0.15, t2 + 0.7 + i * 0.15)); if (p > 0) sandwich(c, 300 + i * 240, 1330, 0.6 * p); }
};
SC_CAPY.table2 = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "KONTUN UNVANI?" + EKMEK + ET = ?
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); clubTable(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'KONTUN UNVANI?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { wcard(c, 200, 920, 0.55 * p, 'EKMEK'); txt(c, '+', 370, 920, 80 * p, { color: '#FFC53D', stroke: INK, sw: 8 }); wcard(c, 540, 920, 0.55 * p, 'ET'); txt(c, '=', 710, 920, 80 * p, { color: '#FFC53D', stroke: INK, sw: 8 }); wcard(c, 880, 920, 0.55 * p, '', { back: 1 }); }
  txt(c, 'İPUCU: BUGÜN BİR YEMEK', 540, 1160, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // kart açılır: SANDWICH; kontun portresi + isim
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); clubTable(c, T); c.restore(); dimOver(c, 0.55);
  const f = seg(lt, 0.1, 0.45), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 540, 600, 0.9, f < 0.5 ? '' : 'SANDWICH', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl), sub: f >= 0.5 ? 'kontluğun adı' : '' });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); man(c, 540, 1080, 0.85 * q, P62.EARL, { T, expr: 'smile', arms: 'hold', look: [0, 0] }); sandwich(c, 540, 1300, 0.7 * q); pillT(c, 540, 1480, 'JOHN MONTAGU', '#F4EEDF', 52); }
};
SC_CAPY.reveal = 1640;
SC.final = (c, lt, s, T) => {   // dünyanın her yerinde aynı ad: SANDVİÇ kartı + menü tahtaları; döngü flaşı
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); clubTable(c, T); c.restore(); dimOver(c, 0.5);
  [['SANDWICH', 250, 520], ['SÁNDWICH', 830, 520], ['SANDVIČ', 250, 1100], ['SANDUÍCHE', 830, 1100]].forEach(([w, x, y], i) => { const p = easeOutBack(seg(lt, i * 0.2, 0.3 + i * 0.2)); if (p > 0) wcard(c, x, y, 0.45 * p, w, { rot: (i % 2 ? -1 : 1) * 0.06 }); });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); glow(c, 540, 810, 420, '255,197,61', 0.6 * q); wcard(c, 540, 810, 0.95 * q, 'SANDVİÇ', { hl: 1 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1640;
