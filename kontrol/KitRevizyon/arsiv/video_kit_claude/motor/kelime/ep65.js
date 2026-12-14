// ===== B65 "Kuru kelimeyi kurtaran ağabey" (ROBOT, Karel Čapek, 1920 Prag). Mekânlar: Prag çatı katı atölyesi, tiyatro sahnesi, köy tarlası; palet: gün batımı turuncusu + perde kırmızısı + çelik grisi =====
const P65 = {
  KAR: { shirt: '#3A4A5A', shirtS: '#2B3846', hair: '#2A2420', style: 'slick', tie: '#8E2626', pants: '#2A2A30' },
  JOS: { shirt: '#B8783A', shirtS: '#8E5A2A', hair: '#3A2A1E', style: 'tuft', must: 1, pants: '#3A3A30', hat: ['beret', '#2A2A30'] },
  PE1: { shirt: '#7A6A4A', shirtS: '#5E5038', hair: '#5A3A28', style: 'tuft', pants: '#4A4030', hat: ['flatcap', '#5A4A3A'] },
  PE2: { shirt: '#8A5A4A', shirtS: '#6A4436', hair: '#2A2420', style: 'long', pants: '#4A4030' },
  LORD: { shirt: '#3A2A4A', shirtS: '#2A1E36', hair: '#D8D8D8', style: 'bald', must: 1, tie: '#C9A24A', pants: '#2A2A30', hat: ['fedora', '#1E1E24'] },
};
function robotFig(c, x, y, s, T, o = {}) {   // kendi çizimimiz: çelik insan-makine; o.arms 'up'|'down', o.red: isyan gözü
  const b = Math.sin(T * 3 + (o.seed || 0)) * 4; c.save(); c.translate(x, y + b); c.scale(s, s);
  c.fillStyle = '#5A6068'; rr(c, -50, 230, 40, 200, 10); c.fill(); ink(c, 4); rr(c, 10, 230, 40, 200, 10); c.fill(); ink(c, 4);
  c.fillStyle = '#8A929A'; rr(c, -95, 60, 190, 190, 26); c.fill(); ink(c, 5); c.fillStyle = '#6A727A'; rr(c, -55, 100, 110, 80, 10); c.fill(); for (let k = 0; k < 3; k++) { c.fillStyle = (Math.floor(T * 3 + k) % 3 === 0) ? '#FFC53D' : '#3A4048'; ell(c, -30 + k * 30, 140, 9, 9); c.fill(); }
  const up = o.arms === 'up'; c.strokeStyle = '#6A727A'; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); c.moveTo(-90, 90); c.lineTo(up ? -150 : -120, up ? -60 + b : 230); c.moveTo(90, 90); c.lineTo(up ? 150 : 120, up ? -60 - b : 230); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4;
  c.fillStyle = '#9AA2AA'; rr(c, -70, -90, 140, 130, 24); c.fill(); ink(c, 5); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -90); c.lineTo(0, -130); c.stroke(); c.fillStyle = o.red ? '#FF3B30' : '#FFC53D'; ell(c, 0, -136, 10, 10); c.fill();
  const ec = o.red ? '255,60,48' : '120,220,255'; glow(c, -28, -30, 40, ec, 0.8); glow(c, 28, -30, 40, ec, 0.8); c.fillStyle = `rgb(${ec})`; ell(c, -28, -30, 14, 10); c.fill(); ell(c, 28, -30, 14, 10); c.fill();
  c.fillStyle = '#3A4048'; for (let k = 0; k < 5; k++) c.fillRect(-36 + k * 16, 10, 10, 14); c.restore();
}
function typewriter(c, x, y, s, T, type = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#F4EEDF'; c.fillRect(-90, -190 - type * 20, 180, 160); ink(c, 3); c.fillStyle = 'rgba(40,40,40,0.6)'; for (let l = 0; l < 5; l++) c.fillRect(-70, -170 - type * 20 + l * 24, 140 - (l % 2) * 40, 8); c.fillStyle = '#2A2A2E'; rr(c, -150, -50, 300, 110, 20); c.fill(); ink(c, 4); c.fillStyle = '#4A4A50'; for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { ell(c, -105 + k * 30 + r * 8, -10 + r * 22 - (type && (Math.floor(T * 14) % 8 === k) ? 3 : 0), 10, 8); c.fill(); } c.restore(); }
function studioDesk(c, T, type = 0) { c.fillStyle = '#4A2E1E'; c.fillRect(150, 1360, 780, 40); ink(c, 4); c.fillRect(190, 1400, 30, 300); c.fillRect(860, 1400, 30, 300); typewriter(c, 540, 1360, 1.0, T, type); }

SC.hook = (c, lt, s, T) => {   // atölye: yazar daktilo başında; sahnedeki figür: soru işaretli makine insan
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.05, easeOut(u)), 0, 60); bgStudio(c, T); man(c, 540, 1000, 1.05, P65.KAR, { T, expr: 'focus', arms: 'type', look: [0, 0.5] }); studioDesk(c, T, 1); c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(540, 330); c.scale(p, p); c.fillStyle = '#F4EEDF'; rr(c, -260, -70, 520, 140, 20); c.fill(); ink(c, 5); txt(c, 'OYUN: BİTTİ ✓', 0, 4, 64, { color: '#2F6B4A' }); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // tiyatro: sahnede makine insanlar, adlarının yerinde "?"
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 80); bgTheatre(c, T); [[330, 0], [540, 1], [750, 2]].forEach(([x, i]) => robotFig(c, x, 840, 0.75, T, { seed: i })); c.restore();
  const q = easeOutBack(seg(lt, t2, t2 + 0.3)); if (lt > t2) { c.save(); c.translate(540, 330); c.scale(q, q); c.fillStyle = '#F4EEDF'; rr(c, -300, -80, 600, 160, 20); c.fill(); ink(c, 5); txt(c, 'ADLARI: ?', 0, 4, 80, { color: '#B8322A' }); c.restore(); }
  pillT(c, 540, 180, 'PRÖMİYER YAKLAŞIYOR', '#FF6B4A', 50, '#fff');
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1920, Prag: pencereden kuleler
  const u = U(lt, s); c.save(); cam(c, lerp(2.3, 2.1, ease(u)), 230, -460); bgStudio(c, T); c.restore();
  txt(c, '1920', 540, 1100, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1270); c.scale(q, q); pillT(c, 0, 0, 'PRAG', '#3A4A5A', 60, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.dry = (c, lt, s, T) => {   // LABORLAR kartı, üstü çiziliyor; yazar beğenmiyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9, t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 60); bgStudio(c, T); man(c, 540, 1060, 1.0, P65.KAR, { T, expr: lt > t3 ? 'sad' : 'focus', arms: lt > t3 ? 'cross' : 'hold', look: [0, -0.4] }); studioDesk(c, T); c.restore();
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); wcard(c, 540, 560, 0.75 * q, 'LABORLAR', { rot: -0.04 }); if (lt > t3) { const p = seg(lt, t3, t3 + 0.3); c.strokeStyle = '#B8322A'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(330, 560); c.lineTo(330 + 420 * p, 560 - 40 * p); c.stroke(); bubble(c, 820, 330, 60, 'Çok kuru...', easeOutBack(seg(lt, t3, t3 + 0.3)), { tail: -0.3 }); } }
};
SC_CAPY.dry = 1720;
SC.brother = (c, lt, s, T) => {   // ağabey tuval başında, ağzında fırça; mırıldanma balonu
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); cam(c, lerp(1.1, 1.2, ease(u)), 120, 60); bgStudio(c, T); man(c, 620, 1060, 1.0, P65.JOS, { T, expr: 'focus', arms: 'point', look: [0.6, 0] }); c.restore();
  c.save(); c.translate(540, 1000); c.rotate(-0.2); c.fillStyle = '#C9A24A'; c.fillRect(-10, -6, 150, 12); ink(c, 3); c.fillStyle = '#B8322A'; ell(c, 150, 0, 20, 10); c.fill(); c.restore();
  pillT(c, 540, 220, 'AĞABEY JOSEF • RESSAM', '#F4EEDF', 46);
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)); bubble(c, 420, 520, 70, 'Mmm...', q, { tail: 0.3 }); wcard(c, 760, 560, 0.55 * q, '', { back: 1, rot: 0.08 }); }
};
SC_CAPY.brother = 1720;
SC.meaning = (c, lt, s, T) => {   // köy tarlası: köylüler zorla çalışıyor, ağa işaret ediyor; ZORLA + İŞ = ?
  const u = U(lt, s), t2 = s.bt[1] ?? 0.8, t4 = s.bt[3] ?? 2.6; c.save(); cam(c, lerp(1.05, 1.12, ease(u)), 0, 40); bgIrish(c, T);
  man(c, 820, 1080, 0.9, P65.LORD, { T, expr: 'smug', arms: 'point', look: [-0.6, 0] }); [[220, 0], [420, 1]].forEach(([x, i]) => { man(c, x, 1140 + i * 20, 0.8, i ? P65.PE2 : P65.PE1, { T, expr: 'sad', arms: 'hold', look: [0.3, 0.3], tilt: 0.15, seed: i }); c.fillStyle = '#C8A86A'; rr(c, x - 60, 1240 + i * 20, 120, 80, 12); c.fill(); ink(c, 3); }); c.restore();
  if (lt > t2) { dimOver(c, 0.35 * seg(lt, t2, t2 + 0.3)); const a = easeOutBack(seg(lt, t2, t2 + 0.3)), b = easeOutBack(seg(lt, t2 + 0.4, t2 + 0.7)); wcard(c, 220, 520, 0.5 * a, 'ZORLA'); txt(c, '+', 390, 520, 80 * a, { color: '#FFC53D', stroke: INK, sw: 8 }); wcard(c, 560, 520, 0.5 * b, 'İŞ'); txt(c, '=', 720, 520, 80 * b, { color: '#FFC53D', stroke: INK, sw: 8 }); const f = seg(lt, t4, t4 + 0.35), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 890, 520, 0.5 * b, f < 0.5 ? '' : 'ANGARYA', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); }
};
SC_CAPY.meaning = 1720;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç + 5 kapalı kart + ipucu
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgStudio(c, T, { dim: 1 }); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'O KELİME NE?', '5 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 5; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 180 + i * 180, 900, 0.48 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  const q = easeOutBack(seg(lt, 0.6, 0.9)); if (q > 0) robotFig(c, 540, 1080, 0.5 * q, T, {}); txt(c, 'İPUCU: ÇEKÇE "ANGARYA"', 540, 1560, 44, { color: '#F4EEDF', alpha: seg(lt, 0.6, 0.9) });
  if (lt > t2) { const q2 = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q2, q2); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1660;
SC.reveal = (c, lt, s, T) => {   // R O B O T kartları açılır, robot ışıkla belirir
  c.save(); cam(c, 1.1, 0, 0); bgTheatre(c, T); c.restore(); dimOver(c, 0.5);
  'ROBOT'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.1, 0.25 + i * 0.1), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 180 + i * 180, 560, 0.48, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  const q = easeOutBack(seg(lt, 0.2, 0.55)); if (q > 0) { glow(c, 540, 1100, 400, '120,220,255', 0.4 * q); robotFig(c, 540, 1000, 0.9 * q, T, {}); }
};
SC_CAPY.reveal = 1660;
SC.reveal2 = (c, lt, s, T) => {   // ROBOTA = ANGARYA (Çekçe)
  c.save(); cam(c, 1.15, 0, 60); bgStudio(c, T, { dim: 1 }); c.restore(); dimOver(c, 0.55);
  const a = easeOutBack(seg(lt, 0, 0.3)), b = easeOutBack(seg(lt, 0.5, 0.8)); wcard(c, 540, 560, 0.8 * a, 'ROBOTA', { sub: 'çekçe' }); txt(c, '=', 540, 860, 110 * b, { color: '#FFC53D', stroke: INK, sw: 10 }); wcard(c, 540, 1160, 0.8 * b, 'ANGARYA', { hl: 1, sub: 'zorla yaptırılan iş' });
};
SC_CAPY.reveal2 = 1640;
SC.twist = (c, lt, s, T) => {   // sahnede robotlar isyan ediyor: kırmızı ışık, kollar havada
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9, red = seg(lt, t2 - 0.2, t2 + 0.2), [sx, sy] = shake(T, 0.5 * red); c.save(); cam(c, lerp(1.05, 1.18, ease(u)), sx, 80 + sy); bgTheatre(c, T, { dark: 1 }); [[260, 0], [540, 1], [820, 2]].forEach(([x, i]) => robotFig(c, x, 820 - i % 2 * 30, 0.8, T * (1 + red), { seed: i, arms: red > 0.5 ? 'up' : 'down', red: red > 0.5 })); c.restore();
  c.fillStyle = `rgba(200,20,20,${0.25 * red * (0.7 + 0.3 * Math.sin(T * 10))})`; c.fillRect(0, 0, W, H);
  if (lt > t2) txt(c, 'İSYAN!', 540, 300, 130 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#FF3B30', stroke: INK, sw: 16, rot: Math.sin(T * 12) * 0.03 });
};
SC_CAPY.twist = 1720;
SC.final = (c, lt, s, T) => {   // dünyanın dillerinde aynı kelime; büyük ROBOT kartı; döngü flaşı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); bgTheatre(c, T); c.restore(); dimOver(c, 0.55);
  [['ROBOT', 250, 520], ['РОБОТ', 830, 520], ['ROBOTER', 250, 1150], ['ROBOTTO', 830, 1150]].forEach(([w, x, y], i) => { const p = easeOutBack(seg(lt, i * 0.2, 0.3 + i * 0.2)); if (p > 0) wcard(c, x, y, 0.45 * p, w, { rot: (i % 2 ? -1 : 1) * 0.06 }); });
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.35)); glow(c, 540, 840, 420, '120,220,255', 0.5 * q); wcard(c, 540, 840, 0.95 * q, 'ROBOT', { hl: 1 }); txt(c, 'BÜTÜN DÜNYA', 540, 260, 90 * q, { color: '#FFC53D', stroke: INK, sw: 12 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1640;
