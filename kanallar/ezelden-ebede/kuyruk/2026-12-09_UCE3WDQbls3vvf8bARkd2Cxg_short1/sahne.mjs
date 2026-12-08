// Ezelden Ebede · Short (dikey 1080x1920): "Ezel ve ebed ne demek?" (Hadîd 57:3, Beyyine 98:7-8)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; Allah için hiçbir simge yok, yalnız hat/yazı. İnsan figürü de çizilmez.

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
// sonsuzluk işareti (lemniskat), birim boy; tr.s ile büyütülür
const SONSUZ = (() => { const p = []; for (let i = 0; i <= 96; i++) { const u = (i / 96) * Math.PI * 2, d = 1 + Math.sin(u) ** 2; p.push([(Math.cos(u) / d) * 100, ((Math.sin(u) * Math.cos(u)) / d) * 100]); } return yol(p); })();
// kalp (hayat), dünya küresi, fidan, ağaç
const KALP = 'M 0 40 C -70 -10 -60 -60 -25 -60 C -8 -60 0 -45 0 -35 C 0 -45 8 -60 25 -60 C 60 -60 70 -10 0 40 Z';
const KURE = daire(0, 0, 80);
const KURE_I = 'M -80 0 C -40 14 40 14 80 0 M -70 -38 C -30 -28 30 -28 70 -38 M -70 38 C -30 48 30 48 70 38 M 0 -80 C -40 -40 -40 40 0 80 M 0 -80 C 40 -40 40 40 0 80';
const KITA = 'M -50 -30 C -30 -52 0 -40 -6 -18 C -12 0 -40 6 -50 -10 Z M 14 8 C 36 -6 60 10 50 30 C 40 48 16 40 14 24 Z';
const TOPRAK = 'M -170 30 C -120 -12 120 -12 170 30 C 120 48 -120 48 -170 30 Z';
const FIDAN = 'M 0 20 C -4 -20 4 -60 0 -110';
const YAPRAK = 'M 0 -70 C -30 -90 -70 -80 -80 -60 C -50 -50 -20 -52 0 -70 Z M 0 -100 C 30 -125 70 -118 80 -96 C 50 -84 20 -88 0 -100 Z';
const AGAC = 'M -10 60 L -8 -10 L 8 -10 L 10 60 Z';
const TAC = 'M 0 -110 C 50 -112 80 -70 70 -30 C 64 0 30 6 0 0 C -30 6 -64 0 -70 -30 C -80 -70 -50 -112 0 -110 Z';
const IZ = 'M 0 -22 C 12 -22 14 -6 12 8 C 10 22 -10 22 -12 8 C -14 -6 -12 -22 0 -22 Z';
const OK = 'M -60 0 L 60 0 M 40 -16 L 60 0 L 40 16';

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

  // ---------- zaman şeridi: tüm tuvali y=1500'de boydan boya geçen altın çizgi (uçuşlarda da kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk: A, w: 16, kalemsiz: true, z: 1.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk: A, w: 6, kalemsiz: true, z: 1.5 });
  };

  // ================= 0 · SORU (krem) · x≈540 =================
  B(daire(0, -40, 150), 0, 1.0, '#e8c77a', { tr: { x: 540, y: 470 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 500, s: 1.1 }, w: 20 });
  serit(60, 1000, 0.1, 1.0);
  Y('Ezel', 540, 760, w(0, 'ezel'), 0.45, { boy: 130, kalin: 700, renk: K });
  Y('ne demek?', 540, 870, w(0, 'ne'), 0.55, { boy: 80, kalin: 700 });
  const tA = w(0, 'çok');
  C(KUM + ' ' + KUM_C, tA - 0.1, 0.6, { tr: { x: 290, y: 1070, s: 0.55 }, w: 4 });
  B(KUM_ALT, tA + 0.3, 0.5, '#d9a73a', { tr: { x: 290, y: 1070, s: 0.55 } });
  B(KUM_UST, tA + 0.4, 0.4, '#d9a73a', { tr: { x: 290, y: 1070, s: 0.55 }, op: 0.6 });
  Y('A) çok eski', 290, 1225, tA + 0.15, 0.45, { boy: 46, font: FONT.E });
  Y('bir zaman', 290, 1280, w(0, 'zaman'), 0.4, { boy: 46, font: FONT.E });
  const tB = w(0, 'hiç');
  C(SONSUZ, tB - 0.1, 0.8, { tr: { x: 790, y: 1070, s: 1.7 }, renk: A, w: 9 });
  I(790, 1070, 150, tB + 0.4, 0.8, { op: 0.4, z: -1 });
  Y('B) hiç başlamamış', 790, 1225, tB + 0.15, 0.6, { boy: 46, font: FONT.E });
  Y('bir önce', 790, 1280, w(0, 'önce'), 0.4, { boy: 46, font: FONT.E });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1365, w(1, 'cevap'), 0.7, { boy: 46, font: FONT.E, renk: K });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 200, y: 1370, s: 0.6 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 200, y: 1370, s: 0.6 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 890, y: 1370, s: 0.6 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 890, y: 1370, s: 0.6 } });

  // ================= 1 · ZAMAN ÇİZGİSİ (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  Y('Bir çizgi düşün', 2540, 360, w(2, 'çizgi'), 0.6, { boy: 64, kalin: 700 });
  const tCz = w(2, 'çizgi') + 0.3;
  C('M 2150 820 L 2930 820', tCz, 0.7, { w: 7 });
  C('M 2180 800 L 2150 820 L 2180 840', w(2, 'geçmişe'), 0.2, { w: 7 });
  C('M 2900 800 L 2930 820 L 2900 840', w(2, 'geleceğe'), 0.2, { w: 7 });
  Y('GEÇMİŞ', 2270, 760, w(2, 'geçmişe'), 0.45, { boy: 40, renk: K, kalin: 700, harf: 4 });
  Y('GELECEK', 2810, 760, w(2, 'geleceğe'), 0.5, { boy: 40, renk: K, kalin: 700, harf: 4 });
  C('M 2540 790 L 2540 850', w(2, 'uzanıyor'), 0.25, { w: 6, renk: A });
  Y('şimdi', 2540, 900, w(2, 'uzanıyor') + 0.2, 0.35, { boy: 34, font: FONT.E, renk: A });
  // satır 3: dünya · yıldızlar · sen (her birinin çizgide bir başlangıç noktası var)
  const tDn = w(3, 'dünyanın');
  C(KURE + ' ' + KURE_I, tDn - 0.05, 0.6, { tr: { x: 2280, y: 1090, s: 0.95 }, w: 3.5 });
  B(KURE, tDn + 0.25, 0.5, '#5d8fb0', { tr: { x: 2280, y: 1090, s: 0.95 }, op: 0.75 });
  B(KITA, tDn + 0.45, 0.4, '#6f9a4e', { tr: { x: 2280, y: 1090, s: 0.95 }, op: 0.9 });
  Y('dünya', 2280, 1230, tDn + 0.4, 0.35, { boy: 38, font: FONT.E });
  N([[2280, 820, 9]], w(3, 'başlangıcı'), 0.3, { renk: K });
  const tYl = w(3, 'yıldızların'), ry = rastgele(31), yild = [];
  for (let i = 0; i < 18; i++) yild.push([2470 + ry() * 150, 1010 + ry() * 150, 2 + ry() * 4]);
  B(daire(2545, 1090, 95), tYl - 0.1, 0.5, '#1c2433', { op: 0.9 });
  N(yild, tYl, 0.7, { renk: '#ffe3a0', parla: 1 });
  Y('yıldızlar', 2545, 1230, tYl + 0.3, 0.35, { boy: 38, font: FONT.E });
  N([[2440, 820, 9]], tYl + 0.2, 0.3, { renk: K });
  const tSn = w(3, 'senin');
  C(KALP, tSn - 0.05, 0.5, { tr: { x: 2800, y: 1100, s: 1.2 }, w: 4 });
  B(KALP, tSn + 0.2, 0.5, '#c0392b', { tr: { x: 2800, y: 1100, s: 1.2 } });
  Y('sen', 2800, 1230, tSn + 0.3, 0.3, { boy: 38, font: FONT.E });
  N([[2660, 820, 9]], tSn + 0.3, 0.3, { renk: K });
  Y('her şeyin bir başlangıcı var', 2540, 1330, w(3, 'de') + 0.1, 0.8, { boy: 40, font: FONT.E, renk: A });
  // satır 4: öncesinde ne vardı? → ezel
  Y('Öncesinde', 2540, 480, w(4, 'öncesinde'), 0.5, { boy: 60, renk: K, kalin: 700 });
  Y('ne vardı?', 2540, 560, w(4, 'ne'), 0.45, { boy: 60, renk: K, kalin: 700 });
  C('M 2150 820 C 2120 820 2110 820 2080 820', w(4, 'vardı') + 0.3, 0.4, { w: 5, renk: A });
  C(SORU, w(4, 'vardı'), 0.6, { tr: { x: 2200, y: 640, s: 0.45 }, w: 9, renk: A });
  Y('← ezel?', 2290, 700, w(4, 'ezele'), 0.5, { boy: 44, font: FONT.E, renk: A });

  // ================= 2 · CEVAP: EZEL ∞ EBED (gece) · x≈4540 =================
  serit(3000, 5000, L(5) - 0.8, 1.4);
  const r2 = rastgele(57), yildiz2 = [];
  for (let i = 0; i < 70; i++) yildiz2.push([4010 + r2() * 1060, 240 + r2() * 1180, 1.2 + r2() * 2.4]);
  N(yildiz2, L(5) - 0.5, 1.6, { renk: GM, z: -2 });
  Y('CEVAP', 4540, 330, w(5, 'cevap') + 0.3, 0.45, { boy: 62, renk: GA, kalin: 700, harf: 10 });
  Y('hiç başlamamış bir önce', 4540, 430, w(5, 'hiç'), 0.8, { boy: 52, renk: GM });
  const tEz = w(5, 'ezel');
  C(SONSUZ, tEz - 0.2, 1.0, { tr: { x: 4540, y: 760, s: 3.6 }, renk: GA, w: 12 });
  I(4540, 760, 380, tEz + 0.3, 1.2, { op: 0.55, z: -1 });
  Y('EZEL', 4300, 1010, tEz, 0.4, { boy: 76, renk: GA, kalin: 700, harf: 6, parla: 1 });
  Y('öncesizlik', 4300, 1090, w(5, 'öncesizliktir'), 0.5, { boy: 42, font: FONT.E, renk: GM });
  Y('başı yok', 4300, 1160, w(5, 'başlangıcı'), 0.45, { boy: 38, font: FONT.E, renk: GS });
  Y('EBED', 4790, 1010, w(5, 'ebed'), 0.4, { boy: 76, renk: GA, kalin: 700, harf: 6, parla: 1 });
  Y('sonrasızlık', 4790, 1090, w(5, 'sonrasızlık'), 0.5, { boy: 42, font: FONT.E, renk: GM });
  Y('sonu yok', 4790, 1160, w(5, 'sonu') - 0.25, 0.4, { boy: 38, font: FONT.E, renk: GS });
  C('M 4120 1290 L 4960 1290 M 4150 1270 L 4120 1290 L 4150 1310 M 4930 1270 L 4960 1290 L 4930 1310', w(5, 'ise'), 0.6, { renk: GA, w: 5 });
  Y('ezelden ebede', 4540, 1380, w(5, 'sonu') + 0.15, 0.6, { boy: 44, font: FONT.E, renk: GA });

  // ================= 3 · HADÎD 57:3 + KELÂM (gece) · x≈6540 =================
  serit(5000, 7000, L(6) - 0.8, 1.4);
  const r3 = rastgele(91), yildiz3 = [];
  for (let i = 0; i < 50; i++) yildiz3.push([6010 + r3() * 1060, 240 + r3() * 1180, 1 + r3() * 2.2]);
  N(yildiz3, L(6) - 0.5, 1.4, { renk: GM, z: -2 });
  const tHd = w(6, 'hadîd');
  const CERCEVE = 'M 6170 380 L 6910 380 L 6910 860 L 6170 860 Z M 6190 400 L 6890 400 L 6890 840 L 6190 840 Z';
  C(CERCEVE, tHd - 0.1, 0.9, { renk: GA, w: 3 });
  N([[6170, 380, 7], [6910, 380, 7], [6910, 860, 7], [6170, 860, 7]], tHd + 0.6, 0.4, { renk: GA, parla: 1 });
  Y('HADÎD SURESİ', 6540, 330, tHd + 0.1, 0.5, { boy: 44, renk: GA, kalin: 700, harf: 6 });
  const tAr = w(6, 'anlamı');
  I(6540, 560, 300, tAr - 0.2, 1.0, { op: 0.45, z: -1 });
  Y('هُوَ الْأَوَّلُ وَالْآخِرُ', 6540, 580, tAr - 0.2, 0.8, { boy: 84, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('O, ilk ve sondur.', 6540, 720, w(6, 'ilk'), 0.7, { boy: 58, renk: GM, kalin: 700 });
  Y('Hadîd 57:3 (özet)', 6540, 800, w(6, 'sondur'), 0.5, { boy: 32, renk: GA, italik: 1 });
  const tKl = w(7, 'kelâm');
  C(KITAP, tKl - 0.05, 0.5, { tr: { x: 6540, y: 990, s: 0.6 }, renk: GM, w: 3.5 });
  B(KITAP, tKl + 0.2, 0.5, '#f3e6c6', { tr: { x: 6540, y: 990, s: 0.6 }, op: 0.9 });
  C(KITAP_S, tKl + 0.4, 0.4, { tr: { x: 6540, y: 990, s: 0.6 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('Kelâm âlimlerine göre', 6540, 1100, w(7, 'âlimleri'), 0.7, { boy: 42, font: FONT.E, renk: GA });
  Y('ezelî', 6340, 1210, w(7, 'ezelîdir'), 0.4, { boy: 64, renk: GM, kalin: 700 });
  Y('ve', 6540, 1210, w(7, 've'), 0.2, { boy: 40, font: FONT.E, renk: GS });
  Y('ebedî', 6740, 1210, w(7, 'ebedîdir'), 0.4, { boy: 64, renk: GM, kalin: 700 });
  Y('ne başı var, ne sonu', 6540, 1320, w(7, 'başı'), 0.8, { boy: 44, font: FONT.E, renk: GA });

  // ================= 4 · İNSAN: BAŞLANGIÇ VAR, SON YOK (krem) · x≈8540 =================
  serit(7000, 9000, L(8) - 0.8, 1.4);
  B(daire(8540, 640, 200), L(8) - 0.5, 1.0, '#e8c77a', { op: 0.35, z: -1 });
  Y('İnsan', 8540, 330, w(8, 'insan'), 0.45, { boy: 70, renk: K, kalin: 700 });
  Y('ezelî değil', 8540, 410, w(8, 'değildir'), 0.5, { boy: 44, font: FONT.E });
  const tYr = w(8, 'yaratıldı');
  C(TOPRAK, w(8, 'gün') - 0.1, 0.5, { tr: { x: 8540, y: 700 }, w: 4 });
  B(TOPRAK, w(8, 'gün') + 0.2, 0.5, '#8a5a32', { tr: { x: 8540, y: 700 }, doku: 'kaya' });
  C(FIDAN, tYr, 0.45, { tr: { x: 8540, y: 700 }, w: 6, renk: '#3d5a24' });
  C(YAPRAK, tYr + 0.35, 0.5, { tr: { x: 8540, y: 700 }, w: 3.5, renk: '#3d5a24' });
  B(YAPRAK, tYr + 0.6, 0.5, '#6f9a4e', { tr: { x: 8540, y: 700 } });
  Y('bir gün yaratıldı', 8540, 810, tYr + 0.2, 0.6, { boy: 42, font: FONT.E, renk: K });
  const tBs = w(8, 'başlangıcı');
  N([[8220, 900, 14]], tBs, 0.3, { renk: K });
  C('M 8220 900 L 8780 900', tBs + 0.2, 0.6, { w: 7 });
  Y('başlangıç', 8220, 960, tBs + 0.1, 0.4, { boy: 34, font: FONT.E, renk: K });
  // satır 9: Beyyine 98:7-8 · ebedî kalacak
  const tBy = w(9, 'beyyine');
  Y('خَالِدِينَ فِيهَا أَبَدًا', 8540, 1070, tBy, 0.8, { boy: 66, font: FONT.AR, renk: A, rtl: 1 });
  Y('cennetlerde ebedî kalacaklar', 8540, 1160, w(9, 'iman'), 0.9, { boy: 44, renk: M });
  Y('Beyyine 98:7-8 (özet)', 8540, 1225, w(9, 'iyi'), 0.5, { boy: 30, renk: A, italik: 1 });
  const tCn = w(9, 'cennetlerde');
  const IRMAK = 'M 8150 1400 C 8260 1360 8360 1430 8480 1390 C 8600 1350 8720 1430 8930 1385 L 8930 1425 C 8720 1465 8600 1395 8480 1430 C 8360 1468 8260 1400 8150 1440 Z';
  C(IRMAK, tCn - 0.1, 0.6, { w: 3, renk: '#2c5d7c' });
  B(IRMAK, tCn + 0.2, 0.5, '#7fb3cf', { op: 0.9 });
  for (const [x, k] of [[8250, 0], [8830, 0.25]]) {
    C(AGAC + ' ' + TAC, tCn + 0.3 + k, 0.5, { tr: { x, y: 1300, s: 0.8 }, w: 3.5, renk: '#3d5a24' });
    B(TAC, tCn + 0.55 + k, 0.5, '#6f9a4e', { tr: { x, y: 1300, s: 0.8 } });
  }
  const tEb = w(9, 'ebedî');
  C('M 8780 900 L 8950 900', tEb, 0.4, { w: 7, renk: A });
  C('M 8925 880 L 8950 900 L 8925 920', tEb + 0.35, 0.2, { w: 7, renk: A });
  Y('ebed', 8890, 960, tEb + 0.2, 0.4, { boy: 36, font: FONT.E, renk: A });

  // ================= 5 · EBEDE YÜRÜYORUZ + KAPANIŞ (krem) · x≈10540 =================
  serit(9000, 11100, L(10) - 0.8, 1.4);
  I(10540, 560, 360, L(10) - 0.5, 1.2, { op: 0.6, z: -1 });
  C('M 10140 560 L 10940 560', L(10) - 0.4, 0.6, { w: 3, renk: A });
  Y('ezelden gelmedik', 10540, 320, w(10, 'ezelden'), 0.7, { boy: 50, font: FONT.E, renk: M });
  Y('ama ebede yürüyoruz', 10540, 410, w(10, 'ama'), 0.8, { boy: 54, renk: K, kalin: 700 });
  const tYy = w(10, 'yürüyoruz');
  const YOL = 'M 10300 1010 L 10520 570 L 10560 570 L 10780 1010 Z';
  B(YOL, tYy - 0.6, 0.6, '#d8c19a', { op: 0.8, z: -0.5 });
  C('M 10300 1010 L 10520 570 M 10780 1010 L 10560 570', tYy - 0.7, 0.5, { w: 4 });
  for (let i = 0; i < 7; i++) {
    const k = i / 7, x = 10540 + (i % 2 ? 22 : -22) * (1 - k), y = 960 - k * 360, s = 1 - k * 0.75;
    C(IZ, tYy - 0.3 + i * 0.14, 0.18, { tr: { x, y, s }, w: 3, kalemsiz: true });
    B(IZ, tYy - 0.2 + i * 0.14, 0.25, '#6b4a2a', { tr: { x, y, s }, op: 0.8 });
  }
  const tKn = words.filter((q) => q.line === 10 && q.w.toLocaleLowerCase('tr').startsWith('ezelden'))[1]?.s ?? w(10, 'buradan');
  Y('EZELDEN EBEDE', 10540, 1120, tKn - 0.1, 0.8, { boy: 76, renk: A, kalin: 700, harf: 8, parla: 1 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1260, s: 0.8 }, w: 5 });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1260, s: 0.8 } });
    Y(etiket, x, 1360, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 10540 - 300, w(11, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 10540, w(11, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 10540 + 300, w(11, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 10540, 1445, w(11, 'belki'), 1.0, { boy: 38, font: FONT.E, renk: K });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 930, 1.04); Kk(L(1) - 0.2, 540, 950, 1.0); Kk(L(2) - 0.7, 540, 960, 1.0);
  ucus(L(2) - 0.7, 2540, 900, 1.0);
  Kk(L(4) - 0.2, 2540, 930, 1.0); Kk(L(5) - 0.7, 2540, 940, 1.02);
  ucus(L(5) - 0.7, 4540, 920, 1.0);
  Kk(L(6) - 0.7, 4540, 940, 1.03);
  ucus(L(6) - 0.7, 6540, 900, 1.0);
  Kk(L(8) - 0.7, 6540, 940, 1.02);
  ucus(L(8) - 0.7, 8540, 920, 1.0);
  Kk(L(10) - 0.7, 8540, 940, 1.02);
  ucus(L(10) - 0.7, 10540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 10540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(5), L(6), L(8), L(10)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(5, 'ezel') - 0.15, type: 'nur', dur: 2.4 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem → gece (cevap + ayet) → krem
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [3250, KR], [3850, GC], [7250, GC], [7850, KR]];
