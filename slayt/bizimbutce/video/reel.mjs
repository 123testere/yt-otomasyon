// BizimBütçe Reel üretici:  node slayt/bizimbutce/video/reel.mjs <video.json> <çıktı.mp4> [--sina | --kareler <klasör>]
// Denetler → müzik/efekt sentezler → Remotion ile çizer. remotion/ klasöründe "npm ci" yapılmış olmalı.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const B = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), R = path.resolve(B, '../../remotion'); const [, , J, CIK, mod, KL] = process.argv;
const V = JSON.parse(fs.readFileSync(J, 'utf8')), S = V.sahneler, h = [];
const sure = (s) => s.sure ?? ({ kanca: 2.8, sohbet: 1 + (s.mesajlar?.length ?? 0) * 0.95, liste: 1.4 + (s.maddeler?.length ?? 0) * 0.6 + (s.toplam ? 1.5 : 0.8), sayi: 3, ekran: 1.6 + (s.bildirimler?.length ?? 0) * 1.25, kumbara: 3.4, cagri: 3.6 })[s.tur];
const GEREK = { kanca: ['baslik'], sohbet: ['baslik', 'mesajlar'], liste: ['baslik', 'maddeler'], sayi: ['ust', 'deger', 'alt'], ekran: ['baslik', 'bildirimler'], kumbara: ['baslik', 'ad', 'biriken', 'hedef'], cagri: ['baslik'] };
S.forEach((s, i) => { if (!GEREK[s.tur]) return h.push(`${i}: bilinmeyen tür ${s.tur}`); for (const k of GEREK[s.tur]) if (s[k] == null) h.push(`${i} ${s.tur}: '${k}' eksik`);
  const en = s.tur === 'kanca' ? 17 : 24; for (const x of String(s.baslik ?? s.alt ?? '').split('\n')) if (x.replace(/\*/g, '').length > en) h.push(`${i} ${s.tur}: satır uzun (${x.length}>${en}): ${x}`);
  if (String(s.baslik ?? '').split('\n').length > (s.tur === 'kanca' ? 5 : 2) && s.tur !== 'cagri') h.push(`${i}: başlık çok satır`);
  if (s.mesajlar?.length > 6 || s.mesajlar?.some(([, m]) => m.length > 62)) h.push(`${i}: en çok 6 mesaj, mesaj ≤62 harf`);
  if (s.maddeler?.length > 6 || s.maddeler?.some(([, a]) => a.length > 34)) h.push(`${i}: en çok 6 madde, madde ≤34 harf`);
  if (s.bildirimler?.length > 3 || s.bildirimler?.some(([, a]) => a.length > 13)) h.push(`${i}: en çok 3 bildirim, ad ≤13 harf`); });
if (S[0]?.tur !== 'kanca') h.push('ilk sahne kanca olmalı'); if (S.at(-1)?.tur !== 'cagri') h.push('son sahne cagri olmalı');
const TOP = S.reduce((a, s) => a + sure(s), 0); if (TOP < 12 || TOP > 30) h.push(`süre ${TOP.toFixed(1)} sn (12-30 olmalı)`);
if (h.length) { console.log('HATA\n' + h.join('\n')); process.exit(1); } console.log('✓ denetim geçti', TOP.toFixed(1), 'sn'); if (mod === '--sina') process.exit(0);

// ---- müzik: sahne başlarına oturan özgün sentez (telifsiz)
const SR = 44100, SN = TOP + 0.1, N = Math.floor(SR * SN), L = new Float64Array(N), Rr = new Float64Array(N); let seed = [...path.basename(J)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const ton = [0, 2, -2, 3][Math.floor((rnd() + 1) * 2) % 4], hz = (m) => 440 * 2 ** ((m + ton - 69) / 12), Sn = (f, t) => Math.sin(2 * Math.PI * f * t);
const ekle = (t, d, f, g = 1, pan = 0) => { const b = Math.floor(t * SR), n = Math.floor(d * SR); for (let i = 0; i < n && b + i < N; i++) { if (b + i < 0) continue; const v = f(i / SR) * g; L[b + i] += v * (1 - Math.max(0, pan)); Rr[b + i] += v * (1 + Math.min(0, pan)); } };
const mar = (t, m, g, p = 0) => ekle(t, 0.7, (x) => (Sn(hz(m), x) + 0.35 * Sn(hz(m) * 4, x) * Math.exp(-x * 22)) * Math.exp(-x * 7) * Math.min(1, x * 400), g, p);
const bas = (t, m, g) => ekle(t, 0.45, (x) => (Sn(hz(m), x) + 0.25 * Sn(hz(m) * 2, x)) * Math.exp(-x * 5) * Math.min(1, x * 200), g);
const vur = (t, g) => ekle(t, 0.25, (x) => Sn(55 + 90 * Math.exp(-x * 40), x) * Math.exp(-x * 16), g);
const tik = (t, g) => { let o = 0; ekle(t, 0.06, (x) => { const r = rnd(), v = r - o; o = r; return v * Math.exp(-x * 80); }, g, 0.2); };
const cin = (t, g = 0.12, k = 1) => ekle(t, 0.5, (x) => (Sn(2350 * k, x) + 0.6 * Sn(3520 * k, x)) * Math.exp(-x * 11), g); const pop = (t, g = 0.3) => ekle(t, 0.13, (x) => Sn(420 + 2600 * x, x) * Math.exp(-x * 26), g);
const vis = (t, g = 0.12, d = 0.4) => { let y = 0; ekle(t, d, (x) => { y += (rnd() - y) * (0.06 + 0.3 * x / d); return y * Math.sin(Math.PI * x / d) ** 2; }, g * 3); };
const bs = []; { let a = 0; for (const s of S) { bs.push(a); a += sure(s); } } const don = bs[S.findIndex((s) => s.tur === 'ekran')] ?? bs[1], son = bs.at(-1);
const AK = { h: [[57, 60, 64], [53, 57, 60]], m: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] };
for (let v = 0; v * 0.5 < SN - 0.8; v++) { const t = v * 0.5, mut = t >= don, ak = mut ? AK.m[Math.floor(v / 4) % 4] : AK.h[Math.floor(v / 4) % 2]; if (v % 2 === 0) bas(t, ak[0] - 24 + (v % 4 ? 7 : 0), 0.28);
  if (mut) { vur(t, v % 2 ? 0.14 : 0.32); tik(t + 0.25, 0.1); mar(t, ak[v % 3] + 12, 0.11, -0.3); mar(t + 0.25, ak[(v + 1) % 3] + 24, 0.07, 0.3); } else { if (v % 2 === 0) vur(t, 0.2); mar(t, ak[v % 3] + 12, 0.1, -0.2); mar(t + 0.25, ak[(v + 2) % 3] + 12, 0.06, 0.3); } }
S.forEach((s, i) => { const a = bs[i]; if (i) vis(a - 0.05); else pop(0.02, 0.3);
  if (s.tur === 'sohbet') s.mesajlar.forEach((_, k) => pop(a + 0.45 + k * 0.95, 0.32)); if (s.tur === 'liste') { s.maddeler.forEach((_, k) => pop(a + 0.55 + k * 0.6, 0.3)); if (s.toplam) cin(a + 0.6 + s.maddeler.length * 0.6, 0.15, 0.75); }
  if (s.tur === 'sayi') { for (let k = 0; k < 14; k++) tik(a + 0.15 + k * 0.085, 0.2); cin(a + 1.35, 0.17, 0.75); vur(a + 1.35, 0.4); } if (s.tur === 'ekran') s.bildirimler.forEach((_, k) => { const t = a + 0.55 + k * 1.25; cin(t, 0.13); cin(t + 0.1, 0.1, 1.25); pop(t + 0.8, 0.28); });
  if (s.tur === 'kumbara') { for (let k = 0; k < 7; k++) cin(a + 0.9 + k * 0.25, 0.09, 0.8 + k * 0.06); } if (s.tur === 'cagri') { cin(a + 0.4, 0.15, 0.75); [60, 64, 67, 72].forEach((m, k) => mar(SN - 1 + k * 0.05, m + 12, 0.15)); } });
let tepe = 0; for (let i = 0; i < N; i++) tepe = Math.max(tepe, Math.abs(L[i]), Math.abs(Rr[i])); const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { const q = Math.min(1, (N - i) / (SR * 0.6)) * 0.85 / tepe; b.writeInt16LE(Math.round(L[i] * q * 32767), 44 + i * 4); b.writeInt16LE(Math.round(Rr[i] * q * 32767), 46 + i * 4); }
const P = path.join(R, 'kalem-is', 'butce-public'); fs.mkdirSync(P, { recursive: true }); fs.writeFileSync(P + '/muzik.wav', b); fs.copyFileSync(B + '/font/Inter.ttf', P + '/Inter.ttf'); fs.copyFileSync(B + '/kaynak/ikon.png', P + '/ikon.png');
const prop = path.join(R, 'kalem-is', 'butce-props.json'); fs.writeFileSync(prop, JSON.stringify({ sahneler: S, sesler: true })); const cli = path.join(R, 'node_modules/@remotion/cli/remotion-cli.js'); const ort = [`--props=${prop}`, `--public-dir=${P}`, '--log=error'];
const calis = (...a) => execFileSync(process.execPath, [cli, ...a, ...ort], { cwd: R, stdio: 'inherit' });
if (mod === '--kareler') { fs.mkdirSync(KL, { recursive: true }); S.forEach((s, i) => calis('still', 'src/butce-reel.jsx', 'Reel', path.resolve(KL, `${i}.png`), `--frame=${Math.round((bs[i] + sure(s) * 0.82) * 30)}`, '--scale=0.5')); }
else { calis('render', 'src/butce-reel.jsx', 'Reel', path.resolve(CIK), '--crf=19', '--audio-bitrate=192k', '--concurrency=2'); calis('still', 'src/butce-reel.jsx', 'Reel', path.resolve(CIK).replace(/\.mp4$/, '-kapak.png'), `--frame=45`); console.log('✓', CIK, (fs.statSync(CIK).size / 1e6).toFixed(1), 'MB'); }
