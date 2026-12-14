const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
import { spawn } from 'child_process';
import fs from 'fs';
const FPS = 30, OUT = process.env.OUT || '/home/claude/kissa/out';
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2).map(Number);
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });

async function renderScene(i, a, b) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + (process.env.PAGE||'/home/claude/kissa/scene.html'));
  await page.evaluate(() => window.ready);
  const tmp = `${OUT}/scene${i}.tmp.mp4`, fin = `${OUT}/scene${i}.mp4`;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const f0 = Math.round(a * FPS), f1 = Math.round(b * FPS);
  for (let f = f0; f < f1; f++) {
    const url = await page.evaluate(t => window.frameJPEG(t, 0.92), f / FPS);
    const buf = Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  const code = await new Promise(r => ff.on('close', r));
  await page.close();
  if (code === 0) fs.renameSync(tmp, fin); else throw new Error('ffmpeg failed scene ' + i);
  console.log('scene', i, 'done');
}
const page0 = await browser.newPage(); await page0.goto('file://' + (process.env.PAGE||'/home/claude/kissa/scene.html'));
const scenes = await page0.evaluate(() => window.SCENES_T); await page0.close();
const jobs = scenes.map((s, i) => [i + 1, s[0], s[1]]).filter(j => !only.length || only.includes(j[0]));
// iki paralel işçi
const queue = [...jobs];
await Promise.all([0, 1].map(async () => { while (queue.length) { const j = queue.shift(); await renderScene(...j); } }));
await browser.close();
