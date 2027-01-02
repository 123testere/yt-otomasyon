// Ezelden Ebede sahnesini ses olmadan önizler: node kalem-onizle.mjs <kuyruk klasörü> <çıktı klasörü> [satırlar: 0,3,5]
// Tahmini kelime zamanlarıyla her satırın sonuna yakın bir kare çizer (motor aynı; yalnız denetim içindir).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { bundle } from '@remotion/bundler'; import { selectComposition, renderStill, openBrowser } from '@remotion/renderer';
const [, , Q, OUT, sec] = process.argv; const P = path.resolve('kalem-is/onizle-' + path.basename(path.resolve(Q)));
execFileSync('node', ['../kanallar/ezelden-ebede/motor/hazirla.mjs', Q, P], { stdio: 'inherit' });
const S = JSON.parse(fs.readFileSync(path.join(Q, 'script.json'), 'utf8')); let t = S.lead ?? 0.3; const words = [], lines = [];
for (const [i, l] of S.lines.entries()) { const b = t; for (const w of l.text.split(/\s+/).filter(Boolean)) { const d = 0.16 + w.length * 0.045; words.push({ w, line: i, s: t, e: t + d * 0.9 }); t += d; } lines.push({ i, text: l.text, start: b, end: t }); t += (S.gap ?? 0.18) + 0.25; }
const D = path.join(P, 'public/data'); fs.writeFileSync(D + '/lines.json', JSON.stringify({ duration: t + 3, lines })); fs.writeFileSync(D + '/words.json', JSON.stringify(words)); fs.writeFileSync(D + '/cues.json', '{"cues":[]}');
const sz = Buffer.alloc(44 + 9600); sz.write('RIFF', 0); sz.writeUInt32LE(9636, 4); sz.write('WAVEfmt ', 8); sz.writeUInt32LE(16, 16); sz.writeUInt16LE(1, 20); sz.writeUInt16LE(1, 22); sz.writeUInt32LE(48000, 24); sz.writeUInt32LE(96000, 28); sz.writeUInt16LE(2, 32); sz.writeUInt16LE(16, 34); sz.write('data', 36); sz.writeUInt32LE(9600, 40);
for (const m of fs.readFileSync(P + '/src/Kalem.tsx', 'utf8').matchAll(/staticFile\('([^']+\.wav)'\)/g)) { fs.mkdirSync(path.dirname(P + '/public/' + m[1]), { recursive: true }); fs.writeFileSync(P + '/public/' + m[1], sz); }
const serveUrl = await bundle({ entryPoint: P + '/src/index.tsx', publicDir: P + '/public' }); const b = await openBrowser('chrome');
const composition = await selectComposition({ serveUrl, id: 'Kalem', puppeteerInstance: b }); fs.mkdirSync(OUT, { recursive: true });
const is = (sec ? sec.split(',').map(Number) : lines.map((l) => l.i)); let n = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (n < is.length) { const i = is[n++]; const son = i === lines.length - 1 ? 1.5 : -0.45; await renderStill({ serveUrl, composition, puppeteerInstance: b, scale: composition.width > composition.height ? 0.4 : 0.45, frame: Math.max(0, Math.round((lines[i].end + son) * 30)), output: path.join(OUT, String(i).padStart(3, '0') + '.png') }); } }));
await b.close({ silent: true }); console.log('kare', is.length); process.exit(0);
