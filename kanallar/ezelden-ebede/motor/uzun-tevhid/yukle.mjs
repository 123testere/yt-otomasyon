import fs from 'fs';
const K = 'C:/Users/DeliKurt/Desktop/otomasyon ile videolar yayınlama'; const P = 'C:/Users/DeliKurt/frameforge-projects/ezelden-uzun';
process.chdir(K + '/engine');
const c = ((x) => x.installed ?? x.web)(JSON.parse(fs.readFileSync(K + '/secrets/oauth-client.json'))); process.env.YT_CLIENT_ID = c.client_id; process.env.YT_CLIENT_SECRET = c.client_secret;
const t = ((x) => x.installed ?? x.web ?? x)(JSON.parse(fs.readFileSync(K + '/secrets/tv-client.json'))); process.env.YT_TV_CLIENT_ID = t.client_id; process.env.YT_TV_CLIENT_SECRET = t.client_secret;
const im = (p) => import('file:///' + (K + '/engine/src/' + p).replace(/ /g, '%20').replace(/ı/g, '%C4%B1'));
const { db } = await im('lib/firebase.js'); const { resolveSettings } = await im('lib/options.js'); const { upload } = await im('pipeline/youtube.js'); const { uploadExtras } = await im('pipeline/extras.js'); const { sesSeviyesi } = await im('pipeline/ses-seviye.js'); const { kapaklariYayinla, studioGorevleri } = await im('lib/studio.js'); const { notify } = await im('lib/notify.js'); const { v4Hatalari, bolumZamanHatalari } = await im('lib/master-v4.js');
const ID = 'UCE3WDQbls3vvf8bARkd2Cxg', f = db();
const L = JSON.parse(fs.readFileSync(P + '/public/data/lines.json')), W = JSON.parse(fs.readFileSync(P + '/public/data/words.json')), S = JSON.parse(fs.readFileSync(P + '/public/script.json'));
const bol = S.lines.map((l, i) => (l.bolum ? [i, l.bolum] : null)).filter(Boolean);
const z = bol.map(([i]) => (i === 0 ? 0 : L.lines[i].start - 0.2)); const tz = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const kaynaklar = [
  { url: 'https://kuran.diyanet.gov.tr/', not: "Diyanet İşleri Başkanlığı Kur'an-ı Kerim Meali" },
  { url: 'https://sunnah.com/bukhari:3', not: "Buhârî, Bed'ü'l-vahy 3 (Hira ve ilk vahiy)" },
  { url: 'https://sunnah.com/muslim:8', not: 'Müslim, Îmân 1 (Cibril hadisi)' },
  { url: 'https://sunnah.com/bukhari:50', not: 'Buhârî, Îmân 37 (Cibril hadisi)' },
];
const ayetler = "Alak 96:1-5 · İhlâs 112:1-4 · Zâriyât 51:56 · Enbiyâ 21:25 · A'râf 7:59 · Enbiyâ 21:68-69 · Şuarâ 26:61-63 · Mâide 5:72 · Nahl 16:36 · Bakara 2:255 · İsrâ 17:23-37 · Nahl 16:90 · Lokman 31:13";
const ev = { O1: 'kendi metnimiz ve kendi çizim motorumuz', O2: 'yasak tür yok', O3: 'ayetler Diyanet meali, hadisler kaynak numarasıyla', O4: 'başlıktaki soru videoda cevaplanıyor', O5: 'klon ses', O6: 'koşullu etkileşim yok', O7: 'kendi ürettiğimiz müzik', O8: 'yüklemeden önce ölçüldü', O9: 'Türkçe SRT', O10: 'din ve felsefe nişi', O11: 'yeni video', O12: '6 etiket', U1: '3 başlık + 3 kapak', U2: '≤50 karakter', U3: '3840x2160, videodaki kareler, sağ alt boş', U4: 'ilk cümle soru', U5: 'cevap sonda', U6: '10 bölüm', U7: 'son ekran', U8: 'yazılar ≥30 px', U9: 'oynatma listesi', Y1: 'haftalık seri', Y2: 'kanalın ilk videosu', Y3: 'Salı/Cuma 18:00', Y4: 'gerekirse paket değişir' };
const job = {
  id: `2026-12-05_${ID}_long1`, channelId: ID, type: 'long', format: 'hazir', topic: "Tevhid: Allah insandan ne istiyor? (Alak, İhlâs, İsrâ 17:23-37, Cibril hadisi)",
  title: 'Allah İnsandan Ne İstiyor? Tek Bir Cümle', basliklar: ['Allah İnsandan Ne İstiyor? Tek Bir Cümle', "Kur'an'a Göre Allah'ın İnsandan İstedikleri", 'Bütün Peygamberler Aynı Şeyi Söyledi: Ne?'],
  description: `Allah insandan ne istiyor: uzun bir liste mi, yoksa tek bir cümle mi? Hira mağarasındaki ilk "Oku!" emrinden İhlâs suresine, bütün peygamberlerin ortak çağrısından Ayetü'l-Kürsî'ye, İsrâ suresindeki emirlerden Cibril hadisine kadar tevhidi adım adım anlatıyoruz. Cevap videonun sonunda.

${bol.map(([i, ad], k) => tz(z[k]) + ' ' + ad).join('\n')}

Ayetler (Diyanet İşleri Başkanlığı meali): ${ayetler}
Hadisler: Buhârî, Bed'ü'l-vahy 3 · Müslim, Îmân 1 · Buhârî, Îmân 37
Kaynaklar:
${kaynaklar.map((k) => '• ' + k.not + ': ' + k.url).join('\n')}

Videoda peygamberler, sahabe ve melekler tasvir edilmez; yalnız mekân, nesne, ışık ve hat kullanılır.
Bu video sana bir şey kattıysa beğen, abone ol ve sevdiğin birine gönder.

#tevhid #kuran #islam`,
  tags: ['tevhid', 'allah insandan ne istiyor', 'ihlas suresi', 'hira mağarası', 'isra suresi', 'cibril hadisi'],
  thumbnailText: 'TEK CÜMLE', thumbnailTextAlt: 'UZUN LİSTE Mİ?', thumbnailTextAlt2: 'HEPSİ AYNI', oynatmaListesi: 'Tevhid ve İnanç', kaynaklar,
  paket: { merak: 'Allah insandan uzun bir liste mi istiyor, tek bir cümle mi?', cevap: 'Tek bir cümle: Lâ ilâhe illallah; listedeki her madde bu cümlenin meyvesi', cevapSahne: 51, kapakAni: 'Hira mağarası, Kelime-i tevhid hattı' },
  kontrol: Object.fromEntries(Object.entries(ev).map(([k, v]) => [k, 'evet: ' + v])), hazirVideo: true, publishAt: '2026-12-05T15:00:00.000Z',
};
const h = [...v4Hatalari(job), ...bolumZamanHatalari(z, L.duration)]; if (h.length) { console.log(h); process.exit(1); }
const vid = P + '/out/final.mp4';
if (process.argv[2] === 'yukle' || process.argv[2] === 'ses') { const s = await sesSeviyesi(P + '/out/ders.mp4', vid); console.log('ses', s.lufs, s.tepe, s.hata); if (s.hata) process.exit(1); if (process.argv[2] === 'ses') process.exit(0); }
const srtz = (x) => new Date(Math.round(x * 1000)).toISOString().slice(11, 23).replace('.', ',');
const cues = []; for (const l of L.lines) { let cur = []; for (const w of W.filter((w) => w.line === l.i)) { if (cur.length && cur.map((x) => x.w).join(' ').length + w.w.length > 41) { cues.push(cur); cur = []; } cur.push(w); } cues.push(cur); }
const srt = cues.filter((q) => q.length).map((q, i) => `${i + 1}\n${srtz(q[0].s)} --> ${srtz(q.at(-1).e)}\n${q.map((x) => x.w).join(' ')}\n`).join('\n');
const settings = resolveSettings((await f.doc('channels/' + ID).get()).data().settings); const secret = (await f.doc('secrets/' + ID).get()).data();
if (process.argv[2] !== 'yukle') { console.log(job.description); console.log('privacy', settings.privacy, 'ai', settings.aiDisclosure, 'secret', Boolean(secret)); process.exit(0); }
const vr = f.doc('videos/' + job.id); if ((await vr.get()).data()?.youtubeId) { console.log('zaten'); process.exit(); }
await vr.set({ channelId: ID, title: job.title, type: 'long', topic: job.topic, publishAt: new Date(job.publishAt), status: 'uploading', createdAt: new Date(), updatedAt: new Date(), elle: true });
const yt = await upload({ secret, job, settings, videoPath: vid, thumbnailPath: P + '/out/kapak-A.jpg', credits: [] });
await vr.update({ status: 'uploaded', youtubeId: yt.videoId, url: yt.url, scheduled: yt.scheduled, warning: yt.thumbnailWarning ?? null, updatedAt: new Date() }); fs.writeFileSync(K + `/done/${job.id}.json`, JSON.stringify(job, null, 2)); console.log(yt);
try { const e = await uploadExtras({ secret, job, settings, videoId: yt.videoId, srt, hashtags: '' }); console.log(JSON.stringify(e)); } catch (e) { console.log('ekstra', e.message); }
try { const k = await kapaklariYayinla(job.id, ['A', 'B', 'C'].map((x) => P + `/out/kapak-${x}.jpg`)); const g = studioGorevleri({ job, url: yt.url, kapaklar: k, yayinSaati: '05.12.2026 18:00' }); await vr.update({ studio: { gorevler: g, kapaklar: k, basliklar: job.basliklar, tamam: false } }); await notify({ level: 'warn', title: 'Studio işi: ' + job.title, body: g.join('\n'), channelId: ID, videoId: job.id }); console.log(k.join(' ')); } catch (e) { console.log('studio', e.message); }
process.exit(0);
