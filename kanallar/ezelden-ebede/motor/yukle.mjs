// Ezelden Ebede yükleyici (GitHub Actions ve yerel). Kullanım:
//   node yukle.mjs <proje> <job.json>          → kuru çalıştırma (v4 + bölüm denetimi, açıklama çıktısı)
//   node yukle.mjs <proje> <job.json> yukle    → ses -14 LUFS + yükleme + SRT + (uzunda) kapaklar
// Gizli anahtarlar Actions'ta ortam değişkeninden, bilgisayarda secrets/ klasöründen okunur.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const K = process.env.DEPO || path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../../..');
const [, , P, JP, mod] = process.argv;
const oku = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
if (!process.env.YT_CLIENT_ID) {
  const c = ((x) => x.installed ?? x.web)(oku(K + '/secrets/oauth-client.json')); process.env.YT_CLIENT_ID = c.client_id; process.env.YT_CLIENT_SECRET = c.client_secret;
  const t = ((x) => x.installed ?? x.web ?? x)(oku(K + '/secrets/tv-client.json')); process.env.YT_TV_CLIENT_ID = t.client_id; process.env.YT_TV_CLIENT_SECRET = t.client_secret;
}
const im = (p) => import(pathToFileURL(K + '/engine/src/' + p).href);
const { db } = await im('lib/firebase.js'); const { resolveSettings } = await im('lib/options.js'); const { upload } = await im('pipeline/youtube.js');
const { uploadExtras } = await im('pipeline/extras.js'); const { sesSeviyesi } = await im('pipeline/ses-seviye.js');
const { kapaklariYayinla, studioGorevleri } = await im('lib/studio.js'); const { notify } = await im('lib/notify.js');
const { v4Hatalari, bolumZamanHatalari } = await im('lib/master-v4.js');

const J = oku(JP); const ID = J.channelId; const f = db();
const L = oku(P + '/public/data/lines.json'), W = oku(P + '/public/data/words.json'), S = oku(P + '/public/script.json');
const uzun = J.type === 'long';
const tz = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const bol = S.lines.map((l, i) => (l.bolum ? [i, l.bolum] : null)).filter(Boolean);
const z = bol.map(([i]) => (i === 0 ? 0 : L.lines[i].start - 0.2));
const bolumMetni = bol.map(([, ad], k) => tz(z[k]) + ' ' + ad).join('\n');
const { kapaklar, ...job } = J;
job.description = String(J.description).replace('{{BOLUMLER}}', uzun ? bolumMetni : '').replace(/\n{3,}/g, '\n\n');
job.hazirVideo = true; job.format = 'hazir';
const trSaat = new Date(new Date(job.publishAt).getTime() + 3 * 3600e3).toISOString();
const yayinSaati = `${trSaat.slice(8, 10)}.${trSaat.slice(5, 7)}.${trSaat.slice(0, 4)} ${trSaat.slice(11, 16)}`;

const h = [...v4Hatalari(job), ...(uzun ? bolumZamanHatalari(z, L.duration) : [])];
if (h.length) { console.log('HATA', h); process.exit(1); }
const vid = P + '/out/final.mp4';
if (mod === 'yukle' || mod === 'ses') { const s = await sesSeviyesi(P + '/out/ders.mp4', vid); console.log('ses', s.lufs, s.tepe, s.hata); if (s.hata) process.exit(1); if (mod === 'ses') process.exit(0); }
const srtz = (x) => new Date(Math.round(x * 1000)).toISOString().slice(11, 23).replace('.', ',');
const cues = []; for (const l of L.lines) { let cur = []; for (const w of W.filter((w) => w.line === l.i)) { if (cur.length && cur.map((x) => x.w).join(' ').length + w.w.length > 41) { cues.push(cur); cur = []; } cur.push(w); } cues.push(cur); }
const srt = cues.filter((q) => q.length).map((q, i) => `${i + 1}\n${srtz(q[0].s)} --> ${srtz(q.at(-1).e)}\n${q.map((x) => x.w).join(' ')}\n`).join('\n');
const settings = resolveSettings((await f.doc('channels/' + ID).get()).data().settings); const secret = (await f.doc('secrets/' + ID).get()).data();
if (mod !== 'yukle') { console.log(job.title, '|', yayinSaati, '|', L.duration, 'sn\n' + job.description); console.log('privacy', settings.privacy, 'secret', Boolean(secret)); process.exit(0); }
const vr = f.doc('videos/' + job.id); if ((await vr.get()).data()?.youtubeId) { console.log('zaten yüklenmiş'); process.exit(0); }
await vr.set({ channelId: ID, title: job.title, type: job.type, topic: job.topic, publishAt: new Date(job.publishAt), status: 'uploading', createdAt: new Date(), updatedAt: new Date(), elle: true });
const yt = await upload({ secret, job, settings, videoPath: vid, thumbnailPath: uzun && fs.existsSync(P + '/out/kapak-A.jpg') ? P + '/out/kapak-A.jpg' : undefined, credits: [] });
await vr.update({ status: 'uploaded', youtubeId: yt.videoId, url: yt.url, scheduled: yt.scheduled, warning: yt.thumbnailWarning ?? null, updatedAt: new Date() });
fs.writeFileSync(K + `/done/${job.id}.json`, JSON.stringify({ ...job, kapaklar, youtubeId: yt.videoId, url: yt.url }, null, 2));
console.log(JSON.stringify(yt));
try { const e = await uploadExtras({ secret, job, settings, videoId: yt.videoId, srt, hashtags: '' }); console.log(JSON.stringify(e)); } catch (e) { console.log('ekstra', e.message); }
if (uzun) {
  try { const k = await kapaklariYayinla(job.id, ['A', 'B', 'C'].map((x) => P + `/out/kapak-${x}.jpg`)); const g = studioGorevleri({ job, url: yt.url, kapaklar: k, yayinSaati }); await vr.update({ studio: { gorevler: g, kapaklar: k, basliklar: job.basliklar, tamam: false } }); await notify({ level: 'warn', title: 'Studio işi: ' + job.title, body: g.join('\n'), channelId: ID, videoId: job.id }); } catch (e) { console.log('studio', e.message); }
} else {
  await notify({ level: 'info', title: 'Ezelden Ebede Short yüklendi', body: `${job.title}\n${yt.url}\n${yayinSaati}`, channelId: ID, videoId: job.id }).catch(() => {});
}
process.exit(0);
