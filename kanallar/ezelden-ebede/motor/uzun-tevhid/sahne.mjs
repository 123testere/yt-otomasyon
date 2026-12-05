// Ezelden Ebede · "Allah İnsandan Ne İstiyor?" ilk ~60 sn (soru + Hira mağarası + Alak 1-5).
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; yalnız mekân, nesne, ışık ve yazı.

export const RENK = { M: '#2b1f16', A: '#b9862a', K: '#8b2a1e', GM: '#efe3c4', GA: '#e6c46c', GS: '#9fb0c8' };
export const FONT = {
  S: "'Palatino Linotype', Palatino, Georgia, serif",
  E: "'Segoe Print', 'Ink Free', cursive",
  AR: "'Adobe Naskh Medium', 'Adobe Naskh', 'Adobe Arabic', 'Traditional Arabic', serif",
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
const KAGIT_A = 'M -200 -130 L 200 -130 L 200 150 L -200 150 Z';
const RULO = 'M -215 -150 C -235 -150 -235 -122 -215 -122 L 215 -122 C 235 -122 235 -150 215 -150 Z M -215 140 C -235 140 -235 168 -215 168 L 215 168 C 235 168 235 140 215 140 Z';
let LISTE = '';
for (let i = 0; i < 8; i++) { const y = -95 + i * 30; LISTE += `${daire(-165, y, 5)} M -145 ${y} L ${118 + ((i * 37) % 45)} ${y} `; }
const KAGIT_B = 'M -200 -80 L 200 -80 L 200 80 L -200 80 Z';
const TEK = 'M -150 4 C -60 -4 60 8 150 0';
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const PAYLAS = 'M -60 50 C -60 -10 -10 -30 30 -30 L 30 -60 L 75 -10 L 30 40 L 30 10 C 0 10 -40 20 -60 50 Z';
const KAMIS = 'M -190 -9 L 120 -11 L 175 0 L 120 11 L -190 9 Z';
const KAMIS_I = 'M 128 0 L 168 0 M -110 -10 L -110 10 M -20 -11 L -20 11 M 60 -11 L 60 11';
const HOKKA = 'M -62 -28 C -66 -60 66 -60 62 -28 L 74 48 C 74 74 -74 74 -74 48 Z M -26 -50 L -28 -78 L 28 -78 L 26 -50';
const HOKKA_I = 'M -24 -78 C -10 -70 10 -70 24 -78 M -56 0 C -20 10 20 10 56 0';
const KITAP = 'M 0 -60 C -60 -82 -130 -76 -172 -54 L -172 72 C -130 52 -60 46 0 66 Z M 0 -60 C 60 -82 130 -76 172 -54 L 172 72 C 130 52 60 46 0 66 Z';
let KITAP_S = '';
for (let i = 0; i < 6; i++) { const y = -34 + i * 18; KITAP_S += `M -150 ${y + 6} C -110 ${y - 8} -60 ${y - 8} -22 ${y + 4} M 22 ${y + 4} C 60 ${y - 8} 110 ${y - 8} 150 ${y + 6} `; }
const ANAHTAR = `${daire(-150, 0, 58)} ${daire(-150, 0, 26)} M -92 -12 L 170 -12 L 170 12 L -92 12 M 105 12 L 105 52 L 128 52 L 128 12 M 142 12 L 142 40 L 160 40 L 160 12`;
const AY = 'M 0 -44 A 44 44 0 1 0 0 44 A 34 34 0 1 1 0 -44 Z';

export function sahneKur(words, lines) {
  const w = (li, on) => {
    const k = on.toLocaleLowerCase('tr');
    const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k));
    if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; }
    return x.s;
  };
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });

  // ================= 0 · SORU (krem kâğıt) =================
  B(daire(0, -40, 175), 0, 1.1, '#e8c77a', { tr: { x: 290, y: 430 }, op: 0.5 });
  C(SORU, 0.05, 0.8, { tr: { x: 290, y: 430, s: 1.22 }, w: 20 });
  Y('Allah insandan', 1080, 330, 0.88, 0.72, { boy: 88, kalin: 700 });
  Y('ne istiyor?', 1080, 445, 1.62, 0.7, { boy: 88, kalin: 700, renk: K });
  const tA = w(0, 'uzun'), trA = { x: 680, y: 700 };
  Y('A) Uzun bir liste', 680, 935, tA, 0.5, { boy: 44, font: FONT.E });
  B(KAGIT_A, tA + 0.4, 0.6, '#f7eed8', { tr: trA, op: 1, z: -1 });
  C(KAGIT_A + ' ' + RULO, tA + 0.52, 0.45, { tr: trA });
  B(RULO, tA + 0.8, 0.5, '#d7b26e', { tr: trA });
  C(LISTE, tA + 0.98, 0.62, { tr: trA, w: 3.5 });
  const tB = w(0, 'tek'), trB = { x: 1300, y: 700 };
  Y('B) Tek bir cümle', 1300, 935, tB, 0.45, { boy: 44, font: FONT.E });
  B(KAGIT_B, tB + 0.35, 0.6, '#f9e7b5', { tr: trB, op: 1, z: -1 });
  C(KAGIT_B, tB + 0.46, 0.4, { tr: trB });
  C(TEK, tB + 0.88, 0.28, { tr: trB, w: 7, renk: A });
  // satır 1: cevap sonda · beğen · abone
  Y('Cevap: videonun sonunda', 960, 1015, w(1, 'cevap'), 1.05, { boy: 54, font: FONT.E, renk: K });
  C('M -320 0 C -100 12 100 -8 320 4', w(1, 'cevap') + 1.1, 0.35, { tr: { x: 960, y: 1042 }, w: 6, renk: A });
  const tBg = w(1, 'beğen');
  C(BAS, tBg - 0.1, 0.5, { tr: { x: 800, y: 1165, s: 0.8 }, w: 5 });
  B(BAS, tBg + 0.2, 0.6, '#c0392b', { tr: { x: 800, y: 1165, s: 0.8 } });
  const tAb = w(1, 'abone');
  C(ZIL, tAb, 0.5, { tr: { x: 1120, y: 1165, s: 0.8 }, w: 5 });
  B(ZIL, tAb + 0.3, 0.6, '#d4a437', { tr: { x: 1120, y: 1165, s: 0.8 } });
  Y('mağarada…', 960, 1290, w(1, 'mağarada'), 0.55, { boy: 40, font: FONT.E, renk: K });

  // ================= 1 · NUR DAĞI (gece) =================
  const r = rastgele(7);
  const LX = 2350, RX = 4150, PX = 3400, TOP = 330, BASE = 1000;
  const sirt = [];
  for (let i = 0; i <= 110; i++) {
    const x = LX + ((RX - LX) * i) / 110, u = 1 - Math.abs(x - PX) / (x < PX ? PX - LX : RX - PX);
    let y = BASE - (BASE - TOP) * Math.pow(Math.max(0, u), 1.35);
    if (x > 3620 && x < 3920) y -= 45 * Math.sin(((x - 3620) / 300) * Math.PI);
    y += (r() - 0.5) * 16 * (0.3 + u) + 10 * Math.sin(x / 37) + 7 * Math.sin(x / 13);
    sirt.push([x, Math.min(BASE, y)]);
  }
  sirt[0][1] = BASE; sirt[110][1] = BASE;
  const yuks = (x) => { for (let i = 1; i < sirt.length; i++) if (sirt[i][0] >= x) { const a = sirt[i - 1], b = sirt[i], k = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * k; } return BASE; };
  const DAG = yol([...sirt, [LX, BASE]], true);
  const sirtUc = sirt.reduce((m, p) => (p[1] < m[1] ? p : m), sirt[0]);
  const mahmuz = []; for (let k = 0; k <= 24; k++) { const u = k / 24; mahmuz.push([sirtUc[0] - 10 - u * 170 + Math.sin(u * 9) * 22 + (r() - 0.5) * 16, sirtUc[1] + u * (BASE - sirtUc[1])]); }
  const GOLGE = yol([...sirt.filter((p) => p[0] <= sirtUc[0]), ...mahmuz, [LX, BASE]], true);
  let CATLAK = '';
  for (let i = 0, deneme = 0; i < 46 && deneme < 500; deneme++) {
    let x = 2470 + r() * 1560; const ust = yuks(x); if (ust > 940) continue;
    let y = ust + 22 + r() * (BASE - ust - 50); const seg = [[x, y]]; const yon = x < PX ? 1 : -1;
    for (let k = 0; k < 3 + Math.floor(r() * 3); k++) { x += yon * (8 + r() * 26); y += 6 + r() * 20; seg.push([x, y]); }
    CATLAK += yol(seg) + ' '; i++;
  }
  let KAYA = '';
  for (let i = 0; i < 16; i++) { const x = 2500 + r() * 1500, y = yuks(x) + 40 + r() * 200; if (y > 980) continue; KAYA += yol(puruz(x, Math.min(y, 975), 14 + r() * 22, 9 + r() * 12, 12, 0.3, r), true) + ' '; }
  const patika = []; { let x = 2980, y = 990; const hedef = [[3200, 860], [3050, 760], [3290, 640], [3180, 560], [3420, 470], [3470, 452]]; for (const [hx, hy] of hedef) { const n = 8; for (let k = 1; k <= n; k++) { const nx = x + ((hx - x) * k) / n, ny = y + ((hy - y) * k) / n; if (k % 2) patika.push(`M ${f1(x + ((hx - x) * (k - 1)) / n)} ${f1(y + ((hy - y) * (k - 1)) / n)} L ${f1(nx)} ${f1(ny)}`); } x = hx; y = hy; } }
  const tepe = (x0, x1, yTop, seed) => { const rr = rastgele(seed), p = []; for (let x = x0; x <= x1; x += 18) { const u = Math.sin(((x - x0) / (x1 - x0)) * Math.PI); p.push([x, 1010 - (1010 - yTop) * Math.pow(u, 0.8) + (rr() - 0.5) * 14 + 6 * Math.sin(x / 23)]); } return p; };
  const t1 = tepe(2150, 3150, 800, 11), t2p = tepe(3350, 4350, 850, 12);
  const TEPE1 = yol([...t1, [3150, 1200], [2150, 1200]], true), TEPE2 = yol([...t2p, [4350, 1200], [3350, 1200]], true);
  const AGIZ = yol(puruz(3480, 445, 50, 34, 28, 0.25, r), true);
  const yildiz1 = [];
  for (let i = 0; i < 80; i++) { const x = 2230 + r() * 2050, y = 30 + r() * 900; if (y < yuks(x) - 50 || x < LX || x > RX) if (y < 980) yildiz1.push([x, y, 1.2 + r() * 2.6]); }
  let EVLER = '', PENCERE = [];
  for (let i = 0; i < 9; i++) { const x = 3760 + i * 52 + r() * 14, en = 34 + r() * 22, h = 26 + r() * 34, y = 1075 + r() * 10; EVLER += `M ${f1(x)} ${f1(y)} L ${f1(x)} ${f1(y - h)} L ${f1(x + en)} ${f1(y - h)} L ${f1(x + en)} ${f1(y)} `; PENCERE.push([x + en * 0.5, y - h * 0.55, 3]); }

  const t2 = w(2, 'mekke'), tNur = w(2, 'nur'), tKay = w(2, 'kayalık'), tMag = w(2, 'mağara'), tHira = w(2, 'hira');
  N(yildiz1, 12.4, 2.2, { renk: GM });
  B(yol([[3700, 1090], [4300, 1090], [4300, 1020], [3700, 1020]], true), t2 + 0.1, 0.6, '#1c2433', { op: 0.9, z: -0.5 });
  C(EVLER, t2, 0.6, { renk: GM, w: 3 });
  N(PENCERE, t2 + 0.5, 0.5, { renk: '#ffcf7a', parla: 1 });
  Y('MEKKE', 3990, 1135, t2 + 0.6, 0.38, { boy: 34, renk: GA, kalin: 700, harf: 6 });
  B(DAG, tNur - 0.1, 1.2, '#56627c', { op: 1, z: -1, ux: 3400, uy: 420, doku: 'kaya' });
  B(GOLGE, tKay - 0.1, 0.9, '#0e1420', { op: 0.62, z: -0.9, ux: 2900, uy: 700 });
  C(yol(sirt.filter((p) => p[0] >= PX - 20)), tKay + 0.2, 0.5, { renk: '#dfe6f3', w: 2.5, z: 2.5, kalemsiz: true });
  B(TEPE1, tKay + 0.6, 0.8, '#262f42', { op: 1, z: 0.6, doku: 'kaya' });
  B(TEPE2, tKay + 0.8, 0.8, '#1b2232', { op: 1, z: 0.7, doku: 'kaya' });
  C(yol(t1) + ' ' + yol(t2p), tKay + 0.6, 0.45, { renk: '#9fb0c8', w: 2.5, z: 2, kalemsiz: true });
  C(AY, 12.9, 0.4, { tr: { x: 4020, y: 190, r: 180 }, renk: GM, w: 3, z: -1.6, kalemsiz: true });
  B(AY, 13.1, 0.5, '#f4e7c3', { tr: { x: 4020, y: 190, r: 180 }, op: 0.95, z: -1.7 });
  I(4020, 190, 220, 13.1, 1.2, { renk: 'krem', op: 0.4, z: -1.8 });
  C(yol(sirt), tNur - 0.15, 0.68, { renk: GM, w: 5 });
  Y('NUR DAĞI', 2830, 560, tNur + 0.55, 0.42, { boy: 46, renk: GA, kalin: 700, harf: 5 });
  T(GOLGE, tKay, 0.6, { renk: '#05080f', ara: 8, op: 0.55, w: 2 });
  C(CATLAK, tKay + 0.55, 0.5, { renk: '#0a0e16', w: 2.6 });
  C(KAYA, tKay + 0.62, 0.35, { renk: '#9aa7bd', w: 1.8, kalemsiz: true });
  B(KAYA, tKay + 0.7, 0.5, '#3b465d', { op: 0.9, z: -0.5, doku: 'kaya' });
  C(patika.join(' '), tKay + 1.05, 0.5, { renk: '#d9cfb5', w: 2.4 });
  C(AGIZ, tMag - 0.05, 0.45, { renk: '#05070c', w: 4 });
  B(AGIZ, tMag + 0.2, 0.5, '#020306', { op: 1, z: 0.5 });
  C(AGIZ, tMag + 0.3, 0.3, { renk: '#000', w: 16, z: 0.4, kalemsiz: true, bulanik: 6 });
  C(yol(puruz(3484, 440, 52, 36, 28, 0.2, rastgele(4)).slice(16, 27)), tMag + 0.45, 0.25, { renk: '#c9d4e8', w: 2.5, z: 2.6, kalemsiz: true, op: 0.8 });
  C('M 3660 340 C 3600 340 3540 380 3515 420', tMag + 0.5, 0.3, { renk: GA, w: 4 });
  C('M 3515 420 L 3540 398 M 3515 420 L 3545 425', tMag + 0.8, 0.15, { renk: GA, w: 4 });
  Y('HİRA', 3730, 345, tHira - 0.2, 0.55, { boy: 64, renk: GA, kalin: 700, harf: 8 });
  I(3480, 445, 140, tHira, 1.2, { op: 0.35 });

  // ================= 2 · MAĞARANIN İÇİ (gece) =================
  const r2 = rastgele(21);
  const acik = puruz(5600, 440, 520, 320, 80, 0.2, r2);
  const ACIK = yol(acik, true);
  const CERCEVE = 'M 4300 -400 L 6700 -400 L 6700 1500 L 4300 1500 Z ' + ACIK;
  let KATMAN = '';
  for (const kat of [1.1, 1.24, 1.42, 1.66, 1.95, 2.3]) {
    const p = puruz(5600, 440, 520 * kat, 320 * kat, 90, 0.18, r2); const bas = Math.floor(r2() * 90), uz = 45 + Math.floor(r2() * 35);
    const parca = []; for (let k = 0; k < uz; k++) parca.push(p[(bas + k) % 90]); KATMAN += yol(parca) + ' ';
  }
  let CAT2 = '';
  for (let i = 0, d = 0; i < 40 && d < 400; d++) {
    let x = 4600 + r2() * 2000, y = -50 + r2() * 1150; const e = ((x - 5600) / 600) ** 2 + ((y - 440) / 390) ** 2; if (e < 1) continue;
    const seg = [[x, y]]; for (let k = 0; k < 3; k++) { x += (r2() - 0.5) * 50; y += 10 + r2() * 26; seg.push([x, y]); } CAT2 += yol(seg) + ' '; i++;
  }
  const sirt2 = (y0, amp, seed) => { const rr = rastgele(seed), p = []; for (let x = 5020; x <= 6180; x += 20) p.push([x, y0 + Math.sin(x / 90 + seed) * amp + (rr() - 0.5) * amp * 0.5]); return p; };
  const S1 = sirt2(600, 26, 3), S2 = sirt2(660, 16, 5);
  const isiklar = []; for (let i = 0; i < 90; i++) { const kume = [5320, 5520, 5700, 5880][i % 4]; isiklar.push([kume + (r2() - 0.5) * 220, 700 + r2() * 55, 1.4 + r2() * 2.4]); }
  const yildiz2 = []; for (let i = 0; i < 90; i++) { const x = 5080 + r2() * 1040, y = 130 + r2() * 470; if (((x - 5600) / 500) ** 2 + ((y - 440) / 310) ** 2 < 1 && y < 590) yildiz2.push([x, y, 1 + r2() * 2.6]); }

  const t3 = w(3, 'ağzı'), tKy = w(3, 'kayaların'), tUz = w(3, 'uzakta');
  B(yol([...S2, [6180, 820], [5020, 820]], true), t3 + 0.2, 0.8, '#151d2c', { op: 1, z: -2 });
  B(yol([...S1, [6180, 820], [5020, 820]], true), t3 + 0.2, 0.8, '#1d2638', { op: 1, z: -2.5 });
  C(ACIK, t3 - 0.1, 0.85, { renk: '#d8c3a0', w: 2.6, z: 6, op: 0.85 });
  C(ACIK, t3 + 0.5, 0.5, { renk: '#b08d62', w: 46, z: 3.4, kalemsiz: true, bulanik: 12, kirp: CERCEVE, op: 0.55 });
  I(5600, 450, 1500, t3 + 0.5, 1.0, { renk: 'karanlik', op: 1, z: 5.5 });
  B(CERCEVE, t3 + 0.35, 1.0, '#5a4330', { op: 1, z: 3, ux: 5600, uy: 900, kural: 'evenodd', doku: 'kaya' });
  C(ACIK, t3 + 0.6, 0.4, { renk: '#000', w: 150, z: 3.5, kalemsiz: true, bulanik: 30, kirp: CERCEVE, op: 0.45, tr: { x: 0, y: 14 } });
  C(KATMAN, w(3, 'içi') - 0.05, 0.85, { renk: '#160e08', w: 3.2, z: 5 });
  C(KATMAN, w(3, 'içi') + 0.1, 0.85, { renk: '#a98c68', w: 1.4, z: 5.1, kalemsiz: true, tr: { x: 3, y: -4 }, op: 0.55 });
  T(CERCEVE, w(3, 'içi') + 0.8, 0.55, { renk: '#0b0705', ara: 10, op: 0.6, w: 2.2, aci: 35, z: 4, kural: 'evenodd' });
  C(CAT2, w(3, 'içi') + 0.75, 0.4, { renk: '#120b06', w: 2.4, z: 5, kalemsiz: true });
  C(yol(S1), tKy, 0.55, { renk: GS, w: 3, z: -1 });
  C(yol(S2), tKy + 0.55, 0.5, { renk: GS, w: 2.5, z: -1 });
  N(isiklar, tUz + 0.4, 1.2, { renk: '#ffcf7a', parla: 1, z: -0.5 });
  Y('MEKKE VADİSİ', 5600, 818, w(3, 'vadisi') - 0.3, 0.6, { boy: 34, renk: GA, kalin: 700, harf: 6, z: 6 });

  const t4 = w(4, 'buhârî');
  Y("Buhârî, Bed'ü'l-vahy 3", 5600, 885, t4, 0.75, { boy: 36, renk: GA, italik: 1, z: 6 });
  Y('Hz. Muhammed (s.a.v.)', 5600, 135, w(4, 'peygamberimiz') - 0.05, 0.8, { boy: 52, renk: GA, kalin: 700, z: 6 });
  Y('geceler boyu ibadet', 5600, 196, w(4, 'geceler'), 0.9, { boy: 38, font: FONT.E, renk: GM, z: 6 });
  C(AY, w(4, 'gece,') - 0.05, 0.45, { tr: { x: 5840, y: 255 }, renk: GM, w: 3, z: -1 });
  B(AY, w(4, 'gece,') + 0.25, 0.5, '#f4e7c3', { tr: { x: 5840, y: 255 }, op: 0.95, z: -1.5 });
  I(5840, 255, 160, w(4, 'gece,') + 0.3, 1.2, { renk: 'krem', op: 0.45, z: -1.6 });
  N(yildiz2, w(4, 'yıldızlar') - 0.1, 1.0, { renk: GM, z: -1 });
  B(yol([[5440, 760], [5780, 760], [6200, 1300], [5000, 1300]], true), w(4, 'derin'), 1.2, '#fff1c8', { op: 0.16, z: 7, ux: 5610, uy: 760 });

  // ================= 3 · OKU (gece, altın) =================
  const t5 = w(5, 'bir');
  Y('Bir gece…', 7900, 200, t5 + 0.1, 0.7, { boy: 50, font: FONT.E, renk: GM });
  C('M -260 0 C -90 -10 90 10 260 0', w(5, 'sessizlik'), 0.5, { tr: { x: 7900, y: 240 }, renk: GA, w: 3 });
  const tOku = w(5, 'oku');
  I(7900, 380, 620, tOku - 0.1, 1.6, { op: 0.75, z: -1 });
  Y('اقْرَأْ', 7900, 470, tOku - 0.55, 0.65, { boy: 250, font: FONT.AR, renk: GA, rtl: 1, z: 2, parla: 1 });
  Y('OKU!', 7900, 590, tOku + 0.12, 0.42, { boy: 72, renk: GM, kalin: 700, harf: 14 });
  Y('Yaratan Rabbinin adıyla oku!', 7900, 830, w(6, 'yaratan'), 1.6, { boy: 50, renk: GM });
  Y('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', 7900, 735, w(6, 'oku!') + 0.08, 0.62, { boy: 78, font: FONT.AR, renk: GA, rtl: 1 });
  Y('O, insanı alaktan yarattı.', 7900, 905, w(6, 'o,'), 1.45, { boy: 50, renk: GM });
  Y('Oku! Rabbin sonsuz kerem sahibidir.', 7900, 1140, w(7, 'oku'), 2.5, { boy: 50, renk: GM });
  const tKl = w(7, 'kalemle');
  C(KAMIS, tKl - 0.1, 0.45, { tr: { x: 7330, y: 1420, r: -38, s: 1.5 }, renk: GM, w: 3.5 });
  T(KAMIS, tKl + 0.3, 0.25, { tr: { x: 7330, y: 1420, r: -38, s: 1.5 }, renk: '#3a2410', ara: 6, op: 0.5, aci: 80, kalemsiz: true, z: 1.5 });
  B(KAMIS, tKl + 0.2, 0.5, '#c79a5a', { tr: { x: 7330, y: 1420, r: -38, s: 1.5 }, op: 0.9 });
  C(KAMIS_I, tKl + 0.35, 0.2, { tr: { x: 7330, y: 1420, r: -38, s: 1.5 }, renk: '#5a3b1c', w: 3 });
  C(HOKKA + ' ' + HOKKA_I, tKl + 0.55, 0.5, { tr: { x: 7110, y: 1560, s: 1.45 }, renk: GM, w: 3.5, kalemsiz: true });
  B(HOKKA, tKl + 0.7, 0.6, '#3d5a80', { tr: { x: 7110, y: 1560, s: 1.45 }, op: 0.9 });
  T(HOKKA, tKl + 0.95, 0.3, { tr: { x: 7110, y: 1560, s: 1.45 }, renk: '#0b1424', ara: 6, op: 0.55, kalemsiz: true });
  C('M 30 -30 C 40 0 44 20 46 46', tKl + 1.1, 0.2, { tr: { x: 7110, y: 1560, s: 1.45 }, renk: '#dbe8ff', w: 5, kalemsiz: true, op: 0.7 });
  Y('O, kalemle (yazmayı) öğretendir.', 7900, 1222, tKl + 0.58, 1.05, { boy: 50, renk: GM });
  Y('İnsana bilmediğini öğretti.', 7900, 1304, w(7, 'insana'), 1.1, { boy: 50, renk: GA, kalin: 700 });
  const tKt = w(7, 'bilmediğini') + 0.55;
  B(KITAP, tKt, 0.7, '#f3e6c6', { tr: { x: 8640, y: 1500, s: 1.35 }, op: 0.95 });
  C(KITAP, tKt - 0.05, 0.5, { tr: { x: 8640, y: 1500, s: 1.35 }, renk: GM, w: 3.5 });
  C(KITAP_S, tKt + 0.45, 0.45, { tr: { x: 8640, y: 1500, s: 1.35 }, renk: '#6b5536', w: 2.4 });
  T('M -14 -62 L 14 -62 L 14 68 L -14 68 Z', tKt + 0.5, 0.25, { tr: { x: 8640, y: 1500, s: 1.35 }, renk: '#6b5536', ara: 5, op: 0.5, kalemsiz: true });
  I(8640, 1490, 320, tKt + 0.4, 1.0, { op: 0.4, z: -1 });
  Y("Alak 96:1-5 · Diyanet meali", 7900, 1390, w(8, 'alak'), 0.6, { boy: 34, renk: GA, italik: 1 });

  // ================= 4 · İLK EMİR (krem) + KAPANIŞ =================
  Y('İLK EMİR', 10000, 215, w(8, 'ilk') + 1.0, 0.45, { boy: 52, renk: M, kalin: 700, harf: 10 });
  Y('OKU', 10000, 380, w(8, 'okumaktı') - 0.05, 0.5, { boy: 150, renk: K, kalin: 700, harf: 20 });
  C('M -170 0 C -60 10 60 -6 170 4', w(8, 'okumaktı') + 0.5, 0.3, { tr: { x: 10000, y: 412 }, renk: A, w: 9 });
  Y('Neyi?', 9640, 580, w(8, 'neyi'), 0.5, { boy: 72, font: FONT.E, renk: M });
  Y('Kimin adına?', 10380, 580, w(8, 'kimin'), 0.7, { boy: 72, font: FONT.E, renk: M });
  const tAn = w(8, 'anahtarı') - 0.6;
  C(ANAHTAR, tAn, 0.75, { tr: { x: 10000, y: 800 }, w: 5 });
  B(ANAHTAR, tAn + 0.35, 0.7, '#d9a73a', { tr: { x: 10000, y: 800 }, kural: 'evenodd' });
  T('M -208 -58 L -150 -58 L -150 58 L -208 58 Z', tAn + 0.75, 0.35, { tr: { x: 10000, y: 800 }, op: 0.45 });
  I(10000, 800, 300, tAn + 0.6, 1.2, { op: 0.4, z: -1 });

  // ================= UZUN VİDEO: 9. satırdan sonrası =================
  const ls = (i) => lines[i].start, le = (i) => lines[i].end;
  const K2 = []; const kam = (t, x, y, z) => K2.push({ t, x, y, z });
  const satirla = (m, max) => { const out = []; let cur = ''; for (const k of m.split(' ')) { if (cur && (cur + ' ' + k).length > max) { out.push(cur); cur = k; } else cur = cur ? cur + ' ' + k : k; } if (cur) out.push(cur); return out; };
  const blok = (m, x, y, a, s, o = {}, max = 44, ara = 62) => { const ss = satirla(m, max), top = m.length; let t = a; ss.forEach((q, j) => { const d = (s * q.length) / top; Y(q, x, y + j * ara, t, d, o); t += d; }); return ss.length; };
  const ust = (m, x, y, a, s, o = {}) => { Y(m, x, y, a, s, o); };
  const cizik = (x, y, en, a, renk) => C(`M ${x - en / 2} ${y} C ${x - en / 6} ${y - 8} ${x + en / 6} ${y + 6} ${x + en / 2} ${y - 4}`, a, 0.25, { renk, w: 5 });

  // ikon kütüphanesi (yerel ±120)
  const KALP = 'M 0 60 C -90 0 -80 -70 -30 -70 C -10 -70 0 -55 0 -45 C 0 -55 10 -70 30 -70 C 80 -70 90 0 0 60 Z';
  const TERAZI = 'M 0 -90 L 0 80 M -60 80 L 60 80 M -110 -60 L 110 -60 M -110 -60 L -140 10 M -110 -60 L -80 10 M 110 -60 L 80 10 M 110 -60 L 140 10 ' + daire(0, -95, 10);
  const KEFE = 'M -150 10 C -150 42 -70 42 -70 10 Z M 70 10 C 70 42 150 42 150 10 Z';
  const EL = 'M -110 30 C -60 55 50 52 110 20 L 112 2 C 70 10 35 12 12 6 L 46 -16 C 58 -26 46 -42 30 -34 L -24 -8 C -60 0 -90 4 -112 4 Z';
  const EKMEK = 'M -50 -50 C -50 -86 50 -86 50 -50 C 50 -34 -50 -34 -50 -50 Z M -25 -70 L -15 -58 M 0 -74 L 10 -60 M 22 -70 L 30 -58';
  const KESE = 'M -20 -70 L 20 -70 L 12 -50 C 70 -30 80 60 40 75 L -40 75 C -80 60 -70 -30 -12 -50 Z M -26 -52 L 26 -52';
  const DENGE = 'M -130 6 L 130 -6 M -18 2 L -40 60 L 40 60 L 18 2 ' + daire(-100, -22, 22) + ' ' + daire(100, -32, 22);
  const BESIK = 'M -110 0 C -100 70 100 70 110 0 Z M -110 0 L -122 -28 M 110 0 L 122 -28 M -70 56 C -95 78 -50 92 -38 66 M 70 56 C 95 78 50 92 38 66 M -80 10 C -40 30 40 30 80 10';
  const TABELA = 'M 0 -110 L 0 110 M -8 -90 L -120 -90 L -142 -68 L -120 -46 L -8 -46 Z M 8 -24 L 120 -24 L 142 -2 L 120 20 L 8 20 Z M -30 110 L 30 110';
  const KILIC = 'M -140 70 L -128 52 L -14 -4 L -6 8 Z M -150 52 L -118 82 M 16 -14 L 128 -68 L 136 -56 L 24 -2 Z M -146 74 L -170 92';
  const SANDIK = 'M -110 -10 L 110 -10 L 110 80 L -110 80 Z M -110 -10 C -110 -70 110 -70 110 -10 M -110 30 L 110 30 M -18 14 L 18 14 L 18 48 L -18 48 Z';
  const BELGE = 'M -80 -110 L 80 -110 L 80 110 L -80 110 Z M -55 -75 L 55 -75 M -55 -45 L 55 -45 M -55 -15 L 40 -15 M -55 15 L 50 15 ' + daire(42, 70, 24);
  const GOZ = 'M -60 0 C -35 -34 35 -34 60 0 C 35 34 -35 34 -60 0 Z ' + daire(0, 0, 15);
  const KULAK = 'M -20 -50 C 40 -66 62 2 20 22 C 6 32 14 56 -12 56 M -2 -22 C 20 -22 20 6 4 6';
  const DAGLAR = 'M -170 80 L -70 -90 L 10 40 L 80 -50 L 170 80 Z';
  const IZ = daire(-120, 105, 6) + ' ' + daire(-100, 98, 5) + ' ' + daire(-82, 106, 6);
  const GEMI = 'M -230 0 L 230 0 L 185 80 L -185 80 Z M -120 0 L -120 -70 L 120 -70 L 120 0 M -145 -70 L 0 -120 L 145 -70 M -230 25 L 230 25 M -215 52 L 215 52 M -60 -70 L -60 0 M 0 -70 L 0 0 M 60 -70 L 60 0';
  const DALGA = 'M -320 110 C -280 85 -240 135 -200 110 C -160 85 -120 135 -80 110 C -40 85 0 135 40 110 C 80 85 120 135 160 110 C 200 85 240 135 280 110 L 320 110 L 320 170 L -320 170 Z';
  const YAGMUR = Array.from({ length: 26 }, (_, i) => `M ${-300 + i * 24} ${-250 + (i % 5) * 18} l -14 34`).join(' ');
  const ATES = 'M 0 -130 C 34 -70 80 -50 70 10 C 64 56 24 80 0 80 C -24 80 -64 56 -70 10 C -80 -50 -34 -70 0 -130 Z M 0 -40 C 18 -6 34 18 24 48 C 12 64 -12 64 -24 48 C -34 18 -18 -6 0 -40 Z';
  const ODUN = 'M -110 90 L 110 70 M -100 70 L 100 92 M -80 100 L 80 100';
  const YAPRAK = (x, y, a) => `M ${x} ${y} c ${18 * Math.cos(a) - 10 * Math.sin(a)} ${18 * Math.sin(a) + 10 * Math.cos(a)} ${38 * Math.cos(a)} ${38 * Math.sin(a)} ${44 * Math.cos(a)} ${44 * Math.sin(a)} c ${-12 * Math.cos(a) + 10 * Math.sin(a)} ${-12 * Math.sin(a) - 10 * Math.cos(a)} ${-34 * Math.cos(a)} ${-34 * Math.sin(a)} ${-44 * Math.cos(a)} ${-44 * Math.sin(a)} Z`;
  const YAPRAKLAR = [[-90, 20, -2.2], [-70, -50, -2.6], [80, 0, -0.8], [60, -70, -0.4], [0, -150, -1.57], [-30, 90, 2.5], [40, 95, 0.6]].map(([x, y, a]) => YAPRAK(x, y, a)).join(' ');
  const SU_SOL = 'M -260 110 L -260 -40 C -240 -120 -170 -160 -70 -150 C -90 -100 -80 -40 -60 0 C -70 40 -64 80 -60 110 Z';
  const SU_SAG = 'M 260 110 L 260 -40 C 240 -120 170 -160 70 -150 C 90 -100 80 -40 60 0 C 70 40 64 80 60 110 Z';
  const SU_CIZ = 'M -240 -60 C -200 -80 -150 -70 -110 -100 M -230 0 C -190 -20 -140 -10 -90 -40 M -220 60 C -180 40 -120 50 -80 30 M 240 -60 C 200 -80 150 -70 110 -100 M 230 0 C 190 -20 140 -10 90 -40 M 220 60 C 180 40 120 50 80 30';
  const YOLCIZ = 'M -30 110 L -10 -100 M 30 110 L 10 -100';
  const KABE = 'M -110 -50 L 0 -90 L 110 -50 L 110 90 L 0 130 L -110 90 Z M 0 -10 L 0 130 M -110 -50 L 0 -10 L 110 -50';
  const KUSAK = 'M -110 -14 L 0 26 L 110 -14 L 110 4 L 0 44 L -110 4 Z';
  const MERDIVEN = 'M -330 160 L -330 70 L -110 70 L -110 -30 L 110 -30 L 110 -130 L 330 -130 L 330 160 Z';
  const ONAY = 'M -40 0 L -10 30 L 50 -40';

  // ----- 5 · TEVHİD NEDİR? (krem) -----
  {
    const X = 12200;
    kam(ls(9) - 1.6, 10000, 590, 1.0); kam(ls(9) + 0.2, X, 560, 0.95); kam(ls(11) + 2, X, 600, 0.95); kam(ls(12) + 0.4, X, 1360, 0.95); kam(le(13), X, 1400, 0.95);
    Y('İHLÂS SURESİ', X, 175, w(9, 'ihlâs'), 0.6, { boy: 64, renk: K, kalin: 700, harf: 10 });
    Y('4', X + 330, 175, w(9, 'dört'), 0.25, { boy: 90, renk: A, kalin: 700 }); Y('ayet', X + 420, 172, w(9, 'dört') + 0.25, 0.25, { boy: 40, font: FONT.E, renk: A });
    C(daire(0, 0, 62), w(9, 'dört') - 0.1, 0.3, { tr: { x: X + 335, y: 145 }, renk: A, w: 4 });
    const ay = [['قُلْ هُوَ اللَّهُ أَحَدٌ', "De ki: O, Allah'tır, bir tektir.", ls(10)], ['اللَّهُ الصَّمَدُ', "Allah Samed'dir: her şey O'na muhtaçtır.", w(10, 'samed') - 0.5], ['لَمْ يَلِدْ وَلَمْ يُولَدْ', 'O doğurmamış ve doğmamıştır.', ls(11)], ['وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ', "Hiçbir şey O'na denk değildir.", w(11, 'hiçbir')]];
    ay.forEach(([ar, tr, a], k) => {
      const y = 330 + k * 165;
      C(`M ${X - 900} ${y + 60} L ${X + 900} ${y + 60}`, a - 0.2, 0.3, { renk: '#c9b48a', w: 1.6, kalemsiz: true });
      Y(String(k + 1), X - 860, y + 10, a - 0.15, 0.15, { boy: 46, renk: A, kalin: 700 });
      Y(ar, X + 470, y + 18, a, 0.5, { boy: 76, font: FONT.AR, renk: A, rtl: 1 });
      Y(tr, X - 300, y + 8, a + 0.5, 1.1, { boy: 40, renk: M });
    });
    Y('İhlâs 112:1-4 · Diyanet meali', X, 1010, le(11) - 0.4, 0.5, { boy: 30, renk: A, italik: 1 });
    Y('TEVHİD', X, 1250, ls(12), 0.6, { boy: 170, renk: K, kalin: 700, harf: 24 });
    C('M -330 0 C -100 14 100 -8 330 4', ls(12) + 0.6, 0.3, { tr: { x: X, y: 1290 }, renk: A, w: 9 });
    Y('و ح د', X - 420, 1430, w(12, 'vahd') - 0.1, 0.45, { boy: 110, font: FONT.AR, renk: A, rtl: 1 });
    Y('= bir kılmak', X - 420, 1520, w(12, 'vahd') + 0.4, 0.5, { boy: 44, font: FONT.E, renk: M });
    Y('Allah’ı birlemek', X + 330, 1430, w(12, 'birlemek') - 0.3, 0.6, { boy: 60, renk: M, kalin: 700 });
    Y('tek tanımak', X + 330, 1510, w(12, 'tek') - 0.1, 0.45, { boy: 48, font: FONT.E, renk: K });
    [['ortak', 'ortağı'], ['benzer', 'benzeri'], ['denk', 'dengi']].forEach(([m, k], j) => { const x = X - 460 + j * 460, a = w(13, k); Y(m, x, 1660, a - 0.1, 0.35, { boy: 54, font: FONT.E, renk: M }); C(daire(0, 0, 80), a + 0.25, 0.3, { tr: { x, y: 1645 }, renk: K, w: 5 }); C('M -70 50 L 70 -50', a + 0.5, 0.15, { tr: { x, y: 1645 }, renk: K, w: 6 }); });
  }

  // ----- 6 · NEDEN YARATILDIK? (gece, dünya) -----
  {
    const X = 14600, r6 = rastgele(61);
    kam(ls(14) + 0.3, X, 560, 0.95); kam(le(17), X, 580, 1.0);
    const yz = []; for (let i = 0; i < 110; i++) yz.push([X - 1100 + r6() * 2200, 40 + r6() * 1100, 1 + r6() * 2.4]);
    N(yz, ls(14) - 0.6, 2.0, { renk: GM });
    Y('Neden yaratıldık?', X, 170, ls(14) + 0.1, 1.0, { boy: 70, renk: GA, kalin: 700 });
    const ex = X - 450, ey = 560, R = 240;
    I(ex, ey, 520, w(14, 'insan'), 1.2, { renk: 'krem', op: 0.35, z: -1 });
    B(daire(0, 0, R), w(14, 'insan') - 0.1, 0.8, '#2f6fa0', { tr: { x: ex, y: ey }, op: 1, z: -0.5, doku: 'kaya' });
    const kita = 'M -150 -120 C -90 -150 -40 -110 -60 -60 C -80 -20 -20 10 -40 60 C -60 110 -120 80 -150 30 C -190 -20 -190 -90 -150 -120 Z M 40 -170 C 110 -170 170 -110 160 -50 C 150 0 90 -10 70 30 C 50 80 100 130 60 170 C 20 190 0 130 10 80 C 20 30 -20 0 0 -60 C 10 -110 -10 -160 40 -170 Z';
    B(kita, w(14, 'insan') + 0.3, 0.8, '#4e8a4a', { tr: { x: ex, y: ey, s: R / 200 }, op: 0.95, doku: 'kaya' });
    C(daire(0, 0, R), w(14, 'insan') - 0.15, 0.55, { tr: { x: ex, y: ey }, renk: GM, w: 4 });
    C(kita, w(14, 'kur') - 0.2, 0.6, { tr: { x: ex, y: ey, s: R / 200 }, renk: '#d9efd0', w: 2.4 });
    B('M 0 -240 A 240 240 0 0 1 0 240 A 120 240 0 0 0 0 -240 Z', w(14, 'kur') + 0.4, 0.8, '#050a14', { tr: { x: ex, y: ey, r: 20 }, op: 0.55 });
    const TX = X + 430;
    Y('وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ', TX, 400, ls(15) + 0.1, 0.8, { boy: 64, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
    blok('Ben, cinleri ve insanları ancak bana kulluk etsinler diye yarattım.', TX, 500, ls(15) + 0.9, 3.0, { boy: 44, renk: GM }, 36, 60);
    Y('Zâriyât 51:56', TX, 640, w(15, 'zâriyât'), 0.6, { boy: 34, renk: GA, italik: 1 });
    const ib = [['namaz', 'namaz'], ['oruç', 'oruç'], ['dua', 'dua;'], ['doğru söz', 'doğru'], ['emeğin hakkı', 'emeğin'], ['yardım', 'yardım']];
    ib.forEach(([m, k], j) => { const x = TX - 330 + (j % 3) * 330, y = 770 + Math.floor(j / 3) * 95; Y(m, x, y, w(16, k) - 0.05, 0.4, { boy: 42, font: FONT.E, renk: j < 3 ? GA : GM }); C(daire(0, 0, 8), w(16, k) + 0.35, 0.12, { tr: { x: x - 110, y: y - 14 }, renk: GA, w: 4 }); });
    Y('KULLUK', TX, 720, ls(16), 0.5, { boy: 40, renk: GA, kalin: 700, harf: 12 });
    C(BAS, ls(17) + 0.3, 0.5, { tr: { x: ex, y: ey, s: 1.1 }, renk: GM, w: 5, z: 4 });
    B(BAS, ls(17) + 0.6, 0.6, '#c0392b', { tr: { x: ex, y: ey, s: 1.1 }, z: 3.9 });
    Y('BEĞEN', ex, ey + 150, ls(17) + 1.0, 0.4, { boy: 44, renk: GM, kalin: 700, harf: 6, z: 4 });
  }

  // ----- 7 · BÜTÜN PEYGAMBERLER (krem, geniş tuval) -----
  {
    const X0 = 16900;
    kam(ls(18) + 0.2, X0, 520, 0.95); kam(le(19) - 0.3, X0, 560, 0.95);
    Y('BÜTÜN PEYGAMBERLER', X0, 190, ls(18) + 0.2, 0.9, { boy: 70, renk: K, kalin: 700, harf: 6 });
    Y('aynı şeyi söyledi', X0, 280, ls(18) + 1.1, 0.7, { boy: 54, font: FONT.E, renk: M });
    Y('لَا إِلَهَ إِلَّا أَنَا فَاعْبُدُونِ', X0, 430, ls(19), 0.6, { boy: 78, font: FONT.AR, renk: A, rtl: 1 });
    const n = blok("Senden önce hiçbir peygamber göndermedik ki ona, “Benden başka hiçbir ilah yoktur, öyle ise bana ibadet edin” diye vahyetmiş olmayalım.", X0, 540, ls(19) + 0.6, le(19) - ls(19) - 0.9, { boy: 44, renk: M }, 50, 62);
    Y('Enbiyâ 21:25', X0, 540 + n * 62 + 20, le(19) - 0.3, 0.4, { boy: 32, renk: A, italik: 1 });
    const kisi = (ix, x, li, ad, kaynak, soz) => {
      kam(ls(li) - 0.2, x, 540, 1.0); kam(le(li) - 0.1, x, 540, 1.04);
      Y(ad, x, 150, ls(li) + 0.05, 0.5, { boy: 62, renk: K, kalin: 700 });
      Y(kaynak, x, 215, ls(li) + 0.55, 0.4, { boy: 30, renk: A, italik: 1 });
      if (soz) blok(soz, x, 900, ls(li) + 1.6, Math.min(2.6, le(li) - ls(li) - 2.2), { boy: 42, font: FONT.E, renk: M }, 40, 58);
    };
    // Nuh
    let x = X0 + 950; kisi(0, x, 20, 'Hz. Nuh', "A'râf 7:59 · Hûd 11:37-44", "“Allah'a kulluk edin, O'ndan başka ilahınız yoktur.”");
    C(YAGMUR, ls(20) + 0.3, 0.4, { tr: { x, y: 520 }, renk: '#5b6f86', w: 2.5 });
    B(DALGA, w(20, 'tufandan') - 0.1, 0.7, '#3d6d91', { tr: { x, y: 560 }, op: 0.9 });
    C(DALGA, w(20, 'tufandan') - 0.2, 0.45, { tr: { x, y: 560 }, renk: '#1f3a55', w: 3.5 });
    B(GEMI, w(20, 'tufandan') + 0.4, 0.7, '#8a5a32', { tr: { x, y: 520 }, z: 0.3, doku: 'kaya' });
    C(GEMI, w(20, 'tufandan') + 0.25, 0.8, { tr: { x, y: 520 }, w: 3.5 });
    T('M -230 0 L 230 0 L 185 80 L -185 80 Z', w(20, 'kavmine'), 0.35, { tr: { x, y: 520 }, ara: 7, op: 0.45, kalemsiz: true });
    // İbrahim
    x = X0 + 1900; kisi(1, x, 21, 'Hz. İbrahim', 'Enbiyâ 21:68-69', null);
    C(ODUN, ls(21) + 1.0, 0.3, { tr: { x, y: 560 }, w: 6, renk: '#4a2c14' });
    B(ATES, w(21, 'ateşe') + 0.1, 0.6, '#e2621b', { tr: { x, y: 520, s: 1.5 } });
    C(ATES, w(21, 'ateşe') - 0.05, 0.6, { tr: { x, y: 520, s: 1.5 }, w: 3.5, renk: K });
    I(x, 520, 380, w(21, 'ateşe') + 0.3, 1.0, { op: 0.6, z: -1 });
    const tSer = w(21, 'serin');
    B(ATES, tSer - 0.2, 0.8, '#7ec8b8', { tr: { x, y: 520, s: 1.5 }, op: 0.75 });
    C(YAPRAKLAR, tSer, 0.7, { tr: { x, y: 520, s: 1.5 }, w: 3, renk: '#2f6b3a' });
    B(YAPRAKLAR, tSer + 0.4, 0.6, '#5aa15a', { tr: { x, y: 520, s: 1.5 } });
    Y('“serin ve esenlik”', x, 900, tSer + 0.3, 0.8, { boy: 46, font: FONT.E, renk: '#2f6b3a' });
    // Musa
    x = X0 + 2850; kisi(2, x, 22, 'Hz. Musa', 'Şuarâ 26:61-63', null);
    B(SU_SOL + ' ' + SU_SAG, w(22, 'denizin') - 0.05, 0.8, '#2e6e9e', { tr: { x, y: 540, s: 1.4 }, op: 0.95 });
    C(SU_SOL + ' ' + SU_SAG, w(22, 'denizin') - 0.15, 0.7, { tr: { x, y: 540, s: 1.4 }, w: 3, renk: '#173a5a' });
    C(SU_CIZ, w(22, 'denizin') + 0.55, 0.5, { tr: { x, y: 540, s: 1.4 }, w: 2.5, renk: '#e6f3ff' });
    B(YOLCIZ.replace('M 30', 'L 10 -100 L 30').replace(/M -30 110 L -10 -100/, 'M -30 110 L -10 -100') + ' Z', w(22, 'firavun') - 0.2, 0.6, '#d8c08a', { tr: { x, y: 540, s: 1.4 }, op: 0.9 });
    C(YOLCIZ, w(22, 'firavun') - 0.3, 0.3, { tr: { x, y: 540, s: 1.4 }, w: 2.5 });
    Y('“Rabbim benimledir.”', x, 900, w(22, 'rabbine') - 0.4, 0.8, { boy: 46, font: FONT.E, renk: M });
    // İsa
    x = X0 + 3800; kisi(3, x, 23, 'Hz. İsa', "Mâide 5:72", "“Rabbim ve Rabbiniz olan Allah'a kulluk edin.”");
    B(KAGIT_A, ls(23) + 0.3, 0.6, '#f3e3bd', { tr: { x, y: 540, s: 1.05 }, op: 1, z: -1 });
    C(KAGIT_A + ' ' + RULO, ls(23) + 0.2, 0.6, { tr: { x, y: 540, s: 1.05 } });
    B(RULO, ls(23) + 0.7, 0.5, '#b8894a', { tr: { x, y: 540, s: 1.05 } });
    Y('İNCİL', x, 560, ls(23) + 0.85, 0.5, { boy: 72, renk: K, kalin: 700, harf: 12 });
    // Hz. Muhammed
    x = X0 + 4750; kisi(4, x, 24, 'Hz. Muhammed (s.a.v.)', 'Son peygamber', null);
    B(KABE, ls(24) + 0.5, 0.7, '#1c1c1f', { tr: { x, y: 520, s: 1.25 }, op: 1 });
    C(KABE, ls(24) + 0.35, 0.7, { tr: { x, y: 520, s: 1.25 }, w: 3, renk: '#6b5a44' });
    B(KUSAK, ls(24) + 1.0, 0.4, '#d9a73a', { tr: { x, y: 520, s: 1.25 } });
    I(x, 520, 420, ls(24) + 1.0, 1.2, { op: 0.45, z: -1 });
    Y('لَا إِلَهَ إِلَّا اللَّهُ', x, 900, w(24, 'lâ') - 0.1, 0.7, { boy: 84, font: FONT.AR, renk: A, rtl: 1, parla: 1 });
    // özet: hepsi birden
    const XO = X0 + 2850;
    kam(ls(25) - 0.1, x, 540, 1.04); kam(ls(25) + 1.2, XO, 560, 0.4); kam(le(25), XO, 560, 0.4);
    Y('LÂ İLÂHE İLLALLAH', XO, -80, ls(25) + 1.0, 1.4, { boy: 190, renk: A, kalin: 700, harf: 20 });
    C(`M ${X0 + 400} -10 C ${X0 + 2000} 30 ${X0 + 3700} -40 ${X0 + 5300} 0`, ls(25) + 2.4, 0.5, { renk: A, w: 12 });
    blok('“Her ümmete, Allah’a kulluk edin ve tâğuttan kaçının diye bir peygamber gönderdik.”', XO, 1180, ls(25) + 2.9, le(25) - ls(25) - 3.3, { boy: 96, renk: M }, 46, 130);
    Y('Nahl 16:36', XO, 1470, le(25) - 0.3, 0.4, { boy: 70, renk: A, italik: 1 });
  }

  // ----- 8 · AYETÜ'L-KÜRSÎ (gece, gökler) -----
  {
    const X = 24500, Y0 = 640, r8 = rastgele(88);
    kam(ls(26) + 0.2, X, 560, 0.9); kam(ls(29), X, 560, 0.95); kam(ls(29) + 2.5, X, 600, 0.55); kam(le(29), X, 600, 0.5);
    const yz = []; for (let i = 0; i < 260; i++) yz.push([X - 1900 + r8() * 3800, -500 + r8() * 2200, 0.8 + r8() * 2.6]);
    N(yz.slice(0, 120), ls(26) - 0.5, 1.6, { renk: GM }); N(yz.slice(120), w(28, 'göklerde'), 1.4, { renk: GM });
    Y("AYETÜ'L-KÜRSÎ", X, 150, ls(26) + 0.3, 0.8, { boy: 66, renk: GA, kalin: 700, harf: 10 });
    Y('Bakara 2:255', X, 215, ls(26) + 1.1, 0.5, { boy: 32, renk: GA, italik: 1 });
    I(X, Y0, 260, w(26, 'ayetü'), 1.2, { op: 0.9 }); B(daire(0, 0, 46), w(26, 'ayetü'), 0.5, '#ffd27a', { tr: { x: X, y: Y0 }, op: 1 });
    const yor = [[150, 0.36, '#9fb0c8', 10], [240, 0.38, '#d39a6a', 14], [340, 0.4, '#5b9bd5', 16], [450, 0.42, '#c46a4a', 12], [600, 0.44, '#d9b77a', 30], [760, 0.45, '#a8c8d8', 22]];
    yor.forEach(([rx, k, renk, pr], j) => {
      const a = w(26, 'cevap') - 0.6 + j * 0.28; const el = `M ${X - rx} ${Y0} a ${rx} ${rx * k} 0 1 0 ${2 * rx} 0 a ${rx} ${rx * k} 0 1 0 ${-2 * rx} 0`;
      C(el, a, 0.35, { renk: GS, w: 1.6, op: 0.7 });
      const aci = j * 1.3 + 0.6; const px = X + Math.cos(aci) * rx, py = Y0 + Math.sin(aci) * rx * k;
      B(daire(0, 0, pr), a + 0.3, 0.4, renk, { tr: { x: px, y: py }, op: 1, z: 0.5 });
    });
    Y('اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', X, 360, ls(27), 0.8, { boy: 64, font: FONT.AR, renk: GA, rtl: 1, parla: 1, z: 4 });
    Y("Allah, O'ndan başka ilah olmayandır.", X, 960, ls(27) + 0.7, 1.4, { boy: 44, renk: GM, z: 4 });
    Y('Diridir, kayyumdur.', X, 1025, w(27, 'diridir'), 0.8, { boy: 44, renk: GA, kalin: 700, z: 4 });
    Y('لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ', X, -120, ls(28), 0.7, { boy: 80, font: FONT.AR, renk: GA, rtl: 1, z: 4 });
    Y("O'nu ne uyuklama tutar ne de uyku.", X, -30, ls(28) + 0.7, 1.4, { boy: 52, renk: GM, z: 4 });
    Y('وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ', X, 1250, ls(29), 0.9, { boy: 110, font: FONT.AR, renk: GA, rtl: 1, parla: 1, z: 4 });
    Y("Kürsüsü gökleri ve yeri kaplamıştır.", X, 1400, ls(29) + 1.0, 1.6, { boy: 76, renk: GM, z: 4 });
  }

  // ----- 9 · LİSTE: İSRÂ 17:23-37 (krem) -----
  const LX0 = 27200, satY = (k) => 520 + k * 250;
  {
    kam(ls(30) + 0.2, LX0, 420, 0.95);
    Y("ALLAH'IN İNSANDAN İSTEDİKLERİ", LX0, 200, ls(30) + 0.1, 1.2, { boy: 62, renk: K, kalin: 700, harf: 4 });
    Y('İsrâ 17:23-37', LX0, 285, w(30, 'isrâ'), 0.5, { boy: 40, renk: A, italik: 1 });
    C(`M ${LX0 - 820} 330 L ${LX0 + 820} 330`, ls(30) + 1.6, 0.4, { renk: A, w: 3 });
    const mad = [
      ["Yalnız Allah'a kulluk", (x, y, a) => Y('الله', x, y + 40, a, 0.5, { boy: 140, font: FONT.AR, renk: A, rtl: 1, parla: 1 })],
      ['Anne babaya iyilik · “öf” bile deme', (x, y, a) => { C(KALP, a, 0.4, { tr: { x, y }, w: 4 }); B(KALP, a + 0.3, 0.5, '#c0392b', { tr: { x, y } }); Y('öf', x + 150, y + 10, a + 0.7, 0.2, { boy: 50, font: FONT.E, renk: M }); C('M -30 20 L 30 -20', a + 0.95, 0.15, { tr: { x: x + 150, y: y - 5 }, renk: K, w: 6 }); }],
      ['Akrabaya, yoksula, yolcuya hakkını ver', (x, y, a) => { C(EL, a, 0.45, { tr: { x, y: y + 30 }, w: 4 }); B(EL, a + 0.3, 0.5, '#e0b48a', { tr: { x, y: y + 30 } }); C(EKMEK, a + 0.45, 0.3, { tr: { x, y: y + 30 }, w: 3.5 }); B(EKMEK, a + 0.6, 0.4, '#c98a3a', { tr: { x, y: y + 30 } }); }],
      ['Saçıp savurma, israf etme', (x, y, a) => { C(KESE, a, 0.4, { tr: { x, y, r: 35 }, w: 4 }); B(KESE, a + 0.3, 0.5, '#8a5a32', { tr: { x, y, r: 35 } }); N([[x + 60, y + 60, 7], [x + 80, y + 85, 6], [x + 100, y + 70, 7], [x + 120, y + 95, 6], [x + 70, y + 105, 6]], a + 0.6, 0.5, { renk: '#d9a73a' }); }],
      ['Ne cimri ol ne savurgan: ölçülü ol', (x, y, a) => { C(DENGE, a, 0.5, { tr: { x, y }, w: 4 }); B(daire(-100, -22, 22) + ' ' + daire(100, -32, 22), a + 0.4, 0.4, '#d9a73a', { tr: { x, y } }); }],
      ['Fakirlik korkusuyla çocuğa kıyma', (x, y, a) => { I(x, y, 200, a + 0.3, 0.8, { op: 0.6, z: -1 }); C(BESIK, a, 0.5, { tr: { x, y }, w: 4 }); B(BESIK, a + 0.4, 0.5, '#c9a46a', { tr: { x, y } }); }],
      ['Zinaya yaklaşma', (x, y, a) => { C(TABELA, a, 0.5, { tr: { x, y, s: 0.85 }, w: 4 }); B('M -8 -90 L -120 -90 L -142 -68 L -120 -46 L -8 -46 Z', a + 0.4, 0.4, '#8a8f98', { tr: { x, y, s: 0.85 } }); B('M 8 -24 L 120 -24 L 142 -2 L 120 20 L 8 20 Z', a + 0.45, 0.4, '#e3b14a', { tr: { x, y, s: 0.85 } }); }],
      ['Haksız yere cana kıyma', (x, y, a) => { C(KILIC, a, 0.45, { tr: { x, y }, w: 4 }); B(KILIC, a + 0.3, 0.4, '#9aa3ad', { tr: { x, y } }); C('M -8 -30 L 8 30', a + 0.6, 0.15, { tr: { x, y }, renk: K, w: 4 }); }],
      ['Yetimin malına yaklaşma', (x, y, a) => { C(SANDIK, a, 0.45, { tr: { x, y }, w: 4 }); B(SANDIK, a + 0.3, 0.5, '#7a4a26', { tr: { x, y }, doku: 'kaya' }); B('M -18 14 L 18 14 L 18 48 L -18 48 Z', a + 0.6, 0.3, '#d9a73a', { tr: { x, y } }); }],
      ['Sözünü tut', (x, y, a) => { C(BELGE, a, 0.45, { tr: { x, y, s: 0.85 }, w: 4 }); B('M -80 -110 L 80 -110 L 80 110 L -80 110 Z', a + 0.2, 0.4, '#f6ecd4', { tr: { x, y, s: 0.85 }, z: -1 }); B(daire(42, 70, 24), a + 0.5, 0.3, '#a8322a', { tr: { x, y, s: 0.85 } }); }],
      ['Tam ölç, doğru tart', (x, y, a) => { C(TERAZI + ' ' + KEFE, a, 0.5, { tr: { x, y: y + 10, s: 0.85 }, w: 4 }); B(KEFE, a + 0.4, 0.4, '#d9a73a', { tr: { x, y: y + 10, s: 0.85 } }); }],
      ['Bilmediğinin ardına düşme', (x, y, a) => { C(KULAK, a, 0.25, { tr: { x: x - 120, y }, w: 4 }); C(GOZ, a + 0.25, 0.3, { tr: { x, y }, w: 4 }); B(daire(0, 0, 15), a + 0.5, 0.2, '#2b1f16', { tr: { x, y } }); C(KALP, a + 0.55, 0.3, { tr: { x: x + 130, y, s: 0.6 }, w: 4 }); B(KALP, a + 0.8, 0.3, '#c0392b', { tr: { x: x + 130, y, s: 0.6 } }); }],
      ['Böbürlenerek yürüme', (x, y, a) => { C(DAGLAR, a, 0.5, { tr: { x, y }, w: 4 }); B(DAGLAR, a + 0.4, 0.5, '#7c8a9a', { tr: { x, y }, doku: 'kaya' }); N([[x - 120, y + 105, 6], [x - 100, y + 98, 5], [x - 82, y + 106, 6]], a + 0.8, 0.3, { renk: M }); }],
    ];
    mad.forEach(([m, ikon], k) => {
      const li = 31 + k, y = satY(k), a = ls(li);
      kam(a - 0.25, LX0, y + 40, 0.95); kam(le(li) - 0.2, LX0, y + 60, 0.95);
      C(daire(0, 0, 52), a - 0.1, 0.3, { tr: { x: LX0 - 760, y }, renk: K, w: 5 });
      B(daire(0, 0, 52), a + 0.1, 0.3, '#f1d79a', { tr: { x: LX0 - 760, y }, op: 0.9 });
      Y(String(k + 1), LX0 - 760, y + 22, a + 0.15, 0.2, { boy: 60, renk: K, kalin: 700 });
      Y(m, LX0 - 80, y + 18, a + 0.5, Math.min(1.6, (le(li) - a) * 0.45), { boy: 52, renk: M, kalin: k === 12 ? 700 : 400 });
      ikon(LX0 + 640, y, a + 0.6 + Math.min(1.6, (le(li) - a) * 0.45));
      C(`M ${LX0 - 820} ${y + 125} L ${LX0 + 820} ${y + 125}`, a + 0.3, 0.3, { renk: '#d8c7a4', w: 1.6, kalemsiz: true });
    });
    Y('İsrâ 17:23-37 (özet)', LX0, satY(13) - 40, le(43) - 0.5, 0.5, { boy: 36, renk: A, italik: 1 });
  }

  // ----- 10 · NAHL 16:90 (krem) -----
  {
    const X = 30000;
    kam(ls(44) + 0.1, LX0, 2000, 0.3); kam(le(44) + 0.1, LX0, 2000, 0.3); kam(ls(45) + 0.6, X, 560, 0.95); kam(le(45), X, 580, 0.97);
    C(`M ${LX0 - 900} 380 L ${LX0 - 900} ${satY(12) + 150} M ${LX0 + 900} 380 L ${LX0 + 900} ${satY(12) + 150}`, ls(44) + 0.3, 0.8, { renk: K, w: 10 });
    Y('13 madde', LX0 + 1150, 2000, ls(44) + 1.0, 0.6, { boy: 120, font: FONT.E, renk: K });
    Y('إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ', X, 200, ls(45) + 0.3, 0.7, { boy: 72, font: FONT.AR, renk: A, rtl: 1 });
    blok('Şüphesiz Allah, adaleti, iyilik yapmayı, yakınlara yardım etmeyi emreder; hayâsızlığı, fenalığı ve azgınlığı yasaklar.', X, 300, ls(45) + 1.0, 3.2, { boy: 42, renk: M }, 60, 58);
    Y('Nahl 16:90', X, 440, ls(45) + 4.2, 0.4, { boy: 32, renk: A, italik: 1 });
    Y('EMREDER', X - 480, 560, w(45, 'emreder') - 0.4, 0.4, { boy: 46, renk: '#2e7d4f', kalin: 700, harf: 8 });
    Y('YASAKLAR', X + 480, 560, w(45, 'yasaklar') - 0.4, 0.4, { boy: 46, renk: K, kalin: 700, harf: 8 });
    [['adalet', 'adaleti,', TERAZI + ' ' + KEFE], ['iyilik', 'iyilik', KALP], ['yakınlara yardım', 'yakınlara', EL]].forEach(([m, k, ik], j) => {
      const y = 680 + j * 150, a = w(45, k);
      C(ik, a - 0.1, 0.35, { tr: { x: X - 650, y, s: 0.45 }, w: 4 }); B(ik, a + 0.15, 0.4, j === 1 ? '#c0392b' : '#d9a73a', { tr: { x: X - 650, y, s: 0.45 } });
      Y(m, X - 420, y + 15, a + 0.2, 0.45, { boy: 46, font: FONT.E, renk: M });
    });
    [['hayâsızlık', 'hayâsızlığı,'], ['fenalık', 'fenalığı'], ['azgınlık', 'azgınlığı']].forEach(([m, k], j) => { const y = 680 + j * 150, a = w(45, k); Y(m, X + 480, y + 15, a - 0.1, 0.4, { boy: 46, font: FONT.E, renk: M }); cizik(X + 480, y, 300, a + 0.35, K); });
  }

  // ----- 11 · İMAN, İSLAM, İHSAN (gece) -----
  {
    const X = 32400, MY = 720;
    kam(ls(46) + 0.2, X, 560, 0.92); kam(le(49), X, 520, 0.98);
    Y('CİBRİL HADİSİ', X, 150, ls(46) + 0.1, 0.6, { boy: 60, renk: GA, kalin: 700, harf: 10 });
    Y('Müslim, Îmân 1 · Buhârî, Îmân 37', X, 215, ls(46) + 0.7, 0.6, { boy: 30, renk: GA, italik: 1 });
    C(MERDIVEN, ls(46) + 1.4, 0.9, { tr: { x: X, y: MY + 160 }, renk: GM, w: 4 });
    B(MERDIVEN, ls(46) + 1.8, 0.8, '#3a4256', { tr: { x: X, y: MY + 160 }, op: 1, doku: 'kaya' });
    const bas = [['İSLAM', X - 220, MY + 210, 48], ['İMAN', X, MY + 110, 47], ['İHSAN', X + 220, MY + 10, 49]];
    bas.forEach(([m, x, y, li]) => Y(m, x, y + 10, ls(li) - 0.05, 0.35, { boy: 44, renk: GA, kalin: 700, harf: 8, z: 4 }));
    Y('İman? İslam? İhsan?', X, 330, w(46, 'iman'), 1.6, { boy: 50, font: FONT.E, renk: GM });
    Y('Allah · melekler · kitaplar', X, 470, ls(47) + 0.6, 1.5, { boy: 40, font: FONT.E, renk: GM });
    Y('peygamberler · ahiret · kader', X, 525, w(47, 'peygamberlerine'), 1.4, { boy: 40, font: FONT.E, renk: GM });
    C(`M ${X} 545 L ${X} ${MY + 60}`, le(47) - 0.4, 0.3, { renk: GA, w: 2 });
    Y('şehadet · namaz · zekât · oruç · hac', X - 520, 1010, ls(48) + 0.5, 2.4, { boy: 38, font: FONT.E, renk: GM });
    I(X + 220, MY - 60, 420, ls(49) + 0.5, 1.5, { op: 0.9, z: -0.5 });
    Y("“Allah'ı görüyormuş gibi kulluk etmen.”", X + 300, 400, w(49, 'allah'), 1.6, { boy: 40, font: FONT.E, renk: GA, z: 4 });
    Y('Sen O’nu görmesen de O seni görür.', X + 300, 1010, w(49, 'sen'), 1.6, { boy: 42, renk: GM, kalin: 700, z: 4 });
  }

  // ----- 12 · CEVAP + KAPANIŞ (krem) -----
  {
    const X = 35000, MY = 800;
    kam(ls(50) + 0.2, X, 520, 0.95); kam(ls(52) - 0.2, X, 700, 0.95); kam(ls(52) + 2.0, X, 760, 0.62); kam(le(52), X, 760, 0.62); kam(ls(53) + 0.6, X, 1500, 0.95); kam(le(53), X, 1520, 0.95); kam(ls(54) + 0.5, X, 2250, 0.95); kam(le(54) + 4, X, 2280, 0.98);
    Y('Allah insandan ne istiyor?', X, 150, ls(50) + 0.2, 1.4, { boy: 60, renk: M, kalin: 700 });
    const tra = { x: X - 420, y: 380, s: 0.6 }, trb = { x: X + 420, y: 380, s: 0.6 };
    C(KAGIT_A + ' ' + RULO, w(50, 'uzun'), 0.4, { tr: tra }); C(LISTE, w(50, 'uzun') + 0.3, 0.4, { tr: tra, w: 3 });
    Y('A) Uzun bir liste', X - 420, 530, w(50, 'uzun') + 0.4, 0.4, { boy: 38, font: FONT.E });
    C(KAGIT_B + ' ' + TEK, w(50, 'tek'), 0.45, { tr: trb }); Y('B) Tek bir cümle', X + 420, 530, w(50, 'tek') + 0.35, 0.4, { boy: 38, font: FONT.E });
    const tC = w(51, 'b,');
    C(daire(0, 0, 150), tC - 0.1, 0.45, { tr: { x: X + 420, y: 400 }, renk: '#2e7d4f', w: 7 });
    C(ONAY, tC + 0.35, 0.25, { tr: { x: X + 560, y: 300, s: 1.4 }, renk: '#2e7d4f', w: 10 });
    I(X, MY, 560, w(51, 'lâ') - 0.2, 1.5, { op: 0.8, z: -1 });
    Y('لَا إِلَهَ إِلَّا اللَّهُ', X, MY + 20, w(51, 'lâ') - 0.3, 0.9, { boy: 150, font: FONT.AR, renk: A, rtl: 1, parla: 1 });
    Y('Allah’tan başka ilah yoktur.', X, MY + 130, w(51, 'allah'), 1.2, { boy: 52, renk: M, kalin: 700 });
    const halka = [KALP, TERAZI + ' ' + KEFE, BELGE, EL, KESE, BESIK, TABELA, SANDIK, DAGLAR, GOZ, ANAHTAR, KILIC];
    halka.forEach((d, j) => { const a = (j / halka.length) * Math.PI * 2 - Math.PI / 2, x = X + Math.cos(a) * 720, y = MY + 40 + Math.sin(a) * 470, t = ls(52) + 0.3 + j * 0.32; C(d, t, 0.3, { tr: { x, y, s: 0.5 }, w: 4, kalemsiz: j % 2 === 1 }); C(`M ${X + Math.cos(a) * 330} ${MY + 40 + Math.sin(a) * 210} L ${X + Math.cos(a) * 600} ${MY + 40 + Math.sin(a) * 390}`, t + 0.2, 0.2, { renk: A, w: 2.5, kalemsiz: true }); });
    Y('Hepsi bu cümlenin meyvesi', X, MY + 600, ls(52) + 4.5, 1.2, { boy: 64, font: FONT.E, renk: K });
    Y('يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ', X, 1380, ls(53) + 1.0, 0.7, { boy: 84, font: FONT.AR, renk: A, rtl: 1 });
    blok("“Yavrum, Allah'a ortak koşma. Çünkü ortak koşmak elbette büyük bir zulümdür.”", X, 1490, w(53, 'yavrum'), le(53) - w(53, 'yavrum') - 0.3, { boy: 48, renk: M }, 44, 66);
    Y('Lokman 31:13', X, 1650, le(53) - 0.3, 0.4, { boy: 32, renk: A, italik: 1 });
    Y('Bu video sana bir şey kattıysa', X, 2010, ls(54), 1.4, { boy: 56, renk: M, kalin: 700 });
    const ik = (d, x, a, renk, et) => { C(d, a, 0.42, { tr: { x, y: 2240 }, w: 5 }); B(d, a + 0.22, 0.5, renk, { tr: { x, y: 2240 } }); Y(et, x, 2370, a + 0.42, 0.3, { boy: 38, renk: M, kalin: 700, harf: 4 }); };
    ik(BAS, X - 380, w(54, 'beğen'), '#c0392b', 'BEĞEN'); ik(ZIL, X, w(54, 'abone'), '#d4a437', 'ABONE OL'); ik(PAYLAS, X + 380, w(54, 'sevdiğin'), '#2e7d6b', 'PAYLAŞ');
    Y('belki onun da aradığı cevap budur', X, 2470, w(54, 'belki'), 1.4, { boy: 44, font: FONT.E, renk: K });
    Y('EZELDEN EBEDE', X, 2580, le(54) + 0.3, 0.8, { boy: 46, renk: A, kalin: 700, harf: 12 });
  }

  // kamera: dünya merkezi + yakınlık; aynı t iki kez = kesme
  const kamera = [
    { t: 0, x: 960, y: 540, z: 1.06 }, { t: 2.6, x: 960, y: 570, z: 1.0 }, { t: 6.0, x: 960, y: 620, z: 1.0 }, { t: 7.4, x: 960, y: 790, z: 1.0 },
    { t: 11.5, x: 960, y: 800, z: 1.0 }, { t: 13.0, x: 3250, y: 600, z: 0.95 }, { t: 16.4, x: 3300, y: 560, z: 1.0 }, { t: 18.6, x: 3440, y: 460, z: 1.5 },
    { t: 19.05, x: 3480, y: 445, z: 5.5 }, { t: 19.05, x: 5600, y: 470, z: 1.7 }, { t: 20.3, x: 5600, y: 520, z: 1.0 }, { t: 25.0, x: 5600, y: 520, z: 1.04 },
    { t: 31.0, x: 5640, y: 500, z: 1.08 }, { t: 34.8, x: 5600, y: 510, z: 1.12 }, { t: 36.9, x: 7900, y: 520, z: 1.0 }, { t: 39.3, x: 7900, y: 520, z: 1.0 },
    { t: 40.3, x: 7900, y: 700, z: 0.98 }, { t: 44.0, x: 7900, y: 720, z: 0.98 }, { t: 45.2, x: 7900, y: 1300, z: 0.92 }, { t: 52.7, x: 7900, y: 1310, z: 0.92 },
    { t: 54.6, x: 10000, y: 560, z: 1.0 }, { t: 60.5, x: 10000, y: 590, z: 1.0 }, 
  ];
  const sesler = [
    { t: 11.6, type: 'whoosh', gain: 0.5 }, { t: 18.85, type: 'whoosh', gain: 0.6 }, { t: 35.2, type: 'whoosh', gain: 0.5 },
    { t: tOku - 0.15, type: 'nur', dur: 2.6 }, { t: 52.9, type: 'whoosh', gain: 0.5 }, 
  ];
  kamera.push(...K2); kamera.sort((p, q) => p.t - q.t); for (let i = 1; i < kamera.length; i++) { const p = kamera[i - 1], k = kamera[i]; if (p.t === k.t) continue; if (Math.abs(k.x - p.x) > 800 && k.t - p.t < 1.2) k.t = p.t + 1.2; } kamera.sort((p, q) => p.t - q.t); for (let i = 1; i < kamera.length; i++) { const p = kamera[i - 1], k = kamera[i]; if (Math.abs(k.x - p.x) > 800 && k.t - p.t > 1.5) { kamera.splice(i, 0, { t: k.t - 1.3, x: p.x, y: p.y, z: p.z }); i++; } }
  const B2 = [[9, 'TEVHİD NEDİR?'], [14, 'NEDEN YARATILDIK?'], [18, 'BÜTÜN PEYGAMBERLER'], [26, "AYETÜ'L-KÜRSÎ"], [30, 'İSRÂ 17:23-37'], [44, 'TEK AYETTE ÖZET'], [46, 'İMAN · İSLAM · İHSAN'], [50, 'CEVAP']];
  for (const [i] of B2) sesler.push({ t: lines[i].start - 1.3, type: 'whoosh', gain: 0.45 });
  sesler.push({ t: w(51, 'lâ') - 0.3, type: 'nur', dur: 2.6 }, { t: w(24, 'lâ') - 0.2, type: 'nur', dur: 2.2 });
  const bolumler = [{ t: 12.6, metin: 'MAĞARADA BAŞLAYAN ÇAĞRI' }, { t: 52.6, metin: 'İLK EMİR' }, ...B2.map(([i, m]) => ({ t: lines[i].start, metin: m }))];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem → gece → krem
export const ARKA = [[0, [239, 228, 204]], [1500, [239, 228, 204]], [2300, [13, 22, 38]], [8900, [13, 22, 38]], [9450, [239, 228, 204]], [13300, [239, 228, 204]], [13900, [13, 22, 38]], [15400, [13, 22, 38]], [16000, [239, 228, 204]], [21900, [239, 228, 204]], [22800, [13, 22, 38]], [26000, [13, 22, 38]], [26400, [239, 228, 204]], [31000, [239, 228, 204]], [31500, [13, 22, 38]], [33300, [13, 22, 38]], [33900, [239, 228, 204]]];
