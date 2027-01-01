// Contact sheet stills: node motion/sheet.mjs SLUG out.jpg [perScene=2] [sceneId,...]   (bundles once, renders frames in parallel)
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, openBrowser} from '@remotion/renderer';
import fs from 'fs'; import path from 'path'; import {execFileSync} from 'child_process'; import {fileURLToPath} from 'url';
const [slug, out, per = '2', only] = process.argv.slice(2); const here = path.dirname(fileURLToPath(import.meta.url));
const segs = JSON.parse(fs.readFileSync(path.join(here, 'src/episodes', slug, 'timing.json')));
const chrome = process.env.CHROME || '/usr/bin/google-chrome';
const serveUrl = await bundle({entryPoint: path.join(here, 'src/index.ts')}); const id = 'ep' + slug.replaceAll('-', '');
const browser = await openBrowser('chrome', {browserExecutable: chrome}); const comp = await selectComposition({serveUrl, id, puppeteerInstance: browser, browserExecutable: chrome});
const jobs = []; let st = 8;
segs.forEach((s, i) => { const len = Math.round((s.dur + 0.35) * 30); if (!only || only.split(',').includes(s.id)) for (let k = 0; k < +per; k++) { let f = st + Math.round(len * (k + 0.6) / +per); if (!i && !k) f = 0; jobs.push(Math.min(f, st + len - 9)); } st += len; });
const dir = fs.mkdtempSync('/tmp/sheet-'); let n = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (n < jobs.length) { const j = n++; await renderStill({composition: comp, serveUrl, frame: jobs[j], output: path.join(dir, String(j).padStart(3, '0') + '.jpeg'), imageFormat: 'jpeg', scale: 0.4, puppeteerInstance: browser, browserExecutable: chrome}); } }));
await browser.close({silent: true}); const cols = Math.min(6, jobs.length);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(dir, '%03d.jpeg'), '-vf', `tile=${cols}x${Math.ceil(jobs.length / cols)}:padding=6`, '-frames:v', '1', out]); console.log('frames', jobs.join(' '));
