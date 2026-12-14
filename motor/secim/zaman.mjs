// Sayfadan zamanlamaları JSON olarak döker: node zaman.mjs <sayfa_url_yolu> <çıkış.json>
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
import fs from 'fs';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage(); await p.goto('file://' + process.argv[2]); await p.evaluate(() => window.ready);
fs.writeFileSync(process.argv[3], JSON.stringify(await p.evaluate(() => ({ dur: window.DURATION, tad: window.T_AD, tend: window.T_END, caps: window.CAPS_T }))));
await b.close();
