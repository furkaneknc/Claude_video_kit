// ===== B60 "Telsizde tek kelime" (Mayday, Croydon 1923). Mekânlar: sisli havalimanı, telsiz odası, 1920'ler Paris; palet: sis grisi + telsiz kehribarı + Fransız mavisi/kırmızısı =====
const P60 = {
  PIL: { shirt: '#6A4A30', shirtS: '#523822', hair: '#3A2A1E', style: 'slick', pants: '#4A3A2A', hat: ['helmet', '#5A3A22'] },
  MF: { shirt: '#3A4A6B', shirtS: '#2B3754', hair: '#3A2A1E', style: 'slick', must: 1, tie: '#7A2E2E', pants: '#2E2E35' },
  OPS: { shirt: '#7E8A99', shirtS: '#65707E', hair: '#2B211C', style: 'tuft', pants: '#3A3A3A' },
  BOSS: { shirt: '#4A4E3A', shirtS: '#383C2B', hair: '#9C9CA4', style: 'bald', must: 1, tie: '#1F2A44', pants: '#333', hat: ['officer', '#3A3E2A'] },
};
function radioRings(c, x, y, T, col = '255,210,80', n = 3) { for (let i = 0; i < n; i++) { const p = ((T * 0.9 + i / n) % 1); c.strokeStyle = `rgba(${col},${1 - p})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 30 + p * 260, -2.3, -0.8); c.stroke(); } }
function headset(c, x, y, r) { c.strokeStyle = '#2A2A2A'; c.lineWidth = r * 0.12; c.beginPath(); c.arc(x, y - r * 0.1, r * 1.02, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); c.fillStyle = '#2A2A2A'; ell(c, x - r * 0.98, y + r * 0.05, r * 0.2, r * 0.28); c.fill(); ell(c, x + r * 0.98, y + r * 0.05, r * 0.2, r * 0.28); c.fill(); }
function garble(c, x, y, T, w = 600) { c.strokeStyle = '#FFC53D'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 60; i++) { const xx = x - w / 2 + i * w / 60, a = Math.sin(i * 1.7 + T * 20) * Math.sin(i * 0.3 + T * 3) * 50 * hsh(i + Math.floor(T * 12)); i ? c.lineTo(xx, y + a) : c.moveTo(xx, y + a); } c.stroke(); }

SC.hook = (c, lt, s, T) => {   // sisin içinde uçak, pilot telsize bağırıyor
  const u = U(lt, s), [sx, sy] = shake(T, 0.5); c.save(); cam(c, lerp(1.25, 1.1, easeOut(u)), 0, 0); bgAirfield(c, T, { fog: 1 }); c.restore(); dimOver(c, 0.25, '60,64,70');
  c.save(); c.translate(sx, sy); biplane(c, 540, 820, 2.3, T, { pilot: 1, rot: Math.sin(T * 1.5) * 0.06 }); c.restore(); fogBands(c, T * 2, 500, 1300, 0.55);
  radioRings(c, 500, 700, T); bubble(c, 330, 470, 90, 'YARDIM!', easeOutBack(seg(lt, 0.4, 0.7)) * (1 + 0.04 * Math.sin(T * 14)), { tail: 0.3 });
  const q = easeOutBack(seg(lt, 0.2, 0.5)); if (q > 0) { c.save(); c.translate(540, 220); c.scale(q, q); pillT(c, 0, 0, 'GÖRÜŞ: 0 METRE', '#D8453B', 54, '#fff'); c.restore(); }
};
SC_CAPY.hook = 1700;
SC.hook2 = (c, lt, s, T) => {   // yerde telsizci: kulaklıkta cızırtı, anlamıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 60); bgRadioRoom(c, T); man(c, 540, 960, 1.05, P60.OPS, { T, expr: lt > t2 ? 'shock' : 'worried', arms: 'type', look: [0, -0.2] }); headset(c, 540, 960 + Math.sin(T * 2.2) * 4, 105); c.restore();
  c.fillStyle = 'rgba(10,10,14,0.7)'; rr(c, 160, 300, 760, 200, 24); c.fill(); garble(c, 540, 400, T, 640);
  if (lt > t2) { bubble(c, 820, 640, 80, '???', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: -0.3 }); }
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1923, Londra: açık havada havalimanı
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgAirfield(c, T); man(c, 760, 1180, 0.8, P60.PIL, { T, expr: 'smile', arms: 'hips', look: [-0.3, 0] }); c.restore();
  txt(c, '1923', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'LONDRA', '#1F2A44', 56, '#fff'); c.restore(); }
};
SC_CAPY.year = 1720;
SC.paris = (c, lt, s, T) => {   // haritaya yakın plan: Londra → Paris hattında uçak ikonları
  const u = U(lt, s); c.save(); cam(c, lerp(1.7, 1.9, ease(u)), 360 - 540, 600 - 960); bgRadioRoom(c, T); c.restore();
  for (let i = 0; i < 4; i++) { const p = ((lt * 0.35 + i * 0.25) % 1); const x = lerp(324, 612, p), y = lerp(600, 780, p) + Math.sin(p * 3.14) * -60; c.save(); c.translate(x, y); c.rotate(0.6); c.fillStyle = '#B8322A'; poly(c, [-30, -6, 30, 0, -30, 6]); c.fill(); poly(c, [-6, -30, 6, 0, -6, 30]); c.fill(); c.restore(); }
  const q = easeOutBack(seg(lt, 0.2, 0.5)); if (q > 0) { c.save(); c.translate(540, 1450); c.scale(q, q); pillT(c, 0, 0, 'HER GÜN', '#FFC53D', 70); c.restore(); }
};
SC_CAPY.paris = 1700;
SC.danger = (c, lt, s, T) => {   // sis içinde iki uçak birbirine yaklaşıyor; uyarı
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; bgAirfield(c, T, { fog: 1 }); dimOver(c, 0.35, '40,44,50');
  const k = ease(seg(lt, 0, s.d)); biplane(c, lerp(-60, 380, k), 700, 1.3, T, { pilot: 1 }); biplane(c, lerp(1140, 700, k), 760, 1.3, T, { pilot: 1, flip: 1, col: '#5A7A9A', col2: '#3A5A7A' }); fogBands(c, T * 2, 400, 1200, 0.45);
  const p = 0.6 + 0.4 * Math.abs(Math.sin(T * 6)); if (lt > t2) { c.save(); c.translate(540, 360); c.scale(p, p); c.fillStyle = '#D8453B'; poly(c, [0, -110, 120, 90, -120, 90]); c.fill(); ink(c, 8); txt(c, '!', 0, 30, 140, { color: '#fff' }); c.restore(); }
};
SC_CAPY.danger = 1720;
SC.mock = (c, lt, s, T) => {   // telsiz şefi Mockford
  const u = U(lt, s), t2 = s.bt[1] ?? 1; c.save(); cam(c, lerp(1.1, 1.0, easeOut(u)), 0, 40); bgRadioRoom(c, T); man(c, 540, 960, 1.15, P60.MF, { T, expr: 'focus', arms: 'cross', look: [0, 0] }); headset(c, 540, 960 + Math.sin(T * 2.2) * 4.6, 115); c.restore();
  pillT(c, 540, 260, 'TELSİZ ŞEFİ', '#1F2A44', 52, '#fff'); if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 380); c.scale(q, q); pillT(c, 0, 0, 'FREDERICK MOCKFORD', '#F4EEDF', 58); c.restore(); }
};
SC_CAPY.mock = 1700;
SC.task = (c, lt, s, T) => {   // amir parmakla gösterir: "Tek kelime bul!"; kapalı tek kart
  const u = U(lt, s), t3 = s.bt[2] ?? 1.6; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgRadioRoom(c, T); dimOver(c, 0.3);
  man(c, 260, 980, 1.0, P60.BOSS, { T, expr: 'determined', arms: 'point', look: [0.6, 0] }); man(c, 820, 990, 0.95, P60.MF, { T, expr: 'worried', arms: 'down', look: [-0.6, 0], seed: 2 }); c.restore();
  bubble(c, 300, 560, 64, 'Herkes anlamalı!', easeOutBack(seg(lt, 0.1, 0.4)), { tail: -0.2 });
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); glow(c, 540, 1300, 300, '242,193,78', 0.5 * q); wcard(c, 540, 1320, 0.7 * q, '', { back: 1 }); pillT(c, 540, 1560, 'TEK KELİME', '#FFC53D', 56); }
};
SC_CAPY.task = 1760;
SC.notice = (c, lt, s, T) => {   // uçuş sayacı: Fransa'ya giden çubuk büyür
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.4, 1.5, ease(u)), 360 - 540, 700 - 960); bgRadioRoom(c, T); c.restore(); dimOver(c, 0.62);
  const g = ease(seg(lt, t2, t2 + 0.8)); [['FRANSA', 1, '#3A5AA8'], ['HOLLANDA', 0.22, '#7A6A5A'], ['BELÇİKA', 0.16, '#7A6A5A']].forEach(([n, v, col], i) => { const y = 900 + i * 180, w = 560 * v * g; c.fillStyle = col; rr(c, 160, y - 50, Math.max(4, w), 100, 18); c.fill(); ink(c, 5); txt(c, n, 160 + Math.max(4, w) + 20, y, 46, { color: '#F4EEDF', align: 'left', stroke: INK, sw: 8 }); });
  txt(c, 'UÇUŞLAR', 540, 700, 80, { color: '#FFC53D', stroke: INK, sw: 12, alpha: seg(lt, 0, 0.3) });
};
SC_CAPY.notice = 1640;
SC.french = (c, lt, s, T) => {   // Paris sokağı; "M'AIDER" kartı + yanında kapalı İngilizce kart
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8, t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); bgParisStreet(c, T); c.restore(); dimOver(c, 0.45);
  c.fillStyle = '#3A5AA8'; c.fillRect(380, 200, 107, 120); c.fillStyle = '#F4EEDF'; c.fillRect(487, 200, 107, 120); c.fillStyle = '#D8453B'; c.fillRect(594, 200, 107, 120); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(380, 200, 321, 120);
  const q = easeOutBack(seg(lt, t2, t2 + 0.35)); if (q > 0) wcard(c, 540, 700, 0.95 * q, "M'AIDER", { hl: 1, sub: 'bana yardım edin' });
  if (lt > t3) { const r = easeOutBack(seg(lt, t3, t3 + 0.35)); txt(c, '≈', 540, 1000, 140 * r, { color: '#FFC53D', stroke: INK, sw: 10 }); wcard(c, 540, 1260, 0.7 * r, '', { back: 1 }); txt(c, 'İNGİLİZCE', 540, 1470, 44 * r, { color: '#F4EEDF', stroke: INK, sw: 8 }); }
};
SC_CAPY.french = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + 6 kapalı kart
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgRadioRoom(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 460, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'TEHLİKEDEKİ KELİME?', '6 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 165 + i * 150, 950, 0.42 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  txt(c, 'İPUCU: FRANSIZCA', 540, 1160, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // kartlar tek tek döner: M A Y D A Y
  c.save(); cam(c, 1.1, 0, 0); bgRadioRoom(c, T); c.restore(); dimOver(c, 0.62);
  'MAYDAY'.split('').forEach((ch, i) => { const f = seg(lt, 0.1 + i * 0.12, 0.3 + i * 0.12), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 165 + i * 150, 900, 0.42, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  const q = seg(lt, 0.9, 1.2); if (q > 0) { glow(c, 540, 900, 500, '255,197,61', 0.4 * q); radioRings(c, 540, 1300, T, '255,197,61'); }
};
SC_CAPY.reveal = 1640;
SC.reveal2 = (c, lt, s, T) => {   // M'AIDER = MAYDAY
  c.save(); cam(c, 1.05, 0, 0); bgParisStreet(c, T); c.restore(); dimOver(c, 0.55);
  wcard(c, 540, 560, 0.85, "M'AIDER", { sub: 'fransızca' }); const q = easeOutBack(seg(lt, 0.3, 0.6)); txt(c, '=', 540, 860, 150 * q, { color: '#FFC53D', stroke: INK, sw: 12 }); if (q > 0) wcard(c, 540, 1160, 0.85 * q, 'MAYDAY', { hl: 1, sub: 'bana yardım edin' });
};
SC_CAPY.reveal2 = 1640;
SC.world = (c, lt, s, T) => {   // 1927: dünya kabul ediyor; dünyanın etrafında telsiz kuleleri
  bgSpace(c, T); const q = easeOutBack(seg(lt, 0, 0.4));
  c.save(); c.translate(540, 980); c.scale(q, q); c.fillStyle = '#2E6BA8'; ell(c, 0, 0, 320, 320); c.fill(); c.save(); ell(c, 0, 0, 320, 320); c.clip(); c.fillStyle = '#4FA06A'; [[-120, -100, 110, 80], [80, -40, 120, 140], [-60, 140, 90, 60], [160, 180, 60, 40]].forEach(([x, y, a, b], i) => { ell(c, x + Math.sin(T * 0.3) * 40, y, a, b); c.fill(); }); c.restore(); ell(c, 0, 0, 320, 320); ink(c, 8); c.restore();
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + T * 0.2, x = 540 + Math.cos(a) * 420, y = 980 + Math.sin(a) * 420; c.strokeStyle = '#C8C8D0'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 20, y + 30); c.lineTo(x, y - 30); c.lineTo(x + 20, y + 30); c.stroke(); radioRings(c, x, y - 30, T + i * 0.3, '255,210,80', 2); }
  txt(c, '1927', 540, 280, 140 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 16 }); const r = easeOutBack(seg(lt, 0.5, 0.8)); if (r > 0) { c.save(); c.translate(540, 420); c.scale(r, r); pillT(c, 0, 0, 'RESMÎ İMDAT ÇAĞRISI', '#F4EEDF', 52); c.restore(); }
};
SC_CAPY.world = 1640;
SC.final = (c, lt, s, T) => {   // sis içinde pilot üç kez söyler; telsiz odasında herkes susar; döngü flaşı
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8, t3 = s.bt[2] ?? 1.8; c.save(); cam(c, lerp(1.2, 1.1, ease(u)), 0, 0); bgAirfield(c, T, { fog: 1 }); c.restore(); dimOver(c, 0.25, '60,64,70'); biplane(c, 540, 760, 2.1, T, { pilot: 1 }); fogBands(c, T * 2, 500, 1200, 0.5);
  for (let i = 0; i < 3; i++) { const q = easeOutBack(seg(lt, t2 + i * 0.3, t2 + 0.3 + i * 0.3)); if (q > 0) bubble(c, 280 + i * 260, 300 + (i % 2) * 90, 64, 'MAYDAY', q, { tail: 0.2 }); }
  if (lt > t3) { const q = seg(lt, t3, t3 + 0.3); c.save(); c.globalAlpha = q; c.fillStyle = 'rgba(10,10,14,0.75)'; rr(c, 200, 1180, 680, 200, 30); c.fill(); c.strokeStyle = '#FFC53D'; c.lineWidth = 5; c.beginPath(); c.moveTo(260, 1280); c.lineTo(820, 1280); c.stroke(); txt(c, 'SESSİZLİK', 540, 1220, 50, { color: '#FFC53D' }); c.restore(); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(230,232,236,${0.8 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
