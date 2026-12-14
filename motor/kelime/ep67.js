// ===== B67 "Hiçbir mankenin giymediği mayo" (BİKİNİ, Paris 1946). Mekânlar: aynalı moda salonu, Paris sokağı, Pasifik atolü, açık hava havuzu; palet: havuz turkuazı + gazete kâğıdı + art deco sarısı =====
const P67 = {
  LOU: { shirt: '#E8E4D8', shirtS: '#C8C4B8', hair: '#2A2420', style: 'slick', must: 1, tie: '#2E4A8A', pants: '#3A3A44' },
  M1: { shirt: '#B8506A', shirtS: '#8E3A50', hair: '#C9862E', style: 'long', pants: '#2A2A30' },
  M2: { shirt: '#3A6A8A', shirtS: '#2B5068', hair: '#2A2420', style: 'bun', pants: '#2A2A30' },
  M3: { shirt: '#6A8A3A', shirtS: '#506A2B', hair: '#8E5A2A', style: 'curly', pants: '#2A2A30' },
  DAN: { shirt: '#D8322A', shirtS: '#A8241E', hair: '#1E1A18', style: 'bun', pants: '#2A2A30' },
  JOUR: { shirt: '#5A5A62', shirtS: '#44444A', hair: '#3A2A1E', style: 'slick', tie: '#8E2626', pants: '#2A2A30', hat: ['fedora', '#3B3E45'] },
};
function suit67(c, x, y, s, T, o = {}) {   // askıda gazete desenli iki parça mayo (kendi çizimimiz)
  c.save(); c.translate(x, y + Math.sin(T * 2) * 4 * s); c.rotate(Math.sin(T * 1.5) * 0.04); c.scale(s, s);
  c.strokeStyle = '#6A6A70'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -120); c.moveTo(-120, -40); c.lineTo(0, -120); c.lineTo(120, -40); c.lineTo(-120, -40); c.stroke(); c.beginPath(); c.arc(0, -165, 16, 0.3, 3.6, true); c.stroke();
  const pat = (fn) => { c.save(); fn(); c.fillStyle = '#EDE6D2'; c.fill(); c.clip(); c.fillStyle = 'rgba(40,40,40,0.45)'; for (let l = 0; l < 14; l++) c.fillRect(-120, -30 + l * 14, 60 + hsh(l) * 120, 5); c.restore(); fn(); ink(c, 4); };
  pat(() => { c.beginPath(); c.moveTo(-90, -40); c.quadraticCurveTo(-70, 30, -10, 20); c.lineTo(10, 20); c.quadraticCurveTo(70, 30, 90, -40); c.closePath(); });
  pat(() => { c.beginPath(); c.moveTo(-80, 90); c.lineTo(80, 90); c.quadraticCurveTo(20, 170, 0, 170); c.quadraticCurveTo(-20, 170, -80, 90); c.closePath(); });
  c.strokeStyle = '#6A6A70'; c.lineWidth = 4; c.beginPath(); c.moveTo(-80, 90); c.lineTo(-100, 20); c.moveTo(80, 90); c.lineTo(100, 20); c.stroke(); c.restore();
}
function tapeRuler(c, x, y, w, p) { c.fillStyle = '#F2C14E'; rr(c, x - w / 2, y - 30, w, 60, 8); c.fill(); ink(c, 4); c.strokeStyle = INK; c.lineWidth = 3; for (let k = 0; k <= 20; k++) { const xx = x - w / 2 + k * w / 20; c.beginPath(); c.moveTo(xx, y - 30); c.lineTo(xx, y - 30 + (k % 5 ? 14 : 26)); c.stroke(); } }
function calendar(c, x, y, s, day, mon = 'TEMMUZ') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#F4EEDF'; rr(c, -130, -150, 260, 300, 18); c.fill(); ink(c, 5); c.fillStyle = '#D8322A'; rr(c, -130, -150, 260, 80, [18, 18, 0, 0]); c.fill(); txt(c, mon, 0, -108, 40, { color: '#fff' }); txt(c, String(day), 0, 40, 150, { color: INK }); c.restore(); }

SC.hook = (c, lt, s, T) => {   // moda salonu: mühendis askıda minicik mayoyu gösteriyor
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgSalon(c, T); man(c, 380, 1060, 1.0, P67.LOU, { T, expr: 'proud', arms: 'point', look: [0.6, -0.2] }); c.restore();
  suit67(c, 760, 760, 1.4 * easeOutBack(seg(lt, 0.2, 0.6)), T); pillT(c, 540, 240, 'YENİ MAYO', '#F4EEDF', 64);
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // üç manken kollarını kavuşturur: HAYIR
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.05, 1.12, ease(u)), 0, 60); bgSalon(c, T); [[220, P67.M1], [540, P67.M2], [860, P67.M3]].forEach(([x, P], i) => man(c, x, 1060 + (i % 2) * 30, 0.9, P, { T, expr: 'smug', arms: 'cross', look: [i ? -0.3 : 0.3, 0], seed: i })); c.restore();
  ['HAYIR!', 'ASLA!', 'HAYIR!'].forEach((w, i) => bubble(c, 220 + i * 320, 560 - (i % 2) * 80, 60, w, easeOutBack(seg(lt, 0.2 + i * 0.25, 0.5 + i * 0.25)), { tail: 0 }));
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 260); c.scale(q, q); pillT(c, 0, 0, 'MANKEN: 0', '#FF6B4A', 70, '#fff'); c.restore(); }
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1946, Paris sokağı
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgParisStreet(c, T); c.restore();
  txt(c, '1946', 540, 1100, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1270); c.scale(q, q); pillT(c, 0, 0, 'PARİS', '#2E4A8A', 60, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.sew = (c, lt, s, T) => {   // isim + mezura: kumaş giderek küçülüyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, 1.1, 0, 60); bgSalon(c, T); man(c, 300, 1060, 0.95, P67.LOU, { T, expr: 'focus', arms: 'hold', look: [0.6, 0.3] }); c.fillStyle = '#6A4A30'; c.fillRect(120, 1330, 840, 40); ink(c, 4); c.restore();
  pillT(c, 540, 230, 'LOUIS RÉARD • MÜHENDİS', '#F4EEDF', 48);
  if (lt > t2) { const p = ease(seg(lt, t2, s.d - 0.3)); suit67(c, 720, 800, lerp(1.4, 0.8, p), T); tapeRuler(c, 720, 1180, lerp(500, 240, p), p); txt(c, 'EN KÜÇÜK', 720, 1080, 64 * easeOutBack(seg(lt, t2 + 0.5, t2 + 0.8)), { color: '#FF6B4A', stroke: INK, sw: 10 }); }
};
SC_CAPY.sew = 1720;
SC.mock = (c, lt, s, T) => {   // herkes aynı şeyi söylüyor: "Bu skandal olur!"
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0, [sx, sy] = shake(T, 0.25 * seg(lt, t2, t2 + 0.2)); c.save(); cam(c, lerp(1.05, 1.12, ease(u)), sx, 60 + sy); bgParisStreet(c, T); [[200, P67.JOUR], [420, P67.M1], [640, P67.M2], [870, P67.JOUR]].forEach(([x, P], i) => man(c, x, 1080 + (i % 2) * 30, 0.85, P, { T, expr: 'shock', arms: i % 2 ? 'up' : 'point', look: [0.3 - i * 0.2, 0], seed: i })); c.restore();
  if (lt > t2) { bubble(c, 540, 480, 72, '"Bu skandal olur!"', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: 0 }); }
  pillT(c, 540, 230, 'HERKES', '#F4EEDF', 60);
};
SC_CAPY.mock = 1720;
SC.dancer = (c, lt, s, T) => {   // takvim geri sayıyor; bir dansçı el kaldırıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2, day = Math.max(1, 5 - Math.floor(seg(lt, 0, t2) * 4)); c.save(); cam(c, 1.08, 0, 60); bgSalon(c, T);
  if (lt > t2) man(c, 700, 1060, 1.0, P67.DAN, { T, expr: 'grin', arms: 'up', look: [-0.5, 0] }); man(c, 300, 1060, 0.9, P67.LOU, { T, expr: lt > t2 ? 'shock' : 'worried', arms: 'hold', look: [0.6, 0] }); c.restore();
  calendar(c, lt > t2 ? 820 : 540, lt > t2 ? 380 : 560, lt > t2 ? 0.7 : 1.1, day); if (lt < t2) txt(c, 'TANITIMA', 540, 290, 70, { color: '#F4EEDF', stroke: INK, sw: 10 });
  if (lt > t2) { pillT(c, 700, 220, 'DANSÇI', '#D8322A', 56, '#fff'); bubble(c, 400, 480, 64, 'Ben giyerim!', easeOutBack(seg(lt, t2 + 0.2, t2 + 0.5)), { tail: 0.4 }); }
};
SC_CAPY.dancer = 1720;
SC.noname = (c, lt, s, T) => {   // isimsiz etiket: mayo askıda, etiket kartı kapalı
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.2, ease(u)), 0, 60); bgSalon(c, T); man(c, 300, 1080, 0.95, P67.LOU, { T, expr: 'worried', arms: 'cross', look: [0.6, -0.3] }); c.restore();
  suit67(c, 720, 760, 1.2, T); c.strokeStyle = '#8A7A5A'; c.lineWidth = 4; c.beginPath(); c.moveTo(800, 690); c.lineTo(860, 1000); c.stroke(); wcard(c, 860, 1120, 0.5 * easeOutBack(seg(lt, 0.3, 0.6)), '', { back: 1, rot: 0.1 });
  txt(c, 'İSİM: ?', 540, 260, 110 * easeOutBack(seg(lt, 0.1, 0.4)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.noname = 1720;
SC.bomb = (c, lt, s, T) => {   // "bomba gibi": hayali patlama yazısı
  const u = U(lt, s), t2 = s.bt[1] ?? 0.7, b = seg(lt, t2, t2 + 0.4), [sx, sy] = shake(T, 0.6 * b * (1 - b)); c.save(); cam(c, lerp(1.1, 1.2, ease(u)), sx, 60 + sy); bgSalon(c, T); man(c, 540, 1080, 1.0, P67.LOU, { T, expr: lt > t2 ? 'grin' : 'determined', arms: lt > t2 ? 'up' : 'point', look: [0, -0.4] }); c.restore();
  if (lt > t2) { glow(c, 540, 520, 500 * b, '255,170,80', 0.9 * (1 - b * 0.5)); for (let k = 0; k < 12; k++) { const a = k * 0.5236; c.strokeStyle = `rgba(255,197,61,${1 - b})`; c.lineWidth = 12; c.beginPath(); c.moveTo(540 + Math.cos(a) * 140 * b, 520 + Math.sin(a) * 140 * b); c.lineTo(540 + Math.cos(a) * 340 * b, 520 + Math.sin(a) * 340 * b); c.stroke(); } txt(c, 'BUM!', 540, 520, 180 * easeOutBack(b), { color: '#FFC53D', stroke: INK, sw: 18, rot: -0.08 }); }
};
SC_CAPY.bomb = 1720;
SC.atoll = (c, lt, s, T) => {   // Pasifik'te bir ada: atom bulutu yükselir
  const u = U(lt, s), t3 = s.bt[2] ?? 1.6; c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 60); bgAtoll(c, T, { boom: easeOut(seg(lt, 0.2, s.d * 0.75)) }); c.restore();
  pillT(c, 540, 220, '4 GÜN ÖNCE', '#F4EEDF', 60); const q = easeOutBack(seg(lt, 0.4, 0.7)); if (q > 0) { c.save(); c.translate(540, 340); c.scale(q, q); pillT(c, 0, 0, 'PASİFİK', '#2E7EC0', 50, '#fff'); c.restore(); }
};
SC_CAPY.atoll = 1720;
SC.papers = (c, lt, s, T) => {   // dönen gazeteler: "....... ADASI" başlığı
  c.save(); cam(c, 1.1, 0, 0); bgParisStreet(c, T); c.restore(); dimOver(c, 0.55);
  for (let i = 0; i < 3; i++) { const p = easeOutBack(seg(lt, i * 0.3, 0.4 + i * 0.3)); if (p <= 0) continue; c.save(); c.translate(540 + (i - 1) * 120, 760 + i * 120); c.rotate((i - 1) * 0.12 + (1 - p) * 3); c.scale(p * 0.75, p * 0.75); c.fillStyle = '#EDE6D2'; c.fillRect(-320, -240, 640, 480); ink(c, 6); txt(c, ['LE MONDE', 'PARIS-PRESSE', 'FRANCE-SOIR'][i], 0, -190, 44, { color: INK, font: '"IM Fell English", serif' }); c.fillStyle = INK; c.fillRect(-290, -160, 580, 5); txt(c, 'ATOM: ? ? ? ? ? ?', 0, -70, 64, { color: '#B8322A' }); c.fillStyle = '#C8C0A8'; c.fillRect(-280, -10, 220, 200); mushroom(c, -170, 180, 0.28, 1, T); c.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 6; l++) c.fillRect(-40, 0 + l * 32, 320 - (l % 2) * 60, 12); c.restore(); }
  pillT(c, 540, 230, 'BÜTÜN GAZETELER', '#F4EEDF', 56);
};
SC_CAPY.papers = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + 6 kapalı kart + ipucu ada
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgAtoll(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'MAYONUN ADI?', '6 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 6; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 165 + i * 150, 880, 0.42 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  suit67(c, 540, 1200, 0.8 * easeOutBack(seg(lt, 0.5, 0.8)), T); txt(c, 'İPUCU: PASİFİKTE BİR ADA', 540, 1500, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1620;
SC.reveal = (c, lt, s, T) => {   // B İ K İ N İ kartları
  c.save(); cam(c, 1.1, 0, 0); bgAtoll(c, T); c.restore(); dimOver(c, 0.5);
  'BİKİNİ'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.08, 0.25 + i * 0.08), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 165 + i * 150, 620, 0.42, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  suit67(c, 540, 1100, 1.0 * easeOutBack(seg(lt, 0.4, 0.8)), T);
};
SC_CAPY.reveal = 1640;
SC.reveal2 = (c, lt, s, T) => {   // haritada ada iğnesi: BİKİNİ ADASI
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); bgAtoll(c, T); c.restore();
  const q = easeOutBack(seg(lt, 0.1, 0.4)); c.save(); c.translate(540, 900 - 60 * q); c.scale(q, q); c.fillStyle = '#D8322A'; c.beginPath(); c.arc(0, -60, 50, Math.PI, 0); c.lineTo(0, 40); c.closePath(); c.fill(); ink(c, 5); c.fillStyle = '#fff'; ell(c, 0, -60, 18, 18); c.fill(); c.restore();
  wcard(c, 540, 520, 0.75 * easeOutBack(seg(lt, 0.3, 0.6)), 'BİKİNİ ADASI', { hl: 1 });
};
SC_CAPY.reveal2 = 1640;
SC.final = (c, lt, s, T) => {   // havuz başında gösteri: flaşlar + yağan mektuplar + 50.000 sayacı; döngü flaşı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.0, 1.08, ease(u)), 0, 0); bgPool(c, T); c.restore();
  if (lt > t2) { for (let i = 0; i < 22; i++) { const p = ((lt * 0.7 + hsh(i)) % 1); envelope67(c, hsh(i * 3) * W, lerp(-80, 1600, p), 0.8, Math.sin(T * 2 + i) * 0.5); } const n = Math.floor(50000 * ease(seg(lt, t2, t2 + 1.2))); c.fillStyle = '#1B1A1E'; rr(c, 200, 400, 680, 140, 20); c.fill(); ink(c, 5); txt(c, `${n.toLocaleString('tr-TR')} MEKTUP`, 540, 472, 72, { font: MONO, color: '#FFC53D' }); }
  pillT(c, 540, 230, 'GÖSTERİDEN SONRA', '#F4EEDF', 54);
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
function envelope67(c, x, y, s, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -40, 120, 80); ink(c, 3); c.beginPath(); c.moveTo(-60, -40); c.lineTo(0, 10); c.lineTo(60, -40); c.stroke(); c.fillStyle = '#FF3B5C'; heart(c, 0, 12, 12, '#FF3B5C'); c.restore(); }
