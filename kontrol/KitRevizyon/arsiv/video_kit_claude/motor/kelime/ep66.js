// ===== B66 "Bütün İngiltere bir fil için ağladı" (JUMBO, Londra 1882). Mekânlar: Viktorya hayvanat bahçesi, Londra rıhtımı, açık deniz, gökyüzü; palet: çimen yeşili + fil grisi + sirk kırmızısı =====
const P66 = {
  SHOW: { shirt: '#8E1E22', shirtS: '#6A1418', hair: '#2A2420', style: 'slick', must: 1, tie: '#E2B93B', pants: '#1E1E24', hat: ['fedora', '#1E1E24'] },
  KEEP: { shirt: '#3A4A3A', shirtS: '#2B382B', hair: '#6A4A2A', style: 'tuft', must: 1, pants: '#3A3A30', hat: ['flatcap', '#4A3A2A'] },
  K1: { shirt: '#3E6E9E', shirtS: '#2E5478', hair: '#6B3E1E', style: 'tuft', pants: '#3A3A3A', hat: ['flatcap', '#6B5A44'] },
  K2: { shirt: '#B8506A', shirtS: '#8E3A50', hair: '#C9862E', style: 'long', pants: '#3A3A3A' },
  K3: { shirt: '#5A7A3A', shirtS: '#445E2B', hair: '#2A2420', style: 'curly', pants: '#3A3A3A' },
  LADY: { shirt: '#5A3A6A', shirtS: '#432A50', hair: '#5A3A28', style: 'bun', pants: '#2A2A30' },
  GENT: { shirt: '#4A4A52', shirtS: '#36363C', hair: '#8E8E92', style: 'bald', must: 1, tie: '#5A1E1E', pants: '#2A2A30', hat: ['fedora', '#2A2A30'] },
};
function steamer(c, x, y, s, T) { c.save(); c.translate(x, y + Math.sin(T * 1.6) * 6 * s); c.scale(s, s); c.fillStyle = '#2A2A30'; c.beginPath(); c.moveTo(-320, -40); c.lineTo(320, -40); c.lineTo(260, 70); c.lineTo(-280, 70); c.closePath(); c.fill(); ink(c, 5); c.fillStyle = '#B8322A'; c.fillRect(-300, 40, 570, 18); c.fillStyle = '#F4EEDF'; c.fillRect(-200, -120, 360, 80); ink(c, 4); for (let k = 0; k < 7; k++) { c.fillStyle = '#3A4A6A'; ell(c, -170 + k * 50, -80, 12, 12); c.fill(); } c.fillStyle = '#B8322A'; c.fillRect(-60, -240, 60, 120); c.fillRect(50, -220, 60, 100); c.fillStyle = INK; c.fillRect(-60, -240, 60, 20); c.fillRect(50, -220, 60, 20); c.fillStyle = '#8A5A34'; c.fillRect(180, -110, 110, 70); ink(c, 3); c.restore(); smoke(c, x - 30 * s, y - 250 * s, T, 6, '90,90,100'); }
function jet747(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.08); c.fillStyle = '#E8ECF0'; c.beginPath(); c.moveTo(-420, 10); c.quadraticCurveTo(-440, -40, -380, -50); c.lineTo(-180, -60); c.quadraticCurveTo(-120, -120, 0, -110); c.lineTo(300, -60); c.lineTo(420, -40); c.quadraticCurveTo(470, -10, 420, 30); c.lineTo(-380, 40); c.closePath(); c.fill(); ink(c, 5); c.fillStyle = '#B8322A'; poly(c, [380, -40, 470, -200, 500, -200, 450, -30]); c.fill(); ink(c, 4); c.fillStyle = '#C8D0D8'; poly(c, [-20, 10, 160, 10, 300, 170, 240, 170]); c.fill(); ink(c, 4); c.fillStyle = '#3A4A6A'; for (let k = 0; k < 14; k++) { ell(c, -300 + k * 44, -20, 8, 10); c.fill(); } for (let k = 0; k < 4; k++) { ell(c, -140 + k * 34, -84, 7, 8); c.fill(); } c.fillStyle = '#8A929A'; rr(c, 120, 90, 80, 34, 14); c.fill(); ink(c, 3); rr(c, 210, 130, 80, 34, 14); c.fill(); ink(c, 3); c.restore(); }
function envelope(c, x, y, s, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.fillStyle = '#F4EEDF'; c.fillRect(-60, -40, 120, 80); ink(c, 3); c.beginPath(); c.moveTo(-60, -40); c.lineTo(0, 10); c.lineTo(60, -40); c.stroke(); c.fillStyle = '#B8322A'; ell(c, 0, 10, 10, 10); c.fill(); c.restore(); }
function crowd66(c, T, y = 1200, n = 6, o = {}) { const Ps = [P66.LADY, P66.GENT, P66.K1, P66.K2, P66.KEEP, P66.K3]; for (let i = 0; i < n; i++) man(c, 90 + i * (900 / (n - 1)), y + (i % 2) * 40, 0.7, Ps[i % 6], { T, expr: o.expr || 'shock', arms: o.arms || (i % 2 ? 'up' : 'point'), look: [(i < n / 2 ? 0.5 : -0.5), 0], seed: i }); }

SC.hook = (c, lt, s, T) => {   // hayvanat bahçesi: dev fil, üstüne "SATILDI" damgası
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.15, 1.05, easeOut(u)), 0, 60); bgZoo(c, T); elephant(c, 470, 1240, 1.15, T, { blanket: 1, sad: lt > t2 }); c.restore();
  if (lt > t2) { const q = seg(lt, t2, t2 + 0.25), sc = lerp(2.2, 1, easeOut(q)); c.save(); c.translate(540, 420); c.rotate(-0.12); c.scale(sc, sc); c.globalAlpha = q; c.strokeStyle = '#D8322A'; c.lineWidth = 14; rr(c, -260, -80, 520, 160, 16); c.stroke(); txt(c, 'SATILDI', 0, 6, 110, { color: '#D8322A' }); c.restore(); }
};
SC_CAPY.hook = 1720;
SC.hook2 = (c, lt, s, T) => {   // kalabalık ayağa kalkıyor: HAYIR!
  const u = U(lt, s), [sx, sy] = shake(T, 0.3); c.save(); cam(c, lerp(1.05, 1.12, ease(u)), sx, 60 + sy); bgZoo(c, T); crowd66(c, T, 1160, 6); c.restore();
  bubble(c, 300, 520, 76, 'HAYIR!', easeOutBack(seg(lt, 0.1, 0.4)), { tail: 0.2 }); bubble(c, 780, 420, 66, 'Fil bizim!', easeOutBack(seg(lt, 0.4, 0.7)), { tail: -0.2 });
};
SC_CAPY.hook2 = 1720;
SC.year = (c, lt, s, T) => {   // 1882, Londra
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.0, ease(u)), 0, 0); bgZoo(c, T); c.restore();
  txt(c, '1882', 540, 1050, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 18 });
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 1220); c.scale(q, q); pillT(c, 0, 0, 'LONDRA', '#2F4A3A', 60, '#fff'); c.restore(); }
};
SC_CAPY.year = 1640;
SC.kids = (c, lt, s, T) => {   // fil sırtında çocuklar gezdiriyor
  const u = U(lt, s), x = lerp(380, 600, ease(u)); c.save(); cam(c, 1.1, 0, 60); bgZoo(c, T); elephant(c, x, 1260, 1.0, T, { blanket: 1 }); [[-60, P66.K1], [0, P66.K2], [60, P66.K3]].forEach(([dx, P], i) => head(c, x + dx - 10, 940 + Math.sin(T * 3 + i) * 6, 40, P, { expr: 'laugh', look: [0.4, 0] })); man(c, 880, 1280, 0.7, P66.KEEP, { T, expr: 'smile', arms: 'hold', look: [-0.5, 0] }); c.restore();
  pillT(c, 540, 260, 'YILLARDIR', '#F4EEDF', 60);
};
SC_CAPY.kids = 1720;
SC.sold = (c, lt, s, T) => {   // Amerikalı sirkçi para torbasıyla; sayaç £2000
  const u = U(lt, s), t2 = s.bt[1] ?? 1.0; c.save(); cam(c, lerp(1.05, 1.15, ease(u)), 0, 60); bgZoo(c, T); elephant(c, 300, 1260, 0.8, T, { sad: 1, blanket: 1 }); man(c, 790, 1060, 1.0, P66.SHOW, { T, expr: 'smug', arms: 'hold', look: [-0.6, 0] }); c.restore();
  pillT(c, 790, 260, 'AMERİKALI SİRKÇİ', '#8E1E22', 50, '#fff');
  if (lt > t2) { const n = Math.floor(2000 * ease(seg(lt, t2, t2 + 0.8))); c.fillStyle = '#1B1A1E'; rr(c, 300, 400, 480, 130, 20); c.fill(); ink(c, 5); txt(c, `£${n}`, 540, 468, 86, { font: MONO, color: '#FFC53D' }); c.save(); c.translate(790, 1330); c.fillStyle = '#C8A86A'; ell(c, 0, 0, 80, 90); c.fill(); ink(c, 4); txt(c, '£', 0, 10, 70, { color: INK }); c.restore(); }
};
SC_CAPY.sold = 1720;
SC.letters = (c, lt, s, T) => {   // çocuk mektupları yağıyor + gazete UTANÇ
  const u = U(lt, s), t3 = s.bt[2] ?? 1.8; c.save(); cam(c, 1.15, 0, 40); bgZoo(c, T); [[200, P66.K1], [420, P66.K2], [660, P66.K3]].forEach(([x, P], i) => man(c, x, 1180, 0.75, P, { T, expr: 'sad', arms: 'hold', look: [0, -0.5], seed: i })); c.restore();
  for (let i = 0; i < 18; i++) { const p = ((lt * 0.6 + hsh(i)) % 1); envelope(c, (hsh(i * 3) * W + Math.sin(T + i) * 40), lerp(-80, 1500, p), 0.8, Math.sin(T * 2 + i) * 0.5); }
  pillT(c, 540, 230, 'KRALİÇEYE MEKTUP', '#F4EEDF', 54);
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); c.save(); c.translate(540, 820); c.rotate(-0.06); c.scale(q, q); c.fillStyle = '#EDE6D2'; c.fillRect(-300, -220, 600, 440); ink(c, 6); txt(c, 'THE DAILY NEWS', 0, -170, 44, { color: INK, font: '"IM Fell English", serif' }); c.fillStyle = INK; c.fillRect(-270, -140, 540, 5); txt(c, 'UTANÇ!', 0, -40, 130, { color: '#B8322A' }); c.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 4; l++) c.fillRect(-250, 60 + l * 34, 500 - (l % 2) * 80, 12); c.restore(); }
};
SC_CAPY.letters = 1720;
SC.crate = (c, lt, s, T) => {   // dev sandık; bakıcılar halatla çekiyor, fil geri çekiliyor
  const u = U(lt, s), pull = Math.sin(T * 4) * 10; c.save(); cam(c, lerp(1.08, 1.14, ease(u)), 0, 90); bgHarbor(c, T, { era: 'vic' });
  c.fillStyle = '#9A6A3A'; c.fillRect(620, 1120, 420, 560); ink(c, 6); c.strokeStyle = '#6A4226'; c.lineWidth = 10; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(620, 1120 + k * 112); c.lineTo(1040, 1120 + k * 112); c.stroke(); } c.fillStyle = '#1A1208'; c.fillRect(640, 1200, 200, 460);
  elephant(c, 330 - pull, 1560, 0.95, T, { flip: 0, sad: 1 }); c.strokeStyle = '#C8A86A'; c.lineWidth = 8; c.beginPath(); c.moveTo(520 - pull, 1360); c.lineTo(760, 1380); c.stroke(); man(c, 760, 1340, 0.7, P66.KEEP, { T, expr: 'determined', arms: 'hold', look: [-0.6, 0], tilt: 0.2 }); c.restore();
  txt(c, 'GİRMİYOR!', 540, 300, 120 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#FF6B4A', stroke: INK, sw: 14 });
};
SC_CAPY.crate = 1720;
SC.lie = (c, lt, s, T) => {   // sokağın ortasına çöküyor; kalabalık bakıyor; saat ilerliyor
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 60); bgParisStreet(c, T); crowd66(c, T, 1000, 5, { expr: 'worried', arms: 'hold' }); elephant(c, 470, 1320, 1.0, T, { lie: ease(seg(lt, 0, 0.6)), sad: 1 }); c.restore();
  if (lt > t2) { const h = 1 + Math.floor(ease(seg(lt, t2, s.d)) * 23); c.fillStyle = '#1B1A1E'; rr(c, 300, 230, 480, 120, 20); c.fill(); ink(c, 5); txt(c, `${h}. SAAT`, 540, 292, 70, { font: MONO, color: '#FF6B4A' }); }
};
SC_CAPY.lie = 1720;
SC.ship = (c, lt, s, T) => {   // gemiyle okyanus; rota Amerika
  const u = U(lt, s); c.save(); cam(c, 1.0, 0, 0); bgSea(c, T); steamer(c, lerp(200, 760, ease(u)), 1000, 1.0, T); c.restore();
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 360); c.scale(q, q); pillT(c, 0, 0, 'AMERİKA →', '#2E4A8A', 70, '#fff'); c.restore(); }
};
SC_CAPY.ship = 1720;
SC.famous = (c, lt, s, T) => {   // her devasa şey: DEV ? kartları (fil, gemi, sandviç...)
  const t2 = s.bt[1] ?? 1.0; c.save(); cam(c, 1.1, 0, 0); bgZoo(c, T); c.restore(); dimOver(c, 0.6);
  txt(c, 'DEVASA = ?', 540, 300, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
  [['? FİL', 280, 720], ['? BOY', 800, 720], ['? PAKET', 280, 1220], ['? UÇAK', 800, 1220]].forEach(([w, x, y], i) => { const p = easeOutBack(seg(lt, t2 * 0.4 + i * 0.2, t2 * 0.4 + 0.3 + i * 0.2)); if (p > 0) wcard(c, x, y, 0.72 * p, w, { rot: (i % 2 ? -1 : 1) * 0.06 }); });
};
SC_CAPY.famous = 1640;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "FİLİN ADI?" + 5 kapalı kart + fil
  const t2 = s.bt[1] ?? 1.2; c.save(); cam(c, 1.1, 0, 0); bgZoo(c, T); c.restore(); dimOver(c, 0.66);
  crownCard(c, 540, 440, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'FİLİN ADI?', '5 HARF', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  for (let i = 0; i < 5; i++) { const p = easeOutBack(seg(lt, 0.2 + i * 0.08, 0.5 + i * 0.08)); if (p > 0) wcard(c, 180 + i * 180, 880, 0.48 * p, '', { back: 1, rot: Math.sin(i * 2) * 0.05 }); }
  const q = easeOutBack(seg(lt, 0.5, 0.8)); if (q > 0) elephant(c, 470, 1300, 0.6 * q, T, { blanket: 1 });
  if (lt > t2) { const q2 = easeOutBack(seg(lt, t2, t2 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q2, q2); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1620;
SC.reveal = (c, lt, s, T) => {   // J U M B O kartları + fil ışıkta
  c.save(); cam(c, 1.1, 0, 0); bgZoo(c, T); c.restore(); dimOver(c, 0.5);
  'JUMBO'.split('').forEach((ch, i) => { const f = seg(lt, 0.05 + i * 0.1, 0.25 + i * 0.1), fl = Math.abs(Math.cos(f * Math.PI)); wcard(c, 180 + i * 180, 560, 0.48, f < 0.5 ? '' : ch, { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) }); });
  const q = easeOutBack(seg(lt, 0.3, 0.7)); if (q > 0) { glow(c, 540, 1200, 420, '255,197,61', 0.4 * q); elephant(c, 470, 1300, 0.85 * q, T, { blanket: 1 }); }
};
SC_CAPY.reveal = 1660;
SC.final = (c, lt, s, T) => {   // dev yolcu uçağı gökyüzünde: JUMBO JET; döngü flaşı
  const u = U(lt, s), t3 = s.bt[2] ?? 2; c.save(); c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#4A8EC8'], [1, '#D8ECF4']]); c.fillRect(0, 0, W, H); clouds(c, T, 300, 'rgba(255,255,255,0.9)', 5); clouds(c, T + 3, 1300, 'rgba(255,255,255,0.8)', 4); jet747(c, lerp(-200, 560, easeOut(u)), 900, 1.1, T); c.restore();
  pillT(c, 540, 260, 'YILLAR SONRA', '#F4EEDF', 56);
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.35)); glow(c, 540, 1300, 400, '255,197,61', 0.5 * q); wcard(c, 540, 1300, 0.85 * q, 'JUMBO JET', { hl: 1 }); }
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,236,200,${0.75 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1680;
