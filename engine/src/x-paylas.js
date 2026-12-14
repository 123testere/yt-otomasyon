// BizimBütçe slaytlarını X'e (Twitter) kendi ücretsiz geliştirici anahtarlarımızla gönderir.
// Kullanım: node engine/src/x-paylas.js <x.json> [--kuru]
//   x.json: {"tarih":"2026-12-16","metin":"...","gorseller":["slayt/bizimbutce/cikti/<ad>/01.jpg", ...]}
// Ortam: X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET (GitHub Secrets)
import fs from 'fs';
import crypto from 'crypto';

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function yetki(method, url) {
  const k = process.env;
  const o = {
    oauth_consumer_key: k.X_API_KEY,
    oauth_nonce: crypto.randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: k.X_ACCESS_TOKEN,
    oauth_version: '1.0',
  };
  const u = new URL(url);
  const p = { ...o };
  u.searchParams.forEach((v, key) => (p[key] = v));
  const norm = Object.keys(p).sort().map((key) => `${enc(key)}=${enc(p[key])}`).join('&');
  const taban = [method, enc(u.origin + u.pathname), enc(norm)].join('&');
  const anahtar = `${enc(k.X_API_SECRET)}&${enc(k.X_ACCESS_SECRET)}`;
  o.oauth_signature = crypto.createHmac('sha1', anahtar).update(taban).digest('base64');
  return 'OAuth ' + Object.keys(o).map((key) => `${enc(key)}="${enc(o[key])}"`).join(', ');
}

async function gorselYukle(yol) {
  const url = 'https://api.x.com/2/media/upload';
  const form = new FormData();
  form.append('media', new Blob([fs.readFileSync(yol)], { type: 'image/jpeg' }), 'slayt.jpg');
  form.append('media_category', 'tweet_image');
  const r = await fetch(url, { method: 'POST', headers: { Authorization: yetki('POST', url) }, body: form });
  const j = await r.json().catch(() => ({}));
  const id = j?.data?.id || j?.media_id_string;
  if (!r.ok || !id) throw new Error(`Görsel yüklenemedi (${r.status}): ${JSON.stringify(j)}`);
  return id;
}

async function gonder(metin, ids) {
  const url = 'https://api.x.com/2/tweets';
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: yetki('POST', url), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: metin, ...(ids.length ? { media: { media_ids: ids } } : {}) }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Gönderi reddedildi (${r.status}): ${JSON.stringify(j)}`);
  return j.data.id;
}

(async () => {
  const [dosya, bayrak] = process.argv.slice(2);
  const g = JSON.parse(fs.readFileSync(dosya, 'utf8'));
  const gorseller = (g.gorseller || []).slice(0, 4);
  if ([...g.metin].length > 280) throw new Error('Metin 280 karakteri geçiyor');
  if (bayrak === '--kuru') return console.log('KURU:', g.metin, gorseller);
  for (const v of ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_SECRET'])
    if (!process.env[v]) throw new Error(`${v} eksik`);
  const ids = [];
  for (const y of gorseller) ids.push(await gorselYukle(y));
  const id = await gonder(g.metin, ids);
  console.log(`X gönderisi: https://x.com/i/web/status/${id}`);
})().catch((e) => { console.error(e.message); process.exit(1); });
