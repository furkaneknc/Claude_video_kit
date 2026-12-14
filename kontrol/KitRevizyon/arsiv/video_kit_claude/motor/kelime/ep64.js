// ===== B64 "Kendi ölüm haberini okuyan adam" (Alfred Nobel, 1888). Mekânlar: Viktorya salonu, Paris sokağı, maden, savaş alanı, kütüphane; palet: gazete kâğıdı + mürekkep siyahı + madalya altını =====
const P64 = {
  AN: { shirt: '#2A2A30', shirtS: '#1E1E24', hair: '#5A4A3A', style: 'slick', must: 1, tie: '#7A2E2E', pants: '#2A2A30' },
  LUD: { shirt: '#3A3A48', shirtS: '#2B2B38', hair: '#6A5A4A', style: 'bald', must: 1, tie: '#2E4A6B', pants: '#2A2A30' },
  SOL: { shirt: '#4A5238', shirtS: '#363C28', hair: '#3A2A1E', style: 'tuft', pants: '#3A3A30', hat: ['helmet', '#4A5030'] },
  MIN: { shirt: '#4A4E3A', shirtS: '#383C2B', hair: '#3A2A1E', style: 'tuft', pants: '#3A3A30', hat: ['helmet', '#5A4A2A'] },
};
function beard64(c, x, y, r) { c.fillStyle = '#5A4A3A'; c.beginPath(); c.moveTo(x - r * 0.8, y + r * 0.25); c.quadraticCurveTo(x - r * 0.8, y + r * 1.2, x, y + r * 1.25); c.quadraticCurveTo(x + r * 0.8, y + r * 1.2, x + r * 0.8, y + r * 0.25); c.quadraticCurveTo(x, y + r * 0.75, x - r * 0.8, y + r * 0.25); c.fill(); }
function alfred(c, x, y, s, o) { man(c, x, y, s, P64.AN, o); beard64(c, x, y + Math.sin((o.T || 0) * 2.2 + (o.seed || 0)) * 4 * s, 100 * s); }
function paper64(c, x, y, s, o = {}) {   // gazete: başlık + portre + sütunlar
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0); c.fillStyle = '#EDE6D2'; c.fillRect(-300, -400, 600, 800); ink(c, 5);
  txt(c, 'LE JOURNAL', 0, -340, 60, { color: INK, font: '"IM Fell English", serif' }); c.fillStyle = INK; c.fillRect(-270, -300, 540, 6); c.fillRect(-270, -290, 540, 2);
  if (o.head) { c.font = `56px ${BIG}`; const sz = Math.min(56, 56 * 520 / c.measureText(o.head).width); txt(c, o.head, 0, -230, sz, { color: '#1A1A1A' }); }
  c.fillStyle = '#C8C0A8'; c.fillRect(-250, -170, 200, 250); c.strokeStyle = INK; c.lineWidth = o.black ? 14 : 4; c.strokeRect(-250, -170, 200, 250); if (o.face !== false) { head(c, -150, -60, 60, P64.AN, { expr: 'neutral', look: [0, 0] }); beard64(c, -150, -60, 60); }
  c.fillStyle = 'rgba(40,40,40,0.55)'; for (let l = 0; l < 10; l++) c.fillRect(-20, -160 + l * 26, 250 - (l % 3) * 30, 8); for (let l = 0; l < 9; l++) c.fillRect(-250, 120 + l * 28, 500 - (l % 4) * 40, 8);
  if (o.cards) o.cards(c); c.restore(); }
function medal(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 340, '255,210,100', 0.5); c.fillStyle = '#2F4A7A'; poly(c, [-60, -300, 0, -300, -10, -140, -80, -150]); c.fill(); c.fillStyle = '#C8322A'; poly(c, [0, -300, 60, -300, 80, -150, 10, -140]); c.fill(); c.fillStyle = '#E2B93B'; ell(c, 0, 0, 160, 160); c.fill(); ink(c, 8); c.strokeStyle = '#B8923A'; c.lineWidth = 6; ell(c, 0, 0, 130, 130); c.stroke(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, -50 + Math.sin(T) * 30, -50, 40, 80, 0.6); c.fill(); c.restore(); profile64(c); c.restore(); }
function profile64(c) { c.fillStyle = '#B8923A'; c.beginPath(); c.moveTo(-40, 80); c.quadraticCurveTo(-60, 0, -30, -60); c.quadraticCurveTo(10, -90, 40, -50); c.lineTo(50, -20); c.lineTo(36, 0); c.quadraticCurveTo(40, 40, 10, 60); c.lineTo(20, 80); c.closePath(); c.fill(); }

SC.hook = (c, lt, s, T) => {   // sabah: adam salonda gazeteyi açıyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgParlor(c, T); alfred(c, 540, 1000, 1.1, { T, expr: 'neutral', arms: 'hold', look: [0, 0.4] }); c.restore();
  const p = easeOut(seg(lt, 0.2, 0.8)); c.save(); c.translate(540, 1250); c.scale(lerp(0.2, 0.55, p), 0.55); c.fillStyle = '#EDE6D2'; c.fillRect(-300, -220, 600, 440); ink(c, 5); c.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 8; l++) c.fillRect(-260, -180 + l * 50, 520 - (l % 3) * 60, 14); c.restore();
  pillT(c, 540, 260, 'BİR SABAH', '#F4EEDF', 60);
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // gazetede kendi portresi, siyah çerçeve: "ÖLDÜ"
  const u = U(lt, s); c.save(); cam(c, 1.2, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.5);
  paper64(c, 540, 860, lerp(1.0, 1.25, ease(u)), { head: 'ÖLDÜ!', black: 1, rot: -0.03 });
  const q = easeOutBack(seg(lt, 0.6, 0.9)); if (q > 0) { c.save(); c.translate(820, 360); c.scale(q, q); head(c, 0, 0, 110, P64.AN, { expr: 'shock', look: [-0.6, 0.4] }); beard64(c, 0, 0, 110); c.restore(); }
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1888, Fransa
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgParisStreet(c, T); c.restore();
  txt(c, '1888', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'FRANSA', '#2F4A7A', 56, '#fff'); c.restore(); }
};
SC_CAPY.year = 1720;
SC.brother = (c, lt, s, T) => {   // iki kardeş portresi; ölen kardeş, gazete okla yanlış olanı işaretliyor
  const t3 = s.bt[2] ?? 1.6; c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.45);
  [[300, P64.LUD, 'KARDEŞİ', 1], [780, P64.AN, 'ALFRED', 0]].forEach(([x, P, n, dead], i) => { c.save(); c.translate(x, 760); c.fillStyle = '#C9A24A'; c.fillRect(-170, -230, 340, 460); ink(c, 6); c.fillStyle = '#4A3A30'; c.fillRect(-146, -206, 292, 412); c.restore(); head(c, x, 720, 110, P, { expr: dead ? 'neutral' : 'shock', look: [0, 0] }); if (!dead) beard64(c, x, 720, 110); if (dead && lt > 0.3) { c.fillStyle = INK; c.save(); c.translate(x + 120, 560); c.rotate(0.7); c.fillRect(-90, -14, 180, 28); c.restore(); } pillT(c, x, 1050, n, '#F4EEDF', 44); });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); paper64(c, 540, 1420, 0.45 * q, { head: 'ÖLDÜ!', black: 1, rot: 0.05 }); c.strokeStyle = '#FF6B4A'; c.lineWidth = 10; c.beginPath(); c.moveTo(640, 1300); c.quadraticCurveTo(760, 1220, 780, 1110); c.stroke(); poly(c, [760, 1100, 800, 1100, 780, 1070]); c.fillStyle = '#FF6B4A'; c.fill(); txt(c, 'YANLIŞ KİŞİ!', 540, 300, 80 * q, { color: '#FF6B4A', stroke: INK, sw: 12 }); }
};
SC_CAPY.brother = 1720;
SC.headline = (c, lt, s, T) => {   // başlıkta iki kapalı kart (lakap)
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, 1.2, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.55);
  paper64(c, 540, 880, lerp(1.1, 1.25, ease(u)), { head: '', black: 1, cards: g => { const q = easeOutBack(seg(lt, 0.1, 0.4)); if (q > 0) { wcard(g, -110, -235, 0.32 * q, '', { back: 1 }); wcard(g, 110, -235, 0.32 * q, '', { back: 1 }); } } });
  txt(c, '2 KELİME', 540, 260, 96 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#FFC53D', stroke: INK, sw: 12 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1500); c.scale(q, q); pillT(c, 0, 0, 'BİR LAKAP', '#FF6B4A', 60, '#fff'); c.restore(); }
};
SC_CAPY.headline = 1700;
SC.dynamite = (c, lt, s, T) => {   // madende dinamit: patlama tüneli açar
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgMine(c, T); man(c, 760, 1150, 0.85, P64.MIN, { T, expr: 'grin', arms: 'up', look: [-0.6, 0] }); c.restore();
  c.save(); c.translate(330, 1250); c.fillStyle = '#C8322A'; for (let i = 0; i < 3; i++) { rr(c, -60 + i * 40, -110, 36, 140, 8); c.fill(); ink(c, 3); } c.strokeStyle = '#3A3A3A'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, -110); c.quadraticCurveTo(0, -180, 40, -170); c.stroke(); if (lt < t2) { glow(c, 40, -170, 40, '255,200,80', 0.8); } c.restore();
  if (lt > t2) { const p = seg(lt, t2, t2 + 0.6); glow(c, 540, 900, 700 * p, '255,220,150', 0.9 * (1 - p * 0.6)); c.fillStyle = `rgba(255,240,200,${0.7 * (1 - p)})`; c.fillRect(0, 0, W, H); }
  txt(c, 'DİNAMİT', 540, 280, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.dynamite = 1720;
SC.war = (c, lt, s, T) => {   // savaş alanı: aynı dinamit, toplar
  const u = U(lt, s), [sx, sy] = shake(T, 0.6 * seg(lt, 0.3, 0.6)); c.save(); cam(c, lerp(1.05, 1.15, ease(u)), sx, sy); bgBattle(c, T);
  [[200, 0.55, 1], [430, 0.6, 2], [900, 0.5, 3]].forEach(([x, sc, k]) => man(c, x, 1240, sc, P64.SOL, { T, expr: k === 2 ? 'shock' : 'determined', arms: k === 2 ? 'up' : 'down', seed: k, look: [0.5, -0.3] }));
  c.fillStyle = '#6B5A3E'; for (let r = 0; r < 2; r++) for (let x = -40 + r * 50; x < W + 60; x += 100) { ell(c, x, 1530 - r * 55, 58, 34); c.fill(); ink(c, 4); }
  c.restore();
  for (let i = 0; i < 3; i++) { const p = seg(lt, 0.3 + i * 0.35, 0.9 + i * 0.35); if (p > 0 && p < 1) { glow(c, 250 + i * 280, 1000 - i * 80, 320 * p, '255,140,60', 0.8 * (1 - p)); c.fillStyle = `rgba(60,50,45,${0.6 * (1 - p)})`; ell(c, 250 + i * 280, 1000 - i * 80 - p * 200, 100 + p * 120, 80 + p * 90); c.fill(); } }
  txt(c, 'SAVAŞTA DA', 540, 280, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FF6B4A', stroke: INK, sw: 14 });
};
SC_CAPY.war = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "GAZETE NE YAZDI?" + iki kapalı kart
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'GAZETE NE YAZDI?', '2 KELİME', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  [[300, 0], [780, 1]].forEach(([x, i]) => { const p = easeOutBack(seg(lt, 0.2 + i * 0.15, 0.5 + i * 0.15)); if (p > 0) wcard(c, x, 920, 1.0 * p, '', { back: 1, rot: (i - 0.5) * 0.08 }); });
  txt(c, '"... ... ÖLDÜ!"', 540, 1180, 56, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // kartlar açılır: ÖLÜM · TÜCCARI
  c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.6);
  [['ÖLÜM', 300, 0.1], ['TÜCCARI', 780, 0.35]].forEach(([w, x, d], i) => { const f = seg(lt, d, d + 0.35), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, x, 860, 1.0, f < 0.5 ? '' : w, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl), rot: (i - 0.5) * 0.08 }); });
};
SC_CAPY.reveal = 1640;
SC.reveal2 = (c, lt, s, T) => {   // tam başlık: "ÖLÜM TÜCCARI ÖLDÜ!"; adam şokta
  const u = U(lt, s); c.save(); cam(c, 1.2, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.5);
  paper64(c, 540, 820, lerp(1.0, 1.15, ease(u)), { head: 'ÖLÜM TÜCCARI ÖLDÜ!', black: 1, rot: -0.03 });
  alfred(c, 840, 1460, 0.75, { T, expr: 'shock', arms: 'hold', look: [-0.6, -0.4] });
};
SC_CAPY.reveal2 = 1720;
SC.will = (c, lt, s, T) => {   // gece kütüphanede vasiyet yazıyor; mum
  const u = U(lt, s), t2 = s.bt[1] ?? 1.1; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); bgLibraryW(c, T); c.restore(); dimOver(c, 0.35);
  alfred(c, 540, 1000, 1.05, { T, expr: 'determined', arms: 'type', look: [0, 0.7] }); c.fillStyle = '#5A3A26'; c.fillRect(160, 1300, 760, 50); ink(c, 5); c.fillStyle = '#F4EEDF'; c.fillRect(380, 1240, 320, 70); ink(c, 3); c.fillStyle = 'rgba(40,40,40,0.6)'; const n = Math.floor(ease(seg(lt, 0, s.d)) * 4); for (let l = 0; l < n; l++) c.fillRect(400, 1252 + l * 14, 260 - l * 30, 5);
  c.fillStyle = '#F4EEDF'; c.fillRect(800, 1200, 26, 100); flame(c, 813, 1192, 0.8, T, 2);
  txt(c, 'VASİYET', 540, 280, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 430); c.scale(q, q); pillT(c, 0, 0, 'SERVETİNİN NEREDEYSE TAMAMI', '#2F6B4A', 44, '#fff'); c.restore(); }
};
SC_CAPY.will = 1720;
SC.prize = (c, lt, s, T) => {   // altın madalya; etrafında alanlar (bilim, edebiyat, barış)
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgLibraryW(c, T); c.restore(); dimOver(c, 0.6);
  medal(c, 540, 860, easeOutBack(seg(lt, 0, 0.4)) * 1.4, T);
  ['FİZİK', 'KİMYA', 'TIP', 'EDEBİYAT', 'BARIŞ'].forEach((w, i) => { const a = -Math.PI / 2 + i * 1.2566 + T * 0.2, p = easeOutBack(seg(lt, 0.4 + i * 0.12, 0.7 + i * 0.12)); if (p > 0) { c.save(); c.translate(540 + Math.cos(a) * 400, 860 + Math.sin(a) * 440); c.scale(p, p); pillT(c, 0, 0, w, '#F4EEDF', 40); c.restore(); } });
  if (lt > t2) txt(c, 'ÖDÜL', 540, 1480, 120 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.prize = 1700;
SC.final = (c, lt, s, T) => {   // NOBEL kartı + madalya; döngü flaşı (gazeteye dönüş)
  const t2 = s.bt[1] ?? 1; c.save(); cam(c, 1.1, 0, 0); bgLibraryW(c, T); c.restore(); dimOver(c, 0.55);
  medal(c, 540, 1300, 0.9, T); const f = seg(lt, t2, t2 + 0.35), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 540, 600, 0.95, f < 0.5 ? '' : 'NOBEL', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(237,230,210,${0.85 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1740;
