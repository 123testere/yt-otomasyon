// Ezelden Ebede · Short (dikey 1080x1920): "Diyojen ve İskender" (Plutarkhos, İskender 14; Buhârî, Rikâk 6446)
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
const PAYLAS = 'M -60 50 C -60 -10 -10 -30 30 -30 L 30 -60 L 75 -10 L 30 40 L 30 10 C 0 10 -40 20 -60 50 Z';
const AY = 'M 0 -44 A 44 44 0 1 0 0 44 A 34 34 0 1 1 0 -44 Z';
const KITAP = 'M 0 -60 C -60 -82 -130 -76 -172 -54 L -172 72 C -130 52 -60 46 0 66 Z M 0 -60 C 60 -82 130 -76 172 -54 L 172 72 C 130 52 60 46 0 66 Z';
let KITAP_S = '';
for (let i = 0; i < 6; i++) { const y = -34 + i * 18; KITAP_S += `M -150 ${y + 6} C -110 ${y - 8} -60 ${y - 8} -22 ${y + 4} M 22 ${y + 4} C 60 ${y - 8} 110 ${y - 8} 150 ${y + 6} `; }
const GUNES_D = daire(0, 0, 60);
const OK = (uz) => `M ${-uz} 0 L ${uz} 0 M ${uz - 26} -18 L ${uz} 0 L ${uz - 26} 18`;
const elips = (cx, cy, rx, ry) => `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
const kumul = (x0, x1, y, seed) => { const r = rastgele(seed); const f = [r() * 6, r() * 6]; let d = '', i = 0; for (let x = x0; x <= x1 + 1; x += 30) { const yy = y - 34 - 30 * Math.sin(x / 210 + f[0]) - 13 * Math.sin(x / 83 + f[1]); d += (i++ ? ' L ' : 'M ') + f1(x) + ' ' + f1(yy); } return d; };
const tepe = (x0, x1, y, h, seed) => kumul(x0, x1, y, seed) + ` L ${x1} ${y + h} L ${x0} ${y + h} Z`;
const tepeCizgi = (x0, x1, y, seed) => kumul(x0, x1, y, seed);
const cakil = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1.5 + r() * 3.5]); return p; };
const SANCAK_D = 'M 0 0 L 0 -260';
const SANCAK = 'M 0 -255 C 40 -275 80 -235 130 -250 L 130 -170 C 80 -155 40 -195 0 -175 Z';
const KUS = 'M -30 0 C -18 -16 -6 -14 0 0 C 6 -14 18 -16 30 0';
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
// toprak küp (pithos), yan yatmış; ağzı solda
const KUP = 'M -200 -40 C -200 -120 -80 -150 60 -145 C 190 -138 250 -70 250 0 C 250 70 190 138 60 145 C -80 150 -200 120 -200 40 Z';
const KUP_A = elips(-200, 0, 26, 44);
const KUP_S = 'M -120 -128 C -140 -60 -140 60 -120 128 M 120 -136 C 140 -60 140 60 120 136 M -40 -146 C -50 -60 -50 60 -40 146';
// güneş ışınları
let ISIN = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ISIN += `M ${f1(Math.cos(a) * 80)} ${f1(Math.sin(a) * 80)} L ${f1(Math.cos(a) * 125)} ${f1(Math.sin(a) * 125)} `; }
// Korint sütunu (yıkık tepe), oluklar
const SUTUN = 'M -40 0 L -40 -330 L -20 -350 L 0 -336 L 18 -356 L 40 -340 L 40 0 Z M -60 0 L 60 0 L 60 24 L -60 24 Z';
const SUTUN_O = 'M -24 -10 L -24 -320 M -8 -10 L -8 -330 M 8 -10 L 8 -330 M 24 -10 L 24 -325';
// taç
const TAC = 'M -110 50 L -110 -30 L -60 10 L 0 -70 L 60 10 L 110 -30 L 110 50 Z';
const TAC_T = elips(-110, -38, 10, 10) + ' ' + elips(0, -80, 12, 12) + ' ' + elips(110, -38, 10, 10) + ' M -110 30 L 110 30';
// mızrak
const MIZRAK = 'M 0 0 L 0 -380 M -14 -380 L 0 -430 L 14 -380 Z';
// uzun gölge (yere düşen)
const GOLGE = 'M -360 0 C -200 -30 60 -40 300 -20 C 330 0 320 30 290 40 C 60 60 -200 50 -360 20 Z';
// kandil (yağ lambası)
const KANDIL = 'M -86 -18 C -98 36 -52 56 0 56 C 54 56 92 26 150 0 C 160 -6 158 -22 146 -22 C 108 -22 88 -32 58 -36 C 16 -46 -56 -46 -86 -18 Z M -84 -22 C -158 -54 -168 36 -80 30 L -77 17 C -134 18 -128 -28 -81 -7 Z M -42 54 L -54 74 L 42 74 L 30 54 Z M -26 -41 C -26 -52 24 -52 24 -42 Z';
const ALEV = 'M 150 -14 C 130 -40 146 -66 160 -104 C 176 -68 190 -40 168 -14 C 162 -8 155 -8 150 -14 Z';
const KALP = 'M 0 40 C -90 -20 -70 -90 -20 -80 C 0 -76 0 -60 0 -50 C 0 -60 0 -76 20 -80 C 70 -90 90 -20 0 40 Z';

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
  const yildizlar = (seed, x0, n, a, s, y1 = 1420) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * 1060, 240 + r() * (y1 - 240), 1.2 + r() * 2.4]); N(p, a, s, { renk: GM, z: -2 }); };

  // ---------- düşünce şeridi (uçuşlarda kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s, renk = A) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk, w: 5, kalemsiz: true, z: -0.3, op: 0.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk, w: 3, kalemsiz: true, z: -0.3, op: 0.5 });
  };
  const toprak = (x0, x1, y, a, s, seed, renk = '#d6b483') => {
    x0 -= 60; x1 += 60;
    C(tepeCizgi(x0, x1, y, seed), a, s, { renk: '#6b4a2a', w: 4, z: -0.25 });
    B(tepe(x0, x1, y, 1000, seed), a + s * 0.4, s, renk, { op: 0.9, z: -0.5 });
    T(tepe(x0, x1, y, 1000, seed), a + s * 0.6, s * 0.8, { z: -0.4, aci: 20, ara: 16, op: 0.25, renk: '#6b4a2a' });
    N(cakil(x0 + 20, x1 - 20, y + 60, y + 800, 60, seed + 2), a + s * 0.8, 0.5, { z: -0.35, renk: '#7a5a36' });
  };
  // gerçeğe yakın küp: kalın gövde, ağız, çember bantları, pişmiş toprak rengi, gölge taraması
  const kup = (x, y, s, a, sure = 1.0) => {
    const tr = { x, y, s };
    C(KUP, a, sure * 0.5, { tr, w: 5, renk: '#5a3218' });
    B(KUP, a + sure * 0.35, sure * 0.6, '#b8653a', { tr, op: 0.92 });
    T(KUP, a + sure * 0.55, sure * 0.5, { tr, aci: 35, ara: 11, op: 0.35, renk: '#5a3218' });
    C(KUP_S, a + sure * 0.5, sure * 0.4, { tr, w: 3, renk: '#7a4426', kalemsiz: true });
    C(KUP_A, a + sure * 0.6, sure * 0.3, { tr, w: 4, renk: '#3a1e0e' });
    B(KUP_A, a + sure * 0.75, sure * 0.3, '#2a1408', { tr, op: 0.95 });
  };
  const gunes = (x, y, s, a, sure = 1.0) => {
    const tr = { x, y, s };
    B(daire(0, 0, 70), a, sure * 0.6, '#f0c04a', { tr, op: 0.95 });
    C(daire(0, 0, 70), a + 0.05, sure * 0.5, { tr, w: 4, renk: '#b9862a' });
    C(ISIN, a + sure * 0.4, sure * 0.6, { tr, w: 5, renk: '#d99a2a' });
    I(x, y, 260 * s, a + 0.2, sure, { op: 0.55, z: -1 });
  };
  const sutun = (x, y, s, a) => {
    const tr = { x, y, s };
    C(SUTUN, a, 0.6, { tr, w: 4, renk: '#5a4a3a' });
    B(SUTUN, a + 0.3, 0.6, '#e9dcc0', { tr, op: 0.9 });
    C(SUTUN_O, a + 0.4, 0.4, { tr, w: 2.5, renk: '#8a7a64', kalemsiz: true });
    T(SUTUN, a + 0.55, 0.4, { tr, aci: 80, ara: 10, op: 0.25, renk: '#5a4a3a' });
  };
  const tac = (x, y, s, a, renk = M) => {
    const tr = { x, y, s };
    C(TAC, a, 0.5, { tr, w: 5, renk });
    B(TAC, a + 0.3, 0.5, '#e2b53e', { tr, op: 0.95 });
    C(TAC_T, a + 0.45, 0.35, { tr, w: 3, renk: '#8b2a1e' });
  };
  const sancak = (x, y, s, a, renk) => {
    const tr = { x, y, s };
    C(SANCAK_D, a, 0.3, { tr, w: 5, renk: '#4a3420' });
    C(SANCAK, a + 0.15, 0.35, { tr, w: 3 });
    B(SANCAK, a + 0.35, 0.4, renk, { tr, op: 0.92 });
  };
  const toz = (x, y, s, a, seed) => {
    const r = rastgele(seed);
    for (let i = 0; i < 4; i++) {
      const p = yol(puruz(x - 210 + i * 140, y - r() * 50, 150 * s, 80 * s, 28, 0.25, r), true);
      C(p, a + i * 0.12, 0.4, { renk: '#8a6a3e', w: 2.5 });
      B(p, a + 0.2 + i * 0.12, 0.5, '#e2cfa8', { op: 0.75 });
    }
  };
  const altin = (x, y, n, a, seed) => {
    const r = rastgele(seed), p = [];
    for (let i = 0; i < n; i++) p.push([x + (r() - 0.5) * 220, y - Math.abs(r() - 0.5) * 120 * (1 - Math.abs(r() - 0.5)), 9 + r() * 7]);
    p.forEach(([px, py], i) => { const q = daire(px, py, 24); B(q, a + i * 0.03, 0.25, '#e2b53e', { op: 1, z: 0.5 }); C(q, a + i * 0.03, 0.2, { renk: '#8a5f14', w: 3, kalemsiz: true }); });
  };

  // ================= 0 · SORU (krem; ilk karede boyalı toprak, güneş ve küp) · x≈540 =================
  toprak(10, 1070, 1020, 0, 0.9, 7);
  gunes(860, 330, 0.9, 0, 0.8);
  C(SORU, 0.05, 0.8, { tr: { x: 400, y: 450, s: 1.0 }, w: 20, renk: K });
  serit(60, 1000, 0.1, 1.0);
  kup(560, 1000, 1.2, 0.2, 1.0);
  Y('İskender ve Diyojen', 540, 740, Math.min(w(0, 'diyojen'), 1.0), 0.7, { boy: 56, kalin: 700, renk: M });
  Y('“Dile benden ne dilersen”', 540, 805, w(0, 'dile'), 0.9, { boy: 44, renk: K, italik: 1 });
  altin(250, 1260, 12, w(0, 'altın') - 0.1, 3);
  Y('A) altın mı istedi?', 600, 1250, w(0, 'altın'), 0.6, { boy: 48, font: FONT.E, renk: M });
  Y('B) daha tuhaf bir şey mi?', 540, 1330, w(0, 'tuhaf'), 0.7, { boy: 48, font: FONT.E, renk: K });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1420, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: A });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 150, y: 1400, s: 0.5 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 150, y: 1400, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 930, y: 1400, s: 0.5 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 930, y: 1400, s: 0.5 } });

  // ================= 1 · KORİNT, GÜNEŞ, KÜP (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  toprak(2010, 3070, 1040, L(2) - 0.4, 1.0, 11);
  Y('Plutarkhos, İskender 14', 2540, 300, w(2, 'plutarkhos'), 0.7, { boy: 36, renk: A, italik: 1 });
  const tKo = w(2, 'korint');
  Y('Korint', 2540, 400, tKo, 0.5, { boy: 60, renk: M, kalin: 700, harf: 4 });
  sutun(2200, 1040, 1.1, tKo - 0.1);
  sutun(2880, 1040, 0.95, tKo + 0.3);
  gunes(2540, 600, 1.0, w(2, 'güneşin') - 0.1, 1.0);
  Y('güneşin altında uzanmış', 2540, 830, w(2, 'uzanmış'), 0.8, { boy: 44, font: FONT.E, renk: K });
  kup(2540, 1170, 0.9, w(2, 'küptü') - 0.6, 1.0);
  Y('evi: toprak bir küp', 2540, 1380, w(2, 'toprak'), 0.7, { boy: 46, renk: M, kalin: 700 });
  Y('(anlatılana göre)', 2540, 1440, w(2, 'anlatılana'), 0.5, { boy: 32, renk: A, italik: 1 });

  // ================= 2 · İSKENDER GELİYOR (krem; insan çizilmez: taç, sancak, mızrak, toz, gölge) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  toprak(4010, 5070, 1080, L(3) - 0.4, 0.9, 17, '#d9bb8c');
  const tKr = w(3, 'kral');
  tac(4540, 380, 1.1, tKr - 0.2);
  Y('genç kral İskender', 4540, 530, tKr, 0.7, { boy: 50, renk: M, kalin: 700 });
  toz(4400, 830, 0.9, w(3, 'kalabalığıyla') - 0.2, 23);
  sancak(4180, 1000, 0.9, w(3, 'sancaklı') - 0.1, K);
  sancak(4380, 980, 1.0, w(3, 'sancaklı') + 0.2, '#2e7d6b');
  const tMz = w(3, 'mızraklı');
  for (let i = 0; i < 6; i++) C(MIZRAK, tMz - 0.1 + i * 0.08, 0.35, { tr: { x: 4520 + i * 60, y: 1060 - (i % 2) * 20, s: 0.8 }, w: 4, renk: '#4a3420' });
  const gtr = { x: 4560, y: 1240, s: 1.0 }, tOn = w(3, 'önünde');
  B(GOLGE, tOn - 0.1, 0.8, '#3a2a1e', { tr: gtr, op: 0.55 });
  T(GOLGE, tOn + 0.2, 0.5, { tr: gtr, aci: 10, ara: 8, op: 0.4 });
  kup(4880, 1260, 0.45, L(3) + 0.2, 0.7);
  Y('tam önünde durdu', 4540, 1380, w(3, 'durdu'), 0.6, { boy: 46, font: FONT.E, renk: K });

  // ================= 3 · CEVAP: "Güneşimi kesiyorsun" (krem, ışık) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tCv = w(4, 'cevap');
  B(daire(0, 0, 200), tCv - 0.2, 0.7, '#e8c77a', { tr: { x: 6540, y: 320 }, op: 0.4 });
  Y('CEVAP: B', 6540, 345, tCv, 0.5, { boy: 72, renk: K, kalin: 700, harf: 8 });
  const tCk = w(4, 'çekil');
  Y('“Biraz çekil,', 6540, 530, tCk - 0.2, 0.6, { boy: 64, renk: M, kalin: 700 });
  const tGn = w(4, 'güneşimi');
  Y('güneşimi kesiyorsun.”', 6540, 620, tGn, 0.8, { boy: 64, renk: M, kalin: 700 });
  gunes(6540, 900, 1.5, tGn - 0.1, 1.1);
  toprak(6010, 7070, 1150, w(4, 'doğruldu') - 0.3, 0.8, 29);
  kup(6540, 1250, 0.7, w(4, 'diyojen') - 0.1, 0.8);
  C(OK(80), tCk + 0.1, 0.4, { tr: { x: 6900, y: 1000 }, renk: K, w: 6 });
  Y('tek dileği buydu', 6540, 1420, w(4, 'kesiyorsun'), 0.7, { boy: 42, font: FONT.E, renk: A });

  // ================= 4 · "İSKENDER OLMASAYDIM…" (krem) · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4);
  Y('etrafındakiler güldü', 8540, 330, w(5, 'etrafındakiler'), 0.7, { boy: 44, font: FONT.E, renk: M });
  const tOl = w(5, 'olmasaydım');
  tac(8280, 640, 0.9, w(5, 'iskender') - 0.1);
  kup(8840, 650, 0.55, w(5, 'şöyle'), 0.8);
  C('M -90 -14 L 90 -14 M 66 -32 L 90 -14 L 66 4 M 90 20 L -90 20 M -66 2 L -90 20 L -66 38', tOl - 0.1, 0.5, { tr: { x: 8560, y: 640 }, renk: A, w: 6 });
  Y('“İskender olmasaydım,', 8540, 950, tOl - 0.4, 0.8, { boy: 54, renk: M, kalin: 700 });
  Y('Diyojen olmak isterdim.”', 8540, 1040, w(5, 'olmak') - 0.4, 0.9, { boy: 54, renk: K, kalin: 700 });
  C('M -320 0 C -100 12 100 -8 320 2', w(5, 'isterdim'), 0.4, { tr: { x: 8540, y: 1075 }, renk: K, w: 6 });
  Y('Plutarkhos, İskender 14', 8540, 1200, w(5, 'isterdim') + 0.2, 0.6, { boy: 34, renk: A, italik: 1 });

  // ================= 5 · HADİS (gece) + KAPANIŞ · x≈10540 =================
  serit(9000, 11100, L(6) - 0.8, 1.4, GA);
  yildizlar(41, 10010, 55, L(6) - 0.5, 1.4, 1420);
  Y('Buhârî, Rikâk 6446 (özet)', 10540, 300, w(6, 'buhârî'), 0.7, { boy: 34, renk: GA, italik: 1 });
  Y('لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ', 10540, 400, w(6, 'anlamı'), 1.1, { boy: 50, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  const tZn = w(6, 'zenginlik');
  Y('Zenginlik mal çokluğu değil,', 10540, 500, tZn, 0.9, { boy: 46, renk: GM });
  altin(10300, 680, 14, w(6, 'mal'), 5);
  C('M -120 -80 L 120 60 M 120 -80 L -120 60', w(6, 'değil'), 0.4, { tr: { x: 10300, y: 640 }, renk: K, w: 7 });
  const tGo = w(6, 'gönül');
  Y('وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ', 10540, 800, tGo - 0.3, 1.0, { boy: 50, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('gönül zenginliğidir.', 10540, 880, tGo, 0.8, { boy: 52, renk: GA, kalin: 700 });
  const ktr = { x: 10760, y: 680, s: 0.8 };
  C(KANDIL, w(6, 'mal') + 0.6, 0.6, { tr: ktr, w: 4, renk: GA });
  B(KANDIL, w(6, 'mal') + 0.9, 0.5, '#b8653a', { tr: ktr, op: 0.9 });
  B(ALEV, tGo, 0.4, '#f6d06a', { tr: ktr, op: 0.95 });
  I(10760 + 125, 680 - 45, 160, tGo, 0.7, { op: 0.6, z: -1 });
  Y('EZELDEN EBEDE', 10540, 990, w(7, 'abone') - 0.4, 0.7, { boy: 54, renk: GA, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1120, s: 0.85 }, w: 5, renk: GM });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1120, s: 0.85 } });
    Y(etiket, x, 1225, a + 0.42, 0.3, { boy: 32, renk: GM, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 10540 - 300, w(7, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 10540, w(7, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 10540 + 300, w(7, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 10540, 1340, w(7, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: GA });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 930, 1.03); Kk(L(1) - 0.2, 540, 950, 1.0); Kk(L(2) - 0.7, 540, 960, 1.0);
  ucus(L(2) - 0.7, 2540, 900, 1.0);
  Kk(L(3) - 0.7, 2540, 930, 1.02);
  ucus(L(3) - 0.7, 4540, 900, 1.0);
  Kk(L(4) - 0.7, 4540, 930, 1.02);
  ucus(L(4) - 0.7, 6540, 900, 1.0);
  Kk(L(5) - 0.7, 6540, 920, 1.02);
  ucus(L(5) - 0.7, 8540, 900, 1.0);
  Kk(L(6) - 0.7, 8540, 930, 1.02);
  ucus(L(6) - 0.7, 10540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 10540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(3), L(4), L(5), L(6)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(4, 'ikincisi') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru, Korint, İskender, cevap, söz) → gece (hadis ve kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [9250, KR], [9850, GC]];
