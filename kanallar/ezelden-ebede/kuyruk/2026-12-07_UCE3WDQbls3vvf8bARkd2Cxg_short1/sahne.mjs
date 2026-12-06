// Ezelden Ebede · Short (dikey 1080x1920): "Ashâb-ı Kehf ne kadar uyudu?" (Kehf 18:9-26)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; mağaradaki gençler de çizilmez: yalnız mekân, nesne, ışık ve yazı.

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
// güneş: daire + ışınlar
const GUNES_D = daire(0, 0, 60);
let GUNES_I = '';
for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; GUNES_I += `M ${f1(Math.cos(a) * 78)} ${f1(Math.sin(a) * 78)} L ${f1(Math.cos(a) * (i % 2 ? 105 : 120))} ${f1(Math.sin(a) * (i % 2 ? 105 : 120))} `; }
// kum saati
const KUM = 'M -90 -130 L 90 -130 L 90 -115 C 90 -40 15 -20 15 0 C 15 20 90 40 90 115 L 90 130 L -90 130 L -90 115 C -90 40 -15 20 -15 0 C -15 -20 -90 -40 -90 -115 Z';
const KUM_C = 'M -112 -148 L 112 -148 L 112 -130 L -112 -130 Z M -112 130 L 112 130 L 112 148 L -112 148 Z M -100 -130 L -100 130 M 100 -130 L 100 130';
const KUM_UST = 'M -62 -98 L 62 -98 C 42 -50 12 -20 0 -6 C -12 -20 -42 -50 -62 -98 Z';
const KUM_ALT = 'M -76 122 C -50 62 50 62 76 122 Z';
// takvim yaprağı
const TAKVIM = 'M -140 -160 L 140 -160 L 140 160 L -140 160 Z';
const TAKVIM_U = 'M -140 -160 L 140 -160 L 140 -85 L -140 -85 Z';
const TAKVIM_H = 'M -80 -185 L -80 -140 M 80 -185 L 80 -140';
// yatan köpek (yandan, ön ayaklar uzanmış)
const KOPEK = 'M -150 22 C -152 -26 -96 -50 -24 -46 C 26 -44 58 -40 78 -62 C 94 -82 128 -82 140 -60 L 162 -54 C 174 -48 168 -36 152 -34 L 136 -30 C 126 -18 116 -8 112 6 L 204 10 C 220 12 220 30 204 30 L 92 30 C 40 32 -60 34 -122 32 C -142 32 -150 30 -150 22 Z';
const KOPEK_I = 'M 94 -70 L 100 -94 L 114 -72 M -150 12 C -182 2 -198 -14 -204 -32 M 112 18 L 196 20 M 136 -54 L 138 -54';

export function sahneKur(words, lines) {
  const w = (li, on) => { const k = on.toLocaleLowerCase('tr'); const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k)); if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; } return x.s; };
  const L = (i) => lines[i].start;
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });

  // ================= 0 · SORU (krem) · x≈540 =================
  B(daire(0, -40, 160), 0, 1.0, '#e8c77a', { tr: { x: 540, y: 560 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 590, s: 1.2 }, w: 20 });
  Y('Ne kadar', 540, 860, w(0, 'ne'), 0.55, { boy: 92, kalin: 700 });
  Y('uyudular?', 540, 965, w(0, 'uyudu'), 0.6, { boy: 92, kalin: 700, renk: K });
  const tA = w(0, 'bir');
  C(GUNES_D + ' ' + GUNES_I, tA - 0.1, 0.55, { tr: { x: 290, y: 1150, s: 0.8 }, w: 4 });
  B(GUNES_D, tA + 0.2, 0.5, '#f0b13a', { tr: { x: 290, y: 1150, s: 0.8 } });
  Y('A) Bir gün', 290, 1300, tA + 0.15, 0.45, { boy: 48, font: FONT.E });
  const tB = w(0, 'üç');
  C(KUM + ' ' + KUM_C, tB - 0.1, 0.6, { tr: { x: 780, y: 1150, s: 0.6 }, w: 4 });
  B(KUM_ALT, tB + 0.3, 0.5, '#d9a73a', { tr: { x: 780, y: 1150, s: 0.6 } });
  B(KUM_UST, tB + 0.4, 0.4, '#d9a73a', { tr: { x: 780, y: 1150, s: 0.6 }, op: 0.6 });
  Y('B) 300+ yıl', 780, 1300, tB + 0.2, 0.5, { boy: 48, font: FONT.E });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1390, w(1, 'cevap'), 0.7, { boy: 50, font: FONT.E, renk: K });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 420, y: 1470, s: 0.7 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 420, y: 1470, s: 0.7 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 660, y: 1480, s: 0.7 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 660, y: 1480, s: 0.7 } });

  // ================= 1 · ŞEHİR, DAĞ, MAĞARA (gece) · x≈2540 =================
  const r = rastgele(18);
  const LX = 2260, RX = 3040, PX = 2700, TOP = 640, BASE = 1430;
  const sirt = [];
  for (let i = 0; i <= 70; i++) {
    const x = LX + ((RX - LX) * i) / 70, u = 1 - Math.abs(x - PX) / (x < PX ? PX - LX : RX - PX);
    let y = BASE - (BASE - TOP) * Math.pow(Math.max(0, u), 1.2);
    y += (r() - 0.5) * 14 * (0.3 + u) + 9 * Math.sin(x / 31) + 6 * Math.sin(x / 11);
    sirt.push([x, Math.min(BASE, y)]);
  }
  sirt[0][1] = BASE; sirt[70][1] = BASE;
  const DAG = yol([...sirt, [LX, BASE]], true);
  const GOLGE = yol([...sirt.filter((p) => p[0] <= PX), [PX - 120, BASE], [LX, BASE]], true);
  let CATLAK = '';
  for (let i = 0; i < 26; i++) { let x = 2380 + r() * 560, y = 820 + r() * 560; const seg = [[x, y]]; for (let k = 0; k < 3; k++) { x += (x < PX ? 1 : -1) * (6 + r() * 20); y += 6 + r() * 16; seg.push([x, y]); } CATLAK += yol(seg) + ' '; }
  const AGIZ = yol(puruz(2700, 980, 70, 48, 28, 0.25, r), true);
  let EVLER = ''; const PENCERE = [];
  for (let i = 0; i < 6; i++) { const x = 2060 + i * 40 + r() * 8, en = 28 + r() * 12, h = 30 + r() * 40, y = 1500; EVLER += `M ${f1(x)} ${f1(y)} L ${f1(x)} ${f1(y - h)} L ${f1(x + en / 2)} ${f1(y - h - 14)} L ${f1(x + en)} ${f1(y - h)} L ${f1(x + en)} ${f1(y)} `; PENCERE.push([x + en * 0.5, y - h * 0.5, 3]); }
  const yildiz = []; for (let i = 0; i < 70; i++) { const x = 2010 + r() * 1060, y = 240 + r() * 520; yildiz.push([x, y, 1.2 + r() * 2.4]); }

  N(yildiz, L(2) + 0.9, 2.0, { renk: GM, z: -2 });
  Y('KEHF SURESİ', 2540, 330, w(2, 'kehf') + 0.4, 0.55, { boy: 60, renk: GA, kalin: 700, harf: 6 });
  Y('kehf = mağara', 2540, 405, w(2, 'anlatır'), 0.55, { boy: 40, font: FONT.E, renk: GM });
  Y('bir grup genç', 2540, 480, w(2, 'grup'), 0.5, { boy: 44, font: FONT.E, renk: GS });
  Y('inançları uğruna', 2540, 550, w(2, 'inançları'), 0.6, { boy: 44, font: FONT.E, renk: GA });
  const tSe = w(2, 'şehirden');
  B(yol([[2040, 1510], [2320, 1510], [2320, 1440], [2040, 1440]], true), tSe + 0.1, 0.5, '#1c2433', { op: 0.9, z: -0.5 });
  C(EVLER, tSe - 0.05, 0.5, { renk: GM, w: 3 });
  N(PENCERE, tSe + 0.4, 0.4, { renk: '#ffcf7a', parla: 1 });
  Y('ŞEHİR', 2180, 1430, tSe + 0.5, 0.35, { boy: 32, renk: GA, kalin: 700, harf: 6, z: 4 });
  const tAy = w(2, 'ayrılıp');
  B(DAG, tAy - 0.2, 1.0, '#56627c', { op: 1, z: -1, ux: 2700, uy: 700, doku: 'kaya' });
  C(yol(sirt), tAy - 0.25, 0.6, { renk: GM, w: 4 });
  B(GOLGE, tAy + 0.3, 0.7, '#0e1420', { op: 0.55, z: -0.9 });
  T(GOLGE, tAy + 0.5, 0.5, { renk: '#05080f', ara: 8, op: 0.5, w: 2 });
  C(CATLAK, tAy + 0.6, 0.4, { renk: '#0a0e16', w: 2.4, kalemsiz: true });
  C('M 2330 1440 C 2420 1380 2480 1300 2560 1210 C 2620 1140 2660 1080 2690 1030', tAy + 0.3, 0.6, { renk: GA, w: 4, op: 0.85 });
  const tMg = w(2, 'mağaraya');
  C(AGIZ, tMg - 0.05, 0.4, { renk: '#05070c', w: 4 });
  B(AGIZ, tMg + 0.2, 0.45, '#020306', { op: 1, z: 0.5 });
  C(AGIZ, tMg + 0.3, 0.3, { renk: '#000', w: 14, z: 0.4, kalemsiz: true, bulanik: 6 });
  Y('MAĞARA', 2840, 900, w(2, 'sığındı'), 0.5, { boy: 36, renk: GA, kalin: 700, harf: 5 });
  // satır 3: dua · derin uyku (kamera mağaraya yaklaşır)
  Y('dua ettiler', 2700, 840, w(3, 'dua'), 0.6, { boy: 36, font: FONT.E, renk: GA });
  C(AY, w(3, 'allah') - 0.1, 0.4, { tr: { x: 2930, y: 760, s: 0.9 }, renk: GM, w: 3 });
  B(AY, w(3, 'allah') + 0.15, 0.45, '#f4e7c3', { tr: { x: 2930, y: 760, s: 0.9 }, op: 0.95, z: -1.5 });
  I(2930, 760, 150, w(3, 'allah') + 0.2, 1.0, { renk: 'krem', op: 0.4, z: -1.6 });
  I(2700, 985, 120, w(3, 'derin'), 1.2, { op: 0.3 });
  Y('derin uyku', 2700, 1140, w(3, 'uykuya') - 0.1, 0.6, { boy: 44, renk: GM, kalin: 700, harf: 3 });
  C('M -150 0 C -50 10 50 -8 150 2', w(3, 'daldırdı'), 0.35, { tr: { x: 2700, y: 1170 }, renk: GA, w: 4 });

  // ================= 2 · GÜNEŞ VE MAĞARA AĞZI (krem) · x≈4540 =================
  const r2 = rastgele(42);
  const dis = [], ic = [];
  for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * Math.PI; dis.push([4540 + Math.cos(a) * 380 * (1 + (r2() - 0.5) * 0.06), 1400 + Math.sin(a) * 700 * (1 + (r2() - 0.5) * 0.05)]); }
  for (let i = 0; i <= 30; i++) { const a = Math.PI + (i / 30) * Math.PI; ic.push([4540 + Math.cos(a) * 190 * (1 + (r2() - 0.5) * 0.08), 1400 + Math.sin(a) * 420 * (1 + (r2() - 0.5) * 0.06)]); }
  const KEMER = yol(dis, true) + ' ' + yol(ic, true);
  const ICI = yol(ic, true);
  const tMa = w(4, 'mağaranın');
  B(ICI, tMa + 0.2, 0.5, '#1a120c', { op: 1, z: -1 });
  B(KEMER, tMa + 0.1, 0.9, '#8a7558', { op: 1, z: -0.8, kural: 'evenodd', doku: 'kaya', ux: 4540, uy: 900 });
  C(yol(dis) + ' ' + yol(ic), tMa - 0.1, 0.6, { w: 4 });
  T(yol(dis, true) + ' ' + yol(ic, true), tMa + 0.6, 0.5, { kural: 'evenodd', op: 0.4, aci: 35 });
  C('M 4120 1400 L 4960 1400', tMa + 0.4, 0.3, { w: 4 });
  const tGd = w(4, 'güneş') + 0.5;
  C(GUNES_D + ' ' + GUNES_I, tGd - 0.05, 0.5, { tr: { x: 4880, y: 520, s: 0.7 }, w: 4 });
  B(GUNES_D, tGd + 0.25, 0.45, '#f0b13a', { tr: { x: 4880, y: 520, s: 0.7 } });
  Y('doğarken: sağdan', 4780, 350, w(4, 'doğarken'), 0.6, { boy: 40, font: FONT.E, renk: K });
  C('M 4880 620 C 4960 760 4990 900 4960 1060', w(4, 'sağından'), 0.45, { renk: A, w: 5 });
  C('M 4960 1060 L 4940 1030 M 4960 1060 L 4985 1035', w(4, 'sağından') + 0.45, 0.15, { renk: A, w: 5 });
  const tBt = w(4, 'batarken');
  C(GUNES_D + ' ' + GUNES_I, tBt - 0.05, 0.5, { tr: { x: 4200, y: 520, s: 0.7 }, w: 4 });
  B(GUNES_D, tBt + 0.25, 0.45, '#d9642a', { tr: { x: 4200, y: 520, s: 0.7 } });
  Y('batarken: soldan', 4300, 350, tBt + 0.1, 0.6, { boy: 40, font: FONT.E, renk: K });
  C('M 4200 620 C 4120 760 4090 900 4120 1060', w(4, 'solundan'), 0.45, { renk: A, w: 5 });
  C('M 4120 1060 L 4140 1030 M 4120 1060 L 4095 1035', w(4, 'solundan') + 0.45, 0.15, { renk: A, w: 5 });
  I(4540, 600, 260, w(4, 'ışık'), 1.0, { renk: 'krem', op: 0.6, z: -1 });
  Y('içerisi gölgede', 4540, 1230, w(4, 'dokunmazdı') - 0.1, 0.6, { boy: 36, font: FONT.E, renk: GM, z: 4 });
  // satır 5: köpek
  Y('ve köpekleri', 4540, 620, w(5, 'köpekleri'), 0.5, { boy: 42, font: FONT.E, renk: K });
  const tKp = w(5, 'girişte');
  C(KOPEK, tKp, 0.8, { tr: { x: 4540, y: 1362 }, w: 4, z: 5 });
  B(KOPEK, tKp + 0.45, 0.6, '#b08a5a', { tr: { x: 4540, y: 1362 }, op: 1, z: 4.5 });
  T(KOPEK, tKp + 0.8, 0.4, { tr: { x: 4540, y: 1362 }, op: 0.4, z: 4.7, kalemsiz: true });
  C(KOPEK_I, w(5, 'ayaklarını'), 0.4, { tr: { x: 4540, y: 1362 }, w: 3.5, z: 5 });
  Y('Kehf 18:17-18 (özet)', 4540, 1480, w(5, 'yatıyordu'), 0.6, { boy: 32, renk: A, italik: 1 });

  // ================= 3 · NE KADAR KALDIK? (krem) · x≈6540 =================
  const tUy = w(6, 'uyandıklarında') + 0.45;
  B('M -170 0 A 170 170 0 0 1 170 0 Z', tUy + 0.1, 0.6, '#f0b13a', { tr: { x: 6540, y: 1460 }, op: 0.8 });
  C('M -170 0 A 170 170 0 0 1 170 0 M -400 0 L 400 0', tUy - 0.05, 0.6, { tr: { x: 6540, y: 1460 }, w: 4 });
  C('M -240 -60 L -300 -90 M -200 -140 L -250 -200 M -120 -200 L -140 -270 M 0 -220 L 0 -300 M 120 -200 L 140 -270 M 200 -140 L 250 -200 M 240 -60 L 300 -90', tUy + 0.4, 0.5, { tr: { x: 6540, y: 1460 }, renk: A, w: 4 });
  I(6540, 1440, 300, tUy + 0.3, 1.0, { op: 0.5, z: -1 });
  Y('Ne kadar kaldık?', 6540, 420, w(6, 'ne'), 0.65, { boy: 76, kalin: 700, renk: K });
  Y('لَبِثْنَا يَوْمًا أَوْ بَعْضَ يَوْمٍ', 6540, 590, w(6, 'bir') - 0.2, 0.7, { boy: 60, font: FONT.AR, renk: A, rtl: 1 });
  Y('Bir gün ya da günün bir kısmı', 6540, 700, w(6, 'günün'), 0.9, { boy: 46 });
  Y('Kehf 18:19 (özet)', 6540, 775, w(6, 'dediler') - 0.2, 0.5, { boy: 32, renk: A, italik: 1 });
  const tTk = w(6, 'gün') + 0.1;
  B(TAKVIM, tTk + 0.2, 0.5, '#fbf3df', { tr: { x: 6540, y: 1060, s: 0.8 }, op: 1, z: -0.5 });
  B(TAKVIM_U, tTk + 0.3, 0.45, '#b5402e', { tr: { x: 6540, y: 1060, s: 0.8 }, op: 0.9 });
  C(TAKVIM + ' ' + TAKVIM_U + ' ' + TAKVIM_H, tTk, 0.6, { tr: { x: 6540, y: 1060, s: 0.8 }, w: 4 });
  Y('1', 6540, 1140, tTk + 0.6, 0.3, { boy: 130, kalin: 700 });
  Y('GÜN', 6540, 1015, tTk + 0.7, 0.3, { boy: 34, kalin: 700, renk: GM, harf: 6 });

  // ================= 4 · CEVAP (gece) · x≈8540 =================
  Y('CEVAP', 8540, 320, w(7, 'cevap') + 0.4, 0.45, { boy: 62, renk: GA, kalin: 700, harf: 10 });
  Y('300 + 9 yıl', 8540, 510, w(7, 'üç'), 0.7, { boy: 128, renk: GM, kalin: 700, parla: 1 });
  C('M -280 0 C -100 10 100 -8 280 4', w(7, 'aşkın'), 0.35, { tr: { x: 8540, y: 550 }, renk: GA, w: 7 });
  const tKh = w(7, 'kehf');
  Y('وَلَبِثُوا فِي كَهْفِهِمْ ثَلَاثَ مِائَةٍ سِنِينَ', 8540, 690, tKh, 0.9, { boy: 50, font: FONT.AR, renk: GA, rtl: 1 });
  Y('وَازْدَادُوا تِسْعًا', 8540, 775, tKh + 0.8, 0.5, { boy: 50, font: FONT.AR, renk: GA, rtl: 1 });
  Y('300 yıl kaldılar,', 8540, 880, w(7, 'kaldılar') - 0.3, 0.6, { boy: 48, renk: GM });
  Y('dokuz yıl da eklendi.', 8540, 945, w(7, 'dokuz'), 0.7, { boy: 48, renk: GM });
  Y('Kehf 18:25 (özet)', 8540, 1015, w(7, 'eklendi'), 0.5, { boy: 32, renk: GA, italik: 1 });
  const tKs = w(7, 'anlamı');
  C(KUM + ' ' + KUM_C, tKs, 0.7, { tr: { x: 8540, y: 1270, s: 0.8 }, renk: GM, w: 4 });
  B(KUM_ALT, tKs + 0.4, 0.6, '#d9a73a', { tr: { x: 8540, y: 1270, s: 0.8 } });
  B(KUM_UST, tKs + 0.5, 0.5, '#d9a73a', { tr: { x: 8540, y: 1270, s: 0.8 }, op: 0.5 });
  C('M 0 -6 L 0 70', tKs + 0.7, 0.4, { tr: { x: 8540, y: 1270, s: 0.8 }, renk: '#d9a73a', w: 3, kalemsiz: true });
  I(8540, 1270, 260, tKs + 0.5, 1.0, { op: 0.35, z: -1 });
  // satır 8: güneş yılı · ay yılı (kamera aşağı iner)
  const yildiz4 = []; const r4 = rastgele(77); for (let i = 0; i < 60; i++) yildiz4.push([8010 + r4() * 1060, 1700 + r4() * 1000, 1 + r4() * 2.2]);
  N(yildiz4, L(8) + 0.6, 1.5, { renk: GM, z: -2 });
  const tTf = w(8, 'tefsirlere');
  Y('Bazı tefsirlere göre', 8540, 1760, tTf - 0.2, 0.7, { boy: 44, font: FONT.E, renk: GA });
  C(KITAP, tTf + 0.2, 0.5, { tr: { x: 8540, y: 1900, s: 0.7 }, renk: GM, w: 3.5 });
  B(KITAP, tTf + 0.4, 0.5, '#f3e6c6', { tr: { x: 8540, y: 1900, s: 0.7 }, op: 0.9 });
  C(KITAP_S, tTf + 0.6, 0.4, { tr: { x: 8540, y: 1900, s: 0.7 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  const tGn = w(8, 'güneş');
  C(GUNES_D + ' ' + GUNES_I, tGn - 0.1, 0.5, { tr: { x: 8300, y: 2160, s: 0.8 }, renk: GM, w: 4 });
  B(GUNES_D, tGn + 0.2, 0.45, '#f0b13a', { tr: { x: 8300, y: 2160, s: 0.8 } });
  I(8300, 2160, 180, tGn + 0.2, 0.8, { op: 0.5, z: -1 });
  Y('300 güneş yılı', 8300, 2330, tGn + 0.1, 0.6, { boy: 42, renk: GM, kalin: 700 });
  const tAyy = w(8, 'ay');
  C(AY, tAyy - 0.1, 0.45, { tr: { x: 8790, y: 2160, s: 1.6 }, renk: GM, w: 3 });
  B(AY, tAyy + 0.2, 0.45, '#f4e7c3', { tr: { x: 8790, y: 2160, s: 1.6 }, op: 0.95 });
  I(8790, 2160, 160, tAyy + 0.2, 0.8, { renk: 'krem', op: 0.45, z: -1 });
  Y('≈ 309 ay yılı', 8790, 2330, w(8, 'yaklaşık'), 0.6, { boy: 42, renk: GA, kalin: 700 });
  Y('aynı süre, iki takvim', 8540, 2480, w(8, 'dokuz'), 0.6, { boy: 42, font: FONT.E, renk: GM });

  // ================= 5 · ALLAH BİLİR + KAPANIŞ (krem) · x≈10540 =================
  Y('Kehf 18:26', 10540, 330, w(9, 'kehf'), 0.5, { boy: 40, renk: A, italik: 1 });
  const tAr = w(9, 'ayet');
  I(10540, 500, 380, tAr - 0.1, 1.2, { op: 0.6, z: -1 });
  Y('اللَّهُ أَعْلَمُ بِمَا لَبِثُوا', 10540, 530, tAr - 0.1, 0.8, { boy: 78, font: FONT.AR, renk: A, rtl: 1, parla: 1 });
  Y('Ne kadar kaldıklarını', 10540, 680, w(9, 'ne'), 0.7, { boy: 54, renk: M });
  Y('en iyi Allah bilir.', 10540, 755, w(9, 'en'), 0.7, { boy: 54, renk: K, kalin: 700 });
  Y('(özet)', 10540, 815, w(9, 'bilir'), 0.3, { boy: 30, renk: A, italik: 1 });
  Y('“bir gün”', 10300, 960, w(10, 'bir'), 0.5, { boy: 52, font: FONT.E, renk: M });
  C('M -60 0 L 60 0 M 40 -16 L 60 0 L 40 16', w(10, 'sandıkları'), 0.35, { tr: { x: 10540, y: 945 }, renk: A, w: 5 });
  Y('asırlar', 10780, 960, w(10, 'asırlardı'), 0.5, { boy: 56, renk: K, kalin: 700 });
  const tOm = w(10, 'ömrümüz');
  C(KUM + ' ' + KUM_C, tOm - 0.1, 0.6, { tr: { x: 10540, y: 1180, s: 0.65 }, w: 4 });
  B(KUM_ALT, tOm + 0.3, 0.5, '#d9a73a', { tr: { x: 10540, y: 1180, s: 0.65 } });
  B(KUM_UST, tOm + 0.4, 0.4, '#d9a73a', { tr: { x: 10540, y: 1180, s: 0.65 }, op: 0.5 });
  Y('ömür de böyle geçer', 10540, 1360, w(10, 'hızlı'), 0.7, { boy: 46, font: FONT.E, renk: M });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1660 }, w: 5 });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1660 } });
    Y(etiket, x, 1790, a + 0.42, 0.3, { boy: 34, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 10540 - 300, w(11, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 10540, w(11, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 10540 + 300, w(11, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 10540, 1900, w(11, 'belki'), 1.0, { boy: 38, font: FONT.E, renk: K });
  Y('EZELDEN EBEDE', 10540, 1990, w(11, 'cevap'), 0.7, { boy: 42, renk: A, kalin: 700, harf: 10 });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 940, 1.05); Kk(L(1) - 0.2, 540, 960, 1.0); Kk(L(2) - 0.7, 540, 980, 1.0);
  ucus(L(2) - 0.7, 2540, 960, 1.0);
  Kk(L(3) - 0.1, 2560, 960, 1.0); Kk(L(3) + 1.4, 2700, 990, 1.45); Kk(L(4) - 0.7, 2700, 1000, 1.5);
  ucus(L(4) - 0.7, 4540, 960, 1.0);
  Kk(L(5) - 0.1, 4540, 970, 1.0); Kk(L(6) - 0.7, 4540, 1000, 1.03);
  ucus(L(6) - 0.7, 6540, 940, 1.0);
  Kk(L(7) - 0.7, 6540, 960, 1.03);
  ucus(L(7) - 0.7, 8540, 900, 1.0);
  Kk(L(8) - 0.6, 8540, 930, 1.0);
  ucus(L(8) - 0.6, 8540, 2140, 1.0);
  Kk(L(9) - 0.7, 8540, 2160, 1.0);
  ucus(L(9) - 0.7, 10540, 820, 1.0);
  Kk(L(11) - 0.3, 10540, 920, 1.0);
  ucus(L(11) - 0.3, 10540, 1500, 1.0);
  Kk(lines.at(-1).end + 4, 10540, 1520, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(4), L(6), L(7), L(8), L(9)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(7, 'üç') - 0.15, type: 'nur', dur: 2.4 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem → gece → krem → gece → krem
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [1250, KR], [1850, GC], [3250, GC], [3850, KR], [7250, KR], [7850, GC], [9250, GC], [9850, KR]];
