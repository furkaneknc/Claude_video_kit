// ===== B44 "Sen olsan?" 1. bölüm: KAL mı GİT mi (işe başlayalı 1 hafta, 20 bin fazla teklif) =====
PP.YOU = { shirt: '#E2B93B', shirtS: '#B38F22', hair: '#2B211C', style: 'tuft', glasses: 1, pants: '#2A2F3E' };
const GOLD = '#FFC53D', GREEN = '#3DDC84', REDC = '#FF3B5C';
const capT = i => BT[i] ?? 0;   // altyazı başlangıçları (rick.html)
// ---------- üst sayaç (HUD) ----------
window.OVERLAY = (c, T) => {
  const a = seg(T, 0.3, 0.7); if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,10,20,0.72)'; rr(c, 30, 40, W - 60, 150, 36); c.fill();
  txt(c, 'BÖLÜM', 100, 82, 26, { font: BOLD, color: '#9AA6C8' }); for (let i = 0; i < 5; i++) { c.fillStyle = i === 0 ? GOLD : 'rgba(255,255,255,0.25)'; c.beginPath(); c.arc(60 + i * 26, 130, i === 0 ? 10 : 8, 0, 6.283); c.fill(); }
  const tOffer = capT(3) + 0.6, tYear = capT(8) + 0.8, tDead = capT(12);
  // maaş kutusu
  txt(c, 'MAAŞIN', 350, 82, 26, { font: BOLD, color: '#9AA6C8' }); txt(c, '45.000 ₺', 350, 130, 44, { color: '#fff' });
  // teklif kutusu
  const op = easeOutBack(seg(T, tOffer, tOffer + 0.35));
  if (op > 0) { c.save(); c.translate(620, 108); c.scale(op, op); txt(c, 'TEKLİF', 0, -26, 26, { font: BOLD, color: '#9AA6C8' }); const v = T > tYear ? '+240.000/yıl' : '65.000 ₺'; txt(c, v, 0, 22, T > tYear ? 36 : 44, { color: GREEN }); c.restore(); }
  else { txt(c, 'TEKLİF', 620, 82, 26, { font: BOLD, color: '#9AA6C8' }); txt(c, '—', 620, 130, 44, { color: '#556' }); }
  // karar süresi
  txt(c, 'KARAR', 900, 82, 26, { font: BOLD, color: '#9AA6C8' });
  const h = T < tDead ? '—' : `0${Math.max(0, 8 - Math.floor((T - tDead) / 3))}:${String(59 - Math.floor(((T - tDead) * 6) % 60)).padStart(2, '0')}`;
  txt(c, h, 900, 130, 44, { color: T < tDead ? '#556' : REDC, font: T < tDead ? BIG : MONO });
  c.restore();
};
function desk(c, y = 1180) { c.fillStyle = '#8E6640'; rr(c, 60, y, 960, 60, 12); c.fill(); ink(c, 6); c.fillStyle = '#6E4C2C'; c.fillRect(100, y + 60, 880, 600); }
function phoneBig(c, x, y, s, lt, title, sub, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.ring ? Math.sin(lt * 34) * 0.04 : 0);
  c.fillStyle = '#111'; rr(c, -200, -380, 400, 760, 50); c.fill(); ink(c, 7); c.fillStyle = lin(c, 0, -360, 0, 360, [[0, '#2B3A67'], [1, '#121A33']]); rr(c, -180, -355, 360, 710, 34); c.fill();
  txt(c, sub, 0, -270, 26, { font: BOLD, color: '#9AA6C8' }); txt(c, title, 0, -220, 40, { color: '#fff' });
  for (let k = 0; k < 3; k++) { const p = ((lt * 0.9 + k / 3) % 1); c.strokeStyle = `rgba(255,255,255,${0.5 * (1 - p)})`; c.lineWidth = 5; c.beginPath(); c.arc(0, -40, 80 + p * 100, 0, 6.283); c.stroke(); }
  c.fillStyle = '#FBFAF6'; c.beginPath(); c.arc(0, -40, 80, 0, 6.283); c.fill(); txt(c, 'N', 0, -36, 80, { color: '#2B3A67' });
  c.fillStyle = REDC; c.beginPath(); c.arc(-95, 250, 50, 0, 6.283); c.fill(); c.fillStyle = GREEN; c.beginPath(); c.arc(95, 250, 50 * (1 - 0.15 * (o.press || 0)), 0, 6.283); c.fill();
  c.restore();
}
// ---------- çekimler ----------
SC.y_hook = (c, lt, s, T) => {
  const u = U(lt, s), day = Math.min(7, 1 + Math.floor(seg(lt, 0.2, s.d * 0.75) * 7));
  c.save(); cam(c, lerp(1.15, 1.0, ease(u)), 0, 40); c.drawImage(cached('office', W, H, office), 0, 0); desk(c);
  person(c, 540, 900, 1.1, PP.YOU, { T, expr: day >= 7 ? 'smile' : 'neutral', arms: 'type', look: [0, 0.5] });
  c.fillStyle = '#C3C7D1'; rr(c, 300, 1060, 480, 130, 14); c.fill(); ink(c, 6);
  c.restore();
  // takvim
  c.save(); c.translate(820, 470); c.rotate(0.04); c.fillStyle = '#fff'; rr(c, -120, -130, 240, 260, 18); c.fill(); ink(c, 6); c.fillStyle = REDC; rr(c, -120, -130, 240, 70, [18, 18, 0, 0]); c.fill(); txt(c, 'GÜN', 0, -94, 36, { color: '#fff' }); txt(c, String(day), 0, 30, 130, { color: INK }); c.restore();
  const p = easeOutBack(seg(lt, 0.3, 0.6)); if (p > 0) { c.save(); c.translate(240, 470); c.rotate(-0.06); c.scale(p, p); pillT(c, 0, 0, 'YENİ İŞ', GREEN, 54); c.restore(); }
};
SC_CAPY.y_hook = 1640;
SC.y_ring = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1A2140'], [1, '#0B0F22']]); c.fillRect(0, 0, W, H); glow(c, 540, 860, 600, '120,160,255', 0.25);
  c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, -40); phoneBig(c, 540, 860, 1.05, lt, 'Nova Yazılım', lt < (s.bt[1] ?? 1.2) ? 'Gelen arama' : 'Unuttuğun başvuru', { ring: 1 }); c.restore();
  const p = easeOutBack(seg(lt, (s.bt[1] ?? 1.2), (s.bt[1] ?? 1.2) + 0.3)); if (p > 0) { c.save(); c.translate(540, 1370); c.scale(p, p); c.fillStyle = '#fff'; rr(c, -330, -60, 660, 120, 20); c.fill(); ink(c, 5); txt(c, 'Başvuru: 3 hafta önce', 0, 4, 44, { font: BOLD, color: INK }); c.restore(); }
};
SC_CAPY.y_ring = 1640;
SC.y_offer = (c, lt, s, T) => {
  const u = U(lt, s), slam = easeOutBack(seg(lt, 0.9, 1.25));
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#103A2A'], [1, '#06160F']]); c.fillRect(0, 0, W, H); glow(c, 540, 900, 750, '61,220,132', 0.2 + 0.25 * slam);
  c.save(); cam(c, lerp(1.0, 1.06, ease(u)), 0, -40);
  head(c, 540, 1300, 150, PP.YOU, { expr: slam > 0.5 ? 'shock' : 'neutral', blink: blinkAt(T), look: [0, -0.7] });
  bubble(c, 540, 400, 52, '"Pazartesi başla."', easeOutBack(seg(lt, s.d * 0.55, s.d * 0.65)), { tail: 0, bg: '#DCF8C6' });
  c.restore();
  if (slam > 0) { c.save(); c.translate(540, 780); c.scale(slam * 1.0, slam * 1.0); c.rotate(-0.05); txt(c, '+20.000 ₺', 0, 0, 170, { color: GREEN, stroke: INK, sw: 16 }); txt(c, 'HER AY', 0, 130, 56, { color: '#fff' }); c.restore(); }
  for (let i = 0; i < 24; i++) { const q = seg(lt, 1.0 + hsh(i) * 0.4, 2.2 + hsh(i) * 0.6); if (q <= 0 || q >= 1) continue; const a = hsh(i * 3) * 6.28, r = 200 + q * 700; txt(c, '₺', 540 + Math.cos(a) * r, 780 + Math.sin(a) * r * 0.8, 60, { color: GOLD, alpha: 1 - q }); }
};
SC_CAPY.y_offer = 1700;
SC.y_boss = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 20); c.drawImage(cached('office', W, H, office), 0, 0);
  person(c, 350, 900, 1.05, PP.YOU, { T, expr: 'smile', arms: 'down', look: [0.6, 0] }); person(c, 760, 880, 1.1, PP.BOSS, { T, expr: 'smile', arms: 'point', look: [-0.6, 0], seed: 2 }); c.restore();
  bubble(c, 700, 400, 54, '"Sana güveniyorum."', easeOutBack(seg(lt, 0.5, 0.8)), { tail: 0.1 });
  heart(c, 560, 640, 46 * easeOutBack(seg(lt, 1.0, 1.3)));
};
SC_CAPY.y_boss = 1700;
SC.y_team = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.08, 1.0, ease(u)), 0, 40); c.drawImage(cached('office', W, H, office), 0, 0);
  const crew = [PP.C, PP.S, PP.A, PP.EL]; crew.forEach((P, i) => person(c, 150 + i * 260 + (i > 1 ? 0 : 0), 960 + (i % 2) * 30, 0.8, P, { T, expr: 'laugh', arms: 'up', seed: i }));
  person(c, 540, 820, 0.95, PP.YOU, { T, expr: 'grin', arms: 'down' }); c.restore();
  // banner
  const p = easeOutBack(seg(lt, 0.2, 0.6)); if (p > 0) { c.save(); c.translate(540, 360); c.scale(p, p); c.fillStyle = GOLD; c.beginPath(); c.moveTo(-420, -70); c.lineTo(420, -70); c.lineTo(380, 0); c.lineTo(420, 70); c.lineTo(-420, 70); c.lineTo(-380, 0); c.closePath(); c.fill(); ink(c, 6); txt(c, 'HOŞ GELDİN!', 0, 4, 76, { color: INK }); c.restore(); }
  for (let i = 0; i < 30; i++) { const q = ((lt * 0.6 + hsh(i)) % 1); c.save(); c.translate(hsh(i * 7) * W, -40 + q * 1400); c.rotate(q * 10 + i); c.fillStyle = [GOLD, GREEN, '#FF6B8A'][i % 3]; c.fillRect(-11, -5, 22, 10); c.restore(); }
};
SC_CAPY.y_team = 1720;
SC.y_contract = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.2;
  c.fillStyle = '#1B1E2C'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, -60); c.translate(190, 300); c.rotate(-0.02);
  c.fillStyle = '#FBFAF6'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillRect(0, 0, 700, 900); c.shadowColor = 'transparent';
  txt(c, 'İŞ SÖZLEŞMESİ', 350, 80, 50, { color: '#2C3E72' }); for (let i = 0; i < 12; i++) { if (i === 5) continue; c.fillStyle = '#C9CCD6'; rr(c, 50, 160 + i * 56, 600 - hsh(i) * 180, 16, 8); c.fill(); }
  const hl = seg(lt, 0.4, 0.9); c.fillStyle = `rgba(255,197,61,${0.55 * hl})`; c.fillRect(40, 430, 620 * hl, 70); txt(c, 'Deneme süresi: 2 ay', 60, 466, 42, { align: 'left', font: BOLD, color: INK });
  c.restore();
  const p = easeOutBack(seg(lt, t2 + 0.2, t2 + 0.5)); if (p > 0) { c.save(); c.translate(540, 1340); c.rotate(-0.06); c.scale(p, p); c.strokeStyle = GREEN; c.lineWidth = 12; rr(c, -380, -80, 760, 160, 16); c.stroke(); txt(c, 'TAZMİNATSIZ ÇIKIŞ', 0, 6, 64, { color: GREEN }); c.restore(); }
};
SC_CAPY.y_contract = 1640;
SC.y_money = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[0] + 1.0, v = Math.round(lerp(0, 240000, ease(seg(lt, t2, s.d * 0.85))) / 1000) * 1000;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2A2208'], [1, '#110D02']]); c.fillRect(0, 0, W, H); glow(c, 540, 900, 700, '255,197,61', 0.3);
  // para desteleri büyüyen
  const n = Math.floor(lerp(1, 12, seg(lt, t2, s.d * 0.85)));
  for (let i = 0; i < n; i++) { const x = 220 + (i % 4) * 210, y = 1260 - Math.floor(i / 4) * 120; c.fillStyle = '#4C9A5B'; rr(c, x - 90, y - 50, 180, 100, 10); c.fill(); ink(c, 5); c.fillStyle = '#9CD3A8'; ell(c, x, y, 34, 34); c.fill(); txt(c, '₺', x, y + 2, 44, { color: '#2E6B3A' }); }
  c.save(); c.translate(540, 560); txt(c, `${v.toLocaleString('tr-TR')} ₺`, 0, 0, 150, { color: GOLD, stroke: INK, sw: 14 }); txt(c, 'BİR YILDA', 0, 120, 56, { color: '#fff' }); c.restore();
};
SC_CAPY.y_money = 1640;
SC.y_stay = (c, lt, s, T) => {
  const u = U(lt, s);
  c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, -20); c.drawImage(cached('nightRoom', W, H, nightRoom), 0, 0); deskLamp(c, 940, 1335, 1);
  person(c, 540, 900, 1.1, PP.YOU, { T, expr: 'sad', arms: 'cross', look: [0.5, -0.6] }); c.restore();
  // düşünce balonu: uçup giden paralar
  c.save(); c.translate(760, 400); c.fillStyle = '#fff'; ell(c, 0, 0, 230, 150); c.fill(); ink(c, 6); ell(c, -170, 210, 36, 26); c.fill(); ink(c, 5); ell(c, -230, 290, 20, 14); c.fill(); ink(c, 4);
  for (let i = 0; i < 4; i++) { const q = ((lt * 0.7 + i / 4) % 1); c.save(); c.translate(-120 + i * 80, 60 - q * 140); c.globalAlpha = Math.sin(q * Math.PI); c.fillStyle = '#4C9A5B'; rr(c, -40, -22, 80, 44, 6); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(-50, 0); c.quadraticCurveTo(-80, -30, -60, -50); c.moveTo(50, 0); c.quadraticCurveTo(80, -30, 60, -50); c.stroke(); c.restore(); }
  txt(c, '-20.000', 0, 90, 44, { color: REDC }); c.restore();
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { c.save(); c.translate(240, 330); c.scale(p, p); pillT(c, 0, 0, 'KALIRSAN', '#5B7BD5', 56, '#fff'); c.restore(); }
};
SC_CAPY.y_stay = 1700;
SC.y_go = (c, lt, s, T) => {
  const u = U(lt, s), t2 = s.bt[1] ?? 1.5;
  c.fillStyle = '#151A2C'; c.fillRect(0, 0, W, H);
  const P = [[200, 600], [540, 470], [880, 600], [300, 950], [780, 950], [540, 1180]], crew = [PP.BOSS, PP.C, PP.S, PP.A, PP.EL, PP.HR];
  // dedikodu ağı
  const k = seg(lt, t2 - 0.3, s.d * 0.9);
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const q = seg(k, (i + j) / 12, (i + j) / 12 + 0.2); if (q <= 0) continue; c.strokeStyle = `rgba(255,107,138,${0.6 * q})`; c.lineWidth = 5; c.setLineDash([14, 12]); c.lineDashOffset = -T * 60; c.beginPath(); c.moveTo(P[i][0], P[i][1]); c.lineTo(lerp(P[i][0], P[j][0], q), lerp(P[i][1], P[j][1], q)); c.stroke(); c.setLineDash([]); }
  P.forEach(([x, y], i) => { head(c, x, y, 70, crew[i], { expr: k > 0.2 ? 'smug' : 'neutral', blink: blinkAt(T, i) }); });
  P.forEach(([x, y], i) => { const q = easeOutBack(seg(k, 0.15 + i * 0.1, 0.3 + i * 0.1)); if (q > 0) { c.save(); c.translate(x + 70, y - 90); c.scale(q, q); c.fillStyle = '#fff'; rr(c, -40, -30, 80, 60, 20); c.fill(); ink(c, 4); txt(c, '…', 0, -6, 44, { color: INK }); c.restore(); } });
  // sen kapıdan çıkıyor
  const wx = lerp(540, 1200, ease(seg(lt, 0.2, t2))); if (wx < 1150) person(c, wx, 820, 0.6, PP.YOU, { T, expr: 'worried', arms: 'down' });
  const p = easeOutBack(seg(lt, 0.2, 0.5)); if (p > 0) { c.save(); c.translate(240, 330); c.scale(p, p); pillT(c, 0, 0, 'GİDERSEN', '#D8453B', 56, '#fff'); c.restore(); }
};
SC_CAPY.y_go = 1640;
SC.y_clock = (c, lt, s, T) => {
  const u = U(lt, s);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0E1230'], [1, '#05060F']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, -40);
  c.fillStyle = '#2C3550'; rr(c, 80, 1020, 920, 260, 40); c.fill(); ink(c, 6); c.fillStyle = '#F3F1EA'; rr(c, 120, 960, 300, 120, 50); c.fill(); ink(c, 5);
  head(c, 270, 960, 90, PP.YOU, { expr: 'worried', blink: 0, look: [0.8, -0.3], tilt: -1.4 }); glow(c, 430, 900, 300, '120,170,255', 0.4);
  c.restore();
  c.save(); c.translate(540, 520); c.fillStyle = '#0B0E18'; rr(c, -300, -130, 600, 260, 30); c.fill(); ink(c, 6); const mm = 59 - Math.floor(seg(lt, 0, s.d) * 4); txt(c, `23:${mm}`, 0, 10, 150, { font: MONO, color: REDC }); c.restore();
  const p = easeOutBack(seg(lt, 0.6, 0.9)); if (p > 0) { c.save(); c.translate(540, 790); c.scale(p, p); pillT(c, 0, 0, 'CEVAP: SABAH 09:00', GOLD, 52); c.restore(); }
};
SC_CAPY.y_clock = 1640;
SC.y_vote = (c, lt, s, T) => {
  const u = U(lt, s), sp = ease(seg(lt, 0, 0.5)), pick = Math.sin(T * 2.4);
  c.save(); c.beginPath(); c.rect(0, 0, W / 2, H); c.clip(); c.save(); cam(c, 1.1, 260, 0); c.drawImage(cached('office', W, H, office), 0, 0); c.restore(); c.fillStyle = 'rgba(44,62,114,0.35)'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.beginPath(); c.rect(W / 2, 0, W / 2, H); c.clip(); c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0F3A2A'], [1, '#06160F']]); c.fillRect(W / 2, 0, W / 2, H);
  for (let i = 0; i < 5; i++) { c.fillStyle = '#1E5A44'; c.fillRect(W / 2 + 40 + i * 100, 700 - i * 60 - hsh(i) * 100, 80, 900); for (let j = 0; j < 8; j++) { c.fillStyle = (i + j + Math.floor(T * 2)) % 3 ? '#FFE9A8' : '#2E7A5E'; c.fillRect(W / 2 + 55 + i * 100, 740 - i * 60 + j * 60, 18, 26); c.fillRect(W / 2 + 87 + i * 100, 740 - i * 60 + j * 60, 18, 26); } }
  glow(c, 810, 600, 400, '61,220,132', 0.3); txt(c, '+20.000', 810, 560, 60, { color: GREEN, alpha: 0.8 }); c.restore();
  c.fillStyle = '#0B0B0F'; c.fillRect(W / 2 - 5, 0, 10, H);
  const k1 = easeOutBack(seg(lt, 0.3, 0.6)), k2 = easeOutBack(seg(lt, 0.45, 0.75));
  if (k1 > 0) { c.save(); c.translate(270, 360); c.scale(k1 * (1 + 0.05 * Math.max(0, -pick)), k1 * (1 + 0.05 * Math.max(0, -pick))); pillT(c, 0, 0, 'KAL', '#2C3E72', 110, '#fff'); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(810, 360); c.scale(k2 * (1 + 0.05 * Math.max(0, pick)), k2 * (1 + 0.05 * Math.max(0, pick))); pillT(c, 0, 0, 'GİT', '#2F8F6B', 110, '#fff'); c.restore(); }
  person(c, 540, 900, 1.05 * sp + 0.01, PP.YOU, { T, expr: 'worried', arms: 'hips', look: [pick, 0], bob: 1 });
  const q = easeOutBack(seg(lt, (s.bt[2] ?? 2.6) + 0.3, (s.bt[2] ?? 2.6) + 0.6)); if (q > 0) { c.save(); c.translate(540, 1420); c.scale(q, q); c.fillStyle = '#fff'; rr(c, -360, -70, 720, 140, 30); c.fill(); ink(c, 6); txt(c, 'BÖLÜM 2 = SENİN KARARIN', 0, 4, 48, { color: INK }); c.restore(); }
};
SC_CAPY.y_vote = 1660;
