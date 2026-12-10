// Ezelden Ebede · Uzun video: "Ashâb-ı Kehf: Uyku mu, uyanış mı?" (Kehf 18:9-26)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; mağaradaki gençler de çizilmez: yalnız mekân, nesne, ışık ve yazı.
// Ayet mealleri özet olarak verilir (Diyanet sitesine erişilemedi): ekranda "(özet)".

export const RENK = { M: '#2b1f16', A: '#b9862a', K: '#8b2a1e', GM: '#efe3c4', GA: '#e6c46c', GS: '#9fb0c8' };
export const FONT = {
  S: "'Palatino Linotype', Palatino, 'TeX Gyre Pagella', P052, Georgia, serif",
  E: "'Segoe Print', 'Ink Free', Caveat, cursive",
  AR: "'Adobe Naskh Medium', 'Adobe Naskh', 'Adobe Arabic', 'Traditional Arabic', Amiri, serif",
};
const { M, A, K, GM, GA, GS } = RENK;

function rastgele(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f1 = (n) => Math.round(n * 10) / 10;
const yol = (pts, kapali) => 'M ' + pts.map((p) => f1(p[0]) + ' ' + f1(p[1])).join(' L ') + (kapali ? ' Z' : '');
const daire = (cx, cy, r) => `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;
function puruz(cx, cy, rx, ry, n, amp, r) {
  const fr = [r() * 6, r() * 6, r() * 6], pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + amp * (0.5 * Math.sin(a * 3 + fr[0]) + 0.3 * Math.sin(a * 7 + fr[1]) + 0.2 * Math.sin(a * 13 + fr[2])) + (r() - 0.5) * amp * 0.35;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}

// ---------- çizim varlıkları (yerel koordinat) ----------
const SORU = 'M -80 -110 C -80 -200 90 -205 90 -110 C 90 -50 0 -45 0 20 L 0 60 ' + daire(0, 118, 14);
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const PAYLAS = 'M -60 50 C -60 -10 -10 -30 30 -30 L 30 -60 L 75 -10 L 30 40 L 30 10 C 0 10 -40 20 -60 50 Z';
const AY = 'M 0 -44 A 44 44 0 1 0 0 44 A 34 34 0 1 1 0 -44 Z';
const KITAP = 'M 0 -60 C -60 -82 -130 -76 -172 -54 L -172 72 C -130 52 -60 46 0 66 Z M 0 -60 C 60 -82 130 -76 172 -54 L 172 72 C 130 52 60 46 0 66 Z';
let KITAP_S = '';
for (let i = 0; i < 6; i++) { const y = -34 + i * 18; KITAP_S += `M -150 ${y + 6} C -110 ${y - 8} -60 ${y - 8} -22 ${y + 4} M 22 ${y + 4} C 60 ${y - 8} 110 ${y - 8} 150 ${y + 6} `; }
const GUNES_D = daire(0, 0, 60);
let GUNES_I = '';
for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; GUNES_I += `M ${f1(Math.cos(a) * 78)} ${f1(Math.sin(a) * 78)} L ${f1(Math.cos(a) * (i % 2 ? 105 : 120))} ${f1(Math.sin(a) * (i % 2 ? 105 : 120))} `; }
const KUM = 'M -90 -130 L 90 -130 L 90 -115 C 90 -40 15 -20 15 0 C 15 20 90 40 90 115 L 90 130 L -90 130 L -90 115 C -90 40 -15 20 -15 0 C -15 -20 -90 -40 -90 -115 Z';
const KUM_C = 'M -112 -148 L 112 -148 L 112 -130 L -112 -130 Z M -112 130 L 112 130 L 112 148 L -112 148 Z M -100 -130 L -100 130 M 100 -130 L 100 130';
const KUM_ALT = 'M -76 122 C -50 62 50 62 76 122 Z';
const TAKVIM = 'M -140 -160 L 140 -160 L 140 160 L -140 160 Z';
const TAKVIM_U = 'M -140 -160 L 140 -160 L 140 -85 L -140 -85 Z';
const TAKVIM_H = 'M -80 -185 L -80 -140 M 80 -185 L 80 -140';
const KOPEK = 'M -150 22 C -152 -26 -96 -50 -24 -46 C 26 -44 58 -40 78 -62 C 94 -82 128 -82 140 -60 L 162 -54 C 174 -48 168 -36 152 -34 L 136 -30 C 126 -18 116 -8 112 6 L 204 10 C 220 12 220 30 204 30 L 92 30 C 40 32 -60 34 -122 32 C -142 32 -150 30 -150 22 Z';
const KOPEK_I = 'M 94 -70 L 100 -94 L 114 -72 M -150 12 C -182 2 -198 -14 -204 -32 M 112 18 L 196 20 M 136 -54 L 138 -54';
const KALP = 'M 0 60 C -90 0 -80 -70 -30 -70 C -10 -70 0 -55 0 -45 C 0 -55 10 -70 30 -70 C 80 -70 90 0 0 60 Z';
const TERAZI = 'M 0 -90 L 0 80 M -60 80 L 60 80 M -110 -60 L 110 -60 M -110 -60 L -140 10 M -110 -60 L -80 10 M 110 -60 L 80 10 M 110 -60 L 140 10 ' + daire(0, -95, 10);
const KEFE = 'M -150 10 C -150 42 -70 42 -70 10 Z M 70 10 C 70 42 150 42 150 10 Z';
const EKMEK = 'M -90 20 C -100 -40 -40 -70 0 -70 C 40 -70 100 -40 90 20 C 60 40 -60 40 -90 20 Z';
const EKMEK_I = 'M -50 -30 L -30 -10 M -10 -45 L 10 -25 M 30 -40 L 50 -20';
const BELGE = 'M -80 -110 L 80 -110 L 80 110 L -80 110 Z M -55 -75 L 55 -75 M -55 -45 L 55 -45 M -55 -15 L 40 -15 M -55 15 L 50 15';
const ONAY = 'M -40 0 L -10 30 L 50 -40';
const ATES = 'M 0 -130 C 34 -70 80 -50 70 10 C 64 56 24 80 0 80 C -24 80 -64 56 -70 10 C -80 -50 -34 -70 0 -130 Z M 0 -40 C 18 -6 34 18 24 48 C 12 64 -12 64 -24 48 C -34 18 -18 -6 0 -40 Z';
const SUNAK = 'M -70 160 L 70 160 L 55 90 L -55 90 Z M -80 90 L 80 90 L 80 75 L -80 75 Z';
const OK_YUKARI = 'M 0 90 L 0 -80 M -45 -35 L 0 -85 L 45 -35';
const OK_SAG = 'M -120 0 L 120 0 M 80 -35 L 125 0 L 80 35';
// sikke (gümüş para): kenar, iç halka, defne dalı
const SIKKE = daire(0, 0, 70) + ' ' + daire(0, 0, 56);
let SIKKE_I = 'M -30 38 C -46 14 -46 -16 -28 -38 M 30 38 C 46 14 46 -16 28 -38 ';
for (let i = 0; i < 4; i++) { const y = 26 - i * 18; SIKKE_I += `M ${-38 + i * 2} ${y} l -12 -6 M ${38 - i * 2} ${y} l 12 -6 `; }
SIKKE_I += 'M -14 4 L 0 -18 L 14 4 L 0 -2 Z';
// şehir kapısı (kuleler + kemer + mazgallar)
let KAPI = 'M -240 160 L -240 -140 L 240 -140 L 240 160 M -90 160 L -90 10 C -90 -90 90 -90 90 10 L 90 160';
for (let x = -240; x < 240; x += 60) KAPI += ` M ${x} -140 L ${x} -172 L ${x + 30} -172 L ${x + 30} -140`;
const KAPI_TAS = 'M -240 -60 L -90 -60 M 90 -60 L 240 -60 M -240 40 L -90 40 M 90 40 L 240 40 M -165 -140 L -165 -60 M 165 -140 L 165 -60 M -165 40 L -165 160 M 165 40 L 165 160';
const KAPI_ACIK = 'M -90 160 L -90 10 C -90 -90 90 -90 90 10 L 90 160 Z';
// tapınak (sütunlu, alınlıklı)
let TAPINAK = 'M -240 140 L 240 140 L 240 118 L -240 118 Z M -220 118 L 220 118 L 220 100 L -220 100 Z M -215 -60 L 215 -60 L 215 -84 L -215 -84 Z M -230 -84 L 0 -170 L 230 -84 Z';
for (let i = 0; i < 6; i++) { const x = -190 + i * 72; TAPINAK += ` M ${x} 100 L ${x} -60 M ${x + 26} 100 L ${x + 26} -60`; }
const TAPINAK_G = 'M -230 -84 L 0 -170 L 230 -84 Z';
// put (heykel kaidesi üstünde soyut figür; yüz yok)
const PUT = 'M -45 150 L 45 150 L 45 110 L -45 110 Z M -30 110 L -36 0 C -36 -50 36 -50 36 0 L 30 110 Z ' + daire(0, -70, 22);
const EV = (x, y, en, h) => `M ${x} ${y} L ${x} ${y - h} L ${x + en / 2} ${y - h - en * 0.35} L ${x + en} ${y - h} L ${x + en} ${y} Z`;
const TAC = 'M -70 40 L -80 -40 L -40 0 L 0 -60 L 40 0 L 80 -40 L 70 40 Z';
// yağlı kandil
const KANDIL = 'M -80 10 C -80 50 60 52 90 10 C 60 -6 -50 -6 -80 10 Z M 90 10 L 120 -2 M -80 14 C -110 6 -112 -24 -86 -22';
const ALEV = 'M 120 -4 C 104 -30 116 -56 124 -74 C 134 -52 146 -30 128 -4 Z';
// levha (Rakîm)
const LEVHA = 'M -150 -110 L 150 -110 L 150 110 L -150 110 Z M -130 -90 L 130 -90 L 130 90 L -130 90 Z';
let LEVHA_S = ''; for (let i = 0; i < 5; i++) { const y = -60 + i * 30; LEVHA_S += `M -105 ${y} L ${90 - (i % 3) * 25} ${y} `; }
// harita parşömeni ve kıyılar (stilize)
const HARITA = 'M -280 -170 L 280 -170 L 280 170 L -280 170 Z';
const KIYI = 'M -270 -80 C -200 -110 -90 -96 0 -104 C 90 -110 180 -112 270 -96 M -270 -20 C -240 -10 -250 20 -220 30 C -190 36 -150 30 -110 48 C -50 70 10 52 60 44 C 110 52 140 70 150 110 L 160 170';
// dört kıssa simgesi
const S_MAG = 'M -60 50 L -60 0 C -60 -60 60 -60 60 0 L 60 50 Z';
const S_AGAC = 'M 0 60 L 0 0 ' + daire(0, -25, 40) + ' M -80 60 L 80 60';
const S_GEMI = 'M -70 10 L 70 10 L 50 45 L -50 45 Z M 0 10 L 0 -60 L 45 -5 Z';
const S_SED = 'M -70 60 L -70 -40 L 70 -40 L 70 60 M -70 -10 L 70 -10 M -70 25 L 70 25 M -30 -40 L -30 -10 M 30 -40 L 30 -10 M 0 -10 L 0 25 M -40 25 L -40 60 M 40 25 L 40 60';
// mevsimler
let KAR = ''; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; KAR += `M ${f1(Math.cos(a) * -55)} ${f1(Math.sin(a) * -55)} L ${f1(Math.cos(a) * 55)} ${f1(Math.sin(a) * 55)} `; }
const YAPRAK1 = 'M -50 50 C -50 -10 -10 -50 50 -50 C 50 10 10 50 -50 50 Z M -50 50 L 30 -30';
const BULUT = 'M -120 30 C -150 30 -150 -20 -110 -20 C -105 -60 -40 -70 -20 -40 C 0 -80 80 -70 80 -20 C 130 -25 140 30 100 30 Z';
const YAGMUR = Array.from({ length: 9 }, (_, i) => `M ${-100 + i * 25} ${55 + (i % 3) * 12} l -10 30`).join(' ');
const FIDAN = 'M 0 80 L 0 0 M 0 30 C -40 10 -55 -20 -45 -45 C -12 -38 0 -8 0 30 M 0 6 C 34 -12 52 -44 44 -66 C 12 -58 0 -28 0 6';
// mescit (kubbeli bina) ve dükkân
const MESCIT = 'M -170 140 L -170 0 L 170 0 L 170 140 Z M -120 0 C -120 -140 120 -140 120 0 M -32 140 L -32 70 C -32 36 32 36 32 70 L 32 140 M 0 -112 L 0 -150';
const DUKKAN = (x) => `M ${x - 110} 120 L ${x - 110} -40 L ${x + 110} -40 L ${x + 110} 120 Z M ${x - 130} -40 L ${x - 100} -95 L ${x + 100} -95 L ${x + 130} -40 M ${x - 60} 120 L ${x - 60} 20 L ${x + 60} 20 L ${x + 60} 120`;
const TENTE = (x) => `M ${x - 130} -40 L ${x - 100} -95 L ${x + 100} -95 L ${x + 130} -40 Z`;
// basamaklar
const BASAMAK = 'M -560 160 L -560 80 L -280 80 L -280 0 L 0 0 L 0 -80 L 280 -80 L 280 -160 L 560 -160 L 560 160 Z';

// ---------- bölüm konumları ve arka plan ----------
const SX = (k) => 960 + 2400 * k;
const GECE = [0, 0, 0, 1, 1, 0, 1, 0, 1, 0];
const KREM = [239, 228, 204], LACI = [13, 22, 38];
export const ARKA = (() => {
  const out = [[0, KREM]];
  for (let k = 0; k < GECE.length - 1; k++) {
    if (GECE[k] === GECE[k + 1]) continue;
    const b = SX(k) + 1200; out.push([b - 450, GECE[k] ? LACI : KREM], [b + 450, GECE[k + 1] ? LACI : KREM]);
  }
  out.push([SX(GECE.length) + 2000, GECE.at(-1) ? LACI : KREM]);
  return out;
})();

export function sahneKur(words, lines) {
  const w = (li, on) => { const k = on.toLocaleLowerCase('tr'); const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k)); if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; } return x.s; };
  const ls = (i) => lines[i].start, le = (i) => lines[i].end;
  // satır içinde güvenli zaman: kamera vardıktan sonra, satır bitmeden önce
  const tt = (li, on, off = 0) => Math.min(Math.max(w(li, on) + off, ls(li) + 0.45), Math.max(ls(li) + 0.45, le(li) - 1.15));
  const tl = (li, off = 0) => Math.min(ls(li) + 0.45 + off, Math.max(ls(li) + 0.45, le(li) - 1.15));
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });
  const satirla = (m, max) => { const out = []; let cur = ''; for (const k of m.split(' ')) { if (cur && (cur + ' ' + k).length > max) { out.push(cur); cur = k; } else cur = cur ? cur + ' ' + k : k; } if (cur) out.push(cur); return out; };
  const blok = (m, x, y, a, s, o = {}, max = 46, ara = 56) => { const ss = satirla(m, max), top = m.length; let t = a; ss.forEach((q, j) => { const d = (s * q.length) / top; Y(q, x, y + j * ara, t, d, o); t += d; }); return ss.length; };
  const cizik = (x, y, en, a, renk) => C(`M ${x - en / 2} ${y} C ${x - en / 6} ${y - 8} ${x + en / 6} ${y + 6} ${x + en / 2} ${y - 4}`, a, 0.25, { renk, w: 5 });
  const yildiz = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 2.4]); return p; };
  const gunes = (x, y, s, a, renk = '#f0b13a', cr = M) => { C(GUNES_D + ' ' + GUNES_I, a, 0.5, { tr: { x, y, s }, w: 4, renk: cr }); B(GUNES_D, a + 0.25, 0.45, renk, { tr: { x, y, s } }); };
  const ay = (x, y, s, a) => { C(AY, a, 0.4, { tr: { x, y, s }, renk: GM, w: 3 }); B(AY, a + 0.2, 0.5, '#f4e7c3', { tr: { x, y, s }, op: 0.95 }); I(x, y, 130 * s, a + 0.3, 1.0, { renk: 'krem', op: 0.4, z: -1 }); };
  const kopek = (x, y, s, a, cr = M) => { C(KOPEK, a, 0.7, { tr: { x, y, s }, w: 4, renk: cr }); B(KOPEK, a + 0.4, 0.6, '#a87a4a', { tr: { x, y, s } }); C(KOPEK_I, a + 0.6, 0.3, { tr: { x, y, s }, w: 3, renk: cr }); T(KOPEK, a + 0.8, 0.35, { tr: { x, y, s }, renk: '#3a2410', ara: 7, op: 0.4, kalemsiz: true }); };
  const kumsaati = (x, y, s, a, cr = M) => { C(KUM + ' ' + KUM_C, a, 0.6, { tr: { x, y, s }, w: 4, renk: cr }); B(KUM_ALT, a + 0.3, 0.5, '#d9a73a', { tr: { x, y, s } }); };
  // ayet: kısa Arapça + özet meal + kaynak satırı
  const ayet = (x, y, ar, meal, kaynak, tAr, tMeal, sMeal, o = {}) => {
    const g = o.gece, max = o.max ?? 46;
    Y(ar, x, y, tAr, 0.6, { boy: o.arBoy ?? 72, font: FONT.AR, renk: g ? GA : A, rtl: 1, parla: g ? 1 : undefined });
    const n = blok(meal, x, y + 88, tMeal, sMeal, { boy: o.boy ?? 42, renk: g ? GM : M }, max, 54);
    Y(kaynak + ' · anlamı (özet)', x, y + 88 + n * 54 + 6, tMeal + sMeal + 0.1, 0.5, { boy: 30, renk: g ? GA : A, italik: 1 });
  };

  // ---------- kamera: her pano için varış + bekleme anahtarı ----------
  const kamera = [];
  const P = (x, y, a, b, z = 1) => { kamera.push({ t: a === 0 ? 0 : ls(a) + 0.35, x, y, z }, { t: le(b) - 0.9, x, y: y + 18, z: z * 1.03 }); };

  // ================= 0 · SORU (krem) =================
  {
    const X = SX(0);
    P(X, 540, 0, 1); P(X, 1640, 2, 4);
    B(daire(0, -40, 160), 0, 1.0, '#e8c77a', { tr: { x: 330, y: 470 }, op: 0.5 });
    C(SORU, 0.05, 0.8, { tr: { x: 330, y: 500, s: 1.15 }, w: 20 });
    Y('Uyku mu,', 1150, 250, w(0, 'sence'), 0.6, { boy: 96, kalin: 700 });
    Y('uyanış mı?', 1150, 370, w(0, 'uyanış') - 0.3, 0.6, { boy: 96, kalin: 700, renk: K });
    const tA = w(0, 'uyku');
    ay(860, 560, 1.6, tA - 0.1);
    Y('A) Uyku', 860, 700, tA + 0.2, 0.4, { boy: 50, font: FONT.E });
    const tB = w(0, 'uyanış');
    gunes(1460, 560, 0.75, tB - 0.1);
    Y('B) Uyanış', 1460, 700, tB + 0.25, 0.4, { boy: 50, font: FONT.E });
    Y('Cevap: videonun ikinci yarısında', 960, 800, tt(1, 'cevap'), 1.0, { boy: 50, font: FONT.E, renk: K });
    const tBg = tt(1, 'beğen');
    C(BAS, tBg - 0.1, 0.5, { tr: { x: 230, y: 760, s: 0.8 }, w: 5 }); B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 230, y: 760, s: 0.8 } });
    const tAb = tt(1, 'abone');
    C(ZIL, tAb, 0.5, { tr: { x: 1690, y: 760, s: 0.8 }, w: 5 }); B(ZIL, tAb + 0.3, 0.5, '#d4a437', { tr: { x: 1690, y: 760, s: 0.8 } });
    Y('…bir şehirde başlıyor', 960, 880, tt(1, 'şehirde'), 0.7, { boy: 40, font: FONT.E, renk: M });
    // pano 2: Kehf suresi
    const tK = tt(2, 'kehf');
    Y('KEHF SURESİ', X, 1250, tK, 0.6, { boy: 72, renk: K, kalin: 700, harf: 10 });
    B(KITAP, tK + 0.3, 0.6, '#f3e6c6', { tr: { x: X - 380, y: 1480, s: 1.2 }, op: 0.95 });
    C(KITAP, tK + 0.25, 0.6, { tr: { x: X - 380, y: 1480, s: 1.2 }, w: 3.5 });
    C(KITAP_S, tK + 0.8, 0.45, { tr: { x: X - 380, y: 1480, s: 1.2 }, w: 2.2, renk: '#6b5536' });
    Y('18:9-26', X - 380, 1640, tt(2, 'dokuzuncu'), 0.6, { boy: 54, renk: A, kalin: 700 });
    const tM = tt(2, 'mağara');
    C(S_MAG, tM - 0.3, 0.5, { tr: { x: X + 400, y: 1460, s: 2.2 }, w: 5 });
    B(S_MAG, tM, 0.5, '#2a2016', { tr: { x: X + 400, y: 1460, s: 2.2 }, doku: 'kaya' });
    Y('Kehf = mağara', X + 400, 1640, tM + 0.1, 0.5, { boy: 50, font: FONT.E, renk: K });
    ['iman', 'cesaret', 'sabır', 'zaman'].forEach((m, j) => Y(m, X - 600 + j * 400, 1770, tt(3, m), 0.4, { boy: 46, font: FONT.E, renk: j % 2 ? K : M }));
    Y('AYET → kaynağıyla', X - 420, 1900, tt(4, 'ayet'), 0.6, { boy: 40, renk: M, kalin: 700 });
    Y('RİVAYET → ayrıca belirtilir', X + 380, 1900, tt(4, 'rivayet'), 0.7, { boy: 40, renk: K, kalin: 700 });
  }

  // ================= 1 · ŞAŞILACAK BİR ŞEY Mİ? (krem) =================
  {
    const X = SX(1);
    P(X, 540, 5, 7); P(X, 1640, 8, 12);
    Y('Şaşılacak bir şey mi?', X, 170, tl(5), 0.8, { boy: 64, renk: K, kalin: 700 });
    ayet(X, 300, 'أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ', 'Mağara ve Rakîm halkını ayetlerimiz içinde şaşılacak bir şey mi sandın?', 'Kehf 18:9', tt(5, 'dokuzuncu'), tt(5, 'mağara'), 2.6, { max: 50 });
    const r = rastgele(13);
    C(daire(0, 0, 70), tt(5, 'şaşılacak'), 0.4, { tr: { x: X + 560, y: 170 }, w: 3, renk: A });
    Y('Müfessirlerin çoğuna göre', X, 640, tl(6), 0.8, { boy: 36, renk: A, italik: 1 });
    N(yildiz(X - 900, X + 900, 620, 880, 40, 13).map(([x, y, s]) => [x, y, s]), tt(6, 'göklerin') - 0.2, 1.0, { renk: A });
    const ex = X - 560, ey = 760;
    C(daire(0, 0, 110), tt(6, 'yerin'), 0.5, { tr: { x: ex, y: ey }, w: 4 });
    B(daire(0, 0, 110), tt(6, 'yerin') + 0.2, 0.6, '#2f6fa0', { tr: { x: ex, y: ey }, op: 0.9 });
    B('M -60 -60 C -20 -90 30 -60 20 -20 C 10 20 50 40 20 80 C -30 70 -70 20 -60 -60 Z', tt(6, 'yerin') + 0.4, 0.5, '#4e8a4a', { tr: { x: ex, y: ey } });
    Y('küçük bir işaret', X + 520, 760, tt(6, 'küçük'), 0.6, { boy: 50, font: FONT.E, renk: K });
    gunes(X, 760, 0.7, tt(7, 'güneş'));
    Y('kâinatın kendisi', X + 520, 860, tt(7, 'kâinatın'), 0.6, { boy: 46, renk: M, kalin: 700 });
    void r;
    // pano 2: Rakîm, yer, dört kıssa
    const tR = tt(8, 'rakîm');
    Y('RAKÎM ?', X - 620, 1240, tR, 0.5, { boy: 60, renk: K, kalin: 700, harf: 6 });
    C(LEVHA, tR + 0.3, 0.6, { tr: { x: X - 620, y: 1440 }, w: 4 });
    B(LEVHA, tR + 0.5, 0.6, '#cdb48a', { tr: { x: X - 620, y: 1440 }, doku: 'kaya' });
    C(LEVHA_S, tt(8, 'adlarının'), 0.6, { tr: { x: X - 620, y: 1440 }, w: 3, renk: '#5a4330' });
    Y('levha · kitabe · yer adı', X - 620, 1620, tt(8, 'kitabe'), 0.8, { boy: 40, font: FONT.E, renk: M });
    const tH = tt(9, 'mağaranın');
    B(HARITA, tH, 0.6, '#f1e2bd', { tr: { x: X + 40, y: 1450 }, op: 0.9 });
    C(HARITA, tH - 0.05, 0.5, { tr: { x: X + 40, y: 1450 }, w: 3 });
    C(KIYI, tH + 0.4, 0.7, { tr: { x: X + 40, y: 1450 }, w: 3, renk: '#3d5a80' });
    [['Efes', -230, 10, 'efes'], ['Tarsus', 60, 46, 'tarsus'], ['Amman', 200, 150, 'amman']].forEach(([m, dx, dy, k]) => {
      const a = tt(9, k);
      C(daire(0, 0, 9), a - 0.1, 0.2, { tr: { x: X + 40 + dx, y: 1450 + dy }, w: 6, renk: K });
      Y(m, X + 40 + dx + (dx > 100 ? -10 : 0), 1450 + dy - 22, a, 0.35, { boy: 32, renk: K, kalin: 700 });
    });
    Y('kesin yer bilinmez', X + 40, 1660, tt(9, 'kesin', 0.2), 0.6, { boy: 40, font: FONT.E, renk: M });
    Y('Mesaj aynı: bir yere bağlı değil', X, 1250, tt(10, 'mesaj'), 0.9, { boy: 44, font: FONT.E, renk: K });
    Y("MEKKÎ SURE · 4 KISSA", X + 640, 1330, tt(11, 'mekke'), 0.7, { boy: 36, renk: A, kalin: 700 });
    [[S_MAG, 'mağaradaki', 'gençler'], [S_AGAC, 'bahçe', 'iki bahçe'], [S_GEMI, 'mûsâ', 'Mûsâ ve bilge kul'], [S_SED, 'zülkarneyn', 'Zülkarneyn']].forEach(([d, k, et], j) => {
      const x = X + 520 + (j % 2) * 260, y = 1440 + Math.floor(j / 2) * 190, a = tt(11, k);
      C(d, a - 0.1, 0.45, { tr: { x, y, s: 0.8 }, w: 3.5 });
      Y(et, x, y + 80, a + 0.2, 0.4, { boy: 30, renk: M });
    });
    Y('Yer ve tarih değil:', X - 300, 1830, tt(12, 'yeri'), 0.6, { boy: 46, renk: M });
    Y('ANLAM', X + 200, 1840, tt(12, 'anlamını'), 0.45, { boy: 72, renk: K, kalin: 700, harf: 10 });
    cizik(X + 200, 1868, 300, tt(12, 'anlamını') + 0.45, A);
  }

  // ================= 2 · BİR ŞEHİR, BİR KARAR (krem) =================
  {
    const X = SX(2), BY = 800;
    P(X, 540, 13, 16); P(X, 1640, 17, 18); P(X, 2740, 19, 23);
    const tS = tt(13, 'şehirde');
    let EVLER = ''; const r = rastgele(23);
    for (let i = 0; i < 14; i++) { const x = X - 880 + i * 128 + r() * 20; if (Math.abs(x - X) < 290) continue; EVLER += EV(x, BY, 80 + r() * 30, 60 + r() * 90) + ' '; }
    C(`M ${X - 940} ${BY} L ${X + 940} ${BY}`, tS - 0.3, 0.4, { w: 3 });
    C(EVLER, tS - 0.1, 0.9, { w: 3 });
    B(EVLER, tS + 0.4, 0.8, '#d8b98a', { op: 0.8, doku: 'kaya' });
    T(EVLER, tS + 0.8, 0.5, { ara: 10, op: 0.35, kalemsiz: true });
    Y('Rivayete göre · Roma dönemi', X, 170, tl(13), 0.9, { boy: 46, renk: A, italik: 1 });
    const tT = tt(13, 'putlara');
    C(TAPINAK, tT - 0.1, 0.9, { tr: { x: X, y: BY - 150, s: 1.15 }, w: 3.5 });
    B(TAPINAK, tT + 0.4, 0.7, '#e9dcc0', { tr: { x: X, y: BY - 150, s: 1.15 }, op: 0.95, z: -0.5 });
    T(TAPINAK_G, tT + 0.7, 0.35, { tr: { x: X, y: BY - 150, s: 1.15 }, ara: 8, op: 0.45, kalemsiz: true });
    const tH = tt(13, 'hükümdardan');
    C(TAC, tH - 0.1, 0.45, { tr: { x: X + 700, y: 280, s: 0.9 }, w: 4 }); B(TAC, tH + 0.2, 0.5, '#d9a73a', { tr: { x: X + 700, y: 280, s: 0.9 } });
    Y('zalim hükümdar', X + 700, 360, tH + 0.3, 0.5, { boy: 38, font: FONT.E, renk: K });
    [X - 560, X + 560].forEach((x, j) => {
      const a = tt(14, j ? 'yanar' : 'sunaklar');
      C(SUNAK, a - 0.1, 0.4, { tr: { x, y: BY - 160, s: 0.8 }, w: 3.5 }); B(SUNAK, a + 0.1, 0.4, '#b9a27a', { tr: { x, y: BY - 160, s: 0.8 } });
      C(ATES, a + 0.2, 0.4, { tr: { x, y: BY - 160, s: 0.5 }, w: 3, renk: K }); B(ATES, a + 0.4, 0.5, '#e07b2a', { tr: { x, y: BY - 160, s: 0.5 } });
    });
    Y('herkes aynı şeye boyun eğsin', X, 280, tt(14, 'herkesten'), 1.0, { boy: 44, font: FONT.E, renk: M });
    [X - 300, X + 300].forEach((x, j) => { const a = tt(15, j ? 'heykellerin' : 'meydana'); C(PUT, a, 0.6, { tr: { x, y: BY - 20, s: 0.7 }, w: 3.5 }); B(PUT, a + 0.3, 0.5, '#9c9183', { tr: { x, y: BY - 20, s: 0.7 }, doku: 'kaya' }); });
    Y('bayram · kurban', X - 700, 420, tt(15, 'bayram'), 0.6, { boy: 40, font: FONT.E, renk: K });
    Y('bedeli: iş · ev · can', X, 900, tt(16, 'işini'), 1.0, { boy: 46, renk: K, kalin: 700 });
    // pano 2: bir avuç genç (çizilmez: kandil ışıkları)
    const tG = tt(17, 'genç');
    C(KANDIL, tG - 0.2, 0.5, { tr: { x: X - 560, y: 1640, s: 1.5 }, w: 4 }); B(KANDIL, tG + 0.1, 0.5, '#c79a5a', { tr: { x: X - 560, y: 1640, s: 1.5 } });
    B(ALEV, tG + 0.4, 0.4, '#f0b13a', { tr: { x: X - 560, y: 1640, s: 1.5 }, op: 1 }); I(X - 560 + 186, 1560, 260, tG + 0.4, 1.0, { op: 0.6 });
    Y('bir avuç genç', X - 560, 1780, tG + 0.3, 0.5, { boy: 46, font: FONT.E, renk: K });
    ayet(X + 300, 1280, 'إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ', 'Onlar Rablerine iman etmiş gençlerdi; hidayetlerini artırdık.', 'Kehf 18:13', tt(17, 'onlar'), tt(17, 'onlar', 0.4), 2.4, { max: 36 });
    cizik(X + 300, 1560, 520, tt(17, 'hidayetini'), A);
    Y('Dikkat et!', X - 640, 1960, tt(18, 'dikkat'), 0.4, { boy: 40, font: FONT.E, renk: A });
    Y('yaşlı bilgeler değil', X - 200, 1900, tt(18, 'yaşlı'), 0.6, { boy: 44, font: FONT.E, renk: M });
    cizik(X - 200, 1886, 380, tt(18, 'bilgeler', 0.3), K);
    Y('GENÇLER', X + 420, 1905, tt(18, 'gençler'), 0.45, { boy: 70, renk: K, kalin: 700, harf: 8 });
    // pano 3: kalktılar
    const tK = tt(19, 'kalktılar');
    Y('KALKTILAR', X, 2320, tK, 0.5, { boy: 96, renk: K, kalin: 700, harf: 12 });
    C(OK_YUKARI, tK + 0.4, 0.35, { tr: { x: X + 420, y: 2300, s: 0.9 }, w: 7, renk: A });
    const tKp = tt(19, 'kalplerini');
    C(KALP, tKp - 0.1, 0.45, { tr: { x: X - 700, y: 2440, s: 1.2 }, w: 4 }); B(KALP, tKp + 0.2, 0.5, '#c0392b', { tr: { x: X - 700, y: 2440, s: 1.2 } });
    Y('kalpleri güçlendi', X - 700, 2560, tKp + 0.4, 0.5, { boy: 36, font: FONT.E, renk: K });
    ayet(X, 2440, 'رَبُّنَا رَبُّ السَّمَاوَاتِ وَالْأَرْضِ', "Rabbimiz göklerin ve yerin Rabbidir; O'ndan başkasına ilah demeyiz.", 'Kehf 18:14', tl(20, -0.05), tl(20, 0.5), 3.0, { max: 40, arBoy: 66 });
    const ex = X + 700, ey = 2480;
    N(yildiz(ex - 150, ex + 150, 2340, 2400, 14, 31), tt(21, 'gökleri'), 0.6, { renk: A });
    C(daire(0, 0, 80), tt(21, 'yeri'), 0.4, { tr: { x: ex, y: ey }, w: 4 }); B(daire(0, 0, 80), tt(21, 'yeri') + 0.2, 0.5, '#2f6fa0', { tr: { x: ex, y: ey } });
    Y('yaratılışın bütünü', ex, 2610, tt(21, 'yaratılışın'), 0.6, { boy: 34, font: FONT.E, renk: M });
    const tD = tt(22, 'delil');
    C(BELGE, tt(22, 'soru'), 0.6, { tr: { x: X - 560, y: 2880, s: 0.8 }, w: 4 }); C(SORU, tD, 0.5, { tr: { x: X - 560, y: 2870, s: 0.5 }, w: 9, renk: K });
    Y('Açık delil nerede?', X - 120, 2900, tD + 0.1, 0.6, { boy: 46, font: FONT.E, renk: K });
    const tU = tt(23, 'ilk');
    gunes(X + 640, 2850, 0.6, tU - 0.3);
    Y('İLK UYANIŞ', X + 640, 3010, tU, 0.5, { boy: 58, renk: A, kalin: 700, harf: 8 });
  }

  // ================= 3 · MAĞARAYA SIĞINMAK (gece) =================
  {
    const X = SX(3);
    P(X, 540, 24, 27); P(X, 1640, 28, 30); P(X, 2740, 31, 33);
    N(yildiz(X - 950, X + 950, 30, 520, 60, 41), tl(24, -0.2), 1.6, { renk: GM });
    const kx = X - 480, ky = 680;
    const tK = tt(24, 'ayrıldığınıza');
    let EVLER = ''; const r = rastgele(43);
    for (let i = 0; i < 3; i++) EVLER += EV(kx - 460 + i * 70, 840, 60, 40 + r() * 50) + ' ';
    C(KAPI + ' ' + KAPI_TAS, tK - 0.4, 0.9, { tr: { x: kx, y: ky }, w: 3.5, renk: GM });
    B(KAPI, tK, 0.8, '#4a4f5e', { tr: { x: kx, y: ky }, op: 1, z: -0.5, doku: 'kaya' });
    B(KAPI_ACIK, tK + 0.3, 0.5, '#0a0f18', { tr: { x: kx, y: ky }, op: 1, z: -0.4 });
    ayet(X + 330, 230, 'فَأْوُوا إِلَى الْكَهْفِ', 'Mağaraya sığının ki Rabbiniz rahmetini yaysın, işinizi kolaylaştırsın.', 'Kehf 18:16', tt(24, 'mağaraya'), tl(25), 3.0, { gece: 1, max: 40 });
    C(EVLER, tt(26, 'evler'), 0.6, { renk: GS, w: 2.5 });
    N([[kx - 430, 815, 3], [kx - 360, 820, 3], [kx - 290, 812, 3]], tt(26, 'aileler'), 0.5, { renk: '#ffcf7a', parla: 1 });
    const tKp = tt(26, 'kapısından');
    const iz = []; for (let i = 0; i < 16; i++) { const x = kx + 40 + i * 62, y = 870 - i * 6 + (i % 2 ? 10 : -10); iz.push(`M ${x - 9} ${y} a 9 5 0 1 0 18 0 a 9 5 0 1 0 -18 0`); }
    C(iz.join(' '), tKp, 1.2, { renk: GA, w: 3 });
    const dag = []; const rr = rastgele(47); for (let x = X + 350; x <= X + 960; x += 20) dag.push([x, 880 - 260 * Math.sin(((x - X - 350) / 610) * Math.PI) ** 0.8 + (rr() - 0.5) * 20]);
    B(yol([...dag, [X + 960, 900], [X + 350, 900]], true), tt(26, 'kayalık'), 0.8, '#3b465d', { op: 1, z: -0.6, doku: 'kaya' });
    C(yol(dag), tt(26, 'kayalık') - 0.1, 0.5, { renk: GM, w: 3 });
    Y('cesaret sözü', X + 100, 590, tt(25, 'cesaret'), 0.5, { boy: 38, font: FONT.E, renk: GA });
    C(KALP, tt(27, 'korumaktı'), 0.4, { tr: { x: X + 330, y: 470, s: 0.4 }, renk: GA, w: 4 });
    Y('kaçış değil · korumak', X, 520, tt(27, 'kaçış'), 0.9, { boy: 46, font: FONT.E, renk: GA });
    Y('önce uzaklaşmak', X + 640, 560, tt(27, 'uzaklaşması', -0.5), 0.6, { boy: 38, font: FONT.E, renk: GM });
    // pano 2: dağ, köpek, mağara ağzı
    const r2 = rastgele(51), LX = X - 950, RX = X + 950, PX = X + 250, TOP = 1240, BASE = 2000;
    const sirt = []; for (let i = 0; i <= 90; i++) { const x = LX + ((RX - LX) * i) / 90, u = 1 - Math.abs(x - PX) / (x < PX ? PX - LX : RX - PX); sirt.push([x, Math.min(BASE, BASE - (BASE - TOP) * Math.pow(Math.max(0, u), 1.3) + (r2() - 0.5) * 18 + 8 * Math.sin(x / 31))]); }
    sirt[0][1] = BASE; sirt[90][1] = BASE;
    const DAG = yol([...sirt, [LX, BASE]], true);
    const t28 = tl(28, -0.05);
    N(yildiz(X - 950, X + 950, 1120, 1400, 40, 53), t28, 1.2, { renk: GM });
    B(DAG, t28, 1.1, '#56627c', { op: 1, z: -1, ux: PX, uy: 1300, doku: 'kaya' });
    C(yol(sirt), t28 - 0.1, 0.7, { renk: GM, w: 4 });
    ay(X - 650, 1250, 1.0, t28 + 0.6);
    kopek(X - 520, 1890, 0.9, tt(28, 'köpek'), GM);
    Y('köpek: adı verilmez', X - 520, 1980, tt(28, 'adını'), 0.6, { boy: 36, font: FONT.E, renk: GA });
    let CAT = ''; for (let i = 0; i < 26; i++) { let x = X - 700 + r2() * 1500, y = 1500 + r2() * 420; const seg = [[x, y]]; for (let k = 0; k < 3; k++) { x += (r2() - 0.5) * 40; y += 10 + r2() * 20; seg.push([x, y]); } CAT += yol(seg) + ' '; }
    C(CAT, tt(29, 'sert'), 0.6, { renk: '#0a0e16', w: 2.4 });
    const pat = []; { let x = X - 250, y = 1990; for (const [hx, hy] of [[X - 80, 1880], [X - 200, 1780], [X + 40, 1690], [X + 150, 1620], [X + 320, 1580]]) { for (let k = 0; k < 6; k += 2) pat.push(`M ${f1(x + ((hx - x) * k) / 6)} ${f1(y + ((hy - y) * k) / 6)} L ${f1(x + ((hx - x) * (k + 1)) / 6)} ${f1(y + ((hy - y) * (k + 1)) / 6)}`); x = hx; y = hy; } }
    C(pat.join(' '), tt(29, 'patikalar'), 0.8, { renk: '#d9cfb5', w: 3 });
    Y('belirsiz bir yarın', X + 600, 1900, tt(29, 'belirsiz'), 0.6, { boy: 40, font: FONT.E, renk: GA });
    const AGIZ = yol(puruz(X + 380, 1570, 70, 46, 28, 0.25, r2), true);
    const tMg = tt(30, 'mağara');
    C(AGIZ, tMg - 0.1, 0.45, { renk: '#05070c', w: 4 });
    B(AGIZ, tMg + 0.15, 0.5, '#020306', { op: 1, z: 0.5 });
    C(AGIZ, tMg + 0.25, 0.3, { renk: '#000', w: 16, z: 0.4, kalemsiz: true, bulanik: 6 });
    Y('dar ağızlı mağara', X + 380, 1460, tMg + 0.4, 0.6, { boy: 40, renk: GA, kalin: 700 });
    // pano 3: dua
    const t31 = tl(31, -0.05);
    I(X, 2420, 640, t31, 1.6, { op: 0.6, z: -1 });
    ayet(X, 2420, 'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً', 'Rabbimiz, katından bize rahmet ver; işimizde doğruyu kolaylaştır.', 'Kehf 18:10', t31, tl(31, 0.6), 3.0, { gece: 1, max: 40, arBoy: 80 });
    const tRh = tt(32, 'rahmet'), tDy = tt(32, 'doğru');
    Y('RAHMET', X - 450, 2820, tRh, 0.45, { boy: 64, renk: GA, kalin: 700, harf: 8 });
    Y('DOĞRU YOL', X + 450, 2820, tDy, 0.5, { boy: 64, renk: GA, kalin: 700, harf: 8 });
    Y('zafer', X - 250, 2930, tt(32, 'zafer'), 0.35, { boy: 42, font: FONT.E, renk: GS }); cizik(X - 250, 2918, 140, tt(32, 'zafer', 0.35), K);
    Y('intikam', X + 250, 2930, tt(32, 'intikam'), 0.4, { boy: 42, font: FONT.E, renk: GS }); cizik(X + 250, 2918, 190, tt(32, 'intikam', 0.4), K);
    const tKn = tt(33, 'yalnızca');
    C(KANDIL, tKn - 0.2, 0.45, { tr: { x: X - 700, y: 3000, s: 1.2 }, w: 4, renk: GM }); B(ALEV, tKn + 0.1, 0.4, '#f0b13a', { tr: { x: X - 700, y: 3000, s: 1.2 }, op: 1 }); I(X - 550, 2930, 220, tKn + 0.2, 1.0, { op: 0.6 });
    Y('yalnızca dua ve güven', X + 100, 3030, tKn, 0.8, { boy: 46, font: FONT.E, renk: GM });
    Y('silah yok · plan yok', X + 640, 3000, tt(33, 'silah'), 0.6, { boy: 34, renk: GS });
  }

  // ================= 4 · UZUN UYKU (gece, mağaranın içi) =================
  {
    const X = SX(4);
    P(X, 540, 34, 39); P(X, 1640, 40, 44);
    const r = rastgele(61);
    const acik = puruz(X, 440, 560, 330, 80, 0.18, r);
    const ACIK = yol(acik, true);
    const CERCEVE = `M ${X - 1200} -200 L ${X + 1200} -200 L ${X + 1200} 1180 L ${X - 1200} 1180 Z ` + ACIK;
    const t34 = tl(34, -0.05);
    N(yildiz(X - 520, X + 520, 140, 700, 60, 62).filter(([x, y]) => ((x - X) / 520) ** 2 + ((y - 440) / 300) ** 2 < 1), t34, 1.2, { renk: GM, z: -1 });
    B(CERCEVE, t34 + 0.1, 1.0, '#3d2e22', { op: 1, z: 3, ux: X, uy: 950, kural: 'evenodd', doku: 'kaya' });
    C(ACIK, t34, 0.8, { renk: '#d8c3a0', w: 2.6, z: 6, op: 0.85 });
    C(ACIK, t34 + 0.4, 0.5, { renk: '#000', w: 140, z: 3.5, kalemsiz: true, bulanik: 30, kirp: CERCEVE, op: 0.45 });
    let KAT = ''; for (const k of [1.15, 1.32, 1.55, 1.8]) { const p = puruz(X, 440, 560 * k, 330 * k, 90, 0.16, r); const b = Math.floor(r() * 90); const parca = []; for (let j = 0; j < 50; j++) parca.push(p[(b + j) % 90]); KAT += yol(parca) + ' '; }
    C(KAT, t34 + 0.6, 0.8, { renk: '#120b06', w: 3, z: 5 });
    T(CERCEVE, t34 + 1.0, 0.5, { renk: '#0b0705', ara: 10, op: 0.5, w: 2.2, aci: 35, z: 4, kural: 'evenodd' });
    ay(X + 330, 230, 1.0, tt(34, 'nice'));
    ayet(X, 330, 'فَضَرَبْنَا عَلَى آذَانِهِمْ فِي الْكَهْفِ', 'Mağarada nice yıllar kulaklarına perde vurduk.', 'Kehf 18:11', tt(34, 'on'), tt(34, 'mağarada'), 2.2, { gece: 1, max: 48, arBoy: 62, boy: 40 });
    Y('derin uyku', X, 640, tt(34, 'derin'), 0.5, { boy: 50, font: FONT.E, renk: GA, z: 6 });
    Y('Kehf 18:17 · ışık', X - 780, 90, tt(35, 'yedinci'), 0.6, { boy: 34, renk: GA, italik: 1, z: 6 });
    const tSg = tt(36, 'sağına'), tSl = tt(36, 'sol');
    gunes(X + 790, 380, 0.6, tt(36, 'güneş') - 0.1, '#f0b13a', GM);
    Y('doğarken → sağ', X + 790, 530, tSg, 0.5, { boy: 34, renk: GA, kalin: 700, z: 6 });
    C(`M ${X + 790} 300 C ${X + 600} -40 ${X - 600} -40 ${X - 790} 300`, tSg + 0.2, 1.0, { renk: GA, w: 3, z: 6 });
    gunes(X - 790, 380, 0.6, tSl - 0.2, '#e07b2a', GM);
    Y('batarken → sol', X - 790, 530, tSl + 0.2, 0.5, { boy: 34, renk: GA, kalin: 700, z: 6 });
    const tGn = tt(37, 'geniş');
    B(`M ${X - 520} 860 C ${X - 300} 800 ${X + 300} 800 ${X + 520} 860 C ${X + 300} 920 ${X - 300} 920 ${X - 520} 860 Z`, tGn, 0.8, '#7a6248', { op: 0.9, z: 4.5 });
    Y('mağaranın geniş yeri', X, 875, tGn + 0.3, 0.6, { boy: 38, renk: GM, z: 6 });
    I(X, 700, 420, tt(37, 'ışık'), 1.2, { renk: 'krem', op: 0.35, z: 7 });
    Y('ne yakıcı güneş · ne tam karanlık', X, 730, tt(38, 'yakıcı'), 1.0, { boy: 38, font: FONT.E, renk: GM, z: 6 });
    Y('ذَٰلِكَ مِنْ آيَاتِ اللَّهِ', X, 560, tt(39, 'allah'), 0.6, { boy: 64, font: FONT.AR, renk: GA, rtl: 1, parla: 1, z: 6 });
    Y("Allah'ın ayetlerinden", X - 740, 770, tt(39, 'ayetlerindendir'), 0.6, { boy: 34, renk: GA, italik: 1, z: 6 });
    // pano 2: uyanık sanırsın, köpek, mevsimler
    const t40 = tl(40, -0.05);
    N(yildiz(X - 950, X + 950, 1120, 1250, 30, 63), t40, 1.0, { renk: GM });
    ayet(X, 1250, 'وَتَحْسَبُهُمْ أَيْقَاظًا وَهُمْ رُقُودٌ', 'Onları uyanık sanırsın, oysa uykudadırlar.', 'Kehf 18:18', t40, tt(40, 'onları'), 1.6, { gece: 1, max: 50, arBoy: 66 });
    const tSs = tt(41, 'sağa');
    C(`M ${X - 260} 1530 C ${X - 120} 1470 ${X + 120} 1470 ${X + 260} 1530 M ${X + 220} 1500 L ${X + 262} 1532 L ${X + 214} 1544`, tSs, 0.6, { renk: GA, w: 4 });
    C(`M ${X + 260} 1580 C ${X + 120} 1640 ${X - 120} 1640 ${X - 260} 1580 M ${X - 220} 1610 L ${X - 262} 1578 L ${X - 214} 1566`, tSs + 0.5, 0.6, { renk: GA, w: 4 });
    Y('sağa · sola', X, 1572, tSs + 0.3, 0.5, { boy: 40, font: FONT.E, renk: GM });
    Y('bedenler korunsun diye', X - 600, 1500, tt(41, 'bedenlerin'), 0.7, { boy: 36, font: FONT.E, renk: GS });
    const kx = X + 560, tKp = tt(42, 'köpekleri');
    C(`M ${kx - 300} 1960 L ${kx - 300} 1720 C ${kx - 300} 1560 ${kx + 300} 1560 ${kx + 300} 1720 L ${kx + 300} 1960`, tKp - 0.2, 0.7, { renk: GM, w: 4 });
    B(`M ${kx - 300} 1960 L ${kx - 300} 1720 C ${kx - 300} 1560 ${kx + 300} 1560 ${kx + 300} 1720 L ${kx + 300} 1960 Z`, tKp + 0.1, 0.6, '#05070c', { op: 1, z: -0.5 });
    kopek(kx, 1925, 0.9, tKp + 0.3, GM);
    Y('sadık bir bekçi', kx, 1680, tt(42, 'sadık'), 0.5, { boy: 38, font: FONT.E, renk: GA });
    Y('görseydin kaçardın', X - 560, 1660, tt(43, 'görseydin'), 0.7, { boy: 44, font: FONT.E, renk: GA });
    const tMv = tt(44, 'mevsimler');
    C(KAR, tt(44, 'kışlar'), 0.4, { tr: { x: X - 820, y: 1800, s: 0.8 }, renk: '#cfe0f5', w: 4 });
    C(YAPRAK1, tMv, 0.4, { tr: { x: X - 620, y: 1800, s: 0.8 }, renk: GM, w: 3 }); B(YAPRAK1, tMv + 0.2, 0.4, '#c57b2b', { tr: { x: X - 620, y: 1800, s: 0.8 } });
    gunes(X - 420, 1800, 0.45, tt(44, 'yazlar'), '#f0b13a', GM);
    kumsaati(X - 220, 1820, 0.45, tt(44, 'yıllar'), GM);
    I(X - 220, 1820, 220, tt(44, 'dışarıdaki'), 1.2, { op: 0.6 });
    C(`M ${X - 900} 1890 L ${X - 140} 1890`, tt(44, 'hızla'), 0.6, { renk: GA, w: 3 });
    Y('zaman durmuştu', X - 520, 1950, tt(44, 'zaman'), 0.6, { boy: 44, renk: GA, kalin: 700 });
  }

  // ================= 5 · UYANIŞ (krem) =================
  {
    const X = SX(5);
    P(X, 540, 45, 47); P(X, 1640, 48, 51); P(X, 2740, 52, 55);
    const tU = tl(45, -0.05);
    C(`M ${X - 940} 820 L ${X + 940} 820`, tU, 0.4, { w: 3 });
    I(X, 800, 600, tU + 0.2, 1.4, { op: 0.6, z: -1 });
    C(`M ${X - 160} 820 A 160 160 0 0 1 ${X + 160} 820`, tU + 0.2, 0.5, { w: 4, renk: K });
    B(`M ${X - 160} 820 A 160 160 0 0 1 ${X + 160} 820 Z`, tU + 0.45, 0.5, '#f0b13a');
    for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 1) * (Math.PI / 8); C(`M ${f1(X + Math.cos(a) * 200)} ${f1(820 + Math.sin(a) * 200)} L ${f1(X + Math.cos(a) * 260)} ${f1(820 + Math.sin(a) * 260)}`, tU + 0.6 + i * 0.05, 0.15, { w: 4, renk: A, kalemsiz: true }); }
    ayet(X, 230, 'كَمْ لَبِثْتُمْ', 'Ne kadar kaldınız?', 'Kehf 18:19', tt(45, 'sordular'), tt(45, 'ne'), 0.8, { arBoy: 80, boy: 50 });
    Y('Bir gün mü?', X - 600, 470, tt(46, 'bir'), 0.5, { boy: 50, font: FONT.E, renk: M });
    Y('Rabbiniz daha iyi bilir', X + 520, 470, tt(46, 'rabbiniz'), 0.8, { boy: 44, renk: K, kalin: 700 });
    Y('nerede? · ne kadar?', X - 620, 620, tt(47, 'nerede'), 0.6, { boy: 44, font: FONT.E, renk: K });
    kumsaati(X + 700, 640, 0.55, tt(47, 'uyuduğunu'));
    // pano 2: gümüş para ve öğütler
    const tPr = tt(48, 'gümüş');
    C(SIKKE, tPr - 0.2, 0.5, { tr: { x: X - 560, y: 1440, s: 1.5 }, w: 4 });
    B(daire(0, 0, 70), tPr + 0.1, 0.5, '#b8bcc4', { tr: { x: X - 560, y: 1440, s: 1.5 }, op: 0.95 });
    C(SIKKE_I, tPr + 0.4, 0.5, { tr: { x: X - 560, y: 1440, s: 1.5 }, w: 3, renk: '#4a4f5e' });
    I(X - 560, 1440, 240, tPr + 0.5, 1.0, { renk: 'krem', op: 0.5, z: -1 });
    Y('acıkmışlardı', X - 560, 1260, tl(48), 0.5, { boy: 40, font: FONT.E, renk: K });
    Y('بِوَرِقِكُمْ', X + 380, 1330, tt(49, 'verik'), 0.5, { boy: 80, font: FONT.AR, renk: A, rtl: 1 });
    Y('verik = basılmış gümüş para', X + 380, 1420, tt(49, 'basılmış'), 0.8, { boy: 42, renk: M, kalin: 700 });
    const ogut = [['temiz yiyecek', 'temiz'], ['nazik ol', 'nazik'], ['fark ettirme', 'fark']];
    ogut.forEach(([m, k], j) => { const x = X - 420 + j * 480, a = tt(50, k); Y(String(j + 1), x - 150, 1720, a - 0.15, 0.15, { boy: 56, renk: A, kalin: 700 }); Y(m, x + 30, 1720, a, 0.45, { boy: 42, font: FONT.E, renk: M }); });
    const tE = tt(50, 'yiyeceği');
    C(EKMEK, tE, 0.4, { tr: { x: X - 390, y: 1620, s: 0.6 }, w: 3 }); B(EKMEK, tE + 0.2, 0.4, '#d9a75a', { tr: { x: X - 390, y: 1620, s: 0.6 } }); C(EKMEK_I, tE + 0.35, 0.2, { tr: { x: X - 390, y: 1620, s: 0.6 }, w: 3 });
    Y('yakalanırlarsa: taş ya da zorla din değiştirme', X, 1880, tt(51, 'yakalarlarsa'), 1.2, { boy: 40, renk: K });
    { const rt = rastgele(57); let TAS = ''; for (let i = 0; i < 4; i++) TAS += yol(puruz(X + 700 + i * 55, 1790 + (i % 2) * 20, 22, 15, 12, 0.3, rt), true) + ' '; C(TAS, tt(51, 'taşlayacaklar'), 0.5, { w: 3 }); B(TAS, tt(51, 'taşlayacaklar') + 0.3, 0.4, '#9c9183', { doku: 'kaya' }); }
    Y('Kehf 18:20 · anlamı (özet)', X, 1940, tt(51, 'yirminci'), 0.5, { boy: 30, renk: A, italik: 1 });
    // pano 3: beğeni + şehir
    const tBg = tt(52, 'beğeni');
    C(BAS, tBg - 0.2, 0.5, { tr: { x: X, y: 2310, s: 1.0 }, w: 5 }); B(BAS, tBg + 0.1, 0.5, '#c0392b', { tr: { x: X, y: 2310, s: 1.0 } });
    Y('BEĞEN', X + 200, 2370, tBg + 0.2, 0.35, { boy: 44, renk: K, kalin: 700, harf: 6 });
    const tD = tt(53, 'dükkânlar');
    [X - 560, X - 300, X + 300, X + 560].forEach((x, j) => { const a = tt(53, j < 2 ? 'şehre' : 'sokaklar') + j * 0.15; C(DUKKAN(0), a, 0.45, { tr: { x, y: 2620, s: 1 }, w: 3 }); B(TENTE(0), a + 0.25, 0.4, j % 2 ? '#2e7d6b' : '#c0392b', { tr: { x, y: 2620 } }); });
    Y('her şey yabancı', X, 2480, tt(53, 'yabancıydı'), 0.5, { boy: 44, font: FONT.E, renk: K });
    Y('Rivayete göre', X - 700, 2400, tl(53), 0.5, { boy: 32, renk: A, italik: 1 });
    Y('tanıdık kimse yok', X + 700, 2480, tt(53, 'tanıdığı'), 0.6, { boy: 36, font: FONT.E, renk: M });
    void tD;
    const tSk = tt(54, 'gümüş');
    C(`M ${X - 300} 2800 L ${X + 300} 2800`, tSk - 0.2, 0.3, { w: 4 });
    C(SIKKE, tSk, 0.4, { tr: { x: X - 60, y: 2760, s: 0.7 }, w: 3 }); B(daire(0, 0, 70), tSk + 0.2, 0.4, '#b8bcc4', { tr: { x: X - 60, y: 2760, s: 0.7 } });
    C(SORU, tt(54, 'şaşkınlıkla'), 0.4, { tr: { x: X + 160, y: 2740, s: 0.5 }, w: 9, renk: K });
    Y('asırlar öncesinin parası', X, 2880, tt(54, 'asırlar'), 0.7, { boy: 40, font: FONT.E, renk: K });
    Y("Şehir artık Allah'a inanıyordu", X, 2970, tt(55, 'şehir'), 1.0, { boy: 44, renk: M, kalin: 700 });
    Y('korkulan dünya bitmişti', X, 3040, tt(55, 'korktukları'), 0.8, { boy: 38, font: FONT.E, renk: K });
  }

  // ================= 6 · ALLAH'IN VAADİ (gece) =================
  {
    const X = SX(6);
    P(X, 540, 56, 58); P(X, 1640, 59, 61); P(X, 2740, 62, 63);
    N(yildiz(X - 950, X + 950, 30, 1000, 90, 71), tl(56, -0.1), 1.6, { renk: GM });
    Y('Kehf 18:21', X, 160, tl(56), 0.5, { boy: 40, renk: GA, kalin: 700, harf: 4 });
    I(X, 320, 560, tt(57, 'allah'), 1.4, { op: 0.6, z: -1 });
    ayet(X, 300, 'لِيَعْلَمُوا أَنَّ وَعْدَ اللَّهِ حَقٌّ', "Bilsinler ki Allah'ın vaadi gerçektir ve kıyamet saatinde hiçbir şüphe yoktur.", 'Kehf 18:21', tt(57, 'böylece'), tt(57, 'allah'), 3.2, { gece: 1, max: 44, arBoy: 84 });
    Y('AHİRET', X, 740, tt(58, 'ahiret'), 0.5, { boy: 90, renk: GA, kalin: 700, harf: 14, parla: 1 });
    Y('yeniden diriliş · hesap', X, 850, tt(58, 'yeniden'), 0.8, { boy: 42, font: FONT.E, renk: GM });
    // pano 2: toprak, uyku-ölüm, yağmur-fidan
    const t59 = tl(59, -0.05);
    const TOP = `M ${X - 960} 1820 C ${X - 500} 1790 ${X + 400} 1840 ${X + 960} 1810 L ${X + 960} 2100 L ${X - 960} 2100 Z`;
    B(TOP, t59, 0.8, '#4a3626', { op: 1, z: -0.5, doku: 'kaya' });
    C(`M ${X - 960} 1820 C ${X - 500} 1790 ${X + 400} 1840 ${X + 960} 1810`, t59 - 0.05, 0.5, { renk: GM, w: 3 });
    Y('Nasıl dirilecek?', X, 1250, tt(59, 'dirilişi'), 0.7, { boy: 56, renk: GA, kalin: 700 });
    Y('yıllarca toprağın altında', X - 560, 1900, tt(59, 'toprağın'), 0.8, { boy: 38, font: FONT.E, renk: GM });
    Y('Cevap gözlerinin önündeydi', X, 1330, tl(60), 0.9, { boy: 40, font: FONT.E, renk: GA });
    ay(X - 640, 1440, 1.3, tt(60, 'uyku'));
    Y('uyku = küçük ölüm', X - 640, 1580, tt(60, 'uyku', 0.3), 0.6, { boy: 42, font: FONT.E, renk: GM });
    gunes(X + 640, 1440, 0.6, tt(60, 'uyanış'), '#f0b13a', GM);
    Y('uyanış = küçük diriliş', X + 640, 1580, tt(60, 'uyanış', 0.3), 0.6, { boy: 42, font: FONT.E, renk: GA });
    const tY = tt(61, 'yağmurla');
    C(BULUT, tY - 0.3, 0.5, { tr: { x: X, y: 1480, s: 1.1 }, renk: GM, w: 3 }); B(BULUT, tY - 0.1, 0.5, '#6e7d96', { tr: { x: X, y: 1480, s: 1.1 }, op: 0.9 });
    C(YAGMUR, tY, 0.5, { tr: { x: X, y: 1480, s: 1.1 }, renk: GS, w: 3 });
    [-300, -100, 100, 300].forEach((dx, j) => { C(FIDAN, tt(61, 'canlanır') + j * 0.15, 0.4, { tr: { x: X + dx, y: 1760, s: 0.7 }, renk: '#8fd07a', w: 4 }); });
    Y('Fâtır 35:9 · anlamı (özet)', X, 1960, tt(61, 'fâtır'), 0.6, { boy: 32, renk: GA, italik: 1 });
    // pano 3: mescit
    const t62 = tl(62, -0.05), r = rastgele(73);
    const sirt = []; for (let x = X - 960; x <= X + 960; x += 24) sirt.push([x, 2920 - 380 * Math.max(0, 1 - Math.abs(x - X) / 900) ** 1.2 + (r() - 0.5) * 14]);
    B(yol([...sirt, [X + 960, 3200], [X - 960, 3200]], true), t62, 0.9, '#56627c', { op: 1, z: -1, doku: 'kaya' });
    C(yol(sirt), t62 - 0.05, 0.6, { renk: GM, w: 3 });
    const AG = yol(puruz(X, 2850, 90, 60, 28, 0.2, r), true);
    C(AG, t62 + 0.5, 0.4, { renk: '#05070c', w: 4 }); B(AG, t62 + 0.7, 0.4, '#020306', { op: 1 });
    const tMs = tt(62, 'mescit');
    C(MESCIT, tMs - 0.2, 0.7, { tr: { x: X, y: 2440, s: 0.9 }, renk: GM, w: 4 }); B(MESCIT, tMs + 0.2, 0.6, '#c9b48a', { tr: { x: X, y: 2440, s: 0.9 }, op: 0.95 });
    Y('tartıştılar…', X - 640, 2330, tt(62, 'tartıştı'), 0.5, { boy: 40, font: FONT.E, renk: GS });
    Y('“üzerlerine bir mescit”', X + 600, 2330, tMs, 0.7, { boy: 40, font: FONT.E, renk: GA });
    I(X, 2850, 420, tt(63, 'hatıraya'), 1.4, { op: 0.75 });
    Y('korku → umut', X - 600, 2700, tt(63, 'korkuyla'), 0.6, { boy: 50, renk: GA, kalin: 700 });
    Y('bir ibret yeri', X + 600, 2700, tt(63, 'ibret'), 0.5, { boy: 44, font: FONT.E, renk: GM });
  }

  // ================= 7 · KAÇ KİŞİYDİLER? (krem) =================
  {
    const X = SX(7);
    P(X, 540, 64, 68); P(X, 1640, 69, 72);
    Y('Kaç kişiydiler?', X, 170, tl(64), 0.7, { boy: 66, renk: K, kalin: 700 });
    const t64 = tl(64, 0.1);
    C(S_MAG, t64, 0.5, { tr: { x: X - 620, y: 190, s: 1.0 }, w: 4 }); B(S_MAG, t64 + 0.3, 0.5, '#2a2016', { tr: { x: X - 620, y: 190, s: 1.0 }, doku: 'kaya' });
    C(SORU, tt(64, 'yirmi', -0.2), 0.6, { tr: { x: X + 620, y: 200, s: 0.45 }, w: 9, renk: A });
    const kart = (n, x, a, et, dash) => {
      Y(String(n), x - 70, 400, a, 0.25, { boy: 120, renk: M, kalin: 700 });
      Y('+', x + 10, 390, a + 0.25, 0.1, { boy: 60, renk: A });
      C(KOPEK, a + 0.3, 0.45, { tr: { x: x + 110, y: 380, s: 0.35 }, w: 4 }); B(KOPEK, a + 0.5, 0.4, '#a87a4a', { tr: { x: x + 110, y: 380, s: 0.35 } });
      if (et) Y(et, x, 480, a + 0.6, 0.5, { boy: 32, font: FONT.E, renk: K });
      if (dash) C(daire(0, 0, 150), a + 0.6, 0.3, { tr: { x, y: 370 }, w: 2, renk: '#a89a80', kalemsiz: true });
    };
    kart(3, X - 640, tt(65, 'üç'), 'karanlığa taş', 1);
    kart(5, X, tt(65, 'beş'), 'karanlığa taş', 1);
    kart(7, X + 640, tt(66, 'yedi'), '', 0);
    ayet(X, 620, 'قُلْ رَبِّي أَعْلَمُ بِعِدَّتِهِمْ', 'De ki: Onların sayısını Rabbim daha iyi bilir.', 'Kehf 18:22', tt(66, 'de'), tt(66, 'onların'), 1.6, { arBoy: 64, boy: 40, max: 60 });
    const t67 = tt(67, 'yedi');
    C(daire(0, 0, 150), t67, 0.4, { tr: { x: X + 640, y: 370 }, w: 6, renk: '#2e7d4f' });
    Y('bazı müfessirler: 7?', X + 640, 480, tt(67, 'müfessirler'), 0.6, { boy: 32, font: FONT.E, renk: '#2e7d4f' });
    Y('İnce bir ayrıntı', X - 640, 560, tl(67), 0.5, { boy: 34, renk: A, italik: 1 });
    Y('Kesin sayı verilmez · açık bilgiyle yetin', X, 880, tt(68, 'kesin'), 1.2, { boy: 42, renk: K, kalin: 700 });
    cizik(X, 905, 760, tt(68, 'tartışmaya'), A);
    // pano 2: inşallah
    Y('bir ders daha', X - 620, 1300, tt(69, 'ders'), 0.5, { boy: 40, font: FONT.E, renk: K });
    const t69 = tt(69, 'hemen');
    B(KITAP, t69 + 0.3, 0.6, '#f3e6c6', { tr: { x: X + 640, y: 1290, s: 0.8 }, op: 0.95 }); C(KITAP, t69 + 0.2, 0.6, { tr: { x: X + 640, y: 1290, s: 0.8 }, w: 3.5 }); C(KITAP_S, t69 + 0.7, 0.4, { tr: { x: X + 640, y: 1290, s: 0.8 }, w: 2.2, renk: '#6b5536' });
    Y('Kehf 18:23-24', X, 1230, tl(69), 0.5, { boy: 44, renk: A, kalin: 700, harf: 4 });
    const tYr = tt(70, 'yarın');
    C(TAKVIM, tYr - 0.2, 0.5, { tr: { x: X - 620, y: 1530, s: 0.9 }, w: 4 }); B(TAKVIM_U, tYr + 0.1, 0.4, '#c0392b', { tr: { x: X - 620, y: 1530, s: 0.9 } }); C(TAKVIM_H, tYr + 0.3, 0.2, { tr: { x: X - 620, y: 1530, s: 0.9 }, w: 6 });
    Y('YARIN', X - 620, 1560, tYr + 0.3, 0.4, { boy: 64, renk: M, kalin: 700 });
    const tIn = tt(70, 'ancak');
    I(X + 300, 1420, 480, tIn - 0.2, 1.2, { op: 0.55, z: -1 });
    Y('إِلَّا أَنْ يَشَاءَ اللَّهُ', X + 300, 1450, tIn - 0.1, 0.6, { boy: 96, font: FONT.AR, renk: A, rtl: 1, parla: 1 });
    Y('ancak Allah dilerse', X + 300, 1550, tIn + 0.4, 0.6, { boy: 44, renk: M });
    Y('İNŞALLAH', X + 300, 1650, tt(70, 'dilerse', 0.3), 0.5, { boy: 66, renk: K, kalin: 700, harf: 10 });
    Y('Kehf 18:23-24 · anlamı (özet)', X + 300, 1710, tt(70, 'unuttuğunda'), 0.5, { boy: 30, renk: A, italik: 1 });
    kumsaati(X - 620, 1830, 0.45, tt(71, 'yıllar'));
    Y('bir gün sandılar → yıllar', X + 100, 1830, tt(71, 'gençler'), 1.0, { boy: 42, font: FONT.E, renk: K });
    Y('inşallah: kabul', X + 680, 1830, tt(71, 'inşallah'), 0.5, { boy: 38, font: FONT.E, renk: A });
    Y('Yarın gelecek mi?', X - 620, 1960, tl(72), 0.5, { boy: 36, font: FONT.E, renk: K });
    Y('Yarını bilen yalnız Allah', X + 100, 1950, tt(72, 'bilen'), 0.8, { boy: 46, renk: M, kalin: 700 });
  }

  // ================= 8 · NE KADAR KALDILAR? (gece) =================
  {
    const X = SX(8);
    P(X, 540, 73, 75); P(X, 1640, 76, 78);
    N(yildiz(X - 950, X + 950, 30, 2100, 120, 81), tl(73, -0.1), 1.8, { renk: GM });
    Y('ثَلَاثَ مِائَةٍ سِنِينَ وَازْدَادُوا تِسْعًا', X, 260, tt(73, 'mağaralarında'), 0.7, { boy: 76, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
    Y('300 + 9', X, 430, tt(73, 'dokuz'), 0.6, { boy: 120, renk: GM, kalin: 700 });
    Y('Kehf 18:25 · anlamı (özet)', X, 500, tt(73, 'eklediler'), 0.5, { boy: 30, renk: GA, italik: 1 });
    gunes(X - 640, 700, 0.55, tt(74, 'güneş'), '#f0b13a', GM);
    Y('300 güneş yılı', X - 640, 840, tt(74, 'güneş', 0.3), 0.5, { boy: 42, renk: GM, kalin: 700 });
    ay(X + 640, 700, 1.4, tt(74, 'ay'));
    Y('≈ 309 ay yılı', X + 640, 840, tt(74, 'yaklaşık'), 0.5, { boy: 42, renk: GA, kalin: 700 });
    C(OK_SAG, tt(74, 'denk'), 0.4, { tr: { x: X, y: 690, s: 0.6 }, renk: GA, w: 4 });
    Y('Bazı tefsirlere göre', X, 620, tl(74), 0.5, { boy: 32, renk: GA, italik: 1 });
    Y('365 gün − 354 gün ≈ 11 gün', X, 740, tt(75, 'ay'), 0.9, { boy: 44, font: FONT.E, renk: GM });
    // pano 2: Allah daha iyi bilir + hadis
    I(X, 1300, 560, tt(76, 'allah') - 0.2, 1.3, { op: 0.6, z: -1 });
    ayet(X, 1280, 'قُلِ اللَّهُ أَعْلَمُ بِمَا لَبِثُوا', 'Ne kadar kaldıklarını en iyi Allah bilir; göklerin ve yerin gaybı O’na aittir.', 'Kehf 18:26', tt(76, 'yirmi'), tt(76, 'ne'), 3.4, { gece: 1, max: 44, arBoy: 80 });
    Y('teslimiyet', X - 620, 1600, tt(77, 'teslimiyetle'), 0.5, { boy: 52, font: FONT.E, renk: GA });
    const tKt = tt(78, 'kehf');
    B(KITAP, tKt, 0.6, '#f3e6c6', { tr: { x: X - 560, y: 1820, s: 0.9 }, op: 0.95 }); C(KITAP, tKt - 0.05, 0.5, { tr: { x: X - 560, y: 1820, s: 0.9 }, renk: GM, w: 3.5 });
    Y('ilk 10 ayet', X - 560, 1950, tt(78, 'ilk'), 0.5, { boy: 40, renk: GA, kalin: 700 });
    Y("Müslim, Salâtü'l-müsâfirîn 257", X + 380, 1800, tt(78, 'müslim'), 0.8, { boy: 38, renk: GA, italik: 1 });
    Y('ezberleyen fitneden korunur', X + 380, 1880, tt(78, 'ezberleyen'), 0.8, { boy: 40, font: FONT.E, renk: GM });
  }

  // ================= 9 · CEVAP + KAPANIŞ (krem) =================
  {
    const X = SX(9);
    P(X, 540, 79, 83); P(X, 1640, 84, 86); P(X, 2740, 87, 87);
    Y('Uyku mu, uyanış mı?', X, 170, tt(79, 'uyku'), 0.9, { boy: 66, renk: M, kalin: 700 });
    ay(X - 560, 330, 1.2, tt(79, 'uyku'));
    Y('A) Uyku', X - 560, 450, tt(79, 'uyku', 0.3), 0.4, { boy: 40, font: FONT.E });
    gunes(X + 560, 330, 0.55, tt(79, 'uyanış'));
    Y('B) Uyanış', X + 560, 450, tt(79, 'uyanış', 0.3), 0.4, { boy: 40, font: FONT.E });
    const tC = tt(80, 'b,');
    C(daire(0, 0, 130), tC - 0.1, 0.45, { tr: { x: X + 560, y: 360 }, renk: '#2e7d4f', w: 7 });
    C(ONAY, tC + 0.35, 0.25, { tr: { x: X + 700, y: 260, s: 1.3 }, renk: '#2e7d4f', w: 10 });
    Y('UYANIŞ × 3', X, 330, tt(80, 'üç'), 0.5, { boy: 60, renk: K, kalin: 700, harf: 6 });
    const kol = (x, a, et, alt) => { Y(et, x, 880, a + 0.4, 0.5, { boy: 40, renk: K, kalin: 700, harf: 3 }); Y(alt, x, 940 - 10, a + 0.8, 0.5, { boy: 30, font: FONT.E, renk: M }); };
    const t81 = tt(81, 'birinci');
    C(KAPI, t81, 0.7, { tr: { x: X - 620, y: 690, s: 0.6 }, w: 3.5 }); B(KAPI_ACIK, t81 + 0.3, 0.4, '#f0c96a', { tr: { x: X - 620, y: 690, s: 0.6 }, op: 0.9 });
    kol(X - 620, t81, '1 · ŞEHİRDE', 'ayağa kalkmak');
    const t82 = tt(82, 'ikinci');
    C(S_MAG, t82, 0.5, { tr: { x: X, y: 700, s: 2.2 }, w: 4 }); B(S_MAG, t82 + 0.2, 0.5, '#2a2016', { tr: { x: X, y: 700, s: 2.2 }, doku: 'kaya' }); I(X, 700, 240, t82 + 0.5, 1.0, { op: 0.8 });
    kol(X, t82, '2 · MAĞARADA', 'asırlar sonra uyanmak');
    Y('vaat gerçek', X - 300, 560, tt(82, 'vaadinin'), 0.5, { boy: 32, font: FONT.E, renk: K });
    const t83 = tt(83, 'üçüncü');
    C(`M ${X + 480} 790 L ${X + 760} 790`, t83, 0.3, { w: 3 }); C(`M ${X + 540} 790 A 80 80 0 0 1 ${X + 700} 790`, t83 + 0.2, 0.4, { w: 4, renk: K }); B(`M ${X + 540} 790 A 80 80 0 0 1 ${X + 700} 790 Z`, t83 + 0.4, 0.4, '#f0b13a');
    kol(X + 620, t83, '3 · HER SABAH', 'küçük bir diriliş');
    I(X + 620, 780, 260, tt(83, 'diriliştir'), 1.2, { op: 0.7 });
    Y('Zümer 39:42 · anlamı (özet)', X + 620, 590, tt(83, 'zümer'), 0.5, { boy: 30, renk: A, italik: 1 });
    // pano 2: dört adım, ömür
    const t84 = tl(84, -0.05);
    C(BASAMAK, t84, 0.9, { tr: { x: X, y: 1560, s: 1 }, w: 4 });
    B(BASAMAK, t84 + 0.3, 0.8, '#d8c39a', { tr: { x: X, y: 1560 }, op: 0.9, doku: 'kaya' });
    [['kalkmak', 'kalkmak', -420, 1610], ['sığınmak', 'sığınmak', -140, 1530], ['dua', 'dua', 140, 1450], ['teslim', 'teslim', 420, 1370]].forEach(([m, k, dx, y]) => Y(m, X + dx, y, tt(84, k), 0.4, { boy: 46, renk: K, kalin: 700 }));
    Y('her çağda, her insan için', X, 1250, tt(84, 'her'), 0.8, { boy: 40, font: FONT.E, renk: M });
    kumsaati(X - 700, 1860, 0.45, tt(85, 'ömrümüz'));
    Y('bir gün sandılar · asırlar geçti', X + 80, 1830, tt(85, 'gençler'), 1.0, { boy: 44, font: FONT.E, renk: K });
    ay(X - 200, 1950, 0.8, tt(86, 'uyku'));
    C(OK_SAG, tt(86, 'uyanış') - 0.2, 0.3, { tr: { x: X + 20, y: 1950, s: 0.8 }, w: 5, renk: A });
    gunes(X + 240, 1950, 0.35, tt(86, 'uyanış'));
    Y('her gün hatırlatır', X + 620, 1960, tt(86, 'hatırlatır', -0.4), 0.6, { boy: 38, font: FONT.E, renk: M });
    // pano 3: kapanış (sağ yarı boş: bitiş ekranı)
    const LX = X - 480;
    Y('Bu video sana bir şey kattıysa', LX, 2420, tl(87, -0.05), 1.2, { boy: 52, renk: M, kalin: 700 });
    const ik = (d, x, a, renk, et) => { C(d, a, 0.42, { tr: { x, y: 2640 }, w: 5 }); B(d, a + 0.22, 0.5, renk, { tr: { x, y: 2640 } }); Y(et, x, 2770, a + 0.42, 0.3, { boy: 36, renk: M, kalin: 700, harf: 4 }); };
    ik(BAS, LX - 300, w(87, 'beğen'), '#c0392b', 'BEĞEN'); ik(ZIL, LX, w(87, 'abone'), '#d4a437', 'ABONE OL'); ik(PAYLAS, LX + 300, w(87, 'sevdiğin'), '#2e7d6b', 'PAYLAŞ');
    Y('belki onun da aradığı cevap budur', LX, 2880, w(87, 'belki'), 1.2, { boy: 42, font: FONT.E, renk: K });
    Y('EZELDEN EBEDE', LX, 2980, le(87) + 0.3, 0.8, { boy: 44, renk: A, kalin: 700, harf: 12 });
    kamera.push({ t: le(87) + 4, x: X, y: 2760, z: 1.03 });
  }

  // kamera: pano geçişleri (2026-12-08 boş kare hatasının düzeltmesi)
  // Eski pano dolu kalırken kamera iki panoyu birlikte gösterecek kadar uzaklaşır; yeni panoda ilk çizimler
  // geniş planda başlar, yeterince mürekkep oluşunca yeni panoya yakınlaşır. Bütün zamanlar işlemlerin
  // (yani ses kelimelerinin) zamanından türetilir.
  const sonAnahtar = kamera.pop();
  const pan = []; for (let i = 0; i < kamera.length; i += 2) pan.push({ v: kamera[i], h: kamera[i + 1] });
  const capaK = (o) => {
    if (o.k === 'yazi' || o.k === 'isik') return [o.x, o.y];
    if (o.k === 'nokta') return o.pts?.[0];
    const mm = String(o.d ?? '').match(/M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/); if (!mm) return null;
    const cx = +mm[1], cy = +mm[2]; if (!o.tr) return [cx, cy];
    const sc = o.tr.s ?? 1, an = ((o.tr.r ?? 0) * Math.PI) / 180;
    return [o.tr.x + (cx * Math.cos(an) - cy * Math.sin(an)) * sc, o.tr.y + (cx * Math.sin(an) + cy * Math.cos(an)) * sc];
  };
  const icinde = (p, k) => p && Math.abs(p[0] - k.x) < 1000 / k.z && Math.abs(p[1] - k.y) < 560 / k.z;
  const yeni = [pan[0].v, pan[0].h];
  for (let j = 1; j < pan.length; j++) {
    const o0 = pan[j - 1], n = pan[j], t0 = o0.h.t;
    const yen = ops.filter((o) => o.k !== 'isik' && o.a >= t0 - 3 && icinde(capaK(o), n.v) && !icinde(capaK(o), o0.v)).sort((p, q) => p.a - q.a);
    if (!yen.length) { yeni.push(n.v, n.h); continue; }
    const f = yen[0].a;
    let wsum = 0, g = f + 3;
    for (const o of yen) { wsum += o.k === 'boya' ? 2 : o.k === 'yazi' ? 0.6 : 1; if (wsum >= 2.5) { g = Math.min(g, o.a + o.s * 0.9); break; } }
    const dx = Math.abs(n.v.x - o0.h.x), dy = Math.abs(n.v.y - o0.h.y);
    const zm = Math.min(0.9, 960 / (dx / 2 + 1000), 540 / (dy / 2 + 540));
    let tA = Math.max(t0, f - 1.2), tM1 = tA + 1.1, tM2 = Math.max(tM1 + 0.3, g), tV = tM2 + 1.1;
    const tSon = n.h.t - 0.3;
    if (tV > tSon) { tV = tSon; tM2 = Math.min(tM2, tV - 1.0); tM1 = Math.min(tM1, tM2 - 0.2); tA = Math.min(tA, tM1 - 1.0); }
    tA = Math.max(tA, yeni.at(-1).t + 0.05);
    if (tA > t0 + 0.01) yeni.push({ ...o0.h, t: tA });
    const orta = { x: (o0.h.x + n.v.x) / 2, y: (o0.h.y + n.v.y) / 2, z: zm };
    yeni.push({ ...orta, t: Math.max(tM1, tA + 0.8) }, { ...orta, t: Math.max(tM2, tA + 1.0) }, { ...n.v, t: Math.max(tV, tA + 2.0) }, n.h);
  }
  yeni.push(sonAnahtar);
  kamera.splice(0, kamera.length, ...yeni);
  kamera.sort((p, q) => p.t - q.t);

  const BOL = lines.map((l, i) => [i, l]).filter(([i]) => [5, 13, 24, 34, 45, 56, 64, 73, 79].includes(i));
  const AD = { 5: 'ŞAŞILACAK BİR ŞEY Mİ?', 13: 'BİR ŞEHİR, BİR KARAR', 24: 'MAĞARAYA SIĞINMAK', 34: 'UZUN UYKU', 45: 'UYANIŞ', 56: "ALLAH'IN VAADİ", 64: 'KAÇ KİŞİYDİLER?', 73: 'NE KADAR KALDILAR?', 79: 'CEVAP' };
  const sesler = [];
  for (const [i] of BOL) sesler.push({ t: Math.max(0, ls(i) - 1.3), type: 'whoosh', gain: 0.45 });
  sesler.push({ t: tl(31, -0.2), type: 'nur', dur: 2.4 }, { t: tt(57, 'allah') - 0.2, type: 'nur', dur: 2.4 }, { t: tt(80, 'b,'), type: 'nur', dur: 2.2 });
  const bolumler = [{ t: 0, metin: 'SORU' }, ...BOL.map(([i]) => ({ t: ls(i), metin: AD[i] }))];
  return { ops, kamera, sesler, bolumler };
}
