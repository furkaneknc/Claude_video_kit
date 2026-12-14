// ===== B68 "Vebaya karşı bekleyen liman" (KARANTİNA, Ragusa 1377). Mekânlar: surlu orta çağ limanı (gece/sisli/gündüz), açık deniz; palet: Adriyatik mavisi + kiremit turuncusu + karantina sarısı =====
const P68 = {
  RECT: { shirt: '#8E1E22', shirtS: '#6A1418', hair: '#D8D8D8', style: 'bald', must: 1, pants: '#3A2A20', hat: ['beret', '#1E1E24'] },
  MER1: { shirt: '#3A5A7A', shirtS: '#2B4460', hair: '#3A2A1E', style: 'tuft', must: 1, pants: '#4A3A2A', hat: ['beret', '#6A3A22'] },
  MER2: { shirt: '#7A5A2A', shirtS: '#5E441E', hair: '#2A2420', style: 'curly', pants: '#4A3A2A', hat: ['flatcap', '#3A3A30'] },
  MER3: { shirt: '#4A6A3A', shirtS: '#36502B', hair: '#8E5A2A', style: 'slick', must: 1, pants: '#4A3A2A' },
  SAIL: { shirt: '#E8E4D8', shirtS: '#C8C4B8', hair: '#5A3A28', style: 'tuft', pants: '#3A4A6A' },
};
function scroll68(c, x, y, s, title, lines = 3) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#F0E2B8'; c.fillRect(-220, -200, 440, 400); ink(c, 5); c.fillStyle = '#C8A86A'; ell(c, 0, -200, 240, 26); c.fill(); ink(c, 4); ell(c, 0, 200, 240, 26); c.fill(); ink(c, 4); txt(c, title, 0, -120, 64, { color: '#8E1E22', font: '"IM Fell English", serif' }); c.fillStyle = 'rgba(60,40,20,0.55)'; for (let l = 0; l < lines; l++) c.fillRect(-170, -40 + l * 50, 340 - (l % 2) * 80, 12); c.fillStyle = '#B8322A'; ell(c, 120, 150, 34, 34); c.fill(); ink(c, 3); c.restore(); }
function dayCounter(c, x, y, n, col = '#FFC53D', label = 'GÜN') { c.fillStyle = '#1B1A1E'; rr(c, x - 220, y - 70, 440, 140, 20); c.fill(); ink(c, 5); txt(c, `${n} ${label}`, x, y + 4, 84, { font: MONO, color: col }); }
function flies(c, x, y, T, n = 6) { c.fillStyle = INK; for (let i = 0; i < n; i++) { const a = T * (3 + i) + i * 2; ell(c, x + Math.cos(a) * 50, y + Math.sin(a * 1.3) * 30, 5, 4); c.fill(); } }

SC.hook = (c, lt, s, T) => {   // sisli gece limanı; uzaktan kızıl tehlike yaklaşıyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgHarbor(c, T, { night: 1, plague: 1 }); c.restore();
  const p = seg(lt, 0, s.d); c.fillStyle = `rgba(120,10,10,${0.25 * p})`; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const a = i * 0.9 + T * 0.2; glow(c, 540 + Math.cos(a) * 420 * (1.4 - p), 700 + Math.sin(a) * 300 * (1.4 - p), 120, '200,30,30', 0.5 * p); }
  txt(c, 'VEBA', 540, 420, 190 * easeOutBack(seg(lt, 0.1, 0.4)), { color: '#E8322A', stroke: INK, sw: 20, rot: Math.sin(T * 6) * 0.02 });
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // gemi limana giriyor; karar butonları
  const u = U(lt, s), t3 = s.bt[1] ?? 1.0; c.save(); cam(c, 1.05, 0, 60); bgHarbor(c, T, { plague: 1 }); galley(c, lerp(-100, 540, easeOut(u)), 1180, 0.9, T); c.restore();
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); c.save(); c.translate(540, 360); c.scale(q, q); c.fillStyle = '#F4EEDF'; rr(c, -380, -150, 760, 300, 24); c.fill(); ink(c, 6); txt(c, 'İÇERİ ALINSIN MI?', 0, -70, 60, { color: INK }); const bl = Math.floor(T * 3) % 2; pillT(c, -160, 60, 'EVET', bl ? '#2F8A4A' : '#9AB0A0', 56, '#fff'); pillT(c, 160, 60, 'HAYIR', bl ? '#9AA0A0' : '#D8322A', 56, '#fff'); c.restore(); }
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1377, Adriyatik kıyısı: surlu şehir gündüz
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgHarbor(c, T); c.restore();
  txt(c, '1377', 540, 1150, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1320); c.scale(q, q); pillT(c, 0, 0, 'ADRİYATİK KIYISI', '#2E5A8A', 54, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.rule = (c, lt, s, T) => {   // şehir yöneticisi fermanı açıyor: KURAL
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, lerp(1.1, 1.18, ease(u)), 0, 180); bgHarbor(c, T); man(c, 300, 1300, 1.0, P68.RECT, { T, expr: 'determined', arms: 'hold', look: [0.5, 0] }); c.restore();
  pillT(c, 300, 260, 'RAGUSA', '#8E1E22', 60, '#fff');
  if (lt > t2) scroll68(c, 720, 820, 0.95 * easeOutBack(seg(lt, t2, t2 + 0.35)), 'KURAL', 4);
};
SC_CAPY.rule = 1720;
SC.wait = (c, lt, s, T) => {   // gemiler açıkta sarı bayraklarla bekliyor; sayaç 30 gün
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, 1.0, 0, 0); bgSea(c, T); [[220, 1000, 0.5, 0], [560, 1080, 0.65, 1], [880, 980, 0.45, 2]].forEach(([x, y, sc, i]) => galley(c, x, y, sc, T, { flag: 1, seed: i })); c.restore();
  pillT(c, 540, 230, 'ŞEHİRDEN UZAKTA', '#F4EEDF', 54);
  if (lt > t2) { const n = Math.max(1, Math.floor(30 * ease(seg(lt, t2, s.d - 0.2)))); dayCounter(c, 540, 1500, n); }
};
SC_CAPY.wait = 1640;
SC.merchants = (c, lt, s, T) => {   // öfkeli tüccarlar; çürüyen mallar, sinekler
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8, [sx, sy] = shake(T, 0.25); c.save(); cam(c, lerp(1.08, 1.15, ease(u)), sx, 180 + sy); bgHarbor(c, T); [[200, P68.MER1], [470, P68.MER2], [760, P68.MER3]].forEach(([x, P], i) => man(c, x, 1280 + (i % 2) * 30, 0.9, P, { T, expr: 'determined', arms: i === 1 ? 'up' : 'point', look: [0.4 - i * 0.3, -0.2], seed: i })); c.restore();
  [[180, 1700], [900, 1680]].forEach(([x, y]) => { c.fillStyle = '#8A5A34'; rr(c, x - 90, y - 60, 180, 120, 10); c.fill(); ink(c, 4); c.fillStyle = '#6A7A3A'; for (let k = 0; k < 5; k++) { ell(c, x - 60 + k * 30, y - 60, 20, 16); c.fill(); } flies(c, x, y - 110, T); });
  if (lt > t2) { bubble(c, 420, 520, 56, 'Mallarımız çürüyecek!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0.2 }); bubble(c, 660, 330, 56, 'Bizi batıracaksınız!', easeOutBack(seg(lt, t2 + 0.6, t2 + 0.9)), { tail: -0.2 }); }
};
SC_CAPY.merchants = 1720;
SC.safe = (c, lt, s, T) => {   // sur kapısı kapalı: veba giremiyor, yeşil onay
  const u = U(lt, s); c.save(); cam(c, lerp(1.5, 1.35, ease(u)), 0, -160); bgHarbor(c, T); c.restore();
  const q = easeOutBack(seg(lt, 0.2, 0.5)); glow(c, 540, 900, 400, '80,220,120', 0.4 * q); c.save(); c.translate(540, 900); c.scale(q, q); c.fillStyle = '#2F8A4A'; ell(c, 0, 0, 150, 150); c.fill(); ink(c, 8); c.strokeStyle = '#fff'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, 0); c.lineTo(-15, 60); c.lineTo(80, -60); c.stroke(); c.restore();
  pillT(c, 540, 300, 'VEBA: GİREMEDİ', '#2F8A4A', 64, '#fff');
};
SC_CAPY.safe = 1640;
SC.venice = (c, lt, s, T) => {   // kural yayılır: Venedik; sayaç 30 → 40
  const u = U(lt, s), t3 = s.bt[2] ?? 2.0; c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 60); bgHarbor(c, T); galley(c, 300, 1250, 0.6, T, { flag: 1 }); galley(c, 800, 1200, 0.55, T, { flag: 1, seed: 2 }); c.restore();
  const q = easeOutBack(seg(lt, 0.2, 0.5)); if (q > 0) { c.save(); c.translate(540, 260); c.scale(q, q); pillT(c, 0, 0, 'VENEDİK', '#2E4A8A', 70, '#fff'); c.restore(); }
  const n = lt > t3 ? 30 + Math.floor(10 * ease(seg(lt, t3, t3 + 0.6))) : 30; const z = lt > t3 ? 1 + 0.15 * Math.sin(seg(lt, t3, t3 + 0.6) * Math.PI) : 1; c.save(); c.translate(540, 560); c.scale(z, z); dayCounter(c, 0, 0, n, lt > t3 ? '#FF6B4A' : '#FFC53D'); c.restore();
};
SC_CAPY.venice = 1720;
SC.clue = (c, lt, s, T) => {   // İPUCU: KIRK = QUARANTA
  const t2 = s.bt[1] ?? 0.9; c.save(); cam(c, 1.1, 0, 0); bgHarbor(c, T); c.restore(); dimOver(c, 0.62);
  txt(c, 'İPUCU', 540, 300, 110 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
  const a = easeOutBack(seg(lt, 0.2, 0.5)), b = easeOutBack(seg(lt, t2, t2 + 0.35)); wcard(c, 540, 640, 0.8 * a, 'KIRK', { sub: 'türkçe' }); txt(c, '=', 540, 920, 110 * b, { color: '#FFC53D', stroke: INK, sw: 10 }); wcard(c, 540, 1200, 0.8 * b, 'QUARANTA', { hl: 1, sub: 'italyanca' });
};
SC_CAPY.clue = 1640;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + KIRK + GÜN = ? (birleştir)
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgHarbor(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'BEKLEYİŞİN ADI?', '9 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { wcard(c, 200, 920, 0.55 * p, 'KIRK'); txt(c, '+', 370, 920, 80 * p, { color: '#FFC53D', stroke: INK, sw: 8 }); wcard(c, 540, 920, 0.55 * p, 'GÜN'); txt(c, '=', 710, 920, 80 * p, { color: '#FFC53D', stroke: INK, sw: 8 }); wcard(c, 880, 920, 0.55 * p, '', { back: 1 }); }
  txt(c, 'İPUCU: KIRK = "QUARANTA"', 540, 1160, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1580;
SC.reveal = (c, lt, s, T) => {   // kart açılır: KARANTİNA
  c.save(); cam(c, 1.1, 0, 0); bgHarbor(c, T); c.restore(); dimOver(c, 0.55);
  const f = seg(lt, 0.1, 0.45), fl = Math.abs(Math.cos(f * Math.PI)); glow(c, 540, 760, 420, '255,197,61', 0.5 * seg(lt, 0.4, 0.7)); wcard(c, 540, 760, 0.95, f < 0.5 ? '' : 'KARANTİNA', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) });
  galley(c, 540, 1350, 0.6 * easeOutBack(seg(lt, 0.4, 0.8)), T, { flag: 1 });
};
SC_CAPY.reveal = 1640;
SC.reveal2 = (c, lt, s, T) => {   // KIRK + GÜN → KARANTİNA birleşir
  c.save(); cam(c, 1.1, 0, 0); bgHarbor(c, T); c.restore(); dimOver(c, 0.6);
  const m = ease(seg(lt, 0.2, 0.8)); if (m < 1) { wcard(c, lerp(260, 540, m), 700, 0.6 * (1 - m * 0.5), 'KIRK'); wcard(c, lerp(820, 540, m), 700, 0.6 * (1 - m * 0.5), 'GÜN'); txt(c, '+', 540, 700, 90 * (1 - m), { color: '#FFC53D', stroke: INK, sw: 8 }); }
  if (m > 0.7) { const q = easeOutBack(seg(lt, 0.7, 1.0)); glow(c, 540, 760, 420, '255,197,61', 0.6 * q); wcard(c, 540, 760, 0.9 * q, 'KARANTİNA', { hl: 1, sub: '40 günlük bekleyiş' }); }
};
SC_CAPY.reveal2 = 1640;
SC.final = (c, lt, s, T) => {   // bugün: 14 gün, ama adı hâlâ 40'tan; döngü flaşı
  const u = U(lt, s), t3 = s.bt[2] ?? 1.8; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); bgHarbor(c, T, { night: 1 }); c.restore(); dimOver(c, 0.45);
  pillT(c, 540, 230, 'BUGÜN', '#F4EEDF', 64); const q = easeOutBack(seg(lt, 0.2, 0.5)); if (q > 0) { c.save(); c.translate(540, 560); c.scale(q, q); dayCounter(c, 0, 0, 14); c.restore(); }
  if (lt > t3) { const z = easeOutBack(seg(lt, t3, t3 + 0.35)); txt(c, '40', 540, 1000, 300 * z, { color: '#FFC53D', stroke: INK, sw: 22 }); wcard(c, 540, 1420, 0.7 * z, 'KARANTİNA', { hl: 1 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
