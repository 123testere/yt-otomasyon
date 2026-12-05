const fs = require('fs');
let s = fs.readFileSync('src/tevhid60.mjs', 'utf8');
const frag = fs.readFileSync('ek.frag.js', 'utf8');
const a = s.indexOf("  Y('Bu cevabı birlikte bulacağız.'");
const b = s.indexOf("  // kamera: dünya merkezi");
if (a < 0 || b < 0) throw new Error('isaret yok');
s = s.slice(0, a) + frag + '\n' + s.slice(b);
s = s.replace("{ t: 61.6, x: 10000, y: 1460, z: 1.0 }, { t: 75, x: 10000, y: 1480, z: 1.04 },", '');
s = s.replace("{ t: 60.7, type: 'whoosh', gain: 0.35 },", '');
s = s.replace("  const bolumler = [{ t: 12.6, metin: 'BÖLÜM 1 · MAĞARADA BAŞLAYAN ÇAĞRI' }, { t: 52.6, metin: 'İLK EMİR' }];",
`  kamera.push(...K2); kamera.sort((p, q) => p.t - q.t); for (let i = 1; i < kamera.length; i++) { const p = kamera[i - 1], k = kamera[i]; if (p.t === k.t) continue; if (Math.abs(k.x - p.x) > 800 && k.t - p.t < 1.2) k.t = p.t + 1.2; } kamera.sort((p, q) => p.t - q.t); for (let i = 1; i < kamera.length; i++) { const p = kamera[i - 1], k = kamera[i]; if (Math.abs(k.x - p.x) > 800 && k.t - p.t > 1.5) { kamera.splice(i, 0, { t: k.t - 1.3, x: p.x, y: p.y, z: p.z }); i++; } }
  const B2 = [[9, 'TEVHİD NEDİR?'], [14, 'NEDEN YARATILDIK?'], [18, 'BÜTÜN PEYGAMBERLER'], [26, "AYETÜ'L-KÜRSÎ"], [30, 'İSRÂ 17:23-37'], [44, 'TEK AYETTE ÖZET'], [46, 'İMAN · İSLAM · İHSAN'], [50, 'CEVAP']];
  for (const [i] of B2) sesler.push({ t: lines[i].start - 1.3, type: 'whoosh', gain: 0.45 });
  sesler.push({ t: w(51, 'lâ') - 0.3, type: 'nur', dur: 2.6 }, { t: w(24, 'lâ') - 0.2, type: 'nur', dur: 2.2 });
  const bolumler = [{ t: 12.6, metin: 'MAĞARADA BAŞLAYAN ÇAĞRI' }, { t: 52.6, metin: 'İLK EMİR' }, ...B2.map(([i, m]) => ({ t: lines[i].start, metin: m }))];`);
s = s.replace(/export const ARKA = .*;/, `export const ARKA = [[0, [239, 228, 204]], [1500, [239, 228, 204]], [2300, [13, 22, 38]], [8900, [13, 22, 38]], [9450, [239, 228, 204]], [13300, [239, 228, 204]], [13900, [13, 22, 38]], [15400, [13, 22, 38]], [16000, [239, 228, 204]], [21900, [239, 228, 204]], [22800, [13, 22, 38]], [26000, [13, 22, 38]], [26400, [239, 228, 204]], [31000, [239, 228, 204]], [31500, [13, 22, 38]], [33300, [13, 22, 38]], [33900, [239, 228, 204]]];`);
if (!s.includes('kamera.push(...K2)')) throw new Error('bolumler yok');
s = s.replace("if (!x) throw new Error(`kelime yok: ${li} ${on}`);", "if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; }");
fs.writeFileSync('src/sahne.mjs', s);
let k = fs.readFileSync('src/Kalem.tsx', 'utf8').replace("from './tevhid60.mjs'", "from './sahne.mjs'");
fs.writeFileSync('src/Kalem.tsx', k);
let c = fs.readFileSync('cues.mjs', 'utf8').replace("./src/tevhid60.mjs", "./src/sahne.mjs");
fs.writeFileSync('cues.mjs', c);
let ix = fs.readFileSync('src/index.tsx', 'utf8').replace('id="Tevhid60"', 'id="TevhidUzun"');
fs.writeFileSync('src/index.tsx', ix);
console.log('ok');
