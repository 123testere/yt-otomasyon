// Kapak kapısı (2026-12-18, kullanıcı onaylı): uzun videoda önce kapak üretilir; kapak bu kurallara uymazsa video üretilmez.
// Dayanak: 30 uzun videonun kapak analizi (rapor/kapaklar-uzun.html). Tek tutan kapak (%5,8) büyük bir soru + gerçek kanıt + cevapsız;
// tutmayanlar (%0-1) cevabı veren düz cümle ("ÖĞRENCİ YAPTI"), konusu tanınmayan aynı şablon ve küçük karakter.
import fs from 'node:fs';
import path from 'node:path';
import { DONE_DIR } from '../lib/paths.js';

const kelimeler = (s) => String(s ?? '').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
const benzerlik = (a, b) => {
  const A = new Set(kelimeler(a)), B = new Set(kelimeler(b));
  if (!A.size || !B.size) return 0;
  return [...A].filter((w) => B.has(w)).length / Math.min(A.size, B.size);
};

// Kanalın son uzun videolarının kapakları (yazı + arka plan/mekân)
export function oncekiKapaklar(channelId, haric, n = 8) {
  let dosyalar = [];
  try { dosyalar = fs.readdirSync(DONE_DIR).filter((f) => f.includes(channelId) && /_long\d*\.json$/.test(f) && !f.startsWith(haric)).sort().slice(-n); } catch { return []; }
  return dosyalar.map((f) => {
    try { const j = JSON.parse(fs.readFileSync(path.join(DONE_DIR, f), 'utf8')); return { id: j.id, yazi: j.thumbnailText ?? '', arka: kapakArka(j) }; } catch { return null; }
  }).filter(Boolean);
}

export function kapakArka(job) {
  // Dizi: kapak, kapak.sahne'deki sahnenin mekânında çizilir; diğer formatlarda kapak.arka yazılır
  const sc = job.scenes?.[job.kapak?.sahne ?? 0];
  if (job.format === 'dizi') return sc?.mekan ?? null;
  return job.kapak?.arka ? String(job.kapak.arka) : null;
}

// job.kapak alanı (uzun videoda zorunlu):
//   konu:  kapakta konuyu anında tanıtan görsel ("Counter-Strike bombası ve çöl haritası", "mağara ağzında uyuyan gençler")
//   kanit: rakam ya da çelişki ("27 YIL", "309 YIL", "1 KİŞİ"); kapakta küçük rozet olarak görünür
//   ifade: karakterin yüz ifadesi (karakterli kanallarda): şaşkın / korkmuş / öfkeli / meraklı ...
//   arka:  arka plan / mekân (son 3 kapaktan farklı)
export function kapakHatalari(job, { onceki } = {}) {
  if (job.type !== 'long' || ['masal', 'kesit', 'duell'].includes(job.format)) return [];
  const e = [];
  const yazi = String(job.thumbnailText ?? '').trim();
  const k = job.kapak ?? {};
  // K1 soru: cevap kapakta değil videoda
  if (!/\?$/.test(yazi)) e.push(`kapak K1: thumbnailText soru olmalı ve "?" ile bitmeli ("${yazi}"). Cevabı veren düz cümle tıklatmıyor ("ÖĞRENCİ YAPTI" %0,17); "BUNU KİM YAPTI?" gibi merak bırak`);
  // K2 kısa ve büyük
  if (kelimeler(yazi).length > 4 || yazi.length > 25) e.push('kapak K2: thumbnailText en fazla 4 kelime ve 25 karakter');
  // K3 cevap kapakta olmasın
  const cevap = job.paket?.cevap;
  if (cevap && kelimeler(yazi).length >= 2 && benzerlik(yazi, cevap) >= 0.8) e.push(`kapak K3: kapak yazısı videonun cevabını veriyor ("${cevap}"); cevap videoda kalmalı`);
  // K4 konu görseli
  if (typeof k.konu !== 'string' || k.konu.trim().length < 8) e.push('kapak K4: kapak.konu eksik: konuyu tek bakışta tanıtan somut görsel yaz (oyunsa oyunun tanınan nesnesi/sahnesi, hikâyeyse olayın anı). Aynı boş oda + küçük karakter tutmuyor');
  // K5 kanıt: rakam ya da çelişki
  if (typeof k.kanit !== 'string' || !k.kanit.trim() || k.kanit.length > 16) e.push('kapak K5: kapak.kanit eksik: kapakta görünen kısa rakam ya da çelişki rozeti (≤16 karakter: "27 YIL", "1 KİŞİ", "309 YIL")');
  else if (kelimeler(k.kanit).some((w) => kelimeler(yazi).includes(w))) e.push('kapak K5: kapak.kanit soru yazısını tekrar etmemeli; ek bir bilgi olmalı');
  // K6 karakterli kanallarda duygu
  if (job.format === 'dizi' && (typeof k.ifade !== 'string' || !k.ifade.trim())) e.push('kapak K6: kapak.ifade eksik: karakterin yüz ifadesi (şaşkın/korkmuş/öfkeli/meraklı); karakter kapakta büyük ve duygulu olmalı');
  // K7 şablon tekrarı: son kapaklardan farklı yazı ve arka plan
  const once = onceki ?? oncekiKapaklar(job.channelId, job.id);
  for (const o of once.slice(-5)) {
    if (o.yazi && benzerlik(yazi, o.yazi) >= 0.6) { e.push(`kapak K7: yazı yakın zamandaki kapağa çok benziyor ("${o.yazi}")`); break; }
  }
  const arka = kapakArka(job);
  if (!arka) e.push('kapak K7: kapak.arka eksik: arka plan/mekân (son 3 kapaktan farklı)');
  else if (once.slice(-3).some((o) => o.arka && o.arka === arka)) e.push(`kapak K7: arka plan "${arka}" son 3 kapaktan birinde kullanıldı; farklı mekân/renk seç (kanal sayfasında hepsi aynı görünüyor)`);
  return e;
}
