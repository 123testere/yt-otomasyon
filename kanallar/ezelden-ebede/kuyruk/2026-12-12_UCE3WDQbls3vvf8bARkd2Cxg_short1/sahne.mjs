// Ezelden Ebede · Short (dikey 1080x1920): "Felsefe neden hayretle başlar?" (Platon, Theaitetos 155d · Aristoteles, Metafizik 982b · Âl-i İmrân 3:190)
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
const KITA = 'M -50 -30 C -30 -52 0 -40 -6 -18 C -12 0 -40 6 -50 -10 Z M 14 8 C 36 -6 60 10 50 30 C 40 48 16 40 14 24 Z';
// beş köşeli yıldız (yerel, r dış yarıçap)
const YILDIZ = (r) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.42 : r; p.push([Math.cos(a) * k, Math.sin(a) * k]); } return yol(p, true); };
// kitap yığını (üç kapalı kitap, yandan)
const YIGIN = 'M -130 40 L 130 40 L 130 90 L -130 90 Z M -110 -10 L 120 -10 L 120 40 L -110 40 Z M -120 -60 L 105 -60 L 105 -10 L -120 -10 Z';
const YIGIN_S = 'M -118 55 L 118 55 M -118 72 L 118 72 M -98 5 L 108 5 M -98 22 L 108 22 M -108 -45 L 93 -45 M -108 -28 L 93 -28';
const UNLEM = 'M -10 -90 L 10 -90 L 6 30 L -6 30 Z ' + daire(0, 62, 13);
// tepe ve küçük ev (ışığı yanan pencere)
const TEPE = 'M -460 120 C -300 -40 -120 -60 40 10 C 180 70 320 30 460 -20 L 460 200 L -460 200 Z';
const EV = 'M -70 0 L -70 -90 L 0 -150 L 70 -90 L 70 0 Z M -70 -90 L 70 -90';
const PENCERE = 'M -25 -70 L 25 -70 L 25 -25 L -25 -25 Z';
// antik sütun, parşömen, kapı, büyüteç
const SUTUN = 'M -70 -230 L 70 -230 L 60 -205 L -60 -205 Z M -50 -205 L -50 210 M 50 -205 L 50 210 M -25 -200 L -25 205 M 0 -200 L 0 205 M 25 -200 L 25 205 M -80 210 L 80 210 L 80 235 L -80 235 Z M -80 -230 C -100 -250 -100 -265 -78 -262 M 80 -230 C 100 -250 100 -265 78 -262 M -78 -262 L 78 -262';
const SUTUN_G = 'M -50 -205 L 50 -205 L 50 210 L -50 210 Z';
const PARSOMEN = 'M -380 -150 L 380 -150 L 380 150 L -380 150 Z M -380 -150 C -410 -150 -410 -110 -380 -110 M 380 150 C 410 150 410 110 380 110 M -380 -150 L -380 170 C -380 190 -350 190 -350 170 L -350 150';
const KAPI_C = 'M -130 260 L -130 -150 C -130 -260 130 -260 130 -150 L 130 260 Z';
const KAPI_K = 'M -110 260 L -110 -150 C -110 -230 20 -235 30 -205 L 30 260 Z M 10 30 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0';
const ISIK_KAPI = 'M 30 -205 C 60 -230 110 -215 110 -150 L 110 260 L 30 260 Z';
const BUYUTEC = daire(0, 0, 80) + ' ' + daire(0, 0, 66) + ' M 58 58 L 150 150 L 168 132 L 76 40';
const IZ = 'M 0 -22 C 12 -22 14 -6 12 8 C 10 22 -10 22 -12 8 C -14 -6 -12 -22 0 -22 Z';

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

  // ================= 0 · SORU (krem) · x≈540 =================
  B(daire(0, -40, 150), 0, 1.0, '#e8c77a', { tr: { x: 540, y: 470 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 500, s: 1.1 }, w: 20 });
  serit(60, 1000, 0.1, 1.0);
  Y('Felsefe', 540, 760, w(0, 'felsefe'), 0.5, { boy: 120, kalin: 700, renk: K });
  Y('neyle başlar?', 540, 870, w(0, 'neyle'), 0.6, { boy: 76, kalin: 700 });
  const tA = w(0, 'çok');
  C(YIGIN, tA - 0.15, 0.6, { tr: { x: 290, y: 1060, s: 0.9 }, w: 4 });
  B(YIGIN, tA + 0.25, 0.5, '#8b3a2a', { tr: { x: 290, y: 1060, s: 0.9 }, op: 0.75 });
  C(YIGIN_S, tA + 0.4, 0.4, { tr: { x: 290, y: 1060, s: 0.9 }, w: 2, renk: '#f3e6c6', kalemsiz: true });
  Y('A) çok bilgi', 290, 1225, w(0, 'bilgiyle'), 0.5, { boy: 46, font: FONT.E });
  const tB = w(0, 'basit');
  B(YILDIZ(110), tB - 0.1, 0.6, '#e6c46c', { tr: { x: 790, y: 1060 } });
  C(YILDIZ(110), tB - 0.15, 0.6, { tr: { x: 790, y: 1060 }, renk: A, w: 6 });
  C(UNLEM, tB + 0.3, 0.4, { tr: { x: 790, y: 1060, s: 0.7 }, w: 5, renk: K });
  I(790, 1060, 170, w(0, 'hayretle'), 0.8, { op: 0.45, z: -1 });
  Y('B) hayret', 790, 1225, w(0, 'hayretle'), 0.5, { boy: 46, font: FONT.E });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1340, w(1, 'cevap'), 0.7, { boy: 46, font: FONT.E, renk: K });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 200, y: 1360, s: 0.6 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 200, y: 1360, s: 0.6 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 890, y: 1360, s: 0.6 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 890, y: 1360, s: 0.6 } });

  // ================= 1 · GECE GÖKYÜZÜ + ÇOCUĞUN SORUSU (gece) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  yildizlar(31, 2010, 60, L(2) - 0.5, 1.6);
  const tGk = w(2, 'gökyüzüne');
  Y('Gökyüzüne bak', 2540, 330, tGk, 0.6, { boy: 62, renk: GA, kalin: 700 });
  C(AY, tGk + 0.2, 0.5, { tr: { x: 2830, y: 470, s: 1.3 }, renk: GM, w: 3 });
  B(AY, tGk + 0.5, 0.5, '#f3e2b0', { tr: { x: 2830, y: 470, s: 1.3 } });
  const tYz = w(2, 'yıldızlar');
  for (const [x, y, s, k] of [[2250, 520, 0.4, 0], [2420, 620, 0.28, 0.15], [2650, 560, 0.33, 0.3], [2330, 730, 0.22, 0.45]]) {
    C(YILDIZ(100), tYz + k, 0.35, { tr: { x, y, s }, renk: GA, w: 3 });
    B(YILDIZ(100), tYz + k + 0.2, 0.3, '#e6c46c', { tr: { x, y, s } });
  }
  Y('neden orada?', 2540, 830, w(2, 'neden'), 0.6, { boy: 50, font: FONT.E, renk: GM });
  const tSn = w(2, 'sen');
  C(TEPE, tSn - 0.6, 0.7, { tr: { x: 2540, y: 1100 }, renk: GM, w: 3 });
  B(TEPE, tSn - 0.3, 0.6, '#24324a', { tr: { x: 2540, y: 1100 }, op: 0.95 });
  C(EV, tSn, 0.5, { tr: { x: 2620, y: 1105 }, renk: GM, w: 3.5 });
  B(EV, tSn + 0.25, 0.4, '#3b4a63', { tr: { x: 2620, y: 1105 } });
  B(PENCERE, tSn + 0.45, 0.3, '#ffd27a', { tr: { x: 2620, y: 1105 }, op: 1 });
  I(2620, 1055, 120, tSn + 0.5, 0.6, { op: 0.5 });
  Y('sen neden buradasın?', 2540, 930, w(2, 'buradasın'), 0.6, { boy: 50, font: FONT.E, renk: GA });
  // satır 3: çocuk her şeye "neden?" diye sorar → büyüyünce unuturuz (insan figürü çizilmez: uçurtma ve sorular)
  const tCc = w(3, 'çocuk');
  const UCURTMA = 'M 0 -90 L 60 0 L 0 110 L -60 0 Z M 0 -90 L 0 110 M -60 0 L 60 0';
  C(UCURTMA, tCc, 0.5, { tr: { x: 2240, y: 990, s: 0.8, r: -15 }, renk: GM, w: 3 });
  B('M 0 -90 L 60 0 L 0 110 L -60 0 Z', tCc + 0.25, 0.4, '#c0392b', { tr: { x: 2240, y: 990, s: 0.8, r: -15 } });
  C('M 2262 1078 C 2230 1140 2290 1190 2250 1260 C 2230 1300 2270 1330 2260 1370', tCc + 0.5, 0.5, { renk: GM, w: 2.5 });
  const tNd = w(3, 'neden');
  Y('neden?', 2470, 1220, tNd, 0.35, { boy: 44, font: FONT.E, renk: GA });
  Y('neden?', 2700, 1250, tNd + 0.3, 0.35, { boy: 38, font: FONT.E, renk: GA });
  Y('neden?', 2590, 1330, tNd + 0.6, 0.35, { boy: 50, font: FONT.E, renk: GA });
  Y('büyüyünce…', 2800, 1170, w(3, 'büyüyünce'), 0.5, { boy: 40, font: FONT.E, renk: GS });
  C('M 2420 1205 L 2770 1345', w(3, 'unuturuz'), 0.4, { renk: '#c0392b', w: 5 });
  Y('unuturuz', 2540, 1420, w(3, 'unuturuz') + 0.2, 0.45, { boy: 40, font: FONT.E, renk: GS });

  // ================= 2 · ÂL-İ İMRÂN 3:190 (gece) · x≈4540 =================
  serit(3000, 5000, L(4) - 0.8, 1.4);
  yildizlar(57, 4010, 60, L(4) - 0.5, 1.4);
  Y('bak ve düşün', 4540, 320, w(4, 'bakmaya'), 0.7, { boy: 56, renk: GA, kalin: 700 });
  const tSr = w(4, 'âl');
  const CERCEVE = 'M 4130 400 L 4950 400 L 4950 860 L 4130 860 Z M 4150 420 L 4930 420 L 4930 840 L 4150 840 Z';
  C(CERCEVE, tSr - 0.3, 0.9, { renk: GA, w: 3 });
  N([[4130, 400, 7], [4950, 400, 7], [4950, 860, 7], [4130, 860, 7]], tSr + 0.4, 0.4, { renk: GA, parla: 1 });
  const tAn = w(4, 'anlamı');
  I(4540, 560, 320, tAn - 0.2, 1.0, { op: 0.45, z: -1 });
  Y('فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ', 4540, 530, tAn - 0.2, 0.9, { boy: 66, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('لَآيَاتٍ لِأُولِي الْأَلْبَابِ', 4540, 640, w(4, 'akıl') - 0.3, 0.8, { boy: 66, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('Âl-i İmrân 3:190 (özet)', 4540, 800, w(4, 'yüz'), 0.6, { boy: 32, renk: GA, italik: 1 });
  const tGo = w(4, 'göklerin');
  C(GUNES_D + ' ' + GUNES_I, tGo - 0.1, 0.6, { tr: { x: 4250, y: 1010, s: 0.75 }, renk: GA, w: 4 });
  B(GUNES_D, tGo + 0.2, 0.4, '#e8b14f', { tr: { x: 4250, y: 1010, s: 0.75 } });
  const tYr = w(4, 'yerin');
  C(KURE + ' ' + KURE_I, tYr - 0.05, 0.6, { tr: { x: 4540, y: 1020 }, renk: GM, w: 3.5 });
  B(KURE, tYr + 0.25, 0.5, '#5d8fb0', { tr: { x: 4540, y: 1020 }, op: 0.8 });
  B(KITA, tYr + 0.45, 0.4, '#6f9a4e', { tr: { x: 4540, y: 1020 }, op: 0.9 });
  C(AY, w(4, 'yaratılışında'), 0.5, { tr: { x: 4830, y: 1010, s: 1.2 }, renk: GM, w: 3 });
  B(AY, w(4, 'yaratılışında') + 0.3, 0.4, '#f3e2b0', { tr: { x: 4830, y: 1010, s: 1.2 } });
  Y('göklerin ve yerin yaratılışında', 4540, 1180, w(4, 'göklerin') + 0.3, 1.1, { boy: 44, renk: GM });
  Y('akıl sahipleri için ibretler var', 4540, 1260, w(4, 'akıl'), 1.0, { boy: 44, renk: GM, kalin: 700 });
  C('M 4250 1300 C 4400 1320 4680 1320 4830 1300', w(4, 'ibretler'), 0.5, { renk: GA, w: 4 });

  // ================= 3 · CEVAP: HAYRET · Platon & Aristoteles (krem) · x≈6540 =================
  serit(5000, 7000, L(5) - 0.8, 1.4);
  const tCv = w(5, 'cevap');
  Y('CEVAP', 6540, 320, tCv, 0.45, { boy: 56, renk: K, kalin: 700, harf: 10 });
  Y('HAYRET', 6540, 440, w(5, 'hayretle'), 0.6, { boy: 120, renk: A, kalin: 700, harf: 8, parla: 1 });
  I(6540, 410, 300, w(5, 'hayretle') + 0.2, 1.0, { op: 0.5, z: -1 });
  const tPl = w(5, 'platon');
  C(SUTUN, tPl - 0.1, 0.8, { tr: { x: 6250, y: 760, s: 0.75 }, w: 3.5 });
  T(SUTUN_G, tPl + 0.5, 0.6, { tr: { x: 6250, y: 760, s: 0.75 }, aci: 90, ara: 12, op: 0.35 });
  B(SUTUN_G, tPl + 0.6, 0.5, '#e8dcc0', { tr: { x: 6250, y: 760, s: 0.75 }, op: 0.9 });
  Y('Platon', 6250, 990, tPl + 0.2, 0.45, { boy: 46, kalin: 700, renk: K });
  const tTh = w(5, 'theaitetos');
  C(PARSOMEN, tTh - 0.1, 0.8, { tr: { x: 6700, y: 760, s: 0.48 }, w: 3.5 });
  B('M -380 -150 L 380 -150 L 380 150 L -380 150 Z', tTh + 0.3, 0.5, '#f0dfb4', { tr: { x: 6700, y: 760, s: 0.48 } });
  Y('Theaitetos', 6700, 735, tTh + 0.3, 0.5, { boy: 40, font: FONT.E, renk: M });
  Y('155d', 6700, 790, tTh + 0.6, 0.3, { boy: 34, font: FONT.E, renk: K });
  Y('“Hayret etmek', 6540, 1090, w(5, 'hayret'), 0.5, { boy: 48, renk: M, italik: 1 });
  Y('filozofa özgüdür;', 6540, 1155, w(5, 'filozofa'), 0.55, { boy: 48, renk: M, italik: 1 });
  Y('felsefenin başka', 6540, 1220, w(5, 'felsefenin'), 0.5, { boy: 48, renk: K, italik: 1, kalin: 700 });
  Y('başlangıcı yoktur.”', 6540, 1285, w(5, 'başlangıcı'), 0.5, { boy: 48, renk: K, italik: 1, kalin: 700 });

  // ================= 4 · ARİSTOTELES + BİLMEDİĞİNİ FARK ETMEK (krem) · x≈8540 =================
  serit(7000, 9000, L(6) - 0.8, 1.4);
  const tAr = w(6, 'aristoteles');
  Y('Aristoteles', 8540, 320, tAr, 0.6, { boy: 60, renk: K, kalin: 700 });
  const tMf = w(6, 'metafizik');
  C(KITAP, tMf - 0.1, 0.6, { tr: { x: 8540, y: 500, s: 0.75 }, w: 3.5 });
  B(KITAP, tMf + 0.2, 0.5, '#f3e6c6', { tr: { x: 8540, y: 500, s: 0.75 }, op: 0.9 });
  C(KITAP_S, tMf + 0.4, 0.4, { tr: { x: 8540, y: 500, s: 0.75 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('Metafizik I, 982b', 8540, 610, tMf + 0.3, 0.5, { boy: 34, renk: A, italik: 1 });
  Y('“İnsanlar hayret yüzünden', 8540, 690, w(6, 'insanlar'), 0.8, { boy: 44, renk: M, italik: 1 });
  Y('felsefe yapmaya başladılar.”', 8540, 750, w(6, 'felsefe'), 0.8, { boy: 44, renk: M, italik: 1 });
  // satır 7: bilmediğini fark etmek → aramak (büyüteç + ayak izleri)
  const tBl = w(7, 'bilmediğini');
  Y('bilmediğini fark etmek', 8540, 860, tBl, 0.8, { boy: 52, renk: K, kalin: 700 });
  C(SORU, w(7, 'fark'), 0.5, { tr: { x: 8300, y: 1070, s: 0.6 }, w: 10, renk: A });
  const tAm = w(7, 'aramaya');
  C(BUYUTEC, tAm - 0.3, 0.6, { tr: { x: 8560, y: 1070, s: 0.9 }, w: 5 });
  B(daire(0, 0, 66), tAm, 0.4, '#bcd6e3', { tr: { x: 8560, y: 1070, s: 0.9 }, op: 0.6 });
  for (let i = 0; i < 5; i++) {
    const x = 8700 + i * 45, y = 1210 - i * 35 + (i % 2 ? 12 : -12);
    C(IZ, tAm + 0.1 + i * 0.13, 0.18, { tr: { x, y, s: 0.8 }, w: 3, kalemsiz: true });
    B(IZ, tAm + 0.2 + i * 0.13, 0.25, '#6b4a2a', { tr: { x, y, s: 0.8 }, op: 0.8 });
  }
  Y('aramaya başlar', 8540, 1300, tAm + 0.1, 0.6, { boy: 46, font: FONT.E, renk: A });

  // ================= 5 · HAYRET BİR KAPIDIR (krem) · x≈10540 =================
  serit(9000, 11000, L(8) - 0.8, 1.4);
  Y('Hayret bir son değil,', 10540, 320, w(8, 'hayret'), 0.8, { boy: 50, renk: M });
  const tKp = w(8, 'kapıdır');
  C(KAPI_C, w(8, 'bir') - 0.2, 0.8, { tr: { x: 10540, y: 780, s: 1.2 }, w: 5 });
  T(KAPI_C, w(8, 'son'), 0.6, { tr: { x: 10540, y: 780, s: 1.2 }, aci: 70, ara: 11, op: 0.3 });
  B(KAPI_K, tKp - 0.2, 0.5, '#7a4b2a', { tr: { x: 10540, y: 780, s: 1.2 }, op: 0.9 });
  C(KAPI_K, tKp - 0.1, 0.5, { tr: { x: 10540, y: 780, s: 1.2 }, w: 3 });
  B(ISIK_KAPI, tKp + 0.2, 0.5, '#ffe3a0', { tr: { x: 10540, y: 780, s: 1.2 }, op: 1 });
  I(10640, 800, 330, tKp + 0.3, 1.0, { op: 0.7 });
  Y('bir kapıdır', 10540, 420, tKp, 0.5, { boy: 66, renk: K, kalin: 700 });
  Y('düşünmenin kapısı', 10540, 1200, w(8, 'düşünmenin'), 0.7, { boy: 54, renk: A, kalin: 700, parla: 1 });

  // ================= 6 · BU GECE SOR + KAPANIŞ (gece) · x≈12540 =================
  serit(11000, 13100, L(9) - 0.8, 1.4);
  yildizlar(91, 12010, 70, L(9) - 0.5, 1.6);
  Y('Bu gece', 12540, 330, w(9, 'bu'), 0.4, { boy: 54, renk: GM });
  Y('gökyüzüne bir daha bak', 12540, 410, w(9, 'gökyüzüne'), 0.8, { boy: 52, renk: GA, kalin: 700 });
  C(AY, w(9, 'daha'), 0.5, { tr: { x: 12540, y: 600, s: 1.6 }, renk: GM, w: 3 });
  B(AY, w(9, 'daha') + 0.3, 0.4, '#f3e2b0', { tr: { x: 12540, y: 600, s: 1.6 } });
  I(12540, 600, 200, w(9, 'bak'), 0.8, { op: 0.4, z: -1 });
  Y('ve sor: neden?', 12540, 860, w(9, 'neden'), 0.6, { boy: 72, font: FONT.E, renk: GA, parla: 1 });
  Y('EZELDEN EBEDE', 12540, 1000, w(9, 'sor') + 0.3, 0.7, { boy: 56, renk: GA, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1180, s: 0.8 }, w: 5, renk: GM });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1180, s: 0.8 } });
    Y(etiket, x, 1280, a + 0.42, 0.3, { boy: 32, renk: GM, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 12540 - 300, w(10, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 12540, w(10, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 12540 + 300, w(10, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 12540, 1380, w(10, 'belki'), 1.0, { boy: 38, font: FONT.E, renk: GA });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 930, 1.04); Kk(L(1) - 0.2, 540, 950, 1.0); Kk(L(2) - 0.7, 540, 960, 1.0);
  ucus(L(2) - 0.7, 2540, 900, 1.0);
  Kk(L(4) - 0.7, 2540, 940, 1.02);
  ucus(L(4) - 0.7, 4540, 900, 1.0);
  Kk(L(5) - 0.7, 4540, 930, 1.02);
  ucus(L(5) - 0.7, 6540, 900, 1.0);
  Kk(L(6) - 0.7, 6540, 930, 1.02);
  ucus(L(6) - 0.7, 8540, 900, 1.0);
  Kk(L(8) - 0.7, 8540, 930, 1.02);
  ucus(L(8) - 0.7, 10540, 900, 1.0);
  Kk(L(9) - 0.7, 10540, 920, 1.03);
  ucus(L(9) - 0.7, 12540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 12540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(4), L(5), L(6), L(8), L(9)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(5, 'hayretle') - 0.15, type: 'nur', dur: 2.4 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem → gece (gökyüzü + ayet) → krem (cevap, kapı) → gece (kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [1250, KR], [1850, GC], [5250, GC], [5850, KR], [11250, KR], [11850, GC]];
