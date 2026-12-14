const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
import fs from 'fs';
const PAGE = process.env.PAGE, DIR = process.env.STILLS;
const times = process.argv.slice(2).map(Number);
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = [];
page.on('pageerror', e => errs.push(String(e)));
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto('file://' + PAGE);
await page.evaluate(() => window.ready);
fs.mkdirSync(DIR, { recursive: true });
for (const [i, t] of times.entries()) {
  const t0 = Date.now();
  const url = await page.evaluate(t => window.frameJPEG(t, 0.9), t);
  fs.writeFileSync(`${DIR}/k${String(i).padStart(3, '0')}_t${t.toFixed(2)}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  console.log(t, Date.now() - t0, 'ms');
}
if (errs.length) console.log('ERRORS:', errs.join('\n'));
await browser.close();
