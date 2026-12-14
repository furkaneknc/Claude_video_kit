// ===== B56 "Ahoy!" (Bell vs Edison, 1877 telefon selamı). Palet: maun + pirinç + deniz mavisi =====
const P56 = {
  BELL: { shirt: '#2E2E35', shirtS: '#22222A', hair: '#E0E0E0', style: 'slick', pants: '#2E2E35' },
  ED: { shirt: '#3A3A44', shirtS: '#2B2B33', hair: '#9C9CA4', style: 'slick', tie: '#7A2E2E', pants: '#2E2E35' },
  W1: { shirt: '#5A4A3A', shirtS: '#45382B', hair: '#3A2A1E', style: 'tuft', must: 1, pants: '#333' },
  W2: { shirt: '#4F6B8A', shirtS: '#3D546E', hair: '#C9862E', style: 'bun', pants: '#333' },
  SAIL: { shirt: '#F4EEDF', shirtS: '#D9D0BC', hair: '#3A2A1E', style: 'tuft', pants: '#24407A', hat: ['flatcap', '#24407A'] },
};
const BRASS = '#C9A24A', MAH = '#5A2E1E';
function candlePhone(c, x, y, s, T, ring = 0) { const [sx, sy] = ring ? shake(T, ring) : [0, 0]; c.save(); c.translate(x + sx, y + sy); c.scale(s, s);
  c.fillStyle = '#1B1A1E'; ell(c, 0, 220, 120, 34); c.fill(); ink(c, 5); c.fillRect(-18, -150, 36, 370); ink(c, 4); c.fillStyle = BRASS; ell(c, 0, -170, 70, 50); c.fill(); ink(c, 5); c.fillStyle = '#1B1A1E'; ell(c, 0, -170, 40, 28); c.fill();
  c.save(); c.translate(90, 20); c.rotate(-0.3 + (ring ? Math.sin(T * 30) * 0.1 : 0)); c.fillStyle = '#1B1A1E'; rr(c, -18, -110, 36, 140, 14); c.fill(); ell(c, 0, -110, 40, 30); c.fill(); c.restore();
  if (ring) for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(255,197,61,${0.8 - i * 0.2})`; c.lineWidth = 8; c.beginPath(); c.arc(0, -170, 120 + i * 50 + (T * 120) % 50, -2.4, -0.7); c.stroke(); }
  c.restore(); }
function beard(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x - r * 0.85, y + r * 0.2); c.quadraticCurveTo(x - r * 0.9, y + r * 1.4, x, y + r * 1.55); c.quadraticCurveTo(x + r * 0.9, y + r * 1.4, x + r * 0.85, y + r * 0.2); c.quadraticCurveTo(x + r * 0.5, y + r * 0.75, x + r * 0.3, y + r * 0.62); c.quadraticCurveTo(x, y + r * 0.45, x - r * 0.3, y + r * 0.62); c.quadraticCurveTo(x - r * 0.5, y + r * 0.75, x - r * 0.85, y + r * 0.2); c.fill(); ink(c, r * 0.05); c.fillStyle = INK; c.beginPath(); c.ellipse(x, y + r * 0.6, r * 0.14, r * 0.06, 0, 0, 6.283); c.fill(); }
function parlor(c, T) { bgParlor(c, T); }
function sea(c, T) { bgSea(c, T); }
function ship(c, x, y, s, T, flip = 1) { const b = Math.sin(T * 2 + x) * 10; c.save(); c.translate(x, y + b); c.scale(s * flip, s); c.fillStyle = '#5A3A22'; c.beginPath(); c.moveTo(-260, 0); c.lineTo(260, 0); c.lineTo(200, 110); c.lineTo(-200, 110); c.fill(); ink(c, 6); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -420); c.stroke(); c.fillStyle = '#F4EEDF'; c.beginPath(); c.moveTo(10, -400); c.quadraticCurveTo(200, -240, 10, -40); c.fill(); ink(c, 5); c.restore(); }

SC.hook = (c, lt, s, T) => {   // eski telefon çalıyor; "İLK KELİME?"
  const u = U(lt, s); c.save(); cam(c, lerp(1.2, 1.0, easeOut(u)), 0, 0); parlor(c, T); c.fillStyle = MAH; rr(c, 200, 1150, 680, 60, 10); c.fill(); ink(c, 6); candlePhone(c, 540, 900, 1.4, T, 1); c.restore();
  txt(c, 'İLK KELİME?', 540, 300, 110 * easeOutBack(seg(lt, 0.2, 0.5)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.hook = 1680;
SC.hook2 = (c, lt, s, T) => {   // mucit, ahizeyi kulağında; balonda kapalı kart
  const u = U(lt, s); parlor(c, T); c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); head(c, 540, 820, 230, P56.BELL, { expr: 'smug', look: [0.3, 0], blink: blinkAt(T, 2.7) }); beard(c, 540, 820, 230, '#E0E0E0'); candlePhone(c, 860, 900, 0.9, T, 0); c.restore();
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { bubble(c, 540, 330, 70, 'BAMBAŞKA BİR KELİME', q, { bg: '#FFF3C4' }); }
};
SC_CAPY.hook2 = 1700;
SC.year = (c, lt, s, T) => {   // 1877 + yepyeni telefon parıltısı
  parlor(c, T); glow(c, 540, 900, 500, '255,220,150', 0.4); candlePhone(c, 540, 950, 1.2, T, 0);
  txt(c, '1877', 540, 300, 170 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 20 });
  const q = easeOutBack(seg(lt, s.bt[1] ?? 0.6, (s.bt[1] ?? 0.6) + 0.3)); if (q > 0) { c.save(); c.translate(540, 450); c.scale(q, q); pillT(c, 0, 0, 'YEPYENİ', '#D8453B', 56, '#fff'); c.restore(); }
};
SC_CAPY.year = 1680;
SC.problem = (c, lt, s, T) => {   // iki kişi telefonda, ikisi de susuyor: "...?"
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); c.beginPath(); c.rect(0, 0, W / 2, H); c.clip(); c.translate(-270, 0); bgParlor(c, T); c.restore(); c.save(); c.beginPath(); c.rect(W / 2, 0, W / 2, H); c.clip(); c.translate(270, 0); bgWorkshop(c, T); c.restore(); c.fillStyle = INK; c.fillRect(W / 2 - 5, 0, 10, H);
  man(c, 270, 1000, 0.9, P56.W1, { T, expr: 'worried', arms: 'phone', look: [0.5, 0] }); man(c, 810, 1000, 0.9, P56.W2, { T, expr: 'worried', arms: 'phone', look: [-0.5, 0], seed: 2 });
  c.strokeStyle = BRASS; c.lineWidth = 6; c.setLineDash([20, 14]); c.lineDashOffset = -T * 80; c.beginPath(); c.moveTo(330, 700); c.quadraticCurveTo(540, 520, 750, 700); c.stroke(); c.setLineDash([]);
  if (lt > t2) { bubble(c, 270, 420, 70, '…?', easeOutBack(seg(lt, t2, t2 + 0.3))); bubble(c, 810, 420, 70, '…?', easeOutBack(seg(lt, t2 + 0.2, t2 + 0.5))); }
};
SC_CAPY.problem = 1680;
SC.bell = (c, lt, s, T) => {   // Graham Bell portresi; elinde kapalı kart
  const u = U(lt, s); c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.45); liveBg(c, T, '255,220,160', 0.22);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); c.fillStyle = BRASS; rr(c, 200, 400, 680, 820, 20); c.fill(); ink(c, 8); c.fillStyle = '#4A3A30'; rr(c, 240, 440, 600, 740, 12); c.fill();
  head(c, 540, 760, 200, P56.BELL, { expr: 'smile', look: [0, 0], blink: blinkAt(T, 3) }); beard(c, 540, 760, 200, '#E0E0E0'); c.restore();
  pillT(c, 540, 300, 'GRAHAM BELL', '#F4EEDF', 66); const q = easeOutBack(seg(lt, 0.6, 0.9)); if (q > 0) wcard(c, 800, 1350, 0.5 * q, '', { back: 1, rot: 0.1 });
};
SC_CAPY.bell = 1640;
SC.ship = (c, lt, s, T) => {   // iki gemi; gemiciler birbirine sesleniyor (kelime gizli)
  const u = U(lt, s), t2 = s.bt[1] ?? 0.9; c.save(); cam(c, lerp(1.1, 1.0, ease(u)), 0, 0); sea(c, T); ship(c, 260, 980, 0.85, T, 1); ship(c, 830, 1020, 0.75, T, -1);
  man(c, 200, 880, 0.45, P56.SAIL, { T, expr: 'laugh', arms: 'up' }); man(c, 880, 920, 0.4, P56.SAIL, { T, expr: 'laugh', arms: 'up', seed: 2 }); c.restore();
  if (lt > t2) { bubble(c, 260, 520, 70, '? ? ? !', easeOutBack(seg(lt, t2, t2 + 0.3))); bubble(c, 820, 600, 70, '? ? ? !', easeOutBack(seg(lt, t2 + 0.3, t2 + 0.6))); }
  txt(c, 'GEMİCİLER', 540, 300, 96 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 12 });
};
SC_CAPY.ship = 1680;
SC.edison = (c, lt, s, T) => {   // Edison, ampul; o da başka bir kelime öneriyor (kapalı kart)
  const u = U(lt, s); bgWorkshop(c, T); glow(c, 760, 380, 320, '255,230,150', 0.6); c.fillStyle = '#FFE28A'; ell(c, 760, 380, 70, 80); c.fill(); ink(c, 5); c.fillStyle = '#888'; c.fillRect(730, 450, 60, 40); ink(c, 4);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); man(c, 400, 1000, 1.05, P56.ED, { T, expr: 'smug', arms: 'point', look: [0.5, -0.2] }); c.restore();
  pillT(c, 400, 300, 'EDISON', '#F4EEDF', 66); const q = easeOutBack(seg(lt, 0.7, 1.0)); if (q > 0) wcard(c, 800, 1200, 0.55 * q, '', { back: 1, rot: -0.1 });
};
SC_CAPY.edison = 1680;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "BELL NE DEDİRTECEKTİ?" + iki kapalı kart (Bell / Edison)
  const t3 = s.bt[2] ?? 2.4; c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.6); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'BELL NE DEDİRTECEKTİ?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  [['BELL', 320], ['EDISON', 760]].forEach(([n, x], i) => { const p = easeOutBack(seg(lt, 0.3 + i * 0.2, 0.6 + i * 0.2)); if (p > 0) { wcard(c, x, 950, 0.65 * p, '', { back: 1, rot: (i - 0.5) * 0.08 }); txt(c, n, x, 1200, 44 * p, { color: '#F4EEDF' }); } });
  candlePhone(c, 540, 1400, 0.55, T, 0.4);
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1590;
SC.reveal = (c, lt, s, T) => {   // Bell kartı açılır: AHOY! AHOY!
  const t2 = s.bt[1] ?? 0.6; c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.55); liveBg(c, T, '242,193,78', 0.22);
  const f = seg(lt, t2, t2 + 0.35), fl = Math.abs(Math.cos(f * Math.PI)); glow(c, 540, 860, 600, '242,193,78', 0.5 * f);
  wcard(c, 540, 860, 1.0, f < 0.5 ? '' : 'AHOY!', { back: f < 0.5, hl: f >= 0.5, flip: Math.max(0.05, fl) });
  txt(c, 'CEVAP', 540, 380, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
  if (f >= 1) { const [sx, sy] = shake(T, 0.4); txt(c, 'AHOY!', 300 + sx, 1340 + sy, 80, { color: '#FF6B4A', stroke: INK, sw: 10, rot: -0.1 }); txt(c, 'AHOY!', 780 - sx, 1400 - sy, 80, { color: '#FF6B4A', stroke: INK, sw: 10, rot: 0.1 }); }
};
SC_CAPY.reveal = 1640;
SC.win = (c, lt, s, T) => {   // skor tablosu: EDISON kazanır; kupa
  bgWorkshop(c, T); dimOver(c, 0.5); liveBg(c, T, '255,230,160', 0.2);
  const g = ease(seg(lt, 0.2, 1.0)); [['BELL', 0.25, '#7A6A5A'], ['EDISON', 1, '#2F9E5A']].forEach(([n, v, col], i) => { const x = 330 + i * 420, h = 700 * v * g; c.fillStyle = col; rr(c, x - 110, 1400 - h, 220, h, 14); c.fill(); ink(c, 6); txt(c, n, x, 1480, 54, { color: '#F4EEDF' }); });
  const q = easeOutBack(seg(lt, 0.9, 1.2)); if (q > 0) { c.save(); c.translate(750, 560); c.scale(q, q); c.fillStyle = BRASS; c.beginPath(); c.moveTo(-90, -120); c.lineTo(90, -120); c.quadraticCurveTo(90, 40, 0, 60); c.quadraticCurveTo(-90, 40, -90, -120); c.fill(); ink(c, 6); c.fillRect(-20, 60, 40, 60); c.fillRect(-70, 120, 140, 30); ink(c, 5); c.restore(); }
  txt(c, 'KAZANAN', 540, 260, 100, { color: '#FFC53D', stroke: INK, sw: 14, alpha: seg(lt, 0, 0.3) });
};
SC_CAPY.win = 1700;
SC.world = (c, lt, s, T) => {   // dünyanın her yerinde telefonlar çalıyor, kelime hâlâ gizli
  const u = U(lt, s); bgSpace(c, T); liveBg(c, T, '120,180,255', 0.14);
  c.save(); c.translate(540, 950); c.fillStyle = '#2E6BA8'; ell(c, 0, 0, 330, 330); c.fill(); c.save(); ell(c, 0, 0, 330, 330); c.clip(); c.fillStyle = '#4FA06A'; for (let i = 0; i < 7; i++) { const a = (T * 0.3 + i * 0.9) % 6.283; if (Math.sin(a) < -0.2) continue; ell(c, Math.cos(a) * 300, (hsh(i) - 0.5) * 400, 60 + hsh(i * 3) * 60, 40 + hsh(i * 5) * 60); c.fill(); } c.restore(); ell(c, 0, 0, 330, 330); ink(c, 8); c.restore();
  for (let i = 0; i < 10; i++) { const p = easeOutBack(seg(lt, i * 0.15, 0.3 + i * 0.15)); if (p > 0) candlePhone(c, 100 + hsh(i) * 880, 500 + hsh(i * 7) * 1000, 0.25 * p, T + i, 0.3); }
  txt(c, 'HER YERDE', 540, 300, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#FFC53D', stroke: INK, sw: 14 });
};
SC_CAPY.world = 1720;
SC.final = (c, lt, s, T) => {   // HELLO kartı + çalan telefon; döngü flaşı
  c.save(); cam(c, 1.1, 0, 0); bgParlor(c, T); c.restore(); dimOver(c, 0.5); liveBg(c, T, '242,193,78', 0.22); const q = easeOutBack(seg(lt, 0, 0.35)); glow(c, 540, 820, 600, '242,193,78', 0.5 * q);
  wcard(c, 540, 820, 1.05 * q, 'HELLO', { hl: 1 }); candlePhone(c, 540, 1380, 0.6, T, 0.6);
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1680;
