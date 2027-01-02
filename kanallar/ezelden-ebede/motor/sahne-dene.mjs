// Sahne dosyasını ÇİZMEDEN sınar (bulut rutini her işte çalıştırır):
//   node sahne-dene.mjs <kuyruk/<id> klasörü> [proje klasörü: gerçek ses zamanları public/data/ içinden | --hizli]
// --hizli: sesin en hızlı okuduğu hâli dener (17,3 harf/sn, kısa aralar); geç başlayan yazılar burada yakalanır.
// Tahmini kelime zamanlarıyla sahneKur'u çalıştırır; kamera sırası, süre dışı işlem, bulunamayan kelime ve
// "çizilirken kadraj dışında kalan" işlemleri (kamera boşluğa kaymış) raporlar. Hata varsa çıkış kodu 1.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = process.argv[2], HIZLI = process.argv.includes('--hizli');
const job = JSON.parse(fs.readFileSync(path.join(dir, 'job.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(dir, 'script.json'), 'utf8'));
const dikey = job.type === 'short' || job.dikey === true;
const [W, H] = dikey ? [1080, 1920] : [1920, 1080];
const hatalar = [], uyarilar = [];

// tahmini zamanlama: ~2,75 kelime/sn (150 kelime/dk × 1,12 hız), satır arası boşluk
let t = S.lead ?? 0.3; const words = [], lines = [];
for (const [i, l] of S.lines.entries()) {
  const tok = l.text.split(/\s+/).filter(Boolean); const bas = t;
  for (const w of tok) { const d = HIZLI ? (w.length + 0.6) / 17.3 : 0.16 + w.length * 0.045; words.push({ w, line: i, s: +t.toFixed(3), e: +(t + d * 0.9).toFixed(3) }); t += d; }
  lines.push({ i, text: l.text, start: +bas.toFixed(3), end: +t.toFixed(3) }); t += (S.gap ?? 0.18) + (HIZLI ? 0.12 : 0.25);
}
let sure = t + (S.outro ?? 3);
const gercek = process.argv[3] && fs.existsSync(path.join(process.argv[3], 'public/data/words.json'));
if (gercek) { const L = JSON.parse(fs.readFileSync(path.join(process.argv[3], 'public/data/lines.json'), 'utf8')); words.splice(0, words.length, ...JSON.parse(fs.readFileSync(path.join(process.argv[3], 'public/data/words.json'), 'utf8'))); lines.splice(0, lines.length, ...L.lines); sure = L.duration; }
const kelimeYok = [];
const eskiUyari = console.warn; console.warn = (...a) => { kelimeYok.push(a.join(' ')); };
const m = await import(pathToFileURL(path.resolve(dir, 'sahne.mjs')).href + '?' + Date.now());
let r;
try { r = m.sahneKur(words, lines); } catch (e) { hatalar.push('sahneKur hata verdi: ' + e.message); }
console.warn = eskiUyari;
for (const ad of ['ARKA', 'RENK', 'FONT']) if (!m[ad]) hatalar.push(`'${ad}' dışa aktarılmıyor`);
if (kelimeYok.length) hatalar.push(`w() kelimeyi bulamadı (${kelimeYok.length}): ${kelimeYok.slice(0, 8).join(' | ')}`);

if (r) {
  const { ops, kamera, bolumler } = r;
  if (!Array.isArray(kamera) || kamera.length < 2) hatalar.push('kamera anahtarı yok');
  for (let i = 1; i < kamera.length; i++) if (kamera[i].t < kamera[i - 1].t) hatalar.push(`kamera sırası bozuk: ${i - 1}→${i} (t ${kamera[i - 1].t} > ${kamera[i].t})`);
  const yum = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
  const kam = (tt) => {
    if (tt <= kamera[0].t) return kamera[0];
    for (let i = 1; i < kamera.length; i++) { const a = kamera[i - 1], b = kamera[i]; if (tt < b.t) { if (b.t - a.t < 1e-6) return b; const k = yum((tt - a.t) / (b.t - a.t)); return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * k) }; } }
    return kamera.at(-1);
  };
  const capa = (o) => {
    if (o.k === 'yazi' || o.k === 'isik') return [o.x, o.y];
    if (o.k === 'nokta') return o.pts?.[0];
    // yolun başlangıç noktası (kalem oradan başlar); göreli komutlara (a, c…) güvenilmez
    const mm = String(o.d ?? '').match(/M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/);
    if (!mm) return null;
    const cx = +mm[1], cy = +mm[2];
    if (!o.tr) return [cx, cy];
    const s = o.tr.s ?? 1, a = ((o.tr.r ?? 0) * Math.PI) / 180;
    return [o.tr.x + (cx * Math.cos(a) - cy * Math.sin(a)) * s, o.tr.y + (cx * Math.sin(a) + cy * Math.cos(a)) * s];
  };
  const disari = [];
  for (const o of ops) {
    if (!(o.a >= 0) || !(o.s > 0)) { hatalar.push(`geçersiz zaman: ${o.k} a=${o.a} s=${o.s}`); continue; }
    if (o.a > sure) uyarilar.push(`${o.k} ${o.metin ?? ''} video bitince başlıyor (a=${o.a.toFixed(1)})`);
    const p = capa(o); if (!p) continue;
    const c = kam(o.a + o.s * 0.5), gx = W / 2 / c.z, gy = H / 2 / c.z;
    if (Math.abs(p[0] - c.x) > gx * 1.02 || Math.abs(p[1] - c.y) > gy * 1.02) disari.push(`${o.k}${o.metin ? ' "' + o.metin.slice(0, 24) + '"' : ''} t=${(o.a + o.s / 2).toFixed(1)} nokta(${Math.round(p[0])},${Math.round(p[1])}) kamera(${Math.round(c.x)},${Math.round(c.y)},z${c.z.toFixed(2)})`);
  }
  const yd = disari.filter((x) => x.startsWith('yazi')), cd = disari.filter((x) => !x.startsWith('yazi'));
  if (yd.length) hatalar.push(`söylenirken kadraj dışında kalan ${yd.length} YAZI (kamerayı ya da konumu düzelt):\n   ` + yd.slice(0, 15).join('\n   '));
  if (cd.length) uyarilar.push(`başlangıcı kadraj dışında olan ${cd.length} çizim (büyük zemin/dağ olabilir; değilse düzelt):\n   ` + cd.slice(0, 10).join('\n   '));
  // uzun süre yeni çizim yoksa (ölü an) uyar
  const bas = ops.map((o) => o.a).sort((a, b) => a - b);
  for (let i = 1; i < bas.length; i++) if (bas[i] - bas[i - 1] > 6) uyarilar.push(`${bas[i - 1].toFixed(1)}–${bas[i].toFixed(1)} sn arası yeni çizim yok`);
  if (!dikey && !(bolumler?.length >= 3)) uyarilar.push('bolumler (ekrandaki bölüm adı) 3\'ten az');
  console.log((gercek ? 'GERÇEK ses zamanları · ' : 'TAHMİNİ zamanlar · ') + `işlem ${ops.length}, kamera ${kamera.length}, tahmini süre ${sure.toFixed(0)} sn, kelime ${words.length}`);
}
for (const u of uyarilar) console.log('UYARI', u);
for (const h of hatalar) console.log('HATA', h);
console.log(hatalar.length ? `✗ ${hatalar.length} hata` : '✓ sahne denetimi geçti');
process.exit(hatalar.length ? 1 : 0);
