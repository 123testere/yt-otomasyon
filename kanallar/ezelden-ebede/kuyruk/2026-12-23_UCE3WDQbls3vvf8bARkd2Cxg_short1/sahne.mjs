// Ezelden Ebede · Short (dikey 1080x1920): "Süleyman ve karınca" (Neml 27:17-19)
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
const OK = (uz) => `M ${-uz} 0 L ${uz} 0 M ${uz - 26} -18 L ${uz} 0 L ${uz - 26} 18`;
const elips = (cx, cy, rx, ry) => `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
// karınca (yandan; baş, göğüs, karın, altı bacak, iki anten; gerçeğe yakın oran)
const KAR_G = elips(-78, -4, 24, 20) + ' ' + elips(-24, 0, 30, 16) + ' ' + elips(58, 2, 52, 32);
const KAR_B = 'M -40 2 L -8 2 M -102 -10 L -96 -6';
const KAR_I = 'M -30 10 C -50 40 -70 52 -92 66 M -22 12 C -26 44 -30 58 -36 76 M -12 10 C 10 42 30 54 46 72 ' +
  'M -30 -8 C -44 -36 -64 -44 -84 -40 M -16 -10 C -6 -40 10 -50 30 -46 ' +
  'M -90 -20 C -110 -60 -130 -70 -150 -66 M -80 -24 C -84 -66 -96 -86 -116 -96';
const KAR_P = 'M 30 -18 C 50 -26 80 -24 100 -8 M 24 10 C 50 20 84 20 104 8';
// vadi: tepeler ve toprak (mutlak koordinat)
const tepe = (x0, x1, y, h, seed) => { const r = rastgele(seed); let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 180) { const t = -40 - r() * 90; d += ` C ${x + 50} ${y + t} ${x + 130} ${y + t} ${x + 180} ${y}`; } return d + ` L ${x1} ${y + h} L ${x0} ${y + h} Z`; };
const tepeCizgi = (x0, x1, y, seed) => { const r = rastgele(seed); let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 180) { const t = -40 - r() * 90; d += ` C ${x + 50} ${y + t} ${x + 130} ${y + t} ${x + 180} ${y}`; } return d; };
const cakil = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1.5 + r() * 3.5]); return p; };
// sancak: direk + dalgalı bayrak (insan yok)
const SANCAK_D = 'M 0 0 L 0 -260';
const SANCAK = 'M 0 -255 C 40 -275 80 -235 130 -250 L 130 -170 C 80 -155 40 -195 0 -175 Z';
// kuş (uzaktan uçan, V biçimi)
const KUS = 'M -30 0 C -18 -16 -6 -14 0 0 C 6 -14 18 -16 30 0';
// karınca yuvası: toprak tümsek, giriş delikleri
const YUVA = 'M -320 0 C -240 -40 -180 -190 0 -200 C 180 -190 240 -40 320 0 Z';
const YUVA_D = elips(0, -150, 34, 20) + ' ' + elips(-150, -60, 26, 14) + ' ' + elips(150, -70, 26, 14);
// büyüteç
const BUYUTEC = daire(0, 0, 120) + ' M 85 85 L 200 200';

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
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk, w: 16, kalemsiz: true, z: 1.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk, w: 6, kalemsiz: true, z: 1.5 });
  };
  // gerçeğe yakın vadi: tepe çizgisi, toprak boyası, gölge taraması, çakıllar
  const vadi = (x0, x1, y, a, s, seed, renk = '#c9a06a') => {
    C(tepeCizgi(x0, x1, y, seed), a, s, { renk: '#6b4a2a', w: 4 });
    B(tepe(x0, x1, y, 420, seed), a + s * 0.4, s, renk, { op: 0.9 });
    T(tepe(x0, x1, y, 420, seed), a + s * 0.6, s * 0.8, { aci: 20, ara: 16, op: 0.25, renk: '#6b4a2a' });
    C(tepeCizgi(x0 + 40, x1, y + 120, seed + 1), a + s * 0.6, s * 0.7, { renk: '#8a6a3e', w: 2.5, kalemsiz: true });
    N(cakil(x0 + 20, x1 - 20, y + 60, y + 400, 40, seed + 2), a + s * 0.8, 0.5, { renk: '#7a5a36' });
  };
  const karinca = (x, y, s, a, sure = 0.9, renk = '#3a2216') => {
    const tr = { x, y, s };
    C(KAR_G, a, sure * 0.5, { tr, w: 3.5 });
    B(KAR_G, a + sure * 0.35, sure * 0.5, renk, { tr, op: 0.95 });
    C(KAR_I, a + sure * 0.45, sure * 0.5, { tr, w: 3, renk: '#2a1810' });
    C(KAR_P, a + sure * 0.7, sure * 0.3, { tr, w: 2, renk: '#c99a6a', kalemsiz: true });
    C(KAR_B, a + sure * 0.8, sure * 0.2, { tr, w: 3, renk: '#2a1810', kalemsiz: true });
  };
  const toz = (x, y, s, a, seed) => {
    const r = rastgele(seed);
    for (let i = 0; i < 4; i++) {
      const p = yol(puruz(x - 210 + i * 140, y - r() * 50, 150 * s, 80 * s, 28, 0.25, r), true);
      C(p, a + i * 0.12, 0.4, { renk: '#8a6a3e', w: 2.5 });
      B(p, a + 0.2 + i * 0.12, 0.5, '#e2cfa8', { op: 0.75 });
    }
    T(yol(puruz(x, y, 330 * s, 90 * s, 30, 0.2, r), true), a + 0.6, 0.5, { aci: 70, ara: 14, op: 0.2, renk: '#8a6a3e' });
  };
  const sancak = (x, y, s, a, renk) => {
    const tr = { x, y, s };
    C(SANCAK_D, a, 0.3, { tr, w: 5, renk: '#4a3420' });
    C(SANCAK, a + 0.15, 0.35, { tr, w: 3 });
    B(SANCAK, a + 0.35, 0.4, renk, { tr, op: 0.92 });
  };
  const kuslar = (x0, y0, n, a, seed) => {
    const r = rastgele(seed);
    for (let i = 0; i < n; i++) C(KUS, a + i * 0.06, 0.25, { tr: { x: x0 + i * 85 + r() * 30, y: y0 + Math.sin(i * 0.9) * 40 + r() * 30, s: 0.7 + r() * 0.5 }, w: 3.5, renk: '#2b1f16' });
  };

  // ================= 0 · SORU (krem; ilk karede boyalı vadi ve büyük karınca, boş kare olmasın) · x≈540 =================
  vadi(10, 1070, 900, 0, 0.9, 5);
  B(daire(0, 0, 150), 0, 0.8, '#e8c77a', { tr: { x: 540, y: 430 }, op: 0.55 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 460, s: 1.0 }, w: 20, renk: K });
  serit(60, 1000, 0.1, 1.0);
  karinca(560, 1040, 1.9, 0.2, 1.1);
  const tSl = w(0, 'süleyman');
  Y('Süleyman ve karınca', 540, 760, Math.min(tSl, 1.0), 0.7, { boy: 54, kalin: 700, renk: M });
  Y('A) karıncaya kızdı mı?', 540, 1250, w(0, 'kızdı'), 0.6, { boy: 48, font: FONT.E, renk: M });
  Y('B) gülümseyip dua mı etti?', 540, 1325, w(0, 'gülümseyip'), 0.7, { boy: 48, font: FONT.E, renk: K });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1420, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: A });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 170, y: 1400, s: 0.5 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 170, y: 1400, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 910, y: 1400, s: 0.5 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 910, y: 1400, s: 0.5 } });

  // ================= 1 · KARINCA VADİSİ VE ORDU (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  vadi(2010, 3070, 1000, L(2) - 0.4, 1.0, 9);
  Y('Neml 27:17-18 (özet)', 2540, 300, w(2, 'neml'), 0.6, { boy: 34, renk: A, italik: 1 });
  const tVd = w(2, 'vadisine');
  Y('karınca vadisi', 2540, 390, tVd, 0.6, { boy: 54, renk: M, kalin: 700 });
  toz(2540, 760, 1.0, w(2, 'ordu') - 0.1, 21);
  sancak(2330, 900, 0.9, w(2, 'cinler') - 0.1, K);
  sancak(2560, 880, 1.0, w(2, 'insanlar') - 0.1, '#2e7d6b');
  sancak(2780, 900, 0.9, w(2, 'insanlar') + 0.2, A);
  kuslar(2200, 520, 9, w(2, 'kuşlar') - 0.1, 31);
  Y('cinler · insanlar · kuşlar', 2540, 1180, w(2, 'cinler'), 0.9, { boy: 46, font: FONT.E, renk: M });
  Y('düzen içinde yürüyordu', 2540, 1260, w(2, 'düzen'), 0.7, { boy: 44, renk: K, italik: 1 });
  karinca(2540, 1390, 0.5, w(2, 'karınca') + 0.2, 0.7);

  // ================= 2 · KARINCANIN SÖZÜ: 27:18 (krem, toprak) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  Y('Neml 27:18 (özet)', 4540, 300, w(3, 'sekizinci'), 0.6, { boy: 34, renk: A, italik: 1 });
  const tEy = w(3, 'ey');
  B(daire(0, 0, 260), tEy - 0.3, 0.7, '#e8c77a', { tr: { x: 4540, y: 450 }, op: 0.45 });
  Y('يَا أَيُّهَا النَّمْلُ', 4540, 420, tEy - 0.1, 0.9, { boy: 62, font: FONT.AR, renk: A, rtl: 1 });
  Y('ادْخُلُوا مَسَاكِنَكُمْ', 4540, 520, w(3, 'yuvalarınıza') - 0.1, 0.9, { boy: 62, font: FONT.AR, renk: A, rtl: 1 });
  Y('“Ey karıncalar,', 4540, 640, tEy, 0.6, { boy: 50, renk: M, kalin: 700 });
  Y('yuvalarınıza girin!”', 4540, 710, w(3, 'yuvalarınıza'), 0.7, { boy: 50, renk: M, kalin: 700 });
  const ytr = { x: 4540, y: 1100, s: 1.2 }, tYv = w(3, 'yuvalarınıza');
  C(YUVA, tYv - 0.1, 0.6, { tr: ytr, w: 4, renk: '#6b4a2a' });
  B(YUVA, tYv + 0.25, 0.6, '#b98a52', { tr: ytr, op: 0.95 });
  T(YUVA, tYv + 0.45, 0.5, { tr: ytr, aci: 30, ara: 12, op: 0.3, renk: '#6b4a2a' });
  B(YUVA_D, tYv + 0.5, 0.4, '#2a1810', { tr: ytr, op: 0.95 });
  N(cakil(4180, 4900, 950, 1100, 30, 44), tYv + 0.6, 0.5, { renk: '#7a5a36' });
  karinca(4400, 1130, 0.45, w(3, 'girin') - 0.1, 0.6);
  karinca(4700, 1150, 0.45, w(3, 'girin') + 0.2, 0.6);
  karinca(4540, 1210, 0.45, w(3, 'girin') + 0.4, 0.6);
  Y('ordu farkında olmadan', 4540, 830, w(3, 'farkında'), 0.7, { boy: 46, font: FONT.E, renk: K });
  Y('sizi ezmesin', 4540, 1350, w(3, 'ezmesin'), 0.5, { boy: 46, font: FONT.E, renk: K });

  // ================= 3 · FARKINDA OLMADAN (krem) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tFk = w(4, 'farkında');
  Y('وَهُمْ لَا يَشْعُرُونَ', 6540, 360, L(4), 0.9, { boy: 64, font: FONT.AR, renk: A, rtl: 1 });
  Y('“farkında olmadan”', 6540, 480, tFk, 0.7, { boy: 66, renk: K, kalin: 700 });
  C('M -300 0 C -100 10 100 -8 300 2', tFk + 0.6, 0.35, { tr: { x: 6540, y: 510 }, renk: K, w: 7 });
  vadi(6010, 7070, 1180, L(4) - 0.3, 0.9, 51, '#d4b07a');
  karinca(6540, 960, 1.3, w(4, 'ordu') - 0.1, 0.9);
  const btr = { x: 6540, y: 960, s: 1.4 };
  C(BUYUTEC, w(4, 'için'), 0.5, { tr: btr, w: 7, renk: '#4a3420' });
  I(6540, 960, 220, w(4, 'için') + 0.2, 0.7, { op: 0.35, z: -1 });
  Y('kötü niyet aramadı', 6540, 1300, w(4, 'kötü'), 0.7, { boy: 54, font: FONT.E, renk: '#2e7d6b', kalin: 700 });

  // ================= 4 · CEVAP + DUA: 27:19 (gece) · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4, GA);
  yildizlar(37, 8010, 55, L(5) - 0.5, 1.4, 1420);
  const tCv = w(5, 'cevap');
  B(daire(0, 0, 200), tCv - 0.2, 0.7, '#e8c77a', { tr: { x: 8540, y: 320 }, op: 0.35 });
  Y('CEVAP: B', 8540, 345, tCv, 0.5, { boy: 72, renk: GA, kalin: 700, harf: 8 });
  const tGl = w(5, 'gülümsedi');
  Y('فَتَبَسَّمَ ضَاحِكًا مِنْ قَوْلِهَا', 8540, 480, tGl - 0.2, 1.1, { boy: 58, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('sözüne gülümsedi ve dua etti', 8540, 580, tGl, 0.8, { boy: 46, renk: GM });
  C(AY, w(5, 'dua'), 0.5, { tr: { x: 8880, y: 310, s: 1.1 }, renk: GA, w: 3 });
  B(AY, w(5, 'dua') + 0.3, 0.5, '#f0d68a', { tr: { x: 8880, y: 310, s: 1.1 }, op: 0.9 });
  // satır 6: dua metni, çerçeve
  const CER = 'M 8110 680 L 8970 680 L 8970 1300 L 8110 1300 Z M 8130 700 L 8950 700 L 8950 1280 L 8130 1280 Z';
  const tRb = w(6, 'rabbim');
  C(CER, tRb - 0.3, 0.8, { renk: GA, w: 3 });
  I(8540, 900, 340, tRb - 0.2, 1.0, { op: 0.4, z: -1 });
  Y('رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ', 8540, 800, tRb - 0.1, 1.3, { boy: 56, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('“Rabbim, bana ve', 8540, 930, tRb, 0.6, { boy: 48, renk: GM });
  Y('anne babama verdiğin', 8540, 1000, w(6, 'anne'), 0.7, { boy: 48, renk: GM });
  Y('nimete şükretmemi', 8540, 1070, w(6, 'nimete'), 0.7, { boy: 48, renk: GA, kalin: 700 });
  Y('ilham et.”', 8540, 1140, w(6, 'ilham'), 0.5, { boy: 48, renk: GM });
  Y('Neml 27:19 (özet)', 8540, 1240, w(6, 'ilham') + 0.3, 0.5, { boy: 32, renk: GA, italik: 1 });

  // ================= 5 · ORDU VE KARINCA + KAPANIŞ (krem) · x≈10540 =================
  serit(9000, 11100, L(7) - 0.8, 1.4);
  const tKc = w(7, 'koca');
  toz(10320, 470, 0.7, tKc - 0.1, 61);
  sancak(10220, 560, 0.6, tKc + 0.2, K);
  sancak(10400, 550, 0.65, tKc + 0.4, '#2e7d6b');
  Y('koca bir ordu', 10320, 660, tKc, 0.6, { boy: 44, font: FONT.E, renk: M });
  const tKr = w(7, 'karıncayı');
  karinca(10840, 520, 0.5, tKr - 0.1, 0.6);
  Y('bir karınca', 10840, 660, tKr, 0.5, { boy: 44, font: FONT.E, renk: M });
  C(OK(70), tKr + 0.3, 0.4, { tr: { x: 10600, y: 520 }, renk: A, w: 5 });
  const tSk = w(7, 'şükretti');
  Y('…ve şükretti', 10540, 790, tSk, 0.6, { boy: 60, renk: K, kalin: 700 });
  Y('EZELDEN EBEDE', 10540, 900, w(8, 'abone') - 0.4, 0.7, { boy: 54, renk: A, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1080, s: 0.85 }, w: 5 });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1080, s: 0.85 } });
    Y(etiket, x, 1185, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 10540 - 300, w(8, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 10540, w(8, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 10540 + 300, w(8, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 10540, 1310, w(8, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: A });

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
  Kk(L(7) - 0.7, 8540, 930, 1.02);
  ucus(L(7) - 0.7, 10540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 10540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(3), L(4), L(5), L(7)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(5, 'ikincisi') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru, vadi, yuva, farkında olmadan) → gece (cevap ve dua) → krem (ordu ve karınca, kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [7250, KR], [7850, GC], [9250, GC], [9850, KR]];
