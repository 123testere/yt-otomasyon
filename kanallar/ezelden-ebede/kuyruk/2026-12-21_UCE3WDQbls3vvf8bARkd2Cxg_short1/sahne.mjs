// Ezelden Ebede · Short (dikey 1080x1920): "Balığın karnındaki dua" (Enbiyâ 21:87-88 · Saffât 37:139-142 · Tirmizî, Daavât 3505)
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
// büyük balık (yandan; gerçeğe yakın gövde, kuyruk, yüzgeç, solungaç)
const BALIK = 'M -300 0 C -250 -115 40 -140 200 -55 C 235 -38 255 -22 275 -45 L 335 -110 L 318 0 L 335 100 L 275 42 C 255 22 235 36 200 52 C 40 135 -250 112 -300 0 Z';
const BALIK_I = 'M -300 4 C -262 16 -232 22 -196 16 M -150 -70 C -128 -30 -128 30 -150 70 M -40 58 C -20 110 20 120 44 84 M -20 -96 C 10 -140 60 -140 80 -96';
const BALIK_K = 'M -300 0 C -250 -115 40 -140 200 -55 C 120 -20 -100 -10 -300 0 Z';
// dalgalı deniz bandı (mutlak koordinat)
const deniz = (x0, x1, y, amp, h) => { let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 120) d += ` C ${x + 30} ${y - amp} ${x + 90} ${y - amp} ${x + 120} ${y}`; return d + ` L ${x1} ${y + h} L ${x0} ${y + h} Z`; };
const dalga = (x0, x1, y, amp) => { let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 120) d += ` C ${x + 30} ${y - amp} ${x + 90} ${y - amp} ${x + 120} ${y}`; return d; };
const kopuk = (x0, x1, y, seed) => { const r = rastgele(seed), p = []; for (let x = x0 + 60; x < x1; x += 120) for (let k = 0; k < 3; k++) p.push([x + (r() - 0.5) * 50, y - 14 + r() * 12, 2 + r() * 3]); return p; };
// gemi: gövde, kalaslar, direk, yelken, halatlar, yük denkleri (insan yok)
const GEMI = 'M -230 0 L 230 0 L 180 85 L -180 85 Z';
const GEMI_K = 'M -215 28 L 215 28 M -198 56 L 198 56 M -120 0 L -110 85 M 0 0 L 0 85 M 120 0 L 110 85';
const DIREK = 'M 0 0 L 0 -280 M -110 -230 L 110 -230';
const YELKEN = 'M -100 -222 C -60 -150 -60 -90 -100 -30 L 100 -30 C 60 -90 60 -150 100 -222 Z';
const HALAT = 'M 0 -280 L -225 0 M 0 -280 L 225 0';
const DENK = 'M -190 0 L -190 -40 L -140 -40 L -140 0 M -130 0 L -130 -55 L -70 -55 L -70 0 M 60 0 L 60 -45 L 120 -45 L 120 0 M 130 0 L 130 -35 L 185 -35 L 185 0';
// kur'a: üç çubuk, biri kısa
const KURA = 'M -70 -80 L -70 80 M 0 -80 L 0 80 M 70 -20 L 70 80';
// kabak bitkisi: geniş yapraklar, sarmal dal, su kabağı
const YAPRAK = 'M 0 0 C -70 -30 -95 -120 -40 -160 C -20 -150 -8 -140 0 -150 C 8 -140 20 -150 40 -160 C 95 -120 70 -30 0 0 Z';
const YAPRAK_D = 'M 0 0 L 0 -140 M 0 -60 L -40 -100 M 0 -60 L 40 -100';
const SARMAL = 'M -320 60 C -200 -20 -100 80 0 0 C 100 -80 200 40 320 -20 M 120 -40 C 140 -80 180 -70 170 -40 C 160 -20 140 -30 150 -50';
const KABAK = 'M 0 -60 C 40 -60 44 -20 30 0 C 70 20 70 90 0 95 C -70 90 -70 20 -30 0 C -44 -20 -40 -60 0 -60 Z M 0 -60 L 4 -80';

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
  const yildizlar = (seed, x0, n, a, s, y1 = 1420) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * 1060, 240 + r() * (y1 - 240), 1.2 + r() * 2.4]); N(p, a, s, { renk: GM, z: -2 }); };

  // ---------- düşünce şeridi (uçuşlarda kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s, renk = A) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk, w: 16, kalemsiz: true, z: 1.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk, w: 6, kalemsiz: true, z: 1.5 });
  };
  // gerçeğe yakın deniz: koyu su gövdesi + dalga çizgileri + köpük
  const denizCiz = (x0, x1, y, a, s, renk = '#1f4e6e', seed = 3) => {
    C(dalga(x0, x1, y, 34), a, s, { renk: GS, w: 4 });
    B(deniz(x0, x1, y, 34, 260), a + s * 0.4, s, renk, { op: 0.9 });
    C(dalga(x0 + 60, x1, y + 70, 22), a + s * 0.5, s * 0.8, { renk: '#9fc0d8', w: 3, kalemsiz: true });
    C(dalga(x0, x1 - 60, y + 140, 18), a + s * 0.6, s * 0.8, { renk: '#7fa6c2', w: 2.5, kalemsiz: true });
    N(kopuk(x0, x1, y, seed), a + s * 0.8, 0.5, { renk: '#f4f1e8' });
  };
  const balik = (x, y, s, a, renk = '#4a5d6e') => {
    const tr2 = { x, y, s };
    C(BALIK, a, 0.7, { tr: tr2, w: 4 });
    B(BALIK, a + 0.35, 0.5, renk, { tr: tr2, op: 0.92 });
    B(BALIK_K, a + 0.5, 0.4, '#2c3b48', { tr: tr2, op: 0.5 });
    T(BALIK, a + 0.55, 0.4, { tr: tr2, aci: 25, ara: 10, op: 0.35 });
    C(BALIK_I, a + 0.6, 0.4, { tr: tr2, w: 2.5, renk: '#1c2630', kalemsiz: true });
    C(daire(-232, -22, 7), a + 0.7, 0.15, { tr: tr2, w: 3, renk: '#1c2630', kalemsiz: true });
  };


  // ================= 0 · SORU (krem; ilk karede büyük boyalı deniz, boş kare olmasın) · x≈540 =================
  const tYn = w(0, 'yûnus'), tBl = w(0, 'balık');
  denizCiz(10, 1070, 860, 0, 0.9, '#2f6f8f', 5);
  B(daire(0, -40, 150), 0, 0.8, '#e8c77a', { tr: { x: 540, y: 430 }, op: 0.55 });
  C(SORU, 0.05, 0.8, { tr: { x: 540, y: 460, s: 1.0 }, w: 20, renk: K });
  serit(60, 1000, 0.1, 1.0);
  Y('Yûnus ve büyük balık', 540, 760, tYn, 0.7, { boy: 52, kalin: 700, renk: M });
  balik(560, 1000, 0.95, Math.min(tBl - 0.1, 1.2));
  Y('A) kurtuluş mu istedi?', 540, 1250, w(0, 'kurtuluş'), 0.6, { boy: 48, font: FONT.E, renk: M });
  Y('B) hatasını mı itiraf etti?', 540, 1325, w(0, 'hatasını'), 0.7, { boy: 48, font: FONT.E, renk: K });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1420, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: A });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 170, y: 1400, s: 0.5 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 170, y: 1400, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 910, y: 1400, s: 0.5 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 910, y: 1400, s: 0.5 } });

  // ================= 1 · GEMİ VE KUR'A (krem) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  denizCiz(2010, 3070, 770, L(2) - 0.4, 1.0, '#2f6f8f', 9);
  Y('Saffât 37:139-142 (özet)', 2540, 300, w(2, 'saffât'), 0.6, { boy: 34, renk: A, italik: 1 });
  const gtr = { x: 2540, y: 700, s: 1.0 }, tDl = w(2, 'dolu'), tGm = w(2, 'gemiye');
  C(GEMI, tDl - 0.1, 0.5, { tr: gtr, w: 4 });
  B(GEMI, tDl + 0.2, 0.5, '#7a5230', { tr: gtr, op: 0.95 });
  C(GEMI_K, tDl + 0.35, 0.4, { tr: gtr, w: 2.2, renk: '#3b2a1e', kalemsiz: true });
  C(DIREK, tGm - 0.1, 0.4, { tr: gtr, w: 5 });
  C(YELKEN, tGm + 0.1, 0.5, { tr: gtr, w: 3.5 });
  B(YELKEN, tGm + 0.35, 0.5, '#efe0bd', { tr: gtr, op: 0.95 });
  T(YELKEN, tGm + 0.5, 0.35, { tr: gtr, aci: 80, ara: 12, op: 0.25 });
  C(HALAT, tGm + 0.4, 0.4, { tr: gtr, w: 2, renk: '#6b5536' });
  C(DENK, tGm + 0.5, 0.45, { tr: gtr, w: 3 });
  B(DENK, tGm + 0.7, 0.4, '#b98a52', { tr: gtr, op: 0.85 });
  Y('dolu bir gemiye kaçtı', 2540, 1110, tGm, 0.7, { boy: 50, renk: M, kalin: 700 });
  const tKr = w(2, 'kura');
  C(KURA, tKr - 0.1, 0.4, { tr: { x: 2540, y: 1250, s: 0.8 }, w: 8, renk: '#6b4424' });
  C('M 70 -20 L 70 80', w(2, 'kaybeden') - 0.1, 0.25, { tr: { x: 2540, y: 1250, s: 0.8 }, w: 9, renk: K });
  Y('kur’a çekildi: kaybeden o oldu', 2540, 1380, w(2, 'kaybeden'), 0.7, { boy: 44, font: FONT.E, renk: K });

  // ================= 2 · ENBİYÂ 21:87 (gece) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4, GA);
  yildizlar(37, 4010, 45, L(3) - 0.5, 1.4, 700);
  denizCiz(4010, 5070, 1240, L(3) - 0.4, 1.0, '#1f4e6e', 13);
  balik(4540, 1380, 0.8, L(3) - 0.1, '#3a4a58');
  Y('Enbiyâ 21:87 (özet)', 4540, 300, w(3, 'enbiyâ'), 0.6, { boy: 34, renk: GA, italik: 1 });
  Y('Karanlıklar içinde', 4540, 390, w(3, 'karanlıklar'), 0.6, { boy: 54, renk: GM, kalin: 700 });
  const CER = 'M 4110 460 L 4970 460 L 4970 800 L 4110 800 Z M 4130 480 L 4950 480 L 4950 780 L 4130 780 Z';
  C(CER, w(3, 'seslendi') - 0.2, 0.8, { renk: GA, w: 3 });
  const tSn = w(3, 'senden');
  I(4540, 620, 320, tSn - 0.2, 1.0, { op: 0.45, z: -1 });
  Y('لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ', 4540, 590, tSn - 0.1, 1.4, { boy: 58, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', 4540, 715, w(3, 'ben') - 0.1, 1.2, { boy: 58, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('“Senden başka ilah yoktur,', 4540, 900, tSn, 0.9, { boy: 46, renk: GM });
  Y('seni tenzih ederim;', 4540, 970, w(3, 'seni'), 0.7, { boy: 46, renk: GM });
  Y('ben zalimlerden oldum.”', 4540, 1040, w(3, 'zalimlerden'), 0.8, { boy: 48, renk: GA, kalin: 700 });

  // ================= 3 · CEVAP (krem) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tCv = w(4, 'cevap');
  B(daire(0, 0, 210), tCv - 0.2, 0.7, '#e8c77a', { tr: { x: 6540, y: 330 }, op: 0.55 });
  Y('CEVAP: B', 6540, 350, tCv, 0.5, { boy: 72, renk: K, kalin: 700, harf: 8 });
  Y('açık bir istek yok', 6540, 470, w(4, 'açık'), 0.6, { boy: 50, font: FONT.E, renk: M });
  C('M -230 0 C -80 8 80 -6 230 2', w(4, 'yok') + 0.2, 0.3, { tr: { x: 6540, y: 495 }, renk: K, w: 6 });
  const adim = (n, bas, alt, y, a, renk) => {
    C(daire(0, 0, 50), a - 0.1, 0.35, { tr: { x: 6250, y }, renk, w: 5 });
    B(daire(0, 0, 50), a + 0.1, 0.35, renk, { tr: { x: 6250, y }, op: 0.45 });
    B('M 6330 ' + (y - 60) + ' L 6860 ' + (y - 60) + ' L 6860 ' + (y + 80) + ' L 6330 ' + (y + 80) + ' Z', a, 0.5, renk, { op: 0.18 });
    Y(String(n), 6250, y + 18, a, 0.3, { boy: 52, renk, kalin: 700 });
    Y(bas, 6595, y - 6, a + 0.1, 0.4, { boy: 52, renk, kalin: 700 });
    Y(alt, 6595, y + 50, a + 0.3, 0.5, { boy: 32, renk: M, italik: 1 });
  };
  adim(1, 'tevhid', '“Senden başka ilah yok”', 660, w(4, 'tevhid'), A);
  C(OK(50), w(4, 'tesbih') - 0.3, 0.3, { tr: { x: 6250, y: 780, r: 90 }, renk: A, w: 4 });
  adim(2, 'tesbih', '“Seni tenzih ederim”', 900, w(4, 'tesbih'), '#2e7d6b');
  C(OK(50), w(4, 'itiraf') - 0.3, 0.3, { tr: { x: 6250, y: 1020, r: 90 }, renk: A, w: 4 });
  adim(3, 'itiraf', '“Ben zalimlerden oldum”', 1140, w(4, 'itiraf'), K);
  Y('Enbiyâ 21:87', 6540, 1340, w(4, 'tevhid'), 0.4, { boy: 32, renk: A, italik: 1 });

  // ================= 4 · KURTULUŞ: 21:88 (krem) · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4);
  Y('Enbiyâ 21:88 (özet)', 8540, 300, w(5, 'seksen'), 0.6, { boy: 34, renk: A, italik: 1 });
  Y('Duasını kabul ettik,', 8540, 390, w(5, 'duasını'), 0.7, { boy: 52, renk: M, kalin: 700 });
  Y('onu kederden kurtardık;', 8540, 460, w(5, 'onu'), 0.7, { boy: 52, renk: M, kalin: 700 });
  Y('müminleri de böyle kurtarırız.', 8540, 530, w(5, 'müminleri'), 0.8, { boy: 46, renk: K, italik: 1 });
  const tGn = w(5, 'kurtardık');
  denizCiz(8010, 8560, 900, L(5) - 0.4, 0.9, '#2f6f8f', 17);
  const KUM = 'M 8480 1180 C 8560 940 8740 900 9070 910 L 9070 1190 Z';
  C('M 8480 1180 C 8560 940 8740 900 9070 910', w(5, 'kabul') - 0.1, 0.5, { renk: '#8a6a3e', w: 4 });
  B(KUM, w(5, 'kabul') + 0.2, 0.5, '#e2c48e', { op: 0.95 });
  T(KUM, w(5, 'kabul') + 0.4, 0.4, { aci: 15, ara: 14, op: 0.25, renk: '#8a6a3e' });
  C(GUNES_D, tGn - 0.1, 0.4, { tr: { x: 8860, y: 720 }, renk: A, w: 4 });
  B(GUNES_D, tGn + 0.15, 0.5, '#f0c75e', { tr: { x: 8860, y: 720 }, op: 0.95 });
  I(8860, 720, 240, tGn + 0.2, 0.8, { op: 0.5, z: -1 });
  Y('kederden kurtuluş', 8540, 1300, tGn, 0.6, { boy: 46, font: FONT.E, renk: '#2e7d6b' });

  // ================= 5 · HADİS + KAPANIŞ (krem) · x≈10540 =================
  serit(9000, 11100, L(6) - 0.8, 1.4);
  const tTi = w(6, 'tirmizî');
  B(daire(0, 0, 260), tTi - 0.3, 0.7, '#e8c77a', { tr: { x: 10540, y: 470 }, op: 0.45 });
  C(KITAP, tTi - 0.1, 0.6, { tr: { x: 10540, y: 430, s: 0.85 }, w: 3.5 });
  B(KITAP, tTi + 0.2, 0.5, '#d9bf8a', { tr: { x: 10540, y: 430, s: 0.85 }, op: 0.9 });
  C(KITAP_S, tTi + 0.4, 0.4, { tr: { x: 10540, y: 430, s: 0.85 }, renk: '#6b5536', w: 2.4, kalemsiz: true });
  Y('Tirmizî, Daavât 3505', 10540, 590, tTi + 0.2, 0.6, { boy: 40, renk: A, italik: 1 });
  Y('bu duayla dua edene', 10540, 680, w(6, 'duayla'), 0.7, { boy: 48, renk: M });
  Y('icabet edilir', 10540, 755, w(6, 'icabet'), 0.5, { boy: 56, renk: K, kalin: 700 });
  Y('EZELDEN EBEDE', 10540, 880, w(7, 'abone') - 0.4, 0.7, { boy: 56, renk: A, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1080, s: 0.85 }, w: 5 });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1080, s: 0.85 } });
    Y(etiket, x, 1185, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 10540 - 300, w(7, 'abone') - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 10540, w(7, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 10540 + 300, w(7, 'gönder') - 0.4, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 10540, 1310, w(7, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: A });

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
  Kk(L(6) - 0.7, 8540, 920, 1.02);
  ucus(L(6) - 0.7, 10540, 900, 1.0);
  Kk(lines.at(-1).end + 4, 10540, 930, 1.03);
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [L(2), L(3), L(4), L(5), L(6)].map((t) => ({ t: t - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(4, 'ikincisi') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru, gemi) → gece (Enbiyâ 87, karanlıklar) → krem (cevap, kurtuluş, hadis, kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [3250, KR], [3850, GC], [5250, GC], [5850, KR]];
