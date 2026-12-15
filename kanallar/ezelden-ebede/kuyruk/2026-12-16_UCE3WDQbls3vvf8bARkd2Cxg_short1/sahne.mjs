// Ezelden Ebede · Short (dikey 1080x1920): "Ateşi yakan kim?" (Gazâlî, Tehâfütü'l-Felâsife, 17. mesele · İbn Rüşd, Tehâfütü't-Tehâfüt · Enbiyâ 21:69)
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
const CERCEVE_K = (w2, h2) => `M ${-w2} ${-h2} L ${w2} ${-h2} L ${w2} ${h2} L ${-w2} ${h2} Z`;
const ZINCIR = 'M -60 0 C -60 -24 -20 -24 -10 0 C -20 24 -60 24 -60 0 Z M 60 0 C 60 -24 20 -24 10 0 C 20 24 60 24 60 0 Z M -24 0 L 24 0';
const OK = (uz) => `M ${-uz} 0 L ${uz} 0 M ${uz - 26} -18 L ${uz} 0 L ${uz - 26} 18`;
// alev: dış dil, iç dil (gerçeğe yakın, kıvrımlı)
const ALEV = 'M 0 -150 C 30 -100 70 -80 64 -20 C 92 -50 96 -90 88 -110 C 130 -60 120 20 80 60 C 50 90 -50 90 -80 60 C -125 15 -110 -50 -70 -90 C -70 -50 -55 -30 -40 -20 C -48 -70 -30 -115 0 -150 Z';
const ALEV_IC = 'M 4 -60 C 22 -30 44 -10 38 25 C 32 55 -30 58 -40 30 C -50 0 -30 -20 -18 -32 C -16 -14 -8 -6 0 -2 C -6 -26 -6 -44 4 -60 Z';
// kütük (ateşin altı)
const KUTUK = 'M -120 70 L 110 100 L 104 126 L -126 96 Z M 120 70 L -110 100 L -104 126 L 126 96 Z';
const KUTUK_T = 'M -100 80 L -98 92 M -60 86 L -58 98 M 60 86 L 58 98 M 100 80 L 98 92';
// pamuk kozası: kabarık lif + kuru çanak yaprakları + sap
const PAMUK = (() => { const r = rastgele(7); return yol(puruz(0, -10, 95, 78, 44, 0.32, r), true); })();
const PAMUK_I = 'M -40 -30 C -20 -50 10 -48 26 -30 M -60 10 C -40 -6 -10 -2 4 14 M 20 0 C 40 -14 60 -6 66 10';
const CANAK = 'M -70 50 C -60 90 -20 100 0 80 C 20 100 60 90 70 50 C 50 70 20 70 0 60 C -20 70 -50 70 -70 50 Z M 0 80 L 0 150';
// duman kıvrımı
const DUMAN = 'M 0 0 C -30 -30 30 -60 0 -90 C -30 -120 30 -150 0 -180';
// terazi (iki kefe)
const TERAZI = 'M 0 -170 L 0 140 M -90 140 L 90 140 M -230 -130 L 230 -130 M -230 -130 L -290 0 M -230 -130 L -170 0 M 230 -130 L 170 0 M 230 -130 L 290 0';
const KEFE = 'M -70 0 C -60 40 60 40 70 0 Z';
// dişli (akıl düzeni)
const DISLI = (() => { const p = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, k = Math.floor(i / 3) % 2 ? 70 : 88; p.push([Math.cos(a) * k, Math.sin(a) * k]); } return yol(p, true) + ' ' + daire(0, 0, 26); })();
// göz (gözlem) — yalnız göz biçimi, yüz yok
const GOZ = 'M -110 0 C -60 -60 60 -60 110 0 C 60 60 -60 60 -110 0 Z ' + daire(0, 0, 32);
// çiçek (serinlik/esenlik) — yaprak ve gövde
const CICEK = 'M 0 0 C -18 -30 18 -30 0 0 C 30 -18 30 18 0 0 C 18 30 -18 30 0 0 C -30 18 -30 -18 0 0 Z M 0 0 L 0 90 M 0 50 C 20 36 34 40 40 50 C 26 60 12 58 0 50';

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

  // ---------- düşünce şeridi (uçuşlarda kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk: A, w: 16, kalemsiz: true, z: 1.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk: A, w: 6, kalemsiz: true, z: 1.5 });
  };
  // gerçeğe yakın ateş: kütük + dış alev + iç alev + tarama + ışık
  const ates = (x, y, s, a, renkD = '#e8732a', renkI = '#f6c94c') => {
    const tr = { x, y, s };
    C(KUTUK, a - 0.1, 0.4, { tr, w: 4 });
    B(KUTUK, a + 0.15, 0.4, '#6b4424', { tr, op: 0.95 });
    T(KUTUK, a + 0.3, 0.3, { tr, aci: 20, ara: 7, op: 0.4 });
    C(ALEV, a + 0.1, 0.55, { tr, renk: K, w: 4 });
    B(ALEV, a + 0.4, 0.5, renkD, { tr, op: 0.9, ux: 0, uy: 60 });
    B(ALEV_IC, a + 0.6, 0.4, renkI, { tr, op: 0.95, ux: 0, uy: 40 });
    I(x, y - 20 * s, 200 * s, a + 0.5, 0.8, { op: 0.55, z: -1 });
  };
  const pamuk = (x, y, s, a) => {
    const tr = { x, y, s };
    C(CANAK, a - 0.1, 0.45, { tr, w: 3.5 });
    B(CANAK, a + 0.15, 0.4, '#8a6a3e', { tr, op: 0.9 });
    C(PAMUK, a + 0.05, 0.55, { tr, w: 3.5 });
    B(PAMUK, a + 0.35, 0.45, '#fbf6ea', { tr, op: 0.95 });
    T(PAMUK, a + 0.5, 0.35, { tr, aci: 35, ara: 12, op: 0.18 });
    C(PAMUK_I, a + 0.55, 0.3, { tr, w: 2, renk: '#9a8a70', kalemsiz: true });
  };

  // ================= 0 · SORU (krem) · x≈540 =================
  B(daire(0, -40, 150), 0, 1.0, '#e8c77a', { tr: { x: 540, y: 470 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 500, s: 1.1 }, w: 20 });
  serit(60, 1000, 0.1, 1.0);
  ates(330, 860, 0.95, w(0, 'ateş') - 0.1);
  pamuk(760, 840, 0.9, w(0, 'pamuğu') - 0.1);
  Y('Ateş pamuğu yakar.', 540, 1060, w(0, 'yakar') - 0.4, 0.6, { boy: 56, kalin: 700, renk: K });
  Y('Gazâlî', 540, 1150, w(0, 'gazâlî'), 0.4, { boy: 50, renk: A, kalin: 700 });
  Y('A) bunu inkâr mı etti?', 540, 1235, w(0, 'inkâr'), 0.6, { boy: 44, font: FONT.E });
  Y('B) yakan ateş değil mi dedi?', 540, 1305, w(0, 'yakanın'), 0.7, { boy: 44, font: FONT.E });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1400, w(1, 'cevap'), 0.7, { boy: 46, font: FONT.E, renk: K });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 180, y: 1385, s: 0.55 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 180, y: 1385, s: 0.55 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 900, y: 1385, s: 0.55 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 900, y: 1385, s: 0.55 } });

  // ================= 1 · GAZÂLÎ, TEHÂFÜT 17. MESELE (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  const tGz = w(2, 'gazâlî');
  Y('Gazâlî', 2540, 330, tGz, 0.5, { boy: 80, renk: K, kalin: 700 });
  Y('ö. 1111', 2540, 395, tGz + 0.4, 0.4, { boy: 34, renk: A, italik: 1 });
  const tTh = w(2, 'tehâfütü');
  C(KITAP, tTh - 0.1, 0.6, { tr: { x: 2540, y: 560, s: 0.95 }, w: 3.5 });
  B(KITAP, tTh + 0.2, 0.5, '#f3e6c6', { tr: { x: 2540, y: 560, s: 0.95 }, op: 0.9 });
  C(KITAP_S, tTh + 0.4, 0.4, { tr: { x: 2540, y: 560, s: 0.95 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('Tehâfütü’l-Felâsife', 2540, 720, tTh, 0.7, { boy: 52, renk: M, italik: 1, kalin: 700 });
  Y('(Filozofların Tutarsızlığı)', 2540, 780, tTh + 0.5, 0.5, { boy: 32, renk: A, italik: 1 });
  const tMs = w(2, 'on');
  Y('17. mesele', 2540, 880, tMs, 0.5, { boy: 60, renk: K, kalin: 700 });
  C('M -150 0 C -50 8 50 -6 150 2', w(2, 'meselesinde') + 0.3, 0.3, { tr: { x: 2540, y: 905 }, renk: A, w: 6 });
  Y('basit bir sahne:', 2540, 1000, w(2, 'basit'), 0.5, { boy: 44, font: FONT.E });
  pamuk(2320, 1180, 0.85, w(2, 'pamuk') - 0.1);
  Y('pamuk', 2320, 1340, w(2, 'pamuk'), 0.35, { boy: 44, kalin: 700 });
  Y('ve', 2540, 1200, w(2, 've'), 0.2, { boy: 44, font: FONT.E, renk: A });
  ates(2770, 1200, 0.85, w(2, 'ateş') - 0.45);
  Y('ateş', 2770, 1340, w(2, 'ateş') - 0.2, 0.35, { boy: 44, kalin: 700 });

  // ================= 2 · YANMA ve GÖZLEM (krem) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  const tDg = w(3, 'değer');
  pamuk(4360, 560, 1.0, w(3, 'pamuk') - 0.1);
  ates(4720, 580, 1.0, w(3, 'ateşe') - 0.1);
  // yanma: pamuğun kenarı kararır, duman yükselir
  B(yol(puruz(0, -10, 70, 50, 30, 0.4, rastgele(19)), true), w(3, 'yanar') - 0.1, 0.6, '#3b2a1e', { tr: { x: 4400, y: 560 }, op: 0.75 });
  C(DUMAN, w(3, 'yanar') + 0.2, 0.7, { tr: { x: 4400, y: 450 }, renk: '#7a7266', w: 5, kalemsiz: true });
  Y('değer → yanar', 4540, 300, tDg, 0.7, { boy: 52, renk: K, kalin: 700 });
  C(GOZ, w(3, 'herkes') - 0.1, 0.5, { tr: { x: 4540, y: 830, s: 0.8 }, w: 4 });
  B(daire(0, 0, 32), w(3, 'herkes') + 0.2, 0.3, '#6b4424', { tr: { x: 4540, y: 830, s: 0.8 }, op: 0.95 });
  Y('herkes görür', 4540, 935, w(3, 'görür'), 0.5, { boy: 46, font: FONT.E });
  // satır 4: yalnız ardı ardına
  const tAr = w(4, 'ardı');
  Y('ÖNCE', 4290, 1060, tAr, 0.3, { boy: 40, renk: A, kalin: 700, harf: 4 });
  Y('SONRA', 4790, 1060, w2(4, 'ardına', 0) + 0.1, 0.3, { boy: 40, renk: A, kalin: 700, harf: 4 });
  C(OK(110), tAr + 0.2, 0.4, { tr: { x: 4540, y: 1046 }, renk: A, w: 5 });
  Y('Gözümüz yalnız ardı ardına', 4540, 1160, w(4, 'gözümüz'), 0.8, { boy: 46, renk: M });
  Y('geleni görür.', 4540, 1225, w(4, 'geleni'), 0.4, { boy: 46, renk: M });
  const tZr = w(4, 'zorunlu');
  C(ZINCIR, tZr - 0.1, 0.4, { tr: { x: 4540, y: 1325, s: 1.2 }, renk: M, w: 5 });
  C('M -80 -40 L 80 40 M -80 40 L 80 -40', tZr + 0.4, 0.3, { tr: { x: 4540, y: 1325 }, renk: '#c0392b', w: 7 });
  Y('zorunlu bağ? görülmez', 4540, 1420, w(4, 'görmez'), 0.5, { boy: 40, font: FONT.E, renk: K });

  // ================= 3 · ENBİYÂ 21:69 (gece) · x≈6540 =================
  serit(5000, 7000, L(5) - 0.8, 1.4);
  yildizlar(53, 6010, 50, L(5) - 0.5, 1.4);
  Y('Kur’an’daki ateş', 6540, 320, w(5, 'kur'), 0.7, { boy: 50, renk: GM });
  const tEn = w(5, 'enbiyâ');
  const CER = 'M 6130 390 L 6950 390 L 6950 720 L 6130 720 Z M 6150 410 L 6930 410 L 6930 700 L 6150 700 Z';
  C(CER, tEn - 0.3, 0.8, { renk: GA, w: 3 });
  N([[6130, 390, 7], [6950, 390, 7], [6950, 720, 7], [6130, 720, 7]], tEn + 0.4, 0.4, { renk: GA, parla: 1 });
  const tAn = w(5, 'anlamı');
  I(6540, 520, 320, tAn - 0.2, 1.0, { op: 0.45, z: -1 });
  Y('يَا نَارُ كُونِي بَرْدًا وَسَلَامًا', 6540, 560, tAn - 0.3, 1.0, { boy: 66, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('Enbiyâ 21:69 (özet)', 6540, 665, tEn + 0.3, 0.5, { boy: 30, renk: GA, italik: 1 });
  const tAt = w2(5, 'ateş', 0);
  ates(6540, 980, 1.2, tAt - 0.1);
  // serinlik: alevin çevresinde mavi ışık ve çiçekler
  const tSr = w(5, 'serin');
  I(6540, 960, 260, tSr, 1.0, { op: 0.5, renk: '#9fc6e3', z: -0.9 });
  B(ALEV, tSr + 0.1, 0.6, '#7fb3d5', { tr: { x: 6540, y: 980, s: 1.2 }, op: 0.55, ux: 0, uy: 60 });
  const tEs = w(5, 'esenlik');
  for (const [cx, k] of [[6300, 0], [6420, 0.15], [6660, 0.3], [6780, 0.45]]) {
    C(CICEK, tEs - 0.1 + k, 0.4, { tr: { x: cx, y: 1100, s: 0.8 }, renk: GM, w: 3 });
    B(CICEK, tEs + 0.2 + k, 0.4, '#e6a0b0', { tr: { x: cx, y: 1100, s: 0.8 }, op: 0.9 });
  }
  Y('“Ey ateş! İbrahim’e', 6540, 1270, w(5, 'ey'), 0.7, { boy: 48, renk: GM });
  Y('serin ve esenlik ol.”', 6540, 1340, tSr, 0.8, { boy: 48, renk: GM, kalin: 700 });

  // ================= 4 · CEVAP (krem) · x≈8540 =================
  serit(7000, 9000, L(6) - 0.8, 1.4);
  const tCv = w(6, 'cevap');
  Y('CEVAP: B', 8540, 320, tCv, 0.5, { boy: 64, renk: K, kalin: 700, harf: 8 });
  I(8540, 300, 260, w(6, 'ikincisi'), 0.8, { op: 0.4, z: -1 });
  Y('Yakmanın asıl faili', 8540, 450, w(6, 'yakmanın'), 0.6, { boy: 50, renk: M });
  const tAl = w(6, 'allah');
  Y('الله', 8540, 610, tAl - 0.1, 0.7, { boy: 150, font: FONT.AR, renk: A, rtl: 1, parla: 1 });
  Y('Allah’tır', 8540, 720, tAl + 0.2, 0.5, { boy: 50, renk: A, kalin: 700 });
  const tBg2 = w(6, 'ateşle');
  ates(8320, 930, 0.75, tBg2 - 0.1);
  pamuk(8770, 920, 0.75, w(6, 'yanma') - 0.1);
  C(OK(100), w(6, 'bağ'), 0.4, { tr: { x: 8545, y: 920 }, renk: A, w: 5 });
  Y('bağ = alışkanlık (âdet)', 8540, 1130, w(6, 'alışkanlıktır'), 0.7, { boy: 48, renk: K, kalin: 700 });
  const tZo = w(6, 'zorunluluk');
  C(ZINCIR, tZo - 0.1, 0.4, { tr: { x: 8540, y: 1240, s: 1.0 }, renk: M, w: 5 });
  C('M -70 -36 L 70 36 M -70 36 L 70 -36', tZo + 0.3, 0.3, { tr: { x: 8540, y: 1240 }, renk: '#c0392b', w: 7 });
  Y('zorunluluk değil', 8540, 1350, tZo, 0.6, { boy: 46, font: FONT.E, renk: M });
  Y('Tehâfüt, 17. mesele', 8540, 1420, w(6, 'değil'), 0.4, { boy: 30, renk: A, italik: 1 });

  // ================= 5 · İBN RÜŞD (krem) · x≈10540 =================
  serit(9000, 11000, L(7) - 0.8, 1.4);
  Y('~80 yıl sonra', 10540, 300, w(7, 'yaklaşık'), 0.6, { boy: 40, font: FONT.E, renk: A });
  const tIr = w(7, 'ibn');
  Y('İbn Rüşd', 10540, 390, tIr, 0.5, { boy: 80, renk: K, kalin: 700 });
  Y('ö. 1198', 10540, 450, tIr + 0.4, 0.4, { boy: 34, renk: A, italik: 1 });
  const tTt = w(7, 'tehâfütü');
  C(KITAP, tTt - 0.1, 0.6, { tr: { x: 10540, y: 590, s: 0.85 }, w: 3.5 });
  B(KITAP, tTt + 0.2, 0.5, '#e8d6b0', { tr: { x: 10540, y: 590, s: 0.85 }, op: 0.9 });
  C(KITAP_S, tTt + 0.4, 0.4, { tr: { x: 10540, y: 590, s: 0.85 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('Tehâfütü’t-Tehâfüt', 10540, 730, tTt, 0.7, { boy: 50, renk: M, italik: 1, kalin: 700 });
  Y('“Sebepleri inkâr eden,', 10540, 850, w(7, 'sebepleri'), 0.7, { boy: 50, renk: M, italik: 1 });
  Y('aklı da inkâr etmiş olur.”', 10540, 920, w(7, 'aklı'), 0.8, { boy: 50, renk: K, italik: 1, kalin: 700 });
  // satır 8: bilgi = sebepleriyle tanımak · dişliler
  const tBl = w(8, 'bilgi');
  C(DISLI, tBl - 0.1, 0.6, { tr: { x: 10400, y: 1110, s: 1.0 }, w: 4 });
  B(DISLI, tBl + 0.2, 0.5, '#d4a437', { tr: { x: 10400, y: 1110, s: 1.0 }, op: 0.85 });
  C(DISLI, tBl + 0.3, 0.6, { tr: { x: 10546, y: 1180, s: 0.8, r: 8 }, w: 4 });
  B(DISLI, tBl + 0.6, 0.5, '#b9862a', { tr: { x: 10546, y: 1180, s: 0.8, r: 8 }, op: 0.85 });
  Y('bilgi =', 10770, 1110, tBl, 0.4, { boy: 46, renk: M, kalin: 700 });
  Y('sebepleriyle tanımak', 10540, 1340, w(8, 'sebepleriyle'), 0.8, { boy: 52, renk: K, kalin: 700 });

  // ================= 6 · TERAZİ + KAPANIŞ (gece) · x≈12540 =================
  serit(11000, 13100, L(9) - 0.8, 1.4);
  yildizlar(91, 12010, 60, L(9) - 0.5, 1.4);
  const tTr = w(9, 'biri');
  C(TERAZI, tTr - 0.2, 0.8, { tr: { x: 12540, y: 470, s: 1.0 }, renk: GA, w: 5 });
  C(KEFE, tTr + 0.4, 0.4, { tr: { x: 12310, y: 470 }, renk: GA, w: 4 });
  B(KEFE, tTr + 0.6, 0.3, '#e6c46c', { tr: { x: 12310, y: 470 }, op: 0.9 });
  C(KEFE, tTr + 0.5, 0.4, { tr: { x: 12770, y: 470 }, renk: GA, w: 4 });
  B(KEFE, tTr + 0.7, 0.3, '#e6c46c', { tr: { x: 12770, y: 470 }, op: 0.9 });
  Y('kudret', 12310, 560, w(9, 'kudretin'), 0.5, { boy: 46, renk: GM, kalin: 700 });
  Y('akıl düzeni', 12770, 560, w(9, 'aklın'), 0.5, { boy: 46, renk: GM, kalin: 700 });
  Y('Gazâlî', 12310, 620, w(9, 'kudretin') + 0.4, 0.4, { boy: 32, renk: GA, italik: 1 });
  Y('İbn Rüşd', 12770, 620, w(9, 'aklın') + 0.4, 0.4, { boy: 32, renk: GA, italik: 1 });
  Y('tartışma hâlâ sürüyor', 12540, 760, w(9, 'tartışma'), 0.8, { boy: 52, font: FONT.E, renk: GA, parla: 1 });
  Y('EZELDEN EBEDE', 12540, 900, w(9, 'sürüyor') + 0.3, 0.7, { boy: 56, renk: GA, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1130, s: 0.8 }, w: 5, renk: GM });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1130, s: 0.8 } });
    Y(etiket, x, 1230, a + 0.42, 0.3, { boy: 32, renk: GM, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 12540 - 300, w(10, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 12540, w(10, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 12540 + 300, w(10, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 12540, 1350, w(10, 'belki'), 1.0, { boy: 38, font: FONT.E, renk: GA });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 930, 1.04); Kk(L(1) - 0.2, 540, 950, 1.0); Kk(L(2) - 0.7, 540, 960, 1.0);
  ucus(L(2) - 0.7, 2540, 900, 1.0);
  Kk(L(3) - 0.7, 2540, 930, 1.02);
  ucus(L(3) - 0.7, 4540, 900, 1.0);
  Kk(L(5) - 0.7, 4540, 930, 1.02);
  ucus(L(5) - 0.7, 6540, 900, 1.0);
  Kk(L(6) - 0.7, 6540, 920, 1.02);
  ucus(L(6) - 0.7, 8540, 900, 1.0);
  Kk(L(7) - 0.7, 8540, 930, 1.02);
  ucus(L(7) - 0.7, 10540, 900, 1.0);
  Kk(L(9) - 0.7, 10540, 920, 1.02);
  ucus(L(9) - 0.7, 12540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 12540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(3), L(5), L(6), L(7), L(9)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(6, 'ikincisi') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru, Gazâlî, gözlem) → gece (Enbiyâ) → krem (cevap, İbn Rüşd) → gece (terazi, kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [5250, KR], [5850, GC], [7250, GC], [7850, KR], [11250, KR], [11850, GC]];
