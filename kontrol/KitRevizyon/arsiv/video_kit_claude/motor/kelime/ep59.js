// ===== B59 "Moskova'daki masa" (Yuri Knorozov, Maya yazısı, 1952). Palet: Moskova karı mavisi + masa lambası sarısı + Maya kireçtaşı / yeşim =====
const P59 = {
  YK: { shirt: '#4A4E3A', shirtS: '#383C2B', hair: '#3A2A1E', style: 'slick', pants: '#2E2E35' },
  ET: { shirt: '#6B5A44', shirtS: '#544634', hair: '#9C9CA4', style: 'bald', glasses: 1, tie: '#2E4A6B', pants: '#3A3A3A' },
  LA: { shirt: '#3A2E2A', shirtS: '#2A201C', hair: '#3A2A1E', style: 'bald', pants: '#3A2E2A' },
  MS: { shirt: '#E8DCC0', shirtS: '#CFC2A2', hair: '#141210', style: 'long', pants: '#CFC2A2' },
  A1: { shirt: '#3A4A5A', shirtS: '#2B3845', hair: '#555', style: 'slick', must: 1, pants: '#333' },
};
const LIME = '#D9CBA8', JADE9 = '#2F7A5A', SNOWB = '#2A3A5A';
// kendi çizimimiz: Maya glif bloğu (yuvarlak köşeli kare, içinde yüz / nokta / çizgi öğeleri)
function mglyph(c, x, y, s, k, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.bg || LIME; rr(c, -50, -50, 100, 100, 28); c.fill(); ink(c, 5); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = INK;
  const t = k % 8; if (t === 0) { ell(c, 0, 4, 30, 26); c.stroke(); ell(c, -10, 0, 5, 5); c.fill(); c.beginPath(); c.moveTo(-14, 16); c.lineTo(14, 16); c.stroke(); } else if (t === 1) { for (let i = 0; i < 3; i++) { ell(c, -24 + i * 24, -24, 7, 7); c.fill(); } c.fillRect(-34, 4, 68, 10); c.fillRect(-34, 22, 68, 10); }
  else if (t === 2) { c.beginPath(); c.arc(0, 10, 30, Math.PI, 0); c.stroke(); c.beginPath(); c.moveTo(-30, 10); c.lineTo(30, 10); c.stroke(); ell(c, 0, -20, 10, 10); c.stroke(); } else if (t === 3) { c.strokeRect(-28, -28, 56, 56); c.beginPath(); c.moveTo(-28, 0); c.lineTo(28, 0); c.moveTo(0, -28); c.lineTo(0, 28); c.stroke(); }
  else if (t === 4) { c.beginPath(); c.ellipse(0, 0, 32, 20, 0, 0, 6.283); c.stroke(); ell(c, 0, 0, 9, 9); c.fill(); c.beginPath(); c.moveTo(-32, 0); c.lineTo(-42, 18); c.stroke(); } else if (t === 5) { c.beginPath(); c.moveTo(-30, 28); c.quadraticCurveTo(-30, -30, 0, -30); c.quadraticCurveTo(30, -30, 30, 28); c.stroke(); ell(c, -8, -4, 6, 6); c.fill(); ell(c, 10, -4, 6, 6); c.fill(); }
  else if (t === 6) { for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, 0, 8 + i * 8, i, i + 4); c.stroke(); } } else { c.beginPath(); c.moveTo(-28, -28); c.lineTo(28, 28); c.moveTo(28, -28); c.lineTo(-28, 28); c.stroke(); ell(c, 0, 0, 14, 14); c.fill(); }
  c.restore(); }
function study59(c, T) { bgMoscow(c, T); }
function cat59(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#E8DCC8'; ell(c, 0, 0, 70, 42); c.fill(); ink(c, 4); ell(c, 60, -30, 34, 30); c.fill(); ink(c, 4); c.fillStyle = '#5A4A3A'; [[46, -54], [74, -54]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 10, b + 10); c.lineTo(a, b - 12); c.lineTo(a + 10, b + 10); c.fill(); }); ell(c, 60, -24, 14, 10); c.fill(); c.strokeStyle = '#5A4A3A'; c.lineWidth = 10; c.beginPath(); c.moveTo(-66, 10); c.quadraticCurveTo(-110, -20 + Math.sin(T * 3) * 20, -90, -60); c.stroke(); c.fillStyle = '#3A7AC8'; ell(c, 52, -34, 4, 4); c.fill(); ell(c, 68, -34, 4, 4); c.fill(); c.restore(); }

SC.hook = (c, lt, s, T) => {   // bölünmüş ekran: uzak orman piramidi ↔ karlı Moskova masası
  const u = U(lt, s), sp = ease(seg(lt, 0, 0.5)); c.save(); c.beginPath(); c.rect(0, 0, W, H / 2); c.clip(); c.save(); c.translate(0, 300 * (1 - sp)); bgJungle(c, T); c.restore(); c.restore();
  c.save(); c.beginPath(); c.rect(0, H / 2, W, H / 2); c.clip(); c.translate(0, H / 2 - 400); c.scale(1, 1); study59(c, T); man(c, 540, 880, 1.0, P59.YK, { T, expr: 'focus', arms: 'type', look: [0, 0.6] }); c.restore();
  c.fillStyle = INK; c.fillRect(0, H / 2 - 6, W, 12); txt(c, 'HİÇ GÖRMEDİ', 540, 140, 80 * easeOutBack(seg(lt, 0.3, 0.6)), { color: '#F4EEDF', stroke: INK, sw: 12 });
};
SC_CAPY.hook = 1800;
SC.desk = (c, lt, s, T) => {   // Moskova: masa, lamba, kedi, glif kartları
  const u = U(lt, s), t2 = s.bt[0] ?? 0; c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 40); study59(c, T); c.fillStyle = '#5B3A22'; rr(c, 60, 1180, 960, 140, 16); c.fill(); ink(c, 6);
  man(c, 560, 960, 1.0, P59.YK, { T, expr: 'focus', arms: 'type', look: [0, 0.7] }); for (let i = 0; i < 4; i++) mglyph(c, 420 + i * 120, 1230, 0.8, i * 3); cat59(c, 860, 1150, 0.9, T); c.restore();
  pillT(c, 540, 260, 'MOSKOVA', '#B8322A', 60, '#fff');
};
SC_CAPY.desk = 1720;
SC.glyphs = (c, lt, s, T) => {   // kireçtaşı duvarda Maya glif blokları beliriyor
  const u = U(lt, s); bgStone(c, T); liveBg(c, T, '255,240,200', 0.14);
  c.save(); cam(c, lerp(1.0, 1.15, ease(u)), 0, 0); for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const p = easeOutBack(seg(lt, (r * 4 + k) * 0.05, (r * 4 + k) * 0.05 + 0.3)); if (p > 0) mglyph(c, 210 + k * 220, 450 + r * 205, 1.7 * p, r * 4 + k); } c.restore();
  txt(c, 'OKUNAMIYOR', 540, 200, 90 * easeOutBack(seg(lt, s.bt[1] ?? 1, (s.bt[1] ?? 1) + 0.3)), { color: '#B8322A', stroke: '#F4EEDF', sw: 12 });
};
SC_CAPY.glyphs = 1760;
SC.expert = (c, lt, s, T) => {   // ünlü uzman piposuyla emin: "SES DEĞİL" damgası
  const u = U(lt, s), t2 = s.bt[1] ?? 1.4; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); bgLibraryW(c, T);
  man(c, 420, 980, 1.1, P59.ET, { T, expr: 'smug', arms: 'cross', look: [0.3, 0] }); c.restore(); pillT(c, 540, 280, 'ERIC THOMPSON', '#F4EEDF', 58);
  if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(620, 1440); c.scale(q * 0.9, q * 0.9); c.rotate(-0.1); c.strokeStyle = '#B8322A'; c.lineWidth = 12; rr(c, -260, -80, 520, 160, 14); c.stroke(); txt(c, 'SES DEĞİL', 0, 6, 84, { color: '#B8322A' }); c.restore(); }
};
SC_CAPY.expert = 1700;
SC.knor = (c, lt, s, T) => {   // Knorozov portresi + kedi
  const u = U(lt, s); c.save(); cam(c, 1.1, 0, 0); bgMoscow(c, T); c.restore(); dimOver(c, 0.45); liveBg(c, T, '255,230,180', 0.22);
  c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 0); c.fillStyle = '#C9A24A'; rr(c, 200, 400, 680, 820, 20); c.fill(); ink(c, 8); c.fillStyle = '#3A3028'; rr(c, 240, 440, 600, 740, 12); c.fill(); head(c, 540, 780, 200, P59.YK, { expr: 'determined', look: [0, 0], blink: blinkAt(T, 2.6) }); cat59(c, 700, 1120, 0.8, T); c.restore();
  pillT(c, 540, 300, 'YURI KNOROZOV', '#F4EEDF', 66);
};
SC_CAPY.knor = 1640;
SC.priest = (c, lt, s, T) => {   // 1500'ler: İspanyol rahip, karşısında Mayalı yazıcı
  const u = U(lt, s), t2 = s.bt[1] ?? 1.5; c.save(); cam(c, lerp(1.0, 1.12, ease(u)), 0, 40); bgMission(c, T);
  man(c, 300, 1000, 1.0, P59.LA, { T, expr: 'focus', arms: 'point', look: [0.6, 0] }); man(c, 790, 1010, 0.95, P59.MS, { T, expr: 'neutral', arms: 'hold', look: [-0.6, 0], seed: 2 }); c.restore();
  pillT(c, 540, 280, '1500\'LER · RAHİP', '#3A2E2A', 54, '#F4EEDF'); if (lt > t2) bubble(c, 330, 520, 60, 'Alfabeni yaz!', easeOutBack(seg(lt, t2, t2 + 0.3)), { tail: -0.2 });
};
SC_CAPY.priest = 1720;
SC.list = (c, lt, s, T) => {   // rahibin listesi: A = glif, B = glif, C = glif...
  bgMission(c, T); dimOver(c, 0.62, '20,12,6'); liveBg(c, T, '255,220,160', 0.2);
  c.save(); c.translate(540, 900); c.rotate(-0.03); c.fillStyle = '#EADBB8'; rr(c, -400, -560, 800, 1120, 8); c.fill(); ink(c, 6);
  ['A', 'B', 'C', 'K', 'L', 'M'].forEach((ch, i) => { const p = easeOutBack(seg(lt, i * 0.15, 0.3 + i * 0.15)); if (p <= 0) return; const y = -440 + i * 175; txt(c, ch, -220, y, 90 * p, { font: '"Times New Roman", serif', color: INK }); txt(c, '=', -60, y, 70 * p, { color: '#8A6A3A' }); mglyph(c, 140, y, 1.3 * p, i * 3 + 1); }); c.restore();
};
SC_CAPY.list = 1700;
SC.wrong = (c, lt, s, T) => {   // uzmanlar güler: "YANLIŞ" damgası listenin üstüne
  const u = U(lt, s); c.save(); cam(c, lerp(1.0, 1.1, ease(u)), 0, 40); bgLibraryW(c, T);
  [[230, P59.ET], [540, P59.A1], [850, P59.ET]].forEach(([x, P], i) => man(c, x, 980, 0.82, P, { T, expr: 'laugh', arms: 'laugh', look: [0, 0.2], seed: i })); c.restore();
  const q = easeOutBack(seg(lt, 0.3, 0.6)); if (q > 0) { c.save(); c.translate(540, 420); c.scale(q, q); c.rotate(-0.08); c.strokeStyle = '#B8322A'; c.lineWidth = 12; rr(c, -260, -90, 520, 180, 14); c.stroke(); txt(c, 'YANLIŞ', 0, 6, 110, { color: '#B8322A' }); c.restore(); }
};
SC_CAPY.wrong = 1700;
SC.ask = (c, lt, s, T) => {   // YORUM ANI: taç "NE FARK ETTİ?" + B harf kartı = glif kartı
  const t3 = s.bt[2] ?? 2; c.save(); cam(c, 1.1, 0, 0); bgMoscow(c, T); c.restore(); dimOver(c, 0.65); liveBg(c, T, '255,197,61', 0.14);
  crownCard(c, 540, 420, easeOutBack(seg(lt, 0, 0.35)) * 0.9, 'KNOROZOV NE FARK ETTİ?', '?', { glow: 0.6 + 0.4 * Math.sin(T * 5) });
  const a = easeOutBack(seg(lt, 0.2, 0.5)), b = easeOutBack(seg(lt, 0.4, 0.7)); if (a > 0) wcard(c, 320, 960, 0.75 * a, 'B', {}); txt(c, '=', 540, 960, 120 * b, { color: '#FFC53D' }); if (b > 0) { c.save(); c.translate(760, 960); c.scale(b, b); c.fillStyle = KC.card; rr(c, -120, -165, 240, 330, 22); c.fill(); c.strokeStyle = KC.edge; c.lineWidth = 6; rr(c, -120, -165, 240, 330, 22); c.stroke(); mglyph(c, 0, 0, 1.7, 1); c.restore(); }
  if (lt > t3) { const q = easeOutBack(seg(lt, t3, t3 + 0.3)) * (1 + 0.05 * Math.sin(T * 8)); c.save(); c.translate(540, 1790); c.scale(q, q); pillT(c, 0, 0, 'YORUMLARA YAZ', '#FF6B4A', 66, '#fff'); c.restore(); }
};
SC_CAPY.ask = 1590;
SC.reveal = (c, lt, s, T) => {   // HARF ✗ → HECE ✓; B kartı BE'ye döner
  const t2 = s.bt[1] ?? 1.4; c.save(); cam(c, 1.1, 0, 0); bgMoscow(c, T); c.restore(); dimOver(c, 0.62); liveBg(c, T, '242,193,78', 0.22);
  txt(c, 'HARF', 300, 420, 100 * easeOutBack(seg(lt, 0, 0.3)), { color: '#9AA4B0' }); if (lt > 0.5) { c.strokeStyle = '#D8453B'; c.lineWidth = 14; const p = seg(lt, 0.5, 0.8); c.beginPath(); c.moveTo(170, 420); c.lineTo(170 + 260 * p, 420); c.stroke(); }
  if (lt > t2) txt(c, 'HECE', 780, 420, 120 * easeOutBack(seg(lt, t2, t2 + 0.3)), { color: '#3DDC84', stroke: INK, sw: 12 });
  const f = seg(lt, t2, t2 + 0.35), fl = Math.abs(Math.cos(f * Math.PI)); glow(c, 540, 1000, 500, '242,193,78', 0.4 * f); wcard(c, 540, 1000, 1.0, f < 0.5 ? 'B' : 'BE', { hl: f >= 0.5, flip: Math.max(0.05, fl) });
};
SC_CAPY.reveal = 1640;
SC.be = (c, lt, s, T) => {   // rahip "be" der; Mayalı yazıcı "be" hecesini çizer
  const t2 = s.bt[1] ?? 1; bgMission(c, T);
  man(c, 280, 1000, 0.95, P59.LA, { T, expr: 'neutral', arms: 'point', look: [0.6, 0] }); man(c, 800, 1010, 0.92, P59.MS, { T, expr: lt > t2 ? 'smile' : 'focus', arms: 'hold', look: [-0.4, 0.3], seed: 2 });
  bubble(c, 280, 520, 80, '"B"', easeOutBack(seg(lt, 0, 0.3)), { tail: -0.2 }); if (lt > t2) { const q = easeOutBack(seg(lt, t2, t2 + 0.3)); c.save(); c.translate(800, 520); c.scale(q, q); c.fillStyle = '#FFF3C4'; rr(c, -150, -130, 300, 260, 30); c.fill(); ink(c, 5); mglyph(c, 0, -20, 1.4, 1); txt(c, 'BE', 0, 90, 50, { color: '#B8322A' }); c.restore(); }
};
SC_CAPY.be = 1720;
SC.paper = (c, lt, s, T) => {   // 1952 dergi makalesi; Batılı uzmanlar sırtını dönüyor
  const t2 = s.bt[1] ?? 1.3; bgLibraryW(c, T); dimOver(c, 0.55); liveBg(c, T);
  c.save(); c.translate(540, 700); c.rotate(-0.04); c.scale(0.9, 0.9); c.fillStyle = '#E8E0C8'; rr(c, -300, -400, 600, 800, 8); c.fill(); ink(c, 6); c.fillStyle = '#B8322A'; c.fillRect(-300, -400, 600, 120); txt(c, '1952', 0, -340, 70, { color: '#fff' }); for (let i = 0; i < 4; i++) mglyph(c, -180 + i * 120, -170, 0.8, i * 2); for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(60,50,40,0.4)'; c.fillRect(-240, -60 + i * 40, 480 - hsh(i) * 120, 10); } c.restore();
  if (lt > t2) [[230, P59.ET], [850, P59.A1]].forEach(([x, P], i) => { c.save(); c.translate(x, 1240); c.scale(-1, 1); man(c, 0, 0, 0.62, P, { T, expr: 'smug', arms: 'cross', look: [0, 0], seed: i }); c.restore(); });
  if (lt > t2) txt(c, 'CİDDİYE ALINMADI', 540, 1640, 64, { color: '#FF6B4A', stroke: INK, sw: 10, alpha: seg(lt, t2, t2 + 0.3) });
};
SC_CAPY.paper = 1790;
SC.final = (c, lt, s, T) => {   // glif blokları tek tek hecelere çevrilir; döngü flaşı
  bgStone(c, T); liveBg(c, T, '255,240,200', 0.2); const SY = ['ba', 'ka', 'la', 'ma', 'ku', 'ch\'a', 'tu', 'wi', 'na'];
  for (let i = 0; i < 9; i++) { const x = 260 + (i % 3) * 280, y = 560 + Math.floor(i / 3) * 330, f = seg(lt, 0.2 + i * 0.12, 0.5 + i * 0.12); mglyph(c, x, y, 2.0, i * 3 + 2, { bg: f > 0 ? '#F2E6C4' : LIME }); if (f > 0) { glow(c, x, y + 130, 90, '242,193,78', 0.5 * f); txt(c, SY[i], x, y + 140, 56 * easeOutBack(f), { color: '#B8322A', stroke: '#F4EEDF', sw: 8 }); } }
  txt(c, 'OKUNUYOR', 540, 260, 110 * easeOutBack(seg(lt, 0.1, 0.4)), { color: '#2F7A5A', stroke: '#F4EEDF', sw: 12 });
  if (lt > s.d - 0.5) { c.fillStyle = `rgba(255,240,210,${0.7 * seg(lt, s.d - 0.5, s.d - 0.1)})`; c.fillRect(0, 0, W, H); }
};
SC_CAPY.final = 1700;
