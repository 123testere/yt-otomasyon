// Ezelden Ebede · Short (dikey 1080x1920): "Zaman nedir?" (Augustinus, İtiraflar XI.14.17, XI.20.26, XI.26.33 · Asr 103:1-3)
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
const GUNES_D = daire(0, 0, 60);
let GUNES_I = '';
for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; GUNES_I += `M ${f1(Math.cos(a) * 78)} ${f1(Math.sin(a) * 78)} L ${f1(Math.cos(a) * (i % 2 ? 105 : 120))} ${f1(Math.sin(a) * (i % 2 ? 105 : 120))} `; }
const KURE = daire(0, 0, 80);
const KURE_I = 'M -80 0 C -40 14 40 14 80 0 M -70 -38 C -30 -28 30 -28 70 -38 M -70 38 C -30 48 30 48 70 38 M 0 -80 C -40 -40 -40 40 0 80 M 0 -80 C 40 -40 40 40 0 80';
const YILDIZ = (r) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.42 : r; p.push([Math.cos(a) * k, Math.sin(a) * k]); } return yol(p, true); };
// duvar saati (kadran + 12 çentik + rakam yerleri), akrep ve yelkovan ayrı
const SAAT_D = daire(0, 0, 170);
const SAAT_IC = daire(0, 0, 150);
let SAAT_C = '';
for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r1 = i % 5 ? 140 : 122; SAAT_C += `M ${f1(Math.cos(a) * r1)} ${f1(Math.sin(a) * r1)} L ${f1(Math.cos(a) * 148)} ${f1(Math.sin(a) * 148)} `; }
const kol = (deg, uz, en) => { const a = ((deg - 90) * Math.PI) / 180, nx = -Math.sin(a) * en, ny = Math.cos(a) * en; return `M ${f1(nx)} ${f1(ny)} L ${f1(Math.cos(a) * uz)} ${f1(Math.sin(a) * uz)} L ${f1(-nx)} ${f1(-ny)} Z`; };
const ORTA = daire(0, 0, 10);
// kum saati (çerçeve, üst kum, alt kum yığını, akan ince çizgi)
const KUM = 'M -80 -130 L 80 -130 L 80 -118 C 80 -50 14 -14 14 0 C 14 14 80 50 80 118 L 80 130 L -80 130 L -80 118 C -80 50 -14 14 -14 0 C -14 -14 -80 -50 -80 -118 Z';
const KUM_C = 'M -100 -145 L 100 -145 L 100 -130 L -100 -130 Z M -100 130 L 100 130 L 100 145 L -100 145 Z M -92 -130 L -92 130 M 92 -130 L 92 130';
const KUM_UST = 'M -60 -80 C -40 -50 -10 -14 0 -6 C 10 -14 40 -50 60 -80 Z';
const KUM_ALT = 'M -70 124 C -40 70 40 70 70 124 Z';
const KUM_DOLU = 'M -78 124 C -70 40 -20 16 -10 8 L 10 8 C 20 16 70 40 78 124 Z';
// kalp (iç dünya), mektup (hatıra), yol ve ufuk (bekleyiş)
const KALP = 'M 0 70 C -110 0 -110 -85 -48 -85 C -18 -85 0 -60 0 -42 C 0 -60 18 -85 48 -85 C 110 -85 110 0 0 70 Z';
const MEKTUP = 'M -110 -70 L 110 -70 L 110 70 L -110 70 Z M -110 -70 L 0 10 L 110 -70';
const YOL = 'M -150 120 L -18 -60 M 150 120 L 18 -60 M 0 100 L 0 70 M 0 40 L 0 20 M 0 0 L 0 -12 M 0 -30 L 0 -38';
const UFUK = 'M -170 -60 L 170 -60';
const DOGAN = 'M -50 -60 A 50 50 0 0 1 50 -60 Z';
// ikindi: alçak güneş + ufuk tepeleri
const UFUK_T = 'M -420 60 C -300 -10 -180 20 -60 -5 C 60 -30 200 30 420 -10 L 420 140 L -420 140 Z';
// sarmal (ruhun uzanımı)
let SARMAL = 'M 0 0'; for (let i = 1; i <= 160; i++) { const a = i * 0.16, r = 4 + i * 1.35; SARMAL += ` L ${f1(Math.cos(a) * r)} ${f1(Math.sin(a) * r)}`; }
const CERCEVE_K = (w2, h2) => `M ${-w2} ${-h2} L ${w2} ${-h2} L ${w2} ${h2} L ${-w2} ${h2} Z`;
const ZINCIR = 'M -60 0 C -60 -24 -20 -24 -10 0 C -20 24 -60 24 -60 0 Z M 60 0 C 60 -24 20 -24 10 0 C 20 24 60 24 60 0 Z M -24 0 L 24 0';
const BUYUTEC = daire(0, 0, 80) + ' ' + daire(0, 0, 66) + ' M 58 58 L 150 150 L 168 132 L 76 40';

export function sahneKur(words, lines) {
  const w = (li, on) => { const k = on.toLocaleLowerCase('tr'); const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k)); if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; } return x.s; };
  const w2 = (li, on, n = 1) => { const k = on.toLocaleLowerCase('tr'); const x = words.filter((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k))[n]; return x ? x.s : w(li, on); };
  const L = (i) => lines[i].start;
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });
  const yildizlar = (seed, x0, n, a, s) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * 1060, 240 + r() * 1180, 1.2 + r() * 2.4]); N(p, a, s, { renk: GM, z: -2 }); };

  // ---------- düşünce şeridi: tuvali y=1500'de boydan boya geçen altın çizgi (uçuşlarda kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk: A, w: 16, kalemsiz: true, z: 1.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk: A, w: 6, kalemsiz: true, z: 1.5 });
  };
  const saat = (x, y, s, a, renk, kadran, ak, yel) => {
    const tr = { x, y, s };
    B(SAAT_D, a + 0.2, 0.5, kadran, { tr, op: 0.95 });
    C(SAAT_D + ' ' + SAAT_IC, a - 0.05, 0.6, { tr, renk, w: 5 });
    C(SAAT_C, a + 0.4, 0.5, { tr, renk, w: 3, kalemsiz: true });
    B(kol(ak, 80, 9), a + 0.7, 0.3, renk, { tr, op: 1 });
    B(kol(yel, 128, 6), a + 0.8, 0.3, renk, { tr, op: 1 });
    B(ORTA, a + 0.9, 0.2, '#b9862a', { tr, op: 1 });
  };

  // ================= 0 · SORU (krem) · x≈540 =================
  B(daire(0, -40, 150), 0, 1.0, '#e8c77a', { tr: { x: 540, y: 470 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 500, s: 1.1 }, w: 20 });
  serit(60, 1000, 0.1, 1.0);
  Y('Zaman', 540, 770, w(0, 'zaman'), 0.5, { boy: 130, kalin: 700, renk: K });
  Y('nedir?', 540, 880, w(0, 'nedir'), 0.5, { boy: 80, kalin: 700 });
  const tA = w(0, 'saatin');
  saat(290, 1060, 0.62, tA - 0.15, M, '#f6ecd4', 300, 60);
  Y('A) saatin içinde', 290, 1225, w(0, 'akan'), 0.55, { boy: 44, font: FONT.E });
  const tB = w(0, 'senin');
  C(KALP, tB - 0.15, 0.55, { tr: { x: 790, y: 1065, s: 1.05 }, renk: K, w: 5 });
  B(KALP, tB + 0.2, 0.5, '#d9785f', { tr: { x: 790, y: 1065, s: 1.05 }, op: 0.85 });
  I(790, 1050, 170, w(0, 'içinde') + 0.1, 0.8, { op: 0.5, z: -1 });
  Y('B) senin içinde', 790, 1225, w(0, 'içinde'), 0.55, { boy: 44, font: FONT.E });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1340, w(1, 'cevap'), 0.7, { boy: 46, font: FONT.E, renk: K });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 200, y: 1360, s: 0.6 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 200, y: 1360, s: 0.6 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 890, y: 1360, s: 0.6 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 890, y: 1360, s: 0.6 } });

  // ================= 1 · AUGUSTİNUS, İTİRAFLAR XI (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  const tAu = w(2, 'augustinus');
  Y('Augustinus', 2540, 330, tAu, 0.6, { boy: 72, renk: K, kalin: 700 });
  Y('354-430', 2540, 395, tAu + 0.5, 0.4, { boy: 34, renk: A, italik: 1 });
  const tIt = w(2, 'itiraflar');
  C(KITAP, tIt - 0.1, 0.6, { tr: { x: 2540, y: 560, s: 0.95 }, w: 3.5 });
  B(KITAP, tIt + 0.2, 0.5, '#f3e6c6', { tr: { x: 2540, y: 560, s: 0.95 }, op: 0.9 });
  C(KITAP_S, tIt + 0.4, 0.4, { tr: { x: 2540, y: 560, s: 0.95 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('İtiraflar, XI. kitap', 2540, 710, tIt + 0.3, 0.6, { boy: 38, renk: A, italik: 1 });
  const tKm = w(2, 'kimse');
  Y('“Kimse sormazsa', 2540, 860, tKm, 0.5, { boy: 56, renk: M, italik: 1 });
  Y('biliyorum;', 2540, 935, w(2, 'biliyorum'), 0.4, { boy: 56, renk: M, italik: 1, kalin: 700 });
  C('M -150 0 C -50 8 50 -6 150 2', w(2, 'biliyorum') + 0.4, 0.3, { tr: { x: 2540, y: 960 }, renk: A, w: 6 });
  Y('soran birine açıklamak', 2540, 1060, w(2, 'soran'), 0.6, { boy: 52, renk: M, italik: 1 });
  Y('istersem', 2540, 1130, w(2, 'istersem'), 0.4, { boy: 52, renk: M, italik: 1 });
  Y('bilmiyorum.”', 2540, 1215, w(2, 'bilmiyorum'), 0.45, { boy: 60, renk: K, italik: 1, kalin: 700 });
  C(SORU, w(2, 'bilmiyorum') + 0.3, 0.5, { tr: { x: 2850, y: 1250, s: 0.45 }, w: 9, renk: A });
  Y('İtiraflar XI, 14', 2540, 1330, w(2, 'bilmiyorum') + 0.5, 0.4, { boy: 32, renk: A, italik: 1 });

  // ================= 2 · GEÇMİŞ / ŞİMDİ / GELECEK (gece) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  yildizlar(41, 4010, 55, L(3) - 0.5, 1.4);
  Y('Düşün', 4540, 330, w(3, 'düşün'), 0.4, { boy: 60, renk: GA, kalin: 700 });
  // kum saati ortada
  const tGc = w(3, 'geçmiş');
  const trK = { x: 4540, y: 760, s: 1.25 };
  C(KUM + ' ' + KUM_C, tGc - 0.3, 0.7, { tr: trK, renk: GM, w: 3.5 });
  B(KUM_C, tGc + 0.1, 0.4, '#8a6a3e', { tr: trK, op: 0.95 });
  B(KUM, tGc + 0.2, 0.5, '#9fb0c8', { tr: trK, op: 0.25 });
  B(KUM_UST, tGc + 0.4, 0.5, '#e6c46c', { tr: trK, op: 0.95 });
  B(KUM_ALT, tGc + 0.5, 0.5, '#e6c46c', { tr: trK, op: 0.95 });
  C('M 0 0 L 0 110', tGc + 0.6, 0.4, { tr: trK, renk: GA, w: 2.5, kalemsiz: true });
  // geçmiş: solda soluk, üstü çizili
  Y('GEÇMİŞ', 4250, 1020, tGc, 0.45, { boy: 50, renk: GS, kalin: 700, harf: 4 });
  Y('artık yok', 4250, 1085, w(3, 'artık'), 0.45, { boy: 42, font: FONT.E, renk: GS });
  C('M 4140 1010 L 4360 1000', w(3, 'yok') + 0.1, 0.3, { renk: '#c0392b', w: 5 });
  const tGl = w(3, 'gelecek');
  Y('GELECEK', 4830, 1020, tGl, 0.45, { boy: 50, renk: GS, kalin: 700, harf: 4 });
  Y('henüz yok', 4830, 1085, w(3, 'henüz'), 0.45, { boy: 42, font: FONT.E, renk: GS });
  C('M 4700 1010 L 4960 1000', w(3, 'henüz') + 0.5, 0.3, { renk: '#c0392b', w: 5 });
  const tSm = w(3, 'şimdi');
  I(4540, 1230, 200, tSm, 0.8, { op: 0.6, z: -1 });
  N([[4540, 1230, 9]], tSm, 0.3, { renk: GA, parla: 1 });
  Y('ŞİMDİ', 4540, 1180, tSm, 0.4, { boy: 56, renk: GA, kalin: 700, harf: 6, parla: 1 });
  Y('bir an bile durmuyor', 4540, 1330, w(3, 'durmuyor') - 0.4, 0.7, { boy: 44, font: FONT.E, renk: GM });
  C('M 4250 1400 L 4830 1400 M 4790 1380 L 4830 1400 L 4790 1420', w(3, 'durmuyor'), 0.5, { renk: GA, w: 4 });

  // ================= 3 · SAAT: YALNIZ HAREKET (krem) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tSa = w(4, 'saatin');
  saat(6540, 640, 1.55, tSa - 0.1, M, '#f6ecd4', 280, 120);
  T(SAAT_D, tSa + 0.6, 0.5, { tr: { x: 6540, y: 640, s: 1.55 }, aci: 40, ara: 12, op: 0.18 });
  const tKl = w(4, 'kolları');
  C('M 120 -150 A 190 190 0 0 1 190 -20', tKl + 0.2, 0.4, { tr: { x: 6540, y: 640 }, renk: K, w: 5 });
  C('M 190 -20 L 172 -46 M 190 -20 L 160 -14', tKl + 0.55, 0.2, { tr: { x: 6540, y: 640 }, renk: K, w: 5 });
  C('M -120 150 A 190 190 0 0 1 -190 20', w(4, 'döner'), 0.4, { tr: { x: 6540, y: 640 }, renk: K, w: 5 });
  Y('yalnız hareket', 6540, 990, w(4, 'hareket'), 0.6, { boy: 60, renk: K, kalin: 700 });
  Y('dün?', 6330, 1100, w(4, 'dün'), 0.35, { boy: 54, font: FONT.E, renk: GS });
  Y('yarın?', 6760, 1100, w(4, 'yarın'), 0.35, { boy: 54, font: FONT.E, renk: GS });
  C('M 6270 1085 L 6400 1075 M 6690 1085 L 6840 1075', w(4, 'yarın') + 0.35, 0.35, { renk: '#c0392b', w: 4 });
  // satır 5: nerede ölçüyoruz?
  const tNr = w(5, 'nerede');
  Y('Zamanı nerede', 6540, 1230, w(5, 'zamanı'), 0.6, { boy: 58, renk: M, kalin: 700 });
  Y('ölçüyoruz?', 6540, 1305, w(5, 'ölçüyoruz'), 0.5, { boy: 58, renk: M, kalin: 700 });
  C(SORU, tNr, 0.5, { tr: { x: 6900, y: 1250, s: 0.5 }, w: 10, renk: A });
  Y('saatte mi?', 6540, 1390, w(5, 'saatte'), 0.4, { boy: 44, font: FONT.E, renk: K });

  // ================= 4 · CEVAP: İÇİMİZDE (krem) · x≈8540 =================
  serit(7000, 9000, L(6) - 0.8, 1.4);
  const tCv = w(6, 'cevap');
  Y('CEVAP', 8540, 310, tCv, 0.45, { boy: 52, renk: K, kalin: 700, harf: 10 });
  Y('İÇİMİZDE', 8540, 430, w(6, 'içimizde'), 0.6, { boy: 110, renk: A, kalin: 700, harf: 6, parla: 1 });
  I(8540, 400, 300, w(6, 'içimizde') + 0.2, 1.0, { op: 0.5, z: -1 });
  // üç sütun: hatıra · dikkat · bekleyiş
  const tHt = w(6, 'hatıra');
  C(MEKTUP, tHt - 0.15, 0.5, { tr: { x: 8250, y: 640, s: 0.85 }, w: 3.5 });
  B(CERCEVE_K(110, 70), tHt + 0.15, 0.4, '#ead7a8', { tr: { x: 8250, y: 640, s: 0.85 }, op: 0.9 });
  T(CERCEVE_K(110, 70), tHt + 0.3, 0.4, { tr: { x: 8250, y: 640, s: 0.85 }, op: 0.25, kalemsiz: true });
  Y('geçmiş → hatıra', 8250, 760, tHt, 0.5, { boy: 36, renk: M, kalin: 700 });
  const tDk = w(6, 'dikkat');
  C(BUYUTEC, tDk - 0.15, 0.5, { tr: { x: 8830, y: 615, s: 0.7 }, w: 4 });
  B(daire(0, 0, 66), tDk + 0.15, 0.4, '#bcd6e3', { tr: { x: 8830, y: 615, s: 0.7 }, op: 0.6 });
  Y('şimdi → dikkat', 8830, 760, tDk, 0.5, { boy: 36, renk: M, kalin: 700 });
  const tBk = w(6, 'bekleyiş');
  C(UFUK + ' ' + YOL, tBk - 0.2, 0.6, { tr: { x: 8540, y: 930, s: 1.1 }, w: 3.5 });
  B(DOGAN, tBk + 0.2, 0.4, '#e8b14f', { tr: { x: 8540, y: 930, s: 1.1 }, op: 0.95 });
  I(8540, 864, 140, tBk + 0.3, 0.7, { op: 0.45, z: -1 });
  Y('gelecek → bekleyiş', 8540, 1100, tBk, 0.6, { boy: 36, renk: M, kalin: 700 });
  Y('İtiraflar XI, 20', 8540, 1160, w(6, 'zihinde'), 0.4, { boy: 30, renk: A, italik: 1 });
  // satır 7: ruhun uzanımı
  const tRu = w(7, 'ruhun');
  C(SARMAL, tRu - 0.4, 1.0, { tr: { x: 8540, y: 1325, s: 0.22 }, renk: A, w: 3 });
  Y('zaman = ruhun uzanımı', 8540, 1250, w(7, 'zaman'), 0.8, { boy: 52, renk: K, kalin: 700 });
  Y('(distentio animi · XI, 26)', 8540, 1405, w(7, 'uzanımıdır'), 0.5, { boy: 30, renk: A, italik: 1 });

  // ================= 5 · ASR SURESİ (gece) · x≈10540 =================
  serit(9000, 11000, L(8) - 0.8, 1.4);
  yildizlar(73, 10010, 45, L(8) - 0.5, 1.4);
  Y('Kur’an zamana yemin eder', 10540, 320, w(8, 'yemin'), 0.8, { boy: 46, renk: GM });
  const tAs = w(8, 'asr');
  const CER = 'M 10130 390 L 10950 390 L 10950 760 L 10130 760 Z M 10150 410 L 10930 410 L 10930 740 L 10150 740 Z';
  C(CER, tAs - 0.3, 0.8, { renk: GA, w: 3 });
  N([[10130, 390, 7], [10950, 390, 7], [10950, 760, 7], [10130, 760, 7]], tAs + 0.4, 0.4, { renk: GA, parla: 1 });
  const tAn = w(8, 'anlamı');
  I(10540, 540, 320, tAn - 0.2, 1.0, { op: 0.45, z: -1 });
  Y('وَالْعَصْرِ', 10540, 520, tAn - 0.3, 0.6, { boy: 96, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ', 10540, 640, w(8, 'insan') - 0.3, 0.8, { boy: 62, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('Asr 103:1-2 (özet)', 10540, 715, tAs + 0.3, 0.5, { boy: 30, renk: GA, italik: 1 });
  const tZa = w(8, 'zamana');
  C(UFUK_T, tZa - 0.1, 0.6, { tr: { x: 10540, y: 940 }, renk: GM, w: 3 });
  B(UFUK_T, tZa + 0.2, 0.5, '#24324a', { tr: { x: 10540, y: 940 }, op: 0.95 });
  C(GUNES_D, tZa + 0.1, 0.4, { tr: { x: 10760, y: 900, s: 0.8 }, renk: GA, w: 3, z: -0.5 });
  B(GUNES_D, tZa + 0.3, 0.4, '#e8964f', { tr: { x: 10760, y: 900, s: 0.8 }, op: 0.95, z: -0.6 });
  I(10760, 900, 200, tZa + 0.3, 0.8, { op: 0.5, z: -1 });
  Y('Zamana andolsun ki', 10540, 1130, tZa, 0.8, { boy: 48, renk: GM });
  Y('insan gerçekten ziyandadır.', 10540, 1200, w(8, 'insan'), 1.0, { boy: 48, renk: GM, kalin: 700 });
  // satır 9: istisna
  const tIs = w(9, 'istisnayı');
  Y('Ancak…', 10540, 1290, tIs, 0.4, { boy: 46, font: FONT.E, renk: GA });
  const kutu = (metin, x, y, a) => {
    C(CERCEVE_K(140, 34), a - 0.1, 0.35, { tr: { x, y }, renk: GA, w: 3 });
    B(CERCEVE_K(140, 34), a + 0.1, 0.35, '#2a3954', { tr: { x, y }, op: 0.9 });
    Y(metin, x, y + 13, a, 0.4, { boy: 36, renk: GM, kalin: 700 });
  };
  kutu('iman', 10230, 1370, w(9, 'iman'));
  kutu('iyi işler', 10540, 1370, w(9, 'iyi'));
  kutu('hak + sabır', 10850, 1370, w(9, 'hakkı'));
  C(ZINCIR, w(9, 'tavsiye'), 0.4, { tr: { x: 10695, y: 1370, s: 0.6 }, renk: GA, w: 4, kalemsiz: true });
  C(ZINCIR, w(9, 'tavsiye') + 0.2, 0.4, { tr: { x: 10385, y: 1370, s: 0.6 }, renk: GA, w: 4, kalemsiz: true });
  Y('Asr 103:3 (özet)', 10540, 1445, w(9, 'edenler'), 0.4, { boy: 30, renk: GA, italik: 1 });

  // ================= 6 · DOLDURULUR + KAPANIŞ (gece) · x≈12540 =================
  serit(11000, 13100, L(10) - 0.8, 1.4);
  yildizlar(91, 12010, 60, L(10) - 0.5, 1.4);
  Y('Zaman yalnız ölçülmez,', 12540, 330, w(10, 'yani'), 0.8, { boy: 54, renk: GM });
  const tDl = w(10, 'doldurulur');
  const trK2 = { x: 12540, y: 640, s: 1.0 };
  C(KUM + ' ' + KUM_C, w(10, 'ölçülmez') - 0.3, 0.6, { tr: trK2, renk: GM, w: 3.5 });
  B(KUM_C, w(10, 'ölçülmez'), 0.4, '#8a6a3e', { tr: trK2, op: 0.95 });
  B(KUM_DOLU, tDl, 0.7, '#e6c46c', { tr: trK2, op: 0.95, ux: 0, uy: 120 });
  I(12540, 680, 220, tDl + 0.2, 0.8, { op: 0.5, z: -1 });
  Y('doldurulur.', 12540, 870, tDl, 0.6, { boy: 82, font: FONT.E, renk: GA, parla: 1 });
  Y('EZELDEN EBEDE', 12540, 1000, tDl + 0.7, 0.7, { boy: 56, renk: GA, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1180, s: 0.8 }, w: 5, renk: GM });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1180, s: 0.8 } });
    Y(etiket, x, 1280, a + 0.42, 0.3, { boy: 32, renk: GM, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 12540 - 300, w(11, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 12540, w(11, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 12540 + 300, w(11, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 12540, 1380, w(11, 'belki'), 1.0, { boy: 38, font: FONT.E, renk: GA });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 930, 1.04); Kk(L(1) - 0.2, 540, 950, 1.0); Kk(L(2) - 0.7, 540, 960, 1.0);
  ucus(L(2) - 0.7, 2540, 900, 1.0);
  Kk(L(3) - 0.7, 2540, 930, 1.02);
  ucus(L(3) - 0.7, 4540, 900, 1.0);
  Kk(L(4) - 0.7, 4540, 930, 1.02);
  ucus(L(4) - 0.7, 6540, 900, 1.0);
  Kk(L(6) - 0.7, 6540, 930, 1.02);
  ucus(L(6) - 0.7, 8540, 900, 1.0);
  Kk(L(8) - 0.7, 8540, 930, 1.02);
  ucus(L(8) - 0.7, 10540, 900, 1.0);
  Kk(L(10) - 0.7, 10540, 920, 1.02);
  ucus(L(10) - 0.7, 12540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 12540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(3), L(4), L(6), L(8), L(10)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(6, 'içimizde') - 0.15, type: 'nur', dur: 2.4 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem (soru, Augustinus) → gece (geçmiş/gelecek) → krem (saat, cevap) → gece (Asr, kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [3250, KR], [3850, GC], [5250, GC], [5850, KR], [9250, KR], [9850, GC]];
