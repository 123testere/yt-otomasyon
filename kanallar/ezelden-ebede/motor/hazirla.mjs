// Kuyruktaki bir işten çizilebilir Kalem projesi kurar (GitHub Actions ve yerelde aynı).
// Kullanım: node hazirla.mjs <kuyruk/<id> klasörü> <hedef proje klasörü>
// Motor (Kalem.tsx) DEĞİŞMEZ; yalnız sahne dosyası işinkiyle değiştirilir. Dikey (Shorts) işte tek fark W/H = 1080x1920.
import fs from 'fs';
import path from 'path';

const M = path.dirname(decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1'));
const [, , isDir, hedef] = process.argv;
if (!isDir || !hedef) throw new Error('kullanım: node hazirla.mjs <iş klasörü> <hedef>');
const job = JSON.parse(fs.readFileSync(path.join(isDir, 'job.json'), 'utf8'));
const dikey = job.type === 'short' || job.dikey === true;
const [W, H] = dikey ? [1080, 1920] : [1920, 1080];

for (const d of ['src', 'public/data', 'tools/audio', 'out']) fs.mkdirSync(path.join(hedef, d), { recursive: true });
let kalem = fs.readFileSync(path.join(M, 'Kalem.tsx'), 'utf8').replace("from './tevhid60.mjs'", "from './sahne.mjs'");
if (dikey) kalem = kalem.replace('const W = 1920, H = 1080;', 'const W = 1080, H = 1920;');
// Dikeyde altyazı, YouTube Shorts arayüzünün (başlık, kanal adı) örttüğü alt şeridin üstünde ve telefonda okunur boyda durur.
if (dikey) for (const [o, y] of [['bottom: 34,', 'bottom: 322,'], ["padding: '8px 22px'", "padding: '10px 26px', maxWidth: 960, textAlign: 'center'"], ['fontWeight: 600, fontSize: 38', 'fontWeight: 700, fontSize: 50'], ['cur / 6) * 6, Math.floor(cur / 6) * 6 + 6', 'cur / 4) * 4, Math.floor(cur / 4) * 4 + 4']]) { if (!kalem.includes(o)) throw new Error('Kalem.tsx dikey altyazı uyarlaması: ' + o); kalem = kalem.replace(o, () => y); }
if (!kalem.includes("from './sahne.mjs'") || (dikey && !kalem.includes('const W = 1080'))) throw new Error('Kalem.tsx beklenen satırları içermiyor');
fs.writeFileSync(path.join(hedef, 'src/Kalem.tsx'), kalem);
let ix = fs.readFileSync(path.join(M, 'index.tsx'), 'utf8').replace('id="Tevhid60"', 'id="Kalem"').replace('width={1920} height={1080}', `width={${W}} height={${H}}`);
fs.writeFileSync(path.join(hedef, 'src/index.tsx'), ix);
// kapak kareleri altyazısız çizilir (aynı motor, yalnız altyazı kapalı)
const altyazi = /const yaziGor = [^;]+;/;
if (!altyazi.test(kalem)) throw new Error('Kalem.tsx altyazı satırı bulunamadı');
fs.writeFileSync(path.join(hedef, 'src/KalemKapak.tsx'), kalem.replace(altyazi, 'const yaziGor = false;'));
fs.writeFileSync(path.join(hedef, 'src/kapak.tsx'), ix.replace("from './Kalem'", "from './KalemKapak'"));
fs.copyFileSync(path.join(isDir, 'sahne.mjs'), path.join(hedef, 'src/sahne.mjs'));
fs.copyFileSync(path.join(isDir, 'script.json'), path.join(hedef, 'public/script.json'));
fs.copyFileSync(path.join(M, 'kagit.png'), path.join(hedef, 'public/kagit.png'));
fs.copyFileSync(path.join(M, 'mix.py'), path.join(hedef, 'tools/audio/mix.py'));
fs.copyFileSync(path.join(M, 'ses.mjs'), path.join(hedef, 'ses.mjs'));
fs.writeFileSync(path.join(hedef, 'cues.mjs'), fs.readFileSync(path.join(M, 'cues.mjs'), 'utf8').replace('./src/tevhid60.mjs', './src/sahne.mjs'));

// Sahne dosyası motorun beklediği dışa aktarımları vermeli
const s = fs.readFileSync(path.join(hedef, 'src/sahne.mjs'), 'utf8');
for (const ad of ['sahneKur', 'ARKA', 'RENK', 'FONT']) if (!new RegExp(`export (const|function) ${ad}\\b`).test(s)) throw new Error(`sahne.mjs '${ad}' dışa aktarmıyor`);
console.log(JSON.stringify({ id: job.id, dikey, W, H, hedef }));
