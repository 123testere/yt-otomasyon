// YouTube denetçisi: bütün kanalların son 30 günlük videolarını ölçer, routine/DENETCI.md Bölüm B eşiklerine göre işaretler.
// Çıktı: denetim/<tarih>.json (git dışı) + Firestore denetim/<tarih>.olcum. Öneriler bu veriye bakan Claude görevi tarafından yazılır.
// Kullanım (yerelde): node engine/src/denetci.js
import fs from 'node:fs';
import path from 'node:path';
import { google } from 'googleapis';
import { db } from './lib/firebase.js';
import { ROOT, SECRETS_DIR } from './lib/paths.js';
import { authFor } from './pipeline/youtube.js';

for (const [dosya, id, sir] of [['oauth-client.json', 'YT_CLIENT_ID', 'YT_CLIENT_SECRET'], ['tv-client.json', 'YT_TV_CLIENT_ID', 'YT_TV_CLIENT_SECRET']]) {
  const p = path.join(SECRETS_DIR, dosya);
  if (fs.existsSync(p)) { const c = (JSON.parse(fs.readFileSync(p, 'utf8'))).installed; process.env[id] ||= c.client_id; process.env[sir] ||= c.client_secret; }
}

const ESIK = { kalma: 55, shortsMin: 300, begeni1000: 15, tik: 3, tutma: 30, uzunSureSn: 90, uzunMin: 100, benzerlik: 0.45, abone1000: 1 };
const GUN = 864e5;
const sn = (d) => { const m = String(d).match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) ?? []; return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0); };
const medyan = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const kelimeler = (t) => new Set(String(t).toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 2));
const benzer = (a, b) => { const A = kelimeler(a), B = kelimeler(b); const k = [...A].filter((x) => B.has(x)).length; return A.size + B.size ? k / (A.size + B.size - k) : 0; };
// Kalıp benzerliği: kelime + "N/30", "…mu arıyorsun?" gibi yapı izleri
const kalip = (t) => String(t).replace(/\d+/g, '#').replace(/\s+/g, ' ').trim();

async function kanalOlc(f, chId, ad, settings) {
  const auth = authFor((await f.doc(`secrets/${chId}`).get()).data());
  const yt = google.youtube({ version: 'v3', auth });
  const ya = google.youtubeAnalytics({ version: 'v2', auth });
  const q = async (p) => { try { const { data } = await ya.reports.query({ ids: 'channel==MINE', ...p }); return data.rows ?? []; } catch (e) { return { hata: e.message.slice(0, 120) }; } };
  const ch = (await yt.channels.list({ part: ['statistics', 'contentDetails'], id: [chId] })).data.items?.[0];
  if (!ch) return null;
  const ids = (await yt.playlistItems.list({ part: ['contentDetails'], playlistId: ch.contentDetails.relatedPlaylists.uploads, maxResults: 50 })).data.items.map((i) => i.contentDetails.videoId);
  const vids = ids.length ? (await yt.videos.list({ part: ['snippet', 'statistics', 'contentDetails', 'status'], id: ids })).data.items : [];
  const bit = new Date().toISOString().slice(0, 10), bas = new Date(Date.now() - 35 * GUN).toISOString().slice(0, 10);
  const olc = await q({ startDate: '2025-01-01', endDate: bit, metrics: 'views,engagedViews,averageViewDuration,averageViewPercentage,likes,comments,subscribersGained', dimensions: 'video', sort: '-views', maxResults: 200 });
  const vo = Object.fromEntries((Array.isArray(olc) ? olc : []).map((r) => [r[0], r]));
  const gunluk = await q({ startDate: bas, endDate: bit, metrics: 'views,subscribersGained,subscribersLost', dimensions: 'day', sort: 'day' });
  const perf = Object.fromEntries((await f.collection('perf').where('channelId', '==', chId).get()).docs.map((d) => [d.data().youtubeId, d.data()]));

  const videolar = [];
  for (const v of vids) {
    if (v.status.privacyStatus !== 'public') continue;
    const yas = (Date.now() - Date.parse(v.snippet.publishedAt)) / GUN;
    if (yas > 30) continue;
    const sure = sn(v.contentDetails.duration), short = sure <= 180;
    const r = vo[v.id]; const izl = +v.statistics.viewCount || 0, beg = +v.statistics.likeCount || 0;
    const x = { id: v.id, baslik: v.snippet.title, yayin: v.snippet.publishedAt.slice(0, 16), tip: short ? 'short' : 'uzun', sure, izlenme: izl, begeni: beg, yorum: +v.statistics.commentCount || 0,
      kalma: r && r[1] ? Math.round(100 * r[2] / r[1]) : null, ortSure: r?.[3] ?? null, izlemeYuzde: r ? Math.round(r[4]) : null, abone: r?.[7] ?? null,
      tik: perf[v.id]?.tiklanma7 ?? null, gosterim: perf[v.id]?.gosterim7 ?? null, isaret: [] };
    if (short && yas >= 2) {
      if (x.kalma != null && x.kalma < ESIK.kalma) x.isaret.push(`B1 kalma %${x.kalma}`);
      if (izl < ESIK.shortsMin) x.isaret.push(`B2 izlenme ${izl}`);
      if (izl >= 200 && 1000 * beg / izl < ESIK.begeni1000) x.isaret.push(`B3 beğeni/1000 ${(1000 * beg / izl).toFixed(1)}`);
    }
    if (!short && yas >= 7) {
      if (x.tik != null && x.tik < ESIK.tik) x.isaret.push(`B4 tıklanma %${x.tik}`);
      if ((x.izlemeYuzde != null && x.izlemeYuzde < ESIK.tutma) || (x.ortSure != null && x.ortSure < ESIK.uzunSureSn)) x.isaret.push(`B5 tutma %${x.izlemeYuzde} / ${x.ortSure} sn`);
      if (izl < ESIK.uzunMin) x.isaret.push(`B6 izlenme ${izl}`);
    }
    videolar.push(x);
  }
  videolar.sort((a, b) => (a.yayin < b.yayin ? 1 : -1));

  const kanal = { id: chId, ad, abone: +ch.statistics.subscriberCount || 0, enabled: !!settings?.enabled, cocuk: !!settings?.madeForKids || ['masal'].includes(settings?.contentFormat), isaret: [] };
  const sh = videolar.filter((v) => v.tip === 'short' && (Date.now() - Date.parse(v.yayin)) / GUN >= 2);
  const uz = videolar.filter((v) => v.tip === 'uzun');
  kanal.shortsSayi = videolar.filter((v) => v.tip === 'short').length; kanal.uzunSayi = uz.length;
  kanal.shortsMedyan = medyan(sh.map((v) => v.izlenme)); kanal.uzunMedyan = medyan(uz.map((v) => v.izlenme));
  kanal.kalmaMedyan = medyan(sh.map((v) => v.kalma).filter((k) => k != null));
  const g = Array.isArray(gunluk) ? gunluk : [];
  const son7 = g.slice(-7).reduce((s, r) => s + r[1], 0), once = g.slice(-28, -7).reduce((s, r) => s + r[1], 0) / 3;
  kanal.izlenme7 = son7; kanal.izlenmeHaftaOrt = Math.round(once);
  kanal.netAbone30 = g.slice(-30).reduce((s, r) => s + r[2] - r[3], 0);
  const shortsIzl30 = sh.reduce((s, v) => s + v.izlenme, 0);
  kanal.abone1000 = shortsIzl30 ? +(1000 * kanal.netAbone30 / shortsIzl30).toFixed(2) : null;
  // B7: şablon tekrarı
  const son10 = videolar.slice(0, 10).map((v) => v.baslik);
  let top = 0, n = 0; for (let i = 0; i < son10.length; i++) for (let j = i + 1; j < son10.length; j++) { top += Math.max(benzer(son10[i], son10[j]), benzer(kalip(son10[i]), kalip(son10[j]))); n++; }
  kanal.baslikBenzerlik = n ? +(top / n).toFixed(2) : 0;
  const numarali = son10.filter((t) => /\b\d+\s*\/\s*\d+\b/.test(t)).length;
  if (kanal.baslikBenzerlik >= ESIK.benzerlik || numarali >= 4) kanal.isaret.push(`B7 şablon tekrarı (benzerlik ${kanal.baslikBenzerlik}, numaralı ${numarali}/10) → A1 inauthentic content riski`);
  if (once > 50 && son7 < once / 2) kanal.isaret.push(`B8 düşüş: son 7 gün ${son7}, önceki haftalık ort ${Math.round(once)}`);
  if (kanal.abone1000 != null && shortsIzl30 > 2000 && kanal.abone1000 < ESIK.abone1000) kanal.isaret.push(`B9 dönüşüm: 1.000 Shorts izlenmesi başına ${kanal.abone1000} abone`);
  const b1 = sh.filter((v) => v.isaret.some((i) => i.startsWith('B1'))).length;
  if (sh.length >= 5 && b1 / sh.length >= 0.6) kanal.isaret.push(`B1 Shorts'ların %${Math.round(100 * b1 / sh.length)}'inde kalma < %${ESIK.kalma}: açılış zayıf`);
  const enIyi = [...videolar].sort((a, b) => b.izlenme - a.izlenme)[0];
  const ref = kanal.shortsMedyan || kanal.uzunMedyan || 0;
  if (enIyi && ref && enIyi.izlenme > 3 * ref && enIyi.izlenme > 500) kanal.isaret.push(`BÜYÜT adayı: "${enIyi.baslik}" ${enIyi.izlenme} izlenme (medyanın ${Math.round(enIyi.izlenme / ref)} katı)`);
  const enEski = Math.max(...videolar.map((v) => (Date.now() - Date.parse(v.yayin)) / GUN));
  kanal.gunlukVeri = Math.round(enEski);
  const durdur = enEski >= 25 && (kanal.shortsMedyan ?? 0) < 200 && kanal.netAbone30 < 20 && !uz.some((v) => v.izlenme > 500) && videolar.length >= 5;
  if (durdur) kanal.isaret.push('C DURDUR adayı: Shorts medyanı < 200, net abone < 20, 500+ uzun video yok');
  else if (enEski < 25) kanal.isaret.push(`YENİ: ${Math.round(enEski)} günlük veri; kanal kararı için en az 25 gün beklenir`);
  return { kanal, videolar };
}

const f = db();
const tarih = new Date().toISOString().slice(0, 10);
const kanallar = (await f.collection('channels').get()).docs.filter((d) => !d.id.startsWith('TEST'));
const sonuc = { tarih, esik: ESIK, kanallar: [] };
for (const d of kanallar) {
  const v = d.data();
  try {
    const r = await kanalOlc(f, d.id, v.title ?? v.settings?.title ?? d.id, v.settings);
    if (r && r.videolar.length) sonuc.kanallar.push(r);
    console.log(`${r?.kanal.ad ?? d.id}: ${r?.videolar.length ?? 0} video, ${r?.kanal.isaret.length ?? 0} kanal işareti`);
  } catch (e) { console.warn(`${d.id}: ${e.message.slice(0, 120)}`); }
}
const dir = path.join(ROOT, 'denetim'); fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, `${tarih}.json`);
fs.writeFileSync(out, JSON.stringify(sonuc, null, 1));
// Firestore'a özet (video listesi kısaltılmış)
await f.doc(`denetim/${tarih}`).set({ tarih, olcum: sonuc.kanallar.map(({ kanal, videolar }) => ({ ...kanal, videolar: videolar.slice(0, 15).map(({ id, baslik, tip, izlenme, kalma, isaret }) => ({ id, baslik, tip, izlenme, kalma, isaret })) })), guncellendi: new Date() }, { merge: true });
console.log(`\nrapor: ${out}`);
for (const { kanal } of sonuc.kanallar) console.log(`- ${kanal.ad}: ${kanal.isaret.join(' | ') || 'işaret yok'}`);
process.exit(0);
