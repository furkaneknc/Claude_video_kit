// ===== B69 "Adından utanan doktor" (GİYOTİN, Paris 1789). Mekânlar: doktorun çalışma odası, Fransız meclisi, marangoz atölyesi, Paris sokağı; palet: üç renk (lacivert/krem/kırmızı) + meclis ahşabı; şiddet yok, makine yalnızca silüet =====
const P69 = {
  DOC: { shirt: '#2A2A3A', shirtS: '#1E1E2B', hair: '#EDEDE8', style: 'curly', tie: '#F4EEDF', pants: '#2A2A30' },
  RICH: { shirt: '#7A3A8A', shirtS: '#5E2A6A', hair: '#EDEDE8', style: 'curly', must: 1, tie: '#E2B93B', pants: '#3A2A20' },
  POOR: { shirt: '#7A6A4A', shirtS: '#5E5038', hair: '#5A3A28', style: 'tuft', pants: '#4A4030', hat: ['beret', '#B8322A'] },
  CARP: { shirt: '#8A6A3A', shirtS: '#6A502B', hair: '#3A2A1E', style: 'tuft', must: 1, pants: '#3A3A30', hat: ['flatcap', '#4A3A2A'] },
  F1: { shirt: '#3A4A6A', shirtS: '#2B3850', hair: '#5A3A28', style: 'bun', pants: '#2A2A30' },
  F2: { shirt: '#4A5A3A', shirtS: '#36442B', hair: '#5A3A28', style: 'slick', tie: '#8E2626', pants: '#2A2A30' },
  F3: { shirt: '#8A3A3A', shirtS: '#6A2A2A', hair: '#C9862E', style: 'long', pants: '#2A2A30' },
  OFF: { shirt: '#2E3A5A', shirtS: '#222B44', hair: '#9C9CA4', style: 'bald', must: 1, tie: '#B8322A', pants: '#2A2A30' },
};
function oval69(c, x, y, s, fn) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#C9A24A'; ell(c, 0, 0, 190, 240); c.fill(); ink(c, 5); c.save(); ell(c, 0, 0, 160, 210); c.clip(); c.fillStyle = '#D8C8A8'; c.fillRect(-200, -250, 400, 500); fn(c); c.restore(); c.strokeStyle = '#8A6A2A'; c.lineWidth = 6; ell(c, 0, 0, 160, 210); c.stroke(); c.restore(); }
function petition(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0); c.fillStyle = '#F0E2B8'; c.fillRect(-200, -260, 400, 520); ink(c, 5); txt(c, 'DİLEKÇE', 0, -200, 54, { color: '#2E3A5A', font: '"IM Fell English", serif' }); txt(c, 'Makinenin adı', 0, -110, 40, { color: INK }); txt(c, 'DEĞİŞSİN', 0, -60, 48, { color: '#B8322A' }); c.fillStyle = 'rgba(60,40,20,0.5)'; for (let l = 0; l < 4; l++) c.fillRect(-160, 10 + l * 44, 320 - (l % 2) * 70, 12); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-140, 220); c.quadraticCurveTo(-80, 180, -20, 220); c.quadraticCurveTo(30, 250, 90, 200); c.stroke(); if (o.stamp) { const q = o.stamp, sc = lerp(2, 1, easeOut(q)); c.save(); c.rotate(-0.25); c.scale(sc, sc); c.globalAlpha = q; c.strokeStyle = '#D8322A'; c.lineWidth = 12; rr(c, -190, -60, 380, 120, 14); c.stroke(); txt(c, 'REDDEDİLDİ', 0, 4, 66, { color: '#D8322A' }); c.restore(); } c.restore(); }
function bigTri(c) { ['#2E4A8A', '#F4EEDF', '#B8322A'].forEach((col, i) => { c.fillStyle = col; c.fillRect(i * W / 3, 0, W / 3, H); }); }

SC.hook = (c, lt, s, T) => {   // doktor çalışma odasında, elinde "DAHA AZ ACI" notu
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgParlor(c, T); man(c, 540, 1020, 1.05, P69.DOC, { T, expr: 'focus', arms: 'hold', look: [0, 0.4] }); c.restore();
  pillT(c, 540, 230, 'BİR DOKTOR', '#F4EEDF', 60);
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 1300); c.rotate(-0.04); c.scale(q, q); c.fillStyle = '#F0E2B8'; c.fillRect(-260, -90, 520, 180); ink(c, 5); txt(c, 'DAHA AZ ACI', 0, 6, 66, { color: '#2E4A8A', font: '"IM Fell English", serif' }); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // sisin içinden yükselen makine silüeti
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); bgParisStreet(c, T); c.restore(); dimOver(c, 0.72, '30,10,14');
  fogBands(c, T, 900, 1600, 0.4, '120,100,110'); guillotine(c, 540, 1450, 1.0, { sil: 1 }); glow(c, 540, 1100, 600, '200,40,40', 0.25);
  txt(c, 'EN KORKUNÇ', 540, 300, 110 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#E8322A', stroke: INK, sw: 14 });
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1789, Paris: devrim bayrakları
  const u = U(lt, s); c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 0); bgParisStreet(c, T); [[140, 620], [880, 600]].forEach(([x, y], k) => { c.fillStyle = '#3A3A3A'; c.fillRect(x - 4, y, 8, 300); const w = Math.sin(T * 4 + k) * 8; ['#2E4A8A', '#F4EEDF', '#B8322A'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(x + 4 + i * 50, y + w * i / 3); c.lineTo(x + 54 + i * 50, y + w * (i + 1) / 3); c.lineTo(x + 54 + i * 50, y + 110 + w * (i + 1) / 3); c.lineTo(x + 4 + i * 50, y + 110 + w * i / 3); c.fill(); }); }); c.restore();
  txt(c, '1789', 540, 1100, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1270); c.scale(q, q); pillT(c, 0, 0, 'PARİS', '#2E4A8A', 60, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.propose = (c, lt, s, T) => {   // mecliste kürsüde öneri
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, lerp(1.15, 1.25, ease(u)), 0, 40); bgAssembly(c, T); man(c, 540, 600, 0.8, P69.DOC, { T, expr: 'determined', arms: 'point', look: [0, 0.3] }); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); c.save(); c.translate(540, 1350); c.scale(q, q); c.fillStyle = '#F0E2B8'; c.fillRect(-280, -130, 560, 260); ink(c, 5); txt(c, 'ÖNERİ', 0, -60, 70, { color: '#8E1E22', font: '"IM Fell English", serif' }); c.fillStyle = 'rgba(60,40,20,0.5)'; for (let l = 0; l < 3; l++) c.fillRect(-220, 0 + l * 36, 440 - (l % 2) * 90, 12); c.restore(); }
  pillT(c, 540, 230, 'MECLİS', '#2E4A8A', 60, '#fff');
};
SC_CAPY.propose = 1720;
SC.equal = (c, lt, s, T) => {   // zengin = fakir: herkes için aynı
  const u = U(lt, s), t3 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.05, 0, 40); bgAssembly(c, T); c.restore(); dimOver(c, 0.45);
  const a = easeOutBack(seg(lt, 0.1, 0.4)), b = easeOutBack(seg(lt, 0.4, 0.7)); if (a > 0) man(c, 260, 1000, 0.95 * a, P69.RICH, { T, expr: 'smug', arms: 'hips', look: [0.5, 0] }); if (b > 0) man(c, 820, 1000, 0.95 * b, P69.POOR, { T, expr: 'neutral', arms: 'down', look: [-0.5, 0], seed: 2 });
  pillT(c, 260, 620, 'ZENGİN', '#7A3A8A', 50, '#fff'); pillT(c, 820, 620, 'FAKİR', '#7A6A4A', 50, '#fff'); txt(c, '=', 540, 1150, 200 * easeOutBack(seg(lt, 0.7, 1.0)), { color: '#FFC53D', stroke: INK, sw: 16 });
  if (lt > t3) txt(c, 'HERKES İÇİN AYNI', 540, 320, 76 * easeOutBack(seg(lt, t3, t3 + 0.3)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.equal = 1720;
SC.laugh = (c, lt, s, T) => {   // bir cümle ve bütün meclis kahkaha atıyor
  const u = U(lt, s), t3 = s.bt[2] ?? 1.6, L = seg(lt, t3 - 0.6, t3); c.save(); cam(c, lerp(1.05, 1.1, ease(u)), 0, 0); bgAssembly(c, T); man(c, 540, 600, 0.7, P69.DOC, { T, expr: L > 0.5 ? 'shock' : 'smile', arms: 'point', look: [0, 0.3] }); assemblyCrowd(c, T, { laugh: L }); c.restore();
  if (lt < t3 - 0.6) bubble(c, 540, 300, 56, '"...göz açıp kapayıncaya kadar!"', easeOutBack(seg(lt, 0.1, 0.4)), { tail: 0 });
  if (L > 0) txt(c, 'HA HA HA', 540, 360, 120 * easeOutBack(L), { color: '#FFC53D', stroke: INK, sw: 14, rot: Math.sin(T * 10) * 0.04 });
};
SC_CAPY.laugh = 1720;
SC.built = (c, lt, s, T) => {   // atölyede başkaları tasarlıyor ve yapıyor
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.05, 1.12, ease(u)), 0, 40); bgWorkshop(c, T); man(c, 300, 1060, 0.95, P69.CARP, { T, expr: 'focus', arms: 'hold', look: [0.6, 0] }); guillotine(c, 760, 1500, 0.75 * ease(seg(lt, 0.2, s.d)), {}); c.restore();
  pillT(c, 540, 230, 'TASARLAYAN: BAŞKASI', '#F4EEDF', 50); if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(540, 340); c.scale(q, q); pillT(c, 0, 0, 'YAPAN: BAŞKASI', '#FF6B4A', 50, '#fff'); c.restore(); }
};
SC_CAPY.built = 1720;
SC.crowd = (c, lt, s, T) => {   // halk makineye doktorun adını takıyor: isim etiketi kapalı kart
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8; c.save(); cam(c, lerp(1.05, 1.12, ease(u)), 0, 40); bgParisStreet(c, T); guillotine(c, 540, 1320, 0.75, { sil: 1 }); [[160, P69.F1], [330, P69.POOR], [760, P69.F2], [930, P69.F3]].forEach(([x, P], i) => man(c, x, 1180 + (i % 2) * 40, 0.75, P, { T, expr: 'smug', arms: 'point', look: [x < 540 ? 0.6 : -0.6, -0.2], seed: i })); c.restore();
  pillT(c, 540, 230, 'HALK', '#F4EEDF', 60); if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.strokeStyle = '#8A7A5A'; c.lineWidth = 4; c.beginPath(); c.moveTo(540, 830); c.lineTo(540, 600); c.stroke(); wcard(c, 540, 560, 0.55 * q, '', { back: 1 }); txt(c, 'DOKTORUN SOYADI', 540, 380, 58 * q, { color: '#FFC53D', stroke: INK, sw: 10 }); }
};
SC_CAPY.crowd = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + 7 kapalı kart
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgAssembly(c, T); c.restore(); dimOver(c, 0.68);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'MAKİNENİN ADI?', '7 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 7; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.07, 0.5 + i * 0.07)); if (p > 0) wcard(c, 150 + i * 130, 880, 0.37 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  const q = easeOutBack(seg(lt, 0.5, 0.8)); if (q > 0) oval69(c, 540, 1250, 0.6 * q, g => head(g, 0, 10, 90, P69.DOC, { expr: 'neutral', look: [0, 0] })); txt(c, 'İPUCU: DOKTORUN SOYADI', 540, 1530, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q2 = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q2, q2); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1640;
SC.reveal = (c, lt, s, T) => {   // G İ Y O T İ N kartları
  c.save(); cam(c, 1.1, 0, 0); bgAssembly(c, T); c.restore(); dimOver(c, 0.55);
  'GİYOTİN'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.07, 0.25 + i * 0.07), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 150 + i * 130, 680, 0.37, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
};
SC_CAPY.reveal = 1640;
SC.reveal2 = (c, lt, s, T) => {   // doktorun portresi + tam adı
  c.save(); cam(c, 1.1, 0, 0); bgAssembly(c, T); c.restore(); dimOver(c, 0.55);
  oval69(c, 540, 860, 1.1 * easeOutBack(seg(lt, 0.05, 0.4)), g => { g.fillStyle = '#2A2A3A'; g.fillRect(-120, 90, 240, 160); head(g, 0, 0, 100, P69.DOC, { expr: 'neutral', look: [0, 0] }); });
  pillT(c, 540, 1240, 'DR. JOSEPH-IGNACE GUILLOTIN', '#F4EEDF', 44);
};
SC_CAPY.reveal2 = 1640;
SC.shame = (c, lt, s, T) => {   // doktor utanıyor: adı her yerde
  const u = U(lt, s); c.save(); cam(c, lerp(1.1, 1.2, ease(u)), 0, 60); bgParlor(c, T); man(c, 540, 1060, 1.0, P69.DOC, { T, expr: 'sad', arms: 'cross', look: [0, 0.5], tilt: 0.1 }); c.restore();
  for (let i = 0; i < 8; i++) { const p = easeOutBack(seg(lt, 0.1 + i * 0.12, 0.4 + i * 0.12)); if (p > 0) txt(c, 'GUILLOTIN', 160 + (i % 3) * 380 + (i % 2) * 60, 260 + i * 140, 44 * p, { color: i % 2 ? '#F4EEDF' : '#FF6B4A', stroke: INK, sw: 8, rot: (hsh(i) - 0.5) * 0.4, alpha: 0.9 }); }
};
SC_CAPY.shame = 1720;
SC.family = (c, lt, s, T) => {   // ölümünden sonra aile dilekçeyle yetkiliye gidiyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.05, 1.12, ease(u)), 0, 40); bgAssembly(c, T); [[180, P69.F1], [340, P69.F2], [500, P69.F3]].forEach(([x, P], i) => man(c, x, 1140, 0.8, P, { T, expr: 'determined', arms: i === 1 ? 'point' : 'hold', look: [0.6, 0], seed: i })); man(c, 870, 1100, 0.9, P69.OFF, { T, expr: 'smug', arms: 'cross', look: [-0.6, 0] }); c.restore();
  pillT(c, 540, 230, 'AİLESİ', '#F4EEDF', 60); if (lt > t2) petition(c, 640, 760, 0.8 * easeOutBack(seg(lt, t2, t2 + 0.35)), T, { rot: 0.05 });
};
SC_CAPY.family = 1720;
SC.final = (c, lt, s, T) => {   // REDDEDİLDİ damgası → kendi soyadlarının üstü çizilir, yeni kart; döngü flaşı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgAssembly(c, T); c.restore(); dimOver(c, 0.55);
  if (lt < t2) petition(c, 540, 820, 1.0, T, { stamp: seg(lt, 0.3, 0.6) });
  else { const p = seg(lt, t2, t2 + 0.4); wcard(c, 540, 620, 0.75, 'GUILLOTIN', { rot: -0.03 }); c.strokeStyle = '#D8322A'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(300, 640); c.lineTo(300 + 480 * p, 600); c.stroke(); const q = easeOutBack(seg(lt, t2 + 0.5, t2 + 0.9)); txt(c, '↓', 540, 900, 120 * q, { color: '#FFC53D', stroke: INK, sw: 10 }); wcard(c, 540, 1200, 0.75 * q, 'YENİ SOYAD', { hl: 1 }); txt(c, 'KENDİ SOYADLARI', 540, 300, 76 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1720;
