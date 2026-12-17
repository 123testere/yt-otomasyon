// 2.5D formatı (Lamba Altında, kullanıcı kararı 2026-12-15): üstte 2.5D çizgi film dünyası (three.js, gizli tarayıcı),
// altta Nur Bey'in gece köşesi (nurbey.js). Senaryo dünyayı `dunya` koduyla, her sahnenin kamerasını `kamera` koduyla yazar
// (routine/bolumler/cizim25d.md). Motor: engine/cartoon25d (Sen Yapardın 2.5D paketi).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { narrate } from './tts.js';
import { pickMusic } from './render.js';
import { alignWords } from './subtitles.js';
import { anlatimBilgisi } from './build-cizim.js';
import { run } from '../lib/util.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '../../cartoon25d');
const NURBEY = path.resolve(HERE, '../../../remotion/src/nurbey.js');
const FPS = 30;

// Altyazı: 1-3 kelime, en çok 20 karakter; bir sonraki gruba kadar ekranda kalır.
export function altyazilar(words, sure) {
  const gr = [];
  let cur = [];
  for (const w of words) {
    const yeni = [...cur, w];
    if (cur.length && (cur.length >= 3 || yeni.map((x) => x.text).join(' ').length > 20 || /[.!?…]$/.test(cur.at(-1).text))) { gr.push(cur); cur = [w]; } else cur = yeni;
  }
  if (cur.length) gr.push(cur);
  return gr.map((g, i) => [g[0].t, i + 1 < gr.length ? gr[i + 1][0].t : Math.min(sure, g.at(-1).t + g.at(-1).d + 0.6), g.map((x) => x.text).join(' ')]);
}

async function agizEgrisi(wav, sure) {
  const raw = path.join(path.dirname(wav), 'agiz.f32');
  await run('ffmpeg', ['-y', '-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '1', '-ar', '24000', raw]);
  const b = fs.readFileSync(raw), a = new Float32Array(b.buffer, b.byteOffset, Math.floor(b.length / 4));
  const hop = 24000 / FPS, n = Math.ceil(sure * FPS), r = [];
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = i * hop; j < Math.min(a.length, (i + 1) * hop); j++) { s += a[j] * a[j]; c++; } r.push(c ? Math.sqrt(s / c) : 0); }
  const sirali = r.filter((x) => x > 1e-4).sort((x, y) => x - y), p95 = sirali[Math.floor(sirali.length * 0.95)] || 1;
  return r.map((x, i) => { const v = (k) => Math.min(1, (r[k] ?? 0) / p95); return Math.round((0.25 * v(i - 1) + 0.5 * v(i) + 0.25 * v(i + 1)) * 1000) / 1000; });
}

// Senaryonun kodunu motorun sahne dosyasına yerleştirir.
export function sahneDosyasi(job) {
  const kameralar = job.scenes.map((s, i) => {
    const kod = /^@\d+$/.test(String(s.kamera ?? '').trim()) ? null : s.kamera;
    return kod ? `(t, k, u, w) => {\n${kod}\n}` : `null /* ${String(s.kamera ?? '').trim() || '@0'} */`;
  });
  const tekrar = job.scenes.map((s) => { const m = String(s.kamera ?? '').trim().match(/^@(\d+)$/); return m ? Number(m[1]) : null; });
  return `// ${job.id} — otomatik üretildi (engine/src/pipeline/build-25d.js)
import {makeLook} from '/cartoon/look.js';
import '/scene/nurbey.js';
const VERI = await (await fetch('/scene/veri.json')).json();
const L = makeLook(Object.assign({bg: '#f0d9b0', fog: '#efd6ab', fogDensity: 0.018, exposure: 0.95, bloom: [0.3, 0.45, 0.95], seed: 7}, VERI.gorunum || {}));
const {THREE, scene, camera, rnd, tex, line, brush, shade, paint, add, box, INK, mix, smooth, ease, at} = L;
const lp = (a, b, k) => a + (b - a) * k;
const duz = (renk, o = {}) => paint({color: renk, ...o});
// tabela/pano dokusu: satırlar [[yazı, boy, renk?], ...]
const yaz = (w, h, bg, satirlar, {fg = '#fff3d6', cerceve = true} = {}) => tex(w, h, (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H); brush(g, W, H, shade(bg, 0.08), 30, 60, 0.3);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  satirlar.forEach(([s, boy, renk], i) => { g.fillStyle = renk || fg; g.font = \`900 \${boy}px "Arial Black", "DejaVu Sans", sans-serif\`; g.fillText(s, W / 2, H * (i + 0.5) / satirlar.length); });
  if (cerceve) { line(g, 8, 8, W - 8, 8, 12); line(g, W - 8, 8, W - 8, H - 8, 12); line(g, W - 8, H - 8, 8, H - 8, 12); line(g, 8, H - 8, 8, 8, 12); }
});
let dunyaHareket = null;   // dünya kodu sürekli hareket için dunyaHareket = (t) => {...} atayabilir

// ===== DÜNYA (senaryodan) =====
${job.dunya}
// ===== /DÜNYA =====

if (!scene.children.some((o) => o.isLight)) { scene.add(new THREE.HemisphereLight('#fff3df', '#8a7a64', 1.05)); const g = new THREE.DirectionalLight('#ffe2b5', 1.4); g.position.set(20, 30, 20); scene.add(g); }
const KAMERA = [
${kameralar.join(',\n')}
];
const TEKRAR = ${JSON.stringify(tekrar)};
const kelimeSaati = (i) => (kelime) => { const s = VERI.sahneler[i], q = String(kelime).toLocaleLowerCase('tr');
  const x = s.kelimeler.find((w) => w.text.toLocaleLowerCase('tr').replace(/[^\\p{L}\\p{N}]/gu, '').startsWith(q.replace(/[^\\p{L}\\p{N}]/gu, ''))); return x ? x.t - s.t0 : 0; };
L.play({
  seconds: VERI.sure, fps: ${FPS}, fade: 0.18, captions: VERI.altyazi,
  shots: VERI.sahneler.map((s, i) => ({
    from: s.t0, to: s.t1, zoom: s.zoom ? {...s.zoom, punches: (s.zoom.punches || []).map(([a, b, c]) => [s.t0 + a, b, c])} : {start: 1.05, punches: [[s.t0, 0.18, 0.35]]},
    camera(t, k) { const j = TEKRAR[i] ?? i; (KAMERA[j] || KAMERA[0])(t, k, t - s.t0, kelimeSaati(i)); },
  })),
  world(t) { if (dunyaHareket) dunyaHareket(t); },
});

// ===== Nur Bey köşesi: altta, nurbey.js ile (3B dünyaya girmez) =====
const UST = 1300, KIRP = 90, kare = document.createElement('canvas'); kare.width = 1080; kare.height = 1920; const kc = kare.getContext('2d');
const satirla = (s, gen) => { const out = []; let c = ''; for (const w of s.split(' ')) { const d = (c + ' ' + w).trim(); if (kc.measureText(d).width > gen && c) { out.push(c); c = w; } else c = d; } if (c) out.push(c); return out; };
function kose(t) {
  kc.drawImage(window.FRAME, 0, KIRP, 1080, UST, 0, 0, 1080, UST);
  const g = kc.createLinearGradient(0, UST, 0, 1920); g.addColorStop(0, '#2a2630'); g.addColorStop(1, '#16141b'); kc.fillStyle = g; kc.fillRect(0, UST, 1080, 620);
  const isik = kc.createRadialGradient(230, 1600, 20, 230, 1700, 520); isik.addColorStop(0, 'rgba(232,163,61,.35)'); isik.addColorStop(1, 'rgba(232,163,61,0)'); kc.fillStyle = isik; kc.fillRect(0, UST, 1080, 620);
  kc.fillStyle = '#E8A33D'; kc.fillRect(0, UST, 1080, 6);
  kc.fillStyle = '#3a2b20'; kc.fillRect(0, 1830, 1080, 90); kc.fillStyle = '#4a3828'; kc.fillRect(0, 1830, 1080, 8);
  const i = Math.max(0, VERI.sahneler.findIndex((s) => t < s.t1)), s = VERI.sahneler[i < 0 ? VERI.sahneler.length - 1 : i];
  const ag = VERI.agiz[Math.min(VERI.agiz.length - 1, Math.round(t * ${FPS}))] || 0;
  drawNurBey(kc, {x: 250, y: 1840, s: 0.92, t, ifade: s.ifade || 'anlatiyor', poz: s.poz || 'dik', konusuyor: ag > 0.06, agiz: ag, isik: 0.95, koni: true});
  kc.textAlign = 'center';
  if (VERI.kapanis && t >= VERI.kapanis.t) {
    const a = Math.min(1, (t - VERI.kapanis.t) / 0.4); kc.globalAlpha = a;
    kc.fillStyle = '#F3EAD7'; kc.font = '700 44px Georgia, serif'; satirla(VERI.kapanis.soru, 560).slice(0, 3).forEach((r, j) => kc.fillText(r, 730, 1420 + j * 56));
    kc.fillStyle = '#E8A33D'; kc.font = 'italic 600 38px Georgia, serif'; kc.fillText(VERI.kapanis.alt || 'Yorumlara yaz', 730, 1610); kc.globalAlpha = 1;
  } else {
    kc.fillStyle = '#E8A33D'; kc.font = 'italic 600 40px Georgia, serif'; kc.fillText(VERI.rozet || 'Lamba Altında', 730, 1430);
    kc.fillStyle = 'rgba(243,234,215,.75)'; kc.font = 'italic 500 34px Georgia, serif'; kc.fillText('Lamba Altında · Nur Bey', 730, 1485);
  }
  window.FRAME = kare;
}
const _rf = window.renderFrame, asil = window.FRAME;
window.renderFrame = async (f = 0) => { window.FRAME = asil; await _rf(f); kose(f / ${FPS}); };
`;
}

export async function build25d(job, settings, { workDir }) {
  const dir = path.join(workDir, job.id);
  fs.mkdirSync(dir, { recursive: true });
  console.log('  seslendirme…');
  const narrated = await narrate(job, settings, dir);
  const sure = narrated.total + 0.3;
  const kelimeler = narrated.scenes.map((s, i) => alignWords(job.scenes[i].narration, s.words).map(({ t, d, text }) => ({ t, d, text })));
  const sahneler = job.scenes.map((s, i) => ({
    t0: narrated.scenes[i].start, t1: i + 1 < job.scenes.length ? narrated.scenes[i + 1].start : sure,
    ifade: s.ifade ?? null, poz: s.poz ?? null, zoom: s.zoom ?? null, kelimeler: kelimeler[i],
  }));
  // Kapanış sorusu: soru işaretli son sahnenin başında köşede görünür
  const soruSahne = job.scenes.map((s, i) => (/\?/.test(s.narration) ? i : -1)).filter((i) => i >= 0).pop();
  const veri = {
    sure, sahneler, altyazi: altyazilar(kelimeler.flat(), sure), agiz: await agizEgrisi(narrated.narration, sure),
    rozet: job.rozet ?? null, gorunum: job.gorunum ?? null,
    kapanis: job.kapanis?.soru && soruSahne !== undefined ? { ...job.kapanis, t: sahneler[soruSahne].t0 } : null,
  };
  fs.writeFileSync(path.join(dir, 'veri.json'), JSON.stringify(veri));
  fs.writeFileSync(path.join(dir, 'sahne.js'), sahneDosyasi(job));
  fs.copyFileSync(NURBEY, path.join(dir, 'nurbey.js'));

  console.log('  2.5D çizim…');
  const sessiz = path.join(dir, 'sessiz.mp4');
  await run('node', [path.join(KIT, 'cartoon', 'make.mjs'), path.join(dir, 'sahne.js'), sessiz], {});

  // Ses: anlatım + müzik yatağı (konuşma altında kısılır, kural: müziksiz video yok)
  const music = await pickMusic(settings.music, dir);
  const videoPath = path.join(dir, 'video.mp4');
  const vol = Number(settings.musicVolume) > 0 ? Number(settings.musicVolume) : 0.3;
  const args = ['-y', '-v', 'error', '-i', sessiz, '-i', narrated.narration];
  if (music?.file) {
    args.push('-stream_loop', '-1', '-i', music.file, '-filter_complex',
      `[2:a]volume=${vol}[m];[m][1:a]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[d];[1:a][d]amix=inputs=2:duration=first:normalize=0,afade=t=out:st=${Math.max(0, sure - 0.8)}:d=0.8[a]`,
      '-map', '0:v', '-map', '[a]');
  } else args.push('-map', '0:v', '-map', '1:a');
  args.push('-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', String(sure), '-movflags', '+faststart', videoPath);
  await run('ffmpeg', args);
  return { videoPath, thumbnailPath: null, duration: sure, credits: [music?.credit].filter(Boolean), ...anlatimBilgisi(job, narrated) };
}
