// node zaman.mjs <sayfa> <çıkış.json>
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
import fs from 'fs';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage(); await p.goto('file://' + process.argv[2]); await p.evaluate(() => window.ready);
const timing = await p.evaluate(() => {
  const result = {dur: window.DURATION, tad: window.T_AD, tend: window.T_END, caps: window.CAPS_T, shots: window.SHOTS_T};
  if (!Q.has('kontrol')) return result;
  if (!/^[a-z0-9_]+$/i.test(D.name)) throw Error('Dosya adı için kısa bir konu kodu seç.');
  if (CTAIMG.some(img => !img.naturalWidth)) throw Error('Mağaza görseli eksik.');
  const ids = SHOTS.map(s => s.id);
  if (ids[0] !== 'hook' || ids.indexOf('ask') < 1 || ids.indexOf('reveal') <= ids.indexOf('ask') || ids.at(-1) !== 'final')
    throw Error('hook, ask, reveal ve final sırasını kontrol et.');
  for (const s of SHOTS) {
    if (typeof SC[s.id] !== 'function') throw Error('Eksik sahne ' + s.id);
    render((s.t0 + s.t1) / 2);
  }
  const sync = window.KD_T?.[EP];
  const final = !Q.has('tahmin');
  if (final && (sync?.t?.length !== D.caps.length || sync?.words?.length !== D.caps.length))
    throw Error('Final için KD_T bölüm ve kelime zamanları gerekli.');
  D.caps.forEach(([start, end, text], i) => {
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || (i && start < D.caps[i-1][1] - .001))
      throw Error('Altyazı aralığını kontrol et ' + (i+1));
    if (!final) return;
    const w = sync.words[i];
    if (w.length !== text.trim().split(/\s+/).length || Math.abs(w[0]-start) > .001 ||
        w.some((t,j) => !Number.isFinite(t) || t < start || t >= end || (j && t <= w[j-1])))
      throw Error('Kelime başlangıçlarını kontrol et ' + (i+1));
  });
  return {...result, name: D.name};
});
fs.writeFileSync(process.argv[3], JSON.stringify(timing));
await b.close();
