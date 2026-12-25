// Usage: node render.mjs SLUG stills 0.5,3,10      -> out/motion3d/SLUG/stills/*.jpg
//        node render.mjs SLUG shots                 -> one still in the middle of every shot
//        node render.mjs SLUG video [workers]       -> out/motion3d/SLUG/silent.mp4 (30 fps; FPS=6 before the command gives a quick draft.mp4)
//        node render.mjs SLUG patch 67.1,70.3         -> patch.mp4: only those seconds, to lay over silent.mp4
//        node render.mjs SLUG cues                  -> sound cue list as JSON (cues.json)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {spawn} from 'node:child_process'; import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const HERE = path.dirname(new URL(import.meta.url).pathname), ROOT = path.dirname(HERE), FPS = Number(process.env.FPS) || 30;
const [slug, mode, arg] = process.argv.slice(2), out = path.join(ROOT, 'out/motion3d', slug); fs.mkdirSync(path.join(out, 'stills'), {recursive: true});
const types = {'.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png'};
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': types[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store'}); fs.createReadStream(f).pipe(r); });
await new Promise((k) => srv.listen(0, '127.0.0.1', k));
const url = `http://127.0.0.1:${srv.address().port}/motion3d/lib/page.html?ep=${slug}`;
const open = async () => {
  const b = await pw.chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const p = await b.newPage(); p.on('pageerror', (e) => { console.error('PAGE', e.message, (e.stack || '').split('\n')[1]); process.exit(1); }); p.on('console', (m) => m.type() === 'error' && console.error('LOG', m.text().slice(0, 600)));
  await p.goto(url); await p.waitForFunction('window.ready', null, {timeout: 60000}); return [b, p];
};
const grab = async (p, t) => Buffer.from((await p.evaluate((x) => window.frame(x), t)).split(',')[1], 'base64');
const [b0, p0] = await open(); const dur = await p0.evaluate('duration');
if (mode === 'cues') { fs.writeFileSync(path.join(out, 'cues.json'), JSON.stringify({duration: dur, cues: await p0.evaluate('cues'), hum: await p0.evaluate('hum'), shots: await p0.evaluate('shots')}, null, 1)); console.log('duration', dur); }
else if (mode === 'stills' || mode === 'shots') {
  let ts = arg ? arg.split(',').map(Number) : [];
  if (mode === 'shots') { const s = await p0.evaluate('shots'); ts = s.map(([, a], i) => a + ((s[i + 1]?.[1] ?? dur) - a) * (Number(arg) || 0.6)); console.log(s.map(([n, a]) => `${n}@${a.toFixed(2)}`).join(' ')); fs.readdirSync(path.join(out, 'stills')).forEach((f) => fs.unlinkSync(path.join(out, 'stills', f))); }
  for (const t of ts) { const q = Date.now(); fs.writeFileSync(path.join(out, 'stills', t.toFixed(2).padStart(6, '0') + '.jpg'), await grab(p0, t)); if (ts.length < 6) console.log(t, Date.now() - q, 'ms'); }
} else if (mode === 'patch') {
  const [a, b] = arg.split(',').map((x) => Math.round(Number(x) * FPS));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', FPS, path.join(out, 'patch.mp4')], {stdio: ['pipe', 'inherit', 'inherit']});
  for (let f = a; f < b; f++) if (!ff.stdin.write(await grab(p0, f / FPS))) await new Promise((r) => ff.stdin.once('drain', r));
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('patch frames', a, b);
} else {
  const n = Math.round(dur * FPS), k = Number(arg) || 3, seg = Math.ceil(n / k), t0 = Date.now(); let done = 0;
  const tick = setInterval(() => console.log(`${done}/${n} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`), 60000);
  await Promise.all([...Array(k)].map(async (_, i) => {
    const [b, p] = i ? await open() : [b0, p0];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', FPS, path.join(out, `part${i}.mp4`)], {stdio: ['pipe', 'inherit', 'inherit']});
    for (let f = i * seg; f < Math.min(n, (i + 1) * seg); f++) { const j = await grab(p, f / FPS); if (!ff.stdin.write(j)) await new Promise((r) => ff.stdin.once('drain', r)); done++; }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); if (i) await b.close();
  }));
  clearInterval(tick);
  fs.writeFileSync(path.join(out, 'parts.txt'), [...Array(k)].map((_, i) => `file 'part${i}.mp4'`).join('\n'));
  await new Promise((r) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', path.join(out, 'parts.txt'), '-c', 'copy', path.join(out, FPS === 30 ? 'silent.mp4' : 'draft.mp4')], {stdio: 'inherit'}).on('close', r));
  console.log('rendered', n, 'frames in', ((Date.now() - t0) / 1000).toFixed(0), 's');
}
await b0.close(); srv.close();
