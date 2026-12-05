// Ezelden Ebede · "Allah İnsandan Ne İstiyor?" ilk ~60 sn (soru + Hira mağarası + Alak 1-5).
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; yalnız mekân, nesne, ışık ve yazı.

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
    if (!x) throw new Error(`kelime yok: ${li} ${on}`);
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

  Y('Bu cevabı birlikte bulacağız.', 10000, 1235, w(9, 'bu'), 1.1, { boy: 58, renk: M, kalin: 700 });
  const tB9 = w(9, 'beğen'), tA9 = w(9, 'abone');
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1450 }, w: 5 });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1450 } });
    Y(etiket, x, 1580, a + 0.42, 0.3, { boy: 38, renk: M, kalin: 700, harf: 4 });
  };
  ikon(BAS, 9620, tB9, '#c0392b', 'BEĞEN');
  ikon(ZIL, 10000, tA9 - 0.05, '#d4a437', 'ABONE OL');
  ikon(PAYLAS, 10380, w(9, 'videoyu'), '#2e7d6b', 'PAYLAŞ');
  Y('EZELDEN EBEDE', 10000, 1710, w(9, 'gönder') + 0.2, 0.7, { boy: 44, renk: A, kalin: 700, harf: 12 });

  // kamera: dünya merkezi + yakınlık; aynı t iki kez = kesme
  const kamera = [
    { t: 0, x: 960, y: 540, z: 1.06 }, { t: 2.6, x: 960, y: 570, z: 1.0 }, { t: 6.0, x: 960, y: 620, z: 1.0 }, { t: 7.4, x: 960, y: 790, z: 1.0 },
    { t: 11.5, x: 960, y: 800, z: 1.0 }, { t: 13.0, x: 3250, y: 600, z: 0.95 }, { t: 16.4, x: 3300, y: 560, z: 1.0 }, { t: 18.6, x: 3440, y: 460, z: 1.5 },
    { t: 19.05, x: 3480, y: 445, z: 5.5 }, { t: 19.05, x: 5600, y: 470, z: 1.7 }, { t: 20.3, x: 5600, y: 520, z: 1.0 }, { t: 25.0, x: 5600, y: 520, z: 1.04 },
    { t: 31.0, x: 5640, y: 500, z: 1.08 }, { t: 34.8, x: 5600, y: 510, z: 1.12 }, { t: 36.9, x: 7900, y: 520, z: 1.0 }, { t: 39.3, x: 7900, y: 520, z: 1.0 },
    { t: 40.3, x: 7900, y: 700, z: 0.98 }, { t: 44.0, x: 7900, y: 720, z: 0.98 }, { t: 45.2, x: 7900, y: 1300, z: 0.92 }, { t: 52.7, x: 7900, y: 1310, z: 0.92 },
    { t: 54.6, x: 10000, y: 560, z: 1.0 }, { t: 60.5, x: 10000, y: 590, z: 1.0 }, { t: 61.6, x: 10000, y: 1460, z: 1.0 }, { t: 75, x: 10000, y: 1480, z: 1.04 },
  ];
  const sesler = [
    { t: 11.6, type: 'whoosh', gain: 0.5 }, { t: 18.85, type: 'whoosh', gain: 0.6 }, { t: 35.2, type: 'whoosh', gain: 0.5 },
    { t: tOku - 0.15, type: 'nur', dur: 2.6 }, { t: 52.9, type: 'whoosh', gain: 0.5 }, { t: 60.7, type: 'whoosh', gain: 0.35 },
  ];
  const bolumler = [{ t: 12.6, metin: 'BÖLÜM 1 · MAĞARADA BAŞLAYAN ÇAĞRI' }, { t: 52.6, metin: 'İLK EMİR' }];
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı: krem → gece → krem
export const ARKA = [[0, [239, 228, 204]], [1500, [239, 228, 204]], [2300, [13, 22, 38]], [8900, [13, 22, 38]], [9450, [239, 228, 204]]];
