// ===== B51 "OK bir şakadan doğdu" (1839 Boston → 1840 seçim). Palet: gazete sepyası + liman lacivert + seçim kırmızı/mavi =====
const P51 = {
  J1: { shirt: '#4A3A2E', shirtS: '#382C22', hair: '#2B211C', style: 'slick', must: 1, tie: '#F4EEDF', pants: '#2E2E35' },
  J2: { shirt: '#2E3A5A', shirtS: '#222B44', hair: '#C9862E', style: 'curly', tie: '#F4EEDF', pants: '#2E2E35' },
  VB: { shirt: '#1E1E26', shirtS: '#141418', hair: '#D8D8D8', style: 'bald', tie: '#F4EEDF', pants: '#1E1E26' },
  C1: { shirt: '#7A3B3B', shirtS: '#5E2A2A', hair: '#3A2A1E', style: 'tuft', pants: '#333', hat: ['flatcap', '#4A3B2E'] },
  C2: { shirt: '#3B4A6E', shirtS: '#2B3754', hair: '#C9862E', style: 'bun', pants: '#333' },
  C3: { shirt: '#5A6B3B', shirtS: '#45522C', hair: '#141210', style: 'slick', must: 1, pants: '#333', hat: ['fedora', '#2E2E35'] },
  C4: { shirt: '#8A6A9C', shirtS: '#6E5280', hair: '#5A3A28', style: 'long', pants: '#333' },
};
const GOLD = '#F2C14E', RED = '#C8372D', BLUE = '#24407A';
function okBubble(c, x, y, s, str, col) { c.save(); c.translate(x, y); c.scale(s, s); c.font = `60px ${BIG}`; const w = c.measureText(str).width + 60; c.fillStyle = col; rr(c, -w / 2, -50, w, 100, 30); c.fill(); ink(c, 5); c.beginPath(); c.moveTo(-20, 48); c.lineTo(-40, 85); c.lineTo(10, 48); c.fill(); txt(c, str, 0, 4, 60, { color: '#fff' }); c.restore(); }
function globe(c, x, y, r, T) { c.save(); c.translate(x, y); c.fillStyle = '#2E6BA8'; ell(c, 0, 0, r, r); c.fill(); c.save(); ell(c, 0, 0, r, r); c.clip(); c.fillStyle = '#4FA06A';
  for (let i = 0; i < 7; i++) { const a = (T * 0.3 + i * 0.9) % 6.283, xx = Math.cos(a) * r * 0.9; if (Math.sin(a) < -0.2) continue; ell(c, xx, (hsh(i) - 0.5) * r * 1.2, r * (0.18 + hsh(i * 3) * 0.2), r * (0.12 + hsh(i * 5) * 0.2)); c.fill(); } c.restore(); ell(c, 0, 0, r, r); ink(c, 8); c.restore(); }
function bostonBg(c, T) { c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#F0B878'], [0.6, '#F5D8A8'], [1, '#C9A46A']]); c.fillRect(0, 0, W, H); glow(c, 760, 520, 420, '255,230,180', 0.5);
  for (let i = 0; i < 9; i++) { const x = i * 125 - 20, h = 260 + hsh(i) * 260; c.fillStyle = i % 2 ? '#7A4A34' : '#8A5A3E'; c.fillRect(x, 1050 - h, 118, h); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(255,230,170,0.6)'; c.fillRect(x + 18 + (k % 2) * 50, 1080 - h + Math.floor(k / 2) * 80, 26, 40); } }
  c.fillStyle = '#E8E0C8'; c.fillRect(480, 560, 60, 250); c.beginPath(); c.moveTo(470, 560); c.lineTo(510, 420); c.lineTo(550, 560); c.fill(); ink(c, 4);
  c.fillStyle = '#2E4A6B'; c.fillRect(0, 1050, W, 900); c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 4; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo((i * 140 + T * 60) % 1200 - 60, 1120 + i * 60); c.lineTo((i * 140 + T * 60) % 1200 + 40, 1120 + i * 60); c.stroke(); }
  [[220, 1080], [830, 1130]].forEach(([x, y], i) => { const b = Math.sin(T * 2 + i) * 6; c.fillStyle = '#5A3A22'; c.beginPath(); c.moveTo(x - 150, y + b); c.lineTo(x + 150, y + b); c.lineTo(x + 110, y + 70 + b); c.lineTo(x - 110, y + 70 + b); c.fill(); ink(c, 5); c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(x, y + b); c.lineTo(x, y - 300 + b); c.stroke(); c.fillStyle = '#F4EEDF'; c.beginPath(); c.moveTo(x + 6, y - 280 + b); c.quadraticCurveTo(x + 140, y - 160 + b, x + 6, y - 30 + b); c.fill(); ink(c, 4); }); }
function letterX(c, word, x, size, idx) { c.save(); c.font = `${size}px ${BIG}`; const L = x - c.measureText(word).width / 2 + c.measureText(word.slice(0, idx)).width + c.measureText(word[idx]).width / 2; c.restore(); return L; }
function pressRoom(c, T) { c.fillStyle = '#4A3A2C'; c.fillRect(0, 0, W, H); c.fillStyle = '#5A4834'; for (let i = 0; i < 6; i++) c.fillRect(i * 200, 0, 10, 1300); c.fillStyle = '#3A2414'; c.fillRect(-20, 1300, W + 40, 700); liveBg(c, T); }
function paper51(c, x, y, s, rot, head, body) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#EDE4CE'; c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 30; c.fillRect(-380, -480, 760, 960); c.shadowColor = 'transparent'; c.translate(-380, -480); newspaper(c, 760, 960, head, { date: '1839' }); c.translate(380, 480); if (body) body(c); c.restore(); }

SC.hook = (c, lt, s, T) => {   // dönen dünya, her yerden "OK" balonları
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '120,180,255', 0.14);
  c.save(); cam(c, lerp(1.2, 1.0, easeOut(u)), 0, 0); globe(c, 540, 980, 330, T); c.restore();
  const L = [['OK', 200, 600], ['okay', 830, 640], ['OK!', 140, 1240], ['oki', 900, 1300], ['OKAY', 540, 520], ['okey', 300, 1500], ['OK', 780, 1520], ['ok', 960, 960]];
  L.forEach(([w, x, y], i) => { const p = easeOutBack(seg(lt, 0.1 + i * 0.14, 0.35 + i * 0.14)); if (p > 0) okBubble(c, x, y, 0.9 * p, w, [RED, BLUE, '#2F8F6B', '#D88A2E'][i % 4]); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 300); c.scale(q, q); pillT(c, 0, 0, 'BİR ŞAKAYDI', '#FFC53D', 70); c.restore(); }
};
SC_CAPY.hook = 1730;
SC.boston = (c, lt, s, T) => {   // 1839 Boston limanı
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bostonBg(c, T); c.restore();
  txt(c, '1839', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'BOSTON', BLUE, 56, '#fff'); c.restore(); }
};
SC_CAPY.boston = 1720;
SC.fashion = (c, lt, s, T) => {   // iki gazeteci kıkırdayarak yazıyor; harfler yanlış yazılıp uçuşuyor
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); pressRoom(c, T);
  c.fillStyle = '#6B4A2A'; rr(c, 60, 1180, 960, 140, 16); c.fill(); ink(c, 6);
  man(c, 300, 950, 0.95, P51.J1, { T, expr: 'laugh', arms: 'type', look: [0.4, 0.5] }); man(c, 780, 960, 0.92, P51.J2, { T, expr: 'grin', arms: 'type', look: [-0.4, 0.5], seed: 2 }); c.restore();
  const W1 = ['ALL → OLL', 'CORRECT → KORRECT', 'ALL RIGHT → O.W.'];
  W1.forEach((w, i) => { const p = easeOutBack(seg(lt, 0.3 + i * 0.5, 0.6 + i * 0.5)); if (p > 0) { c.save(); c.translate(540, 360 + i * 150); c.scale(p, p); c.rotate((i - 1) * 0.04); pillT(c, 0, 0, w, '#F4EEDF', 52); c.restore(); } });
  if (lt > t3) txt(c, 'KISALT!', 540, 860, 110 * easeOutBack(seg(lt, t3, t3 + 0.3)), { color: RED, stroke: '#F4EEDF', sw: 12 });
};
SC_CAPY.fashion = 1680;
SC.kiss = (c, lt, s, T) => {   // gazetede altı harflik kısaltma; sonra kalp
  const u = U(lt, s), t2 = s.bt[1] ?? 1.6; c.fillStyle = '#2A2018'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.25, ease(u)), 0, 40); paper51(c, 540, 900, 1.0, -0.04, 'MORNING HERALD', null); c.restore();
  const L = 'OKKBWP'; L.split('').forEach((ch, i) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.12, 0.5 + i * 0.12)); if (p > 0) wcard(c, 175 + i * 146, 820, 0.42 * p, ch, { hl: lt > t2, rot: (i - 2.5) * 0.03 }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); txt(c, '❤', 540, 1230, 200 * q, { color: RED }); c.save(); c.translate(540, 1420); c.scale(q, q); pillT(c, 0, 0, 'BİR ÖPÜCÜK', RED, 56, '#fff'); c.restore(); }
};
SC_CAPY.kiss = 1680;
SC.ok = (c, lt, s, T) => {   // başka gazete: sadece O ve K
  const t2 = s.bt[1] ?? 1.8; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.16);
  txt(c, 'SADECE 2 HARF', 540, 420, 90 * easeOutBack(seg(lt, 0.1, 0.4)), { color: GOLD, stroke: INK, sw: 12 });
  ['O', 'K'].forEach((ch, i) => { const p = easeOutBack(seg(lt, Math.min(t2, 0.6) + i * 0.25, Math.min(t2, 0.6) + 0.3 + i * 0.25)); if (p > 0) wcard(c, 380 + i * 320, 960, 1.0 * p, ch, { hl: lt > t2, rot: (i - 0.5) * 0.08 + Math.sin(T * 2 + i) * 0.02 }); });
};
SC_CAPY.ok = 1600;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "O.K. = ?" + O K kartları + kapalı kartlar
  const t2 = s.bt[1] ?? 1.6; c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'O.K. NEYİN KISALTMASI?', '? + ?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  ['O', 'K'].forEach((ch, i) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.15, 0.5 + i * 0.15)); if (p > 0) wcard(c, 380 + i * 320, 860, 0.7 * p, ch, { hl: 1 }); });
  for (let i = 0; i < 2; i++) { const p = easeOutBack(seg(lt, 0.7 + i * 0.12, 1.0 + i * 0.12)); if (p > 0) wcard(c, 380 + i * 320, 1270, 0.55 * p, '', { back: 1, rot: (i - 0.5) * 0.08 }); }
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.answer = (c, lt, s, T) => {   // kartlar dönüp açılır: OLL · KORRECT
  c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '242,193,78', 0.22); glow(c, 540, 900, 600, '242,193,78', 0.3);
  [['O', 'OLL'], ['K', 'KORRECT']].forEach(([a, b], i) => { const f = seg(lt, 0.15 + i * 0.3, 0.45 + i * 0.3), fl = Math.abs(Math.cos(f * Math.PI)), w = f < 0.5 ? a : b; wcard(c, 540, 700 + i * 420, 0.9, w, { hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  txt(c, 'CEVAP', 540, 330, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: GOLD, stroke: INK, sw: 14 });
};
SC_CAPY.answer = 1700;
SC.wrong = (c, lt, s, T) => {   // doğrusu ALL CORRECT; kırmızı kalemle yanlışlar çemberlenir
  const t2 = s.bt[1] ?? 1.1; c.fillStyle = '#F4EEDF'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(46,74,107,0.15)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(0, i * 50); c.lineTo(W, i * 50); c.stroke(); }
  const q = easeOutBack(seg(lt, 0, 0.3)); txt(c, 'ALL CORRECT', 540, 520, 100 * q, { color: '#2F8F6B' }); txt(c, '✓ her şey doğru', 540, 640, 50 * q, { color: '#2F8F6B' });
  if (lt > t2) { const p = easeOutBack(seg(lt, t2, t2 + 0.3)); txt(c, 'OLL KORRECT', 540, 1000, 110 * p, { color: INK }); const r = seg(lt, t2 + 0.3, t2 + 0.8); c.strokeStyle = RED; c.lineWidth = 8;
    c.beginPath(); c.ellipse(letterX(c, 'OLL KORRECT', 540, 110 * p, 0), 1000, 54, 66, 0, 0, 6.283 * r); c.stroke(); c.beginPath(); c.ellipse(letterX(c, 'OLL KORRECT', 540, 110 * p, 4), 1000, 54, 66, 0, 0, 6.283 * seg(lt, t2 + 0.5, t2 + 1)); c.stroke(); txt(c, 'BİLEREK YANLIŞ', 540, 1200, 64 * p, { color: RED }); }
};
SC_CAPY.wrong = 1650;
SC.election = (c, lt, s, T) => {   // 1840 seçim afişi: OLD KINDERHOOK
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.fillStyle = '#2A2F3A'; c.fillRect(0, 0, W, H); liveBg(c, T);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 20); c.save(); c.translate(540, 900); c.rotate(-0.02); c.fillStyle = '#F2E6CC'; rr(c, -400, -620, 800, 1240, 10); c.fill(); ink(c, 6);
  c.fillStyle = RED; c.fillRect(-400, -620, 800, 120); c.fillStyle = BLUE; c.fillRect(-400, 500, 800, 120); txt(c, '1840', 0, -560, 70, { color: '#fff' });
  c.restore(); head(c, 540, 820, 170, P51.VB, { expr: 'smile', look: [0, 0], blink: blinkAt(T, 3) });
  c.fillStyle = '#D8D8D8'; [-1, 1].forEach(k => { c.beginPath(); c.ellipse(540 + k * 160, 880, 40, 80, k * 0.2, 0, 6.283); c.fill(); ink(c, 4); });
  txt(c, 'OLD KINDERHOOK', 540, 1150, 74, { color: INK });
  if (lt > t2) { const p = seg(lt, t2, t2 + 0.5); c.strokeStyle = RED; c.lineWidth = 10; c.beginPath(); c.ellipse(letterX(c, 'OLD KINDERHOOK', 540, 74, 0), 1150, 40, 52, 0, 0, 6.283 * p); c.stroke(); c.beginPath(); c.ellipse(letterX(c, 'OLD KINDERHOOK', 540, 74, 4), 1150, 40, 52, 0, 0, 6.283 * seg(lt, t2 + 0.2, t2 + 0.7)); c.stroke(); txt(c, 'O.K.', 540, 1320, 120 * easeOutBack(seg(lt, t2 + 0.4, t2 + 0.7)), { color: RED, stroke: '#F2E6CC', sw: 10 }); }
  c.restore();
};
SC_CAPY.election = 1680;
SC.clubs = (c, lt, s, T) => {   // kalabalık "O.K." pankartlarıyla
  const u = U(lt, s); c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#24407A'], [1, '#141A2C']]); c.fillRect(0, 0, W, H); liveBg(c, T, '255,230,180', 0.2);
  for (let i = 0; i < 30; i++) { const x = 60 + (i * 137) % 980, y = 300 + hsh(i) * 500, a = Math.sin(T * 4 + i) * 0.15; c.save(); c.translate(x, y + Math.sin(T * 5 + i) * 10); c.rotate(a); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, 180); c.stroke(); c.fillStyle = i % 2 ? '#F4EEDF' : RED; rr(c, -70, -20, 140, 90, 8); c.fill(); ink(c, 4); txt(c, 'O.K.', 0, 26, 44, { color: i % 2 ? RED : '#fff' }); c.restore(); }
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); [P51.C1, P51.C2, P51.C3, P51.C4].forEach((P, i) => man(c, 160 + i * 250, 1150 + (i % 2) * 40, 0.75, P, { T, expr: 'laugh', arms: 'up', seed: i, look: [0, -0.3] })); c.restore();
  txt(c, 'OK KULÜPLERİ', 540, 220, 86 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.clubs = 1730;
SC.final = (c, lt, s, T) => {   // dünya tekrar; OK balonları dolar; döngü flaşı
  const u = U(lt, s); c.fillStyle = '#141A2C'; c.fillRect(0, 0, W, H); liveBg(c, T, '120,180,255', 0.16);
  c.save(); cam(c, lerp(1.0, 1.2, ease(u)), 0, 0); globe(c, 540, 980, 330, T); c.restore();
  for (let i = 0; i < 16; i++) { const p = easeOutBack(seg(lt, 0.1 + i * 0.1, 0.35 + i * 0.1)); if (p > 0) okBubble(c, 100 + hsh(i) * 880, 450 + hsh(i * 7) * 1150, 0.7 * p, 'OK', [RED, BLUE, '#2F8F6B', '#D88A2E'][i % 4]); }
  txt(c, '1839 → BUGÜN', 540, 280, 80, { color: '#FFC53D', stroke: INK, sw: 12, alpha: seg(lt, 0.2, 0.5) });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1730;
