// Eski videoların açıklamasına ElevenLabs ortaklık bağlantısını ekler (kullanıcı kararı 2026-12-08).
//   node engine/src/ortaklik-eski.js            → yalnız sayar (hiçbir şey değiştirmez)
//   node engine/src/ortaklik-eski.js yap 120    → en fazla 120 videoyu günceller (videos.update = 50 kota birimi)
// Bağlantı zaten varsa video atlanır; tekrar çalıştırmak güvenlidir. Günlük kota payı için her gün bir parti çalıştırılır.
import fs from 'node:fs';
import path from 'node:path';
import { google } from 'googleapis';
import { db } from './lib/firebase.js';
import { SECRETS_DIR } from './lib/paths.js';
import { authFor } from './pipeline/youtube.js';
import { ELEVENLABS_ORTAKLIK, ortaklikEkle } from './lib/ortaklik.js';

for (const [dosya, id, sir] of [['oauth-client.json', 'YT_CLIENT_ID', 'YT_CLIENT_SECRET'], ['tv-client.json', 'YT_TV_CLIENT_ID', 'YT_TV_CLIENT_SECRET']]) {
  const p = path.join(SECRETS_DIR, dosya);
  if (fs.existsSync(p)) { const j = JSON.parse(fs.readFileSync(p, 'utf8')); const c = j.installed ?? j.web ?? j; process.env[id] ||= c.client_id; process.env[sir] ||= c.client_secret; }
}

const [, , mod, limitArg] = process.argv;
const yap = mod === 'yap';
let kalan = Number(limitArg ?? 120);
const f = db();
const kanallar = await f.collection('channels').get();
const ozet = [];
for (const d of kanallar.docs) {
  const sec = (await f.doc(`secrets/${d.id}`).get()).data();
  if (!sec) continue;
  const ad = d.data().title ?? d.data().settings?.title ?? d.id;
  const dil = d.data().settings?.language ?? 'en';
  try {
    const yt = google.youtube({ version: 'v3', auth: authFor(sec) });
    const ch = (await yt.channels.list({ part: ['contentDetails'], id: [d.id] })).data.items?.[0];
    const liste = ch?.contentDetails?.relatedPlaylists?.uploads;
    if (!liste) continue;
    const idler = []; let sayfa;
    do {
      const r = await yt.playlistItems.list({ part: ['contentDetails'], playlistId: liste, maxResults: 50, pageToken: sayfa });
      idler.push(...r.data.items.map((x) => x.contentDetails.videoId)); sayfa = r.data.nextPageToken;
    } while (sayfa);
    let eksik = 0, guncel = 0, hata = 0;
    for (let i = 0; i < idler.length; i += 50) {
      const v = (await yt.videos.list({ part: ['snippet'], id: idler.slice(i, i + 50) })).data.items ?? [];
      for (const x of v) {
        const s = x.snippet;
        if ((s.description ?? '').includes(ELEVENLABS_ORTAKLIK)) continue;
        eksik++;
        if (!yap || kalan <= 0) continue;
        const yeni = ortaklikEkle(s.description, s.defaultLanguage ?? dil).slice(0, 5000);
        try {
          await yt.videos.update({ part: ['snippet'], requestBody: { id: x.id, snippet: { title: s.title, description: yeni, categoryId: s.categoryId, tags: s.tags, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage } } });
          guncel++; kalan--;
        } catch (e) { hata++; console.warn(`  ${x.id}: ${String(e.message).slice(0, 120)}`); if (/quota/i.test(e.message)) kalan = 0; }
      }
    }
    ozet.push({ ad, video: idler.length, eksik, guncel, hata });
    console.log(`${ad}: ${idler.length} video, bağlantısız ${eksik}${yap ? `, güncellendi ${guncel}, hata ${hata}` : ''}`);
  } catch (e) { console.warn(`${ad}: ${String(e.message).slice(0, 150)}`); }
}
const top = ozet.reduce((a, x) => ({ eksik: a.eksik + x.eksik, guncel: a.guncel + x.guncel }), { eksik: 0, guncel: 0 });
console.log(`TOPLAM bağlantısız ${top.eksik}${yap ? `, bu çalıştırmada güncellenen ${top.guncel}, kalan ~${top.eksik - top.guncel}` : ''}`);
process.exit(0);
