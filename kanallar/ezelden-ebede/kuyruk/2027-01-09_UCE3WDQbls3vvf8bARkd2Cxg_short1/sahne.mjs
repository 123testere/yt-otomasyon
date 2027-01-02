// Ezelden Ebede · Short (dikey 1080x1920): "Mağaradaki gençler kaç kişiydi?" (Kehf 18:18, 18:22)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; Allah için hiçbir simge yok, yalnız hat/yazı. Mağaradaki gençler çizilmez (kandillerle sayılır); yalnız mağara, köpek, nesne.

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
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const KANDIL = 'M -86 -18 C -98 36 -52 56 0 56 C 54 56 92 26 150 0 C 160 -6 158 -22 146 -22 C 108 -22 88 -32 58 -36 C 16 -46 -56 -46 -86 -18 Z M -84 -22 C -158 -54 -168 36 -80 30 L -77 17 C -134 18 -128 -28 -81 -7 Z M -42 54 L -54 74 L 42 74 L 30 54 Z M -26 -41 C -26 -52 24 -52 24 -42 Z';
const ALEV = 'M 150 -14 C 130 -40 146 -66 160 -104 C 176 -68 190 -40 168 -14 C 162 -8 155 -8 150 -14 Z';
// yatan köpek (başı solda, ön ayakları öne uzanmış) — Kehf 18:18
const KOPEK = 'M 170 10 C 200 -20 190 -90 120 -100 C 40 -115 -40 -110 -90 -90 C -110 -110 -130 -135 -160 -135 L -175 -165 L -190 -130 C -215 -125 -240 -110 -250 -90 C -255 -75 -235 -68 -205 -72 C -185 -50 -170 -30 -165 -15 L -300 -15 C -315 -15 -315 10 -300 10 Z';
const KOPEK_S = 'M 175 -40 C 230 -50 260 -20 290 -35 M -165 -2 L -290 -2 M 60 10 C 70 -30 120 -40 140 -10 M -60 -95 C -30 -70 20 -70 60 -92 ' + daire(-208, -100, 5);
const BALON = 'M -120 -60 C -120 -100 120 -100 120 -60 L 120 20 C 120 50 90 60 60 60 L -20 60 L -60 100 L -50 60 C -100 60 -120 40 -120 20 Z';
const TAS = 'M -26 6 C -30 -14 -10 -26 8 -22 C 26 -18 32 0 24 14 C 14 26 -18 24 -26 6 Z';
const ZINCIR = 'M -40 0 C -40 -22 0 -22 0 0 C 0 22 -40 22 -40 0 Z M 0 0 C 0 -22 40 -22 40 0 C 40 22 0 22 0 0 Z';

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
  const yildizlar = (seed, x0, n, a, s, y0 = 200, y1 = 1420) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * 1060, y0 + r() * (y1 - y0), 1.2 + r() * 2.4]); N(p, a, s, { renk: GM, z: -2 }); };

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
  // gerçeğe yakın mağara: pürüzlü kaya kütlesi (kaya dokusu), karanlık ağız, katman çatlakları, gölge taraması
  const magara = (x, y, rx, ry, ox, oy, orx, ory, a, seed, kaya = '#8a7a68', sure = 1.2) => {
    const r = rastgele(seed);
    const DIS = yol(puruz(x, y, rx, ry, 70, 0.16, r), true), AGIZ = yol(puruz(ox, oy, orx, ory, 50, 0.14, r), true);
    B(DIS + ' ' + AGIZ, a, sure * 0.7, kaya, { op: 1, z: -0.6, kural: 'evenodd', doku: 'kaya' });
    C(DIS, a, sure * 0.6, { w: 4, renk: '#3a2e22' });
    B(AGIZ, a + sure * 0.3, sure * 0.5, '#140d08', { op: 0.96, z: -0.5 });
    C(AGIZ, a + sure * 0.35, sure * 0.5, { w: 5, renk: '#2a1e14' });
    let KAT = ''; for (const k of [0.62, 0.78, 0.92]) { const p = puruz(x, y, rx * k, ry * k, 60, 0.14, r); const b = Math.floor(r() * 60); const parca = []; for (let j = 0; j < 18; j++) parca.push(p[(b + j) % 60]); KAT += yol(parca) + ' '; }
    C(KAT, a + sure * 0.5, sure * 0.5, { w: 2.5, renk: '#4a3c2e', kalemsiz: true });
    T(DIS + ' ' + AGIZ, a + sure * 0.6, sure * 0.5, { aci: 35, ara: 12, op: 0.3, renk: '#2a1e14', kural: 'evenodd' });
  };
  const kopek = (x, y, s, a, renk = '#a8794a', cizgi = '#3a2614') => {
    const tr = { x, y, s };
    C(KOPEK, a, 0.8, { tr, w: 4.5, renk: cizgi });
    B(KOPEK, a + 0.4, 0.7, renk, { tr, op: 0.95 });
    T(KOPEK, a + 0.7, 0.5, { tr, aci: 30, ara: 10, op: 0.35, renk: cizgi });
    C(KOPEK_S, a + 0.6, 0.6, { tr, w: 3, renk: cizgi });
  };
  // kandil: her kandil bir kişi (gençler çizilmez)
  const lamba = (x, y, s, a, renk = '#b8653a', cizgi = GA) => {
    const tr = { x, y, s };
    C(KANDIL, a, 0.4, { tr, w: 4, renk: cizgi });
    B(KANDIL, a + 0.2, 0.4, renk, { tr, op: 0.92 });
    B(ALEV, a + 0.35, 0.3, '#f6d06a', { tr, op: 0.95 });
    I(x + 160 * s, y - 55 * s, 110 * s, a + 0.35, 0.5, { op: 0.55, z: -1 });
  };
  const lambalar = (n, cx, y, ara, s, a, adim = 0.18) => { for (let i = 0; i < n; i++) lamba(cx - 40 * s - ((n - 1) / 2) * ara + i * ara, y, s, a + i * adim); };

  // ================= 0 · SORU (krem; ilk karede boyalı toprak, mağara ve soru işareti) · x≈540 =================
  toprak(10, 1070, 1000, 0, 0.9, 7);
  magara(540, 720, 420, 270, 540, 790, 170, 150, 0, 13, '#9a8a74', 0.9);
  C(SORU, 0.15, 0.8, { tr: { x: 540, y: 790, s: 0.85 }, w: 18, renk: GA });
  serit(60, 1000, 0.1, 1.0);
  const t0 = w(0, 'mağaradaki');
  Y('Mağaradaki gençler', 540, 300, Math.min(t0, 0.4), 0.7, { boy: 60, kalin: 700, renk: M });
  Y('kaç kişiydi?', 540, 385, w(0, 'kaç'), 0.6, { boy: 60, kalin: 700, renk: K });
  Y('3?  5?  7?', 540, 1110, w(0, 'tartışılır') - 0.2, 0.7, { boy: 72, kalin: 700, renk: K, harf: 6 });
  Y('A) Kur’an sayıyı verdi', 540, 1220, w(0, 'verdi'), 0.6, { boy: 46, font: FONT.E, renk: M });
  Y('B) vermedi', 540, 1295, w(0, 'vermedi'), 0.5, { boy: 46, font: FONT.E, renk: K });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1390, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: A });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 150, y: 1360, s: 0.5 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 150, y: 1360, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 930, y: 1370, s: 0.5 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 930, y: 1370, s: 0.5 } });

  // ================= 1 · MAĞARANIN GİRİŞİ VE KÖPEK (gece) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4, GA);
  yildizlar(31, 2010, 40, L(2) - 0.5, 1.2, 200, 520);
  Y('Kehf 18:18 (özet)', 2540, 280, w(2, 'kehf'), 0.6, { boy: 34, renk: GA, italik: 1 });
  Y('وَكَلْبُهُمْ بَاسِطٌ ذِرَاعَيْهِ بِالْوَصِيدِ', 2540, 380, w(2, 'anlamı'), 1.1, { boy: 54, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  const tKp = w(2, 'köpekleri'), tMg = w(2, 'mağaranın');
  magara(2540, 860, 500, 380, 2540, 930, 300, 260, tKp - 0.5, 37, '#4e4438', 1.1);
  I(2540, 1080, 380, tMg, 1.0, { op: 0.45, z: -0.4 });
  kopek(2560, 1130, 0.95, tKp);
  Y('köpekleri', 2540, 600, tKp + 0.2, 0.5, { boy: 50, font: FONT.E, renk: GA });
  Y('mağaranın girişinde', 2540, 1290, tMg, 0.8, { boy: 46, font: FONT.E, renk: GM });
  const tUz = w(2, 'uzatmış');
  C(OK(70), tUz - 0.1, 0.4, { tr: { x: 2180, y: 1060, r: 180 }, renk: GA, w: 6 });
  Y('ön ayaklarını uzatmış', 2540, 1380, w(2, 'ön'), 0.8, { boy: 46, renk: GA, kalin: 700 });

  // ================= 2 · "ÜÇ, DÖRDÜNCÜLERİ KÖPEKLERİ" (gece) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4, GA);
  yildizlar(43, 4010, 45, L(3) - 0.5, 1.2);
  Y('Kehf 18:22 (özet)', 4540, 280, w(3, 'yirmi'), 0.6, { boy: 34, renk: GA, italik: 1 });
  Y('Bazıları diyecek:', 4540, 380, w(3, 'bazıları'), 0.7, { boy: 50, font: FONT.E, renk: GM });
  const t3 = w(3, 'üç');
  Y('3', 4540, 590, t3, 0.4, { boy: 170, kalin: 700, renk: GA });
  lambalar(3, 4540, 790, 270, 0.85, w(3, 'kişiydiler') - 0.2, 0.25);
  Y('kişi', 4540, 900, w(3, 'kişiydiler') + 0.3, 0.4, { boy: 46, renk: GM });
  const tDr = w(3, 'dördüncüleri');
  Y('+ 1', 4540, 1010, tDr, 0.4, { boy: 64, kalin: 700, renk: GA });
  kopek(4560, 1190, 0.6, tDr + 0.1, '#a8794a', '#e6c46c');
  Y('dördüncüleri köpekleri', 4540, 1360, w(3, 'köpekleri'), 0.7, { boy: 44, font: FONT.E, renk: GM });

  // ================= 3 · BEŞ · "BİLİNMEYENE TAŞ ATMAK" · YEDİ (gece) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4, GA);
  yildizlar(47, 6010, 45, L(4) - 0.5, 1.2);
  const t5 = w(4, 'beş');
  Y('5 + köpek', 6540, 330, t5, 0.6, { boy: 72, kalin: 700, renk: GA });
  lambalar(5, 6540, 480, 178, 0.55, t5 + 0.3, 0.15);
  const tBl = w(4, 'bilinmeyene'), tTs = w(4, 'taş');
  const ttr = { x: 6200, y: 760, s: 1.3 };
  C(TAS, tBl - 0.2, 0.4, { tr: ttr, w: 4, renk: GM });
  B(TAS, tBl, 0.4, '#9c9183', { tr: ttr, doku: 'kaya' });
  C('M 6240 730 C 6420 560 6660 560 6820 700', tTs, 0.6, { renk: GA, w: 5 });
  B(daire(0, 0, 90), tTs + 0.1, 0.5, '#05080f', { tr: { x: 6860, y: 760 }, op: 0.95 });
  C(SORU, tTs + 0.3, 0.5, { tr: { x: 6860, y: 790, s: 0.45 }, w: 10, renk: GA });
  Y('bilinmeyene taş atmak', 6540, 950, tBl, 0.8, { boy: 50, renk: GA, kalin: 700 });
  Y('رَجْمًا بِالْغَيْبِ', 6540, 1040, tTs + 0.2, 0.7, { boy: 54, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  const t7 = w(4, 'yedi');
  Y('7 + köpek', 6540, 1190, t7 - 0.2, 0.5, { boy: 72, kalin: 700, renk: GM });
  lambalar(7, 6540, 1320, 128, 0.4, t7 - 0.1, 0.05);

  // ================= 4 · CEVAP: "Rabbim sayılarını en iyi bilir" (gece, hat) · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4, GA);
  yildizlar(53, 8010, 50, L(5) - 0.5, 1.2);
  const tCv = w(5, 'cevap');
  I(8540, 330, 260, tCv - 0.2, 0.8, { op: 0.5, z: -1 });
  Y('CEVAP: B', 8540, 340, tCv, 0.5, { boy: 74, renk: GA, kalin: 700, harf: 8 });
  Y('Kur’an sayıyı vermedi', 8540, 430, w(5, 'ikincisi'), 0.7, { boy: 46, renk: GM, kalin: 700 });
  const tDk = w(5, 'de');
  Y('قُلْ رَبِّي أَعْلَمُ بِعِدَّتِهِمْ', 8540, 620, tDk, 1.0, { boy: 70, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('De ki: Rabbim onların sayısını', 8540, 730, w(5, 'rabbim') - 0.2, 0.9, { boy: 46, renk: GM });
  Y('en iyi bilendir.', 8540, 805, w(5, 'en'), 0.6, { boy: 52, renk: GA, kalin: 700 });
  Y('Kehf 18:22 (özet)', 8540, 880, w(5, 'bilendir'), 0.5, { boy: 32, renk: GA, italik: 1 });
  const tPk = w(5, 'pek');
  lamba(8500, 1110, 1.1, w(5, 'onları') - 0.1);
  Y('onları pek azı bilir', 8540, 1300, tPk, 0.7, { boy: 48, font: FONT.E, renk: GM });

  // ================= 5 · "TARTIŞMAYA GİRME" · TEFSİRLERDE YEDİ (krem) · x≈10540 =================
  serit(9000, 11000, L(6) - 0.8, 1.4);
  Y('Açık bilgi dışında', 10540, 300, w(6, 'açık'), 0.7, { boy: 56, kalin: 700, renk: M });
  const tTr = w(6, 'tartışmaya');
  Y('tartışmaya girme', 10540, 385, tTr, 0.7, { boy: 56, kalin: 700, renk: K });
  [[10350, 560, 0], [10730, 560, 1]].forEach(([x, y, j]) => { const tr = { x, y, s: j ? -1 : 1 }; C(BALON, tTr + j * 0.25, 0.5, { tr, w: 4 }); B(BALON, tTr + 0.2 + j * 0.25, 0.4, j ? '#e8c77a' : '#d9c8a6', { tr, op: 0.9 }); });
  C('M -110 -90 L 110 70 M 110 -90 L -110 70', w(6, 'girme'), 0.4, { tr: { x: 10540, y: 560 }, renk: K, w: 8 });
  Y('Kehf 18:22 (özet)', 10540, 690, w(6, 'girme') + 0.3, 0.5, { boy: 32, renk: A, italik: 1 });
  const tTf = w(6, 'tefsirlerde');
  C(KITAP, tTf - 0.2, 0.6, { tr: { x: 10540, y: 880, s: 1.2 } });
  B(KITAP, tTf + 0.2, 0.5, '#efe0bc', { tr: { x: 10540, y: 880, s: 1.2 } });
  C(KITAP_S, tTf + 0.4, 0.5, { tr: { x: 10540, y: 880, s: 1.2 }, w: 2, renk: '#8a7a64', kalemsiz: true });
  Y('tefsirlerde', 10540, 1050, tTf, 0.6, { boy: 40, renk: A, italik: 1 });
  Y('7', 10540, 1200, w(6, 'yedi'), 0.4, { boy: 120, kalin: 700, renk: K });
  Y('öne çıkar', 10540, 1270, w(6, 'öne'), 0.5, { boy: 44, font: FONT.E, renk: M });
  Y('ayet onu “tahmin” diye nitelemez', 10540, 1360, w(6, 'ayet'), 0.9, { boy: 38, font: FONT.E, renk: A });

  // ================= 6 · KAPANIŞ (krem) · x≈12540 =================
  serit(11000, 13100, L(7) - 0.8, 1.4);
  const tKs = w(7, 'kıssanın');
  magara(12540, 520, 300, 190, 12540, 570, 120, 105, tKs + 0.3, 59, '#9a8a74', 0.8);
  kopek(12560, 690, 0.35, tKs + 0.2);
  Y('Kıssanın tamamı: bağlantıda', 12540, 830, w(7, 'tamamı'), 0.8, { boy: 46, renk: M, kalin: 700 });
  C(OK(34), w(7, 'bağlantıda'), 0.4, { tr: { x: 12540, y: 893, r: 90 }, renk: K, w: 6 });
  Y('EZELDEN EBEDE', 12540, 1000, w(7, 'abone') - 0.4, 0.7, { boy: 54, renk: A, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1120, s: 0.85 }, w: 5, renk: M });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1120, s: 0.85 } });
    Y(etiket, x, 1225, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 12540 - 300, w(7, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 12540, w(7, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 12540 + 300, w(7, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 12540, 1340, w(7, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: K });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 880, 1.03); Kk(L(1) - 0.2, 540, 900, 1.0); Kk(L(2) - 0.7, 540, 910, 1.0);
  for (let i = 2; i <= 7; i++) {
    const X = 540 + (i - 1) * 2000;
    ucus(L(i) - 0.7, X, 860, 1.0);
    Kk(i < 7 ? L(i + 1) - 0.7 : lines.at(-1).end + 4, X, 890, 1.03);
  }
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [2, 3, 4, 5, 6, 7].map((i) => ({ t: L(i) - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(5, 'ikincisi') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru) → gece (mağara, sayılar, hat) → krem (tefsir ve kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [1250, KR], [1850, GC], [9250, GC], [9850, KR]];
