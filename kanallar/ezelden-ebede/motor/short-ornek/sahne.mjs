// Ezelden Ebede · Short (dikey 1080x1920): "Nûh'un oğlu gemiye bindi mi?" (Hûd 11:42-43, 11:45-46)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; Allah için hiçbir simge yok, yalnız hat/yazı. Bu işte insan figürü hiç yok: gemi, dalga, yağmur, dağ, kaya, kandil.

export const RENK = { M: '#2b1f16', A: '#b9862a', K: '#8b2a1e', GM: '#efe3c4', GA: '#e6c46c', GS: '#9fb0c8' };
export const FONT = {
  S: "'Palatino Linotype', Palatino, 'TeX Gyre Pagella', P052, Georgia, serif",
  E: "'Segoe Print', 'Ink Free', Caveat, cursive",
  AR: "'Adobe Naskh Medium', 'Adobe Naskh', 'Adobe Arabic', 'Traditional Arabic', Amiri, serif",
};
const { M, A, K, GM, GA } = RENK;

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
const OK = (uz) => `M ${-uz} 0 L ${uz} 0 M ${uz - 26} -18 L ${uz} 0 L ${uz - 26} 18`;
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const KANDIL = 'M -86 -18 C -98 36 -52 56 0 56 C 54 56 92 26 150 0 C 160 -6 158 -22 146 -22 C 108 -22 88 -32 58 -36 C 16 -46 -56 -46 -86 -18 Z M -84 -22 C -158 -54 -168 36 -80 30 L -77 17 C -134 18 -128 -28 -81 -7 Z M -42 54 L -54 74 L 42 74 L 30 54 Z M -26 -41 C -26 -52 24 -52 24 -42 Z';
const ALEV = 'M 150 -14 C 130 -40 146 -66 160 -104 C 176 -68 190 -40 168 -14 C 162 -8 155 -8 150 -14 Z';
const TERAZI = 'M 0 -170 L 0 140 M -90 140 L 90 140 M -200 -130 L 200 -130 M -200 -130 L -250 -10 M -200 -130 L -150 -10 M 200 -130 L 150 -10 M 200 -130 L 250 -10 ' + daire(0, -175, 12);
const KEFE = 'M -265 -10 C -250 40 -150 40 -135 -10 Z M 135 -10 C 150 40 250 40 265 -10 Z';
// gemi (yerel koordinat; genişlik ~560): kalaslı gövde, direk, halatlar, yelken
const GOVDE = 'M -280 -20 L 280 -20 C 260 60 200 110 120 120 L -120 120 C -200 110 -260 60 -280 -20 Z';
const KALAS = 'M -268 15 C -100 22 100 22 268 15 M -240 52 C -100 60 100 60 240 52 M -190 88 C -80 95 80 95 190 88 M -140 -20 L -120 118 M 0 -20 L 0 120 M 140 -20 L 120 118';
const DAM = 'M -170 -20 L -170 -110 L 150 -110 L 150 -20 Z';
const DAM_S = 'M -130 -110 L -130 -20 M -80 -110 L -80 -20 M -30 -110 L -30 -20 M 20 -110 L 20 -20 M 70 -110 L 70 -20 M 120 -110 L 120 -20';
const DIREK = 'M 0 -110 L 0 -380';
const HALAT = 'M 0 -370 L -270 -25 M 0 -370 L 270 -25 M 0 -300 L -200 -25 M 0 -300 L 200 -25';
const YELKEN = 'M 10 -360 C 120 -320 140 -200 10 -140 Z';
// dalga tepeleri (dağ gibi sivri)
const dalgaTepeleri = (x0, x1, y, h, seed) => { const r = rastgele(seed), n = Math.max(1, Math.round((x1 - x0) / 380)), G = (x1 - x0) / n; return Array.from({ length: n }, (_, i) => ({ x: x0 + i * G, G, t: h * (n === 1 ? 1 : 0.62 + r() * 0.38) })); };
const dalgaDag = (x0, x1, y, h, seed) => { let d = `M ${x0} ${y}`; for (const { x, G, t } of dalgaTepeleri(x0, x1, y, h, seed)) { const p = (a, b) => `${f1(x + G * a)} ${f1(y - t * b)}`; d += ` C ${p(0.22, 0.02)} ${p(0.36, 0.5)} ${p(0.5, 0.86)} C ${p(0.58, 1.04)} ${p(0.8, 1.08)} ${p(0.92, 0.72)} C ${p(0.84, 0.84)} ${p(0.72, 0.8)} ${p(0.7, 0.6)} C ${p(0.68, 0.3)} ${p(0.82, 0.04)} ${p(1, 0)}`; } return d; };
const dalgaDagDolu = (x0, x1, y, h, seed, alt = 500) => dalgaDag(x0, x1, y, h, seed) + ` L ${x1} ${y + alt} L ${x0} ${y + alt} Z`;
const dalgaCizgi = (x0, x1, y, amp, seed) => { const r = rastgele(seed); let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 120) { const t = amp * (0.6 + r() * 0.6); d += ` C ${x + 30} ${y - t} ${x + 90} ${y - t} ${x + 120} ${y}`; } return d; };
const kopuk = (x0, x1, y, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y + (r() - 0.5) * 40, 2 + r() * 5]); return p; };
const yagmur = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); d += `M ${f1(x)} ${f1(y)} L ${f1(x - 18)} ${f1(y + 60)} `; } return d; };
const BULUT = (x, y, s) => { const k = (a, b, c) => `${x + a * s} ${y + b * s}`; return `M ${k(-260, 40)} C ${k(-300, -20)} ${k(-220, -70)} ${k(-160, -50)} C ${k(-140, -120)} ${k(-20, -130)} ${k(10, -70)} C ${k(60, -130)} ${k(200, -110)} ${k(190, -40)} C ${k(280, -40)} ${k(300, 40)} ${k(240, 50)} Z`; };
const SIMSEK = 'M 0 0 L -40 110 L 0 100 L -30 220 L 60 70 L 15 80 L 40 0 Z';

export function sahneKur(words, lines) {
  const w = (li, on) => { const k = on.toLocaleLowerCase('tr'); const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k)); if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; } return x.s; };
  const L = (i) => lines[i].start;
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: GA, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: GM, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });
  const yildizlar = (seed, x0, n, a, s, y0 = 200, y1 = 600) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * 1060, y0 + r() * (y1 - y0), 1.2 + r() * 2.4]); N(p, a, s, { renk: GM, z: -2 }); };

  // ---------- düşünce şeridi (uçuşlarda kadraj dolu kalır) ----------
  const ZY = 1500;
  const serit = (x0, x1, a, s, renk = GA) => {
    let cent = ''; for (let x = Math.ceil(x0 / 120) * 120; x <= x1; x += 120) cent += `M ${x} ${ZY - (x % 600 === 0 ? 26 : 14)} L ${x} ${ZY + (x % 600 === 0 ? 26 : 14)} `;
    C(`M ${x0} ${ZY} L ${x1} ${ZY}`, a, s, { renk, w: 5, kalemsiz: true, z: -0.3, op: 0.5 });
    C(cent, a + s * 0.3, s * 0.8, { renk, w: 3, kalemsiz: true, z: -0.3, op: 0.5 });
  };
  // deniz: dalga çizgisi → koyu su boyası → tarama → köpük
  const deniz = (x0, x1, y, a, s, seed, renk = '#1f4a63') => {
    x0 -= 60; x1 += 60;
    C(dalgaCizgi(x0, x1, y, 26, seed), a, s, { renk: '#cfe0e8', w: 4 });
    B(dalgaCizgi(x0, x1, y, 26, seed) + ` L ${x1} ${y + 1000} L ${x0} ${y + 1000} Z`, a + s * 0.3, s, renk, { op: 0.95, z: -0.5 });
    C(dalgaCizgi(x0 + 40, x1, y + 90, 18, seed + 1), a + s * 0.5, s * 0.7, { renk: '#8fb3c4', w: 3, kalemsiz: true, op: 0.7 });
    C(dalgaCizgi(x0 + 10, x1, y + 190, 14, seed + 2), a + s * 0.6, s * 0.7, { renk: '#8fb3c4', w: 3, kalemsiz: true, op: 0.5 });
    N(kopuk(x0 + 20, x1 - 20, y - 6, 40, seed + 3), a + s * 0.8, 0.5, { renk: '#f2f6f4' });
  };
  // dağ gibi dalgalar
  const buyukDalga = (x0, x1, y, h, a, s, seed, alt = 1000) => {
    C(dalgaDag(x0, x1, y, h, seed), a, s, { renk: '#e4eef2', w: 5 });
    B(dalgaDagDolu(x0, x1, y, h, seed, alt), a + s * 0.3, s, '#2a5c78', { op: 0.95, z: -0.55 });
    T(dalgaDagDolu(x0, x1, y, h, seed, alt), a + s * 0.5, s * 0.8, { aci: 70, ara: 14, op: 0.3, renk: '#0c1e2a' });
    N(dalgaTepeleri(x0, x1, y, h, seed).flatMap(({ x, G, t }, i) => kopuk(x + G * 0.5, x + G * 0.97, y - t * 0.96, 26, seed + 7 + i)), a + s * 0.7, 0.6, { renk: '#f2f6f4' });
  };
  const gemi = (x, y, s, a, r = 0) => {
    const tr = { x, y, s, r };
    C(GOVDE, a, 0.6, { tr, w: 5, renk: '#2a1a0c' });
    B(GOVDE, a + 0.3, 0.5, '#7a4e2a', { tr, op: 1, z: 0.1 });
    C(KALAS, a + 0.5, 0.5, { tr, w: 2.5, renk: '#3a2614', kalemsiz: true, z: 0.3 });
    T(GOVDE, a + 0.6, 0.4, { tr, aci: 20, ara: 10, op: 0.35, renk: '#2a1a0c', z: 0.35 });
    C(DAM, a + 0.5, 0.5, { tr, w: 4, renk: '#2a1a0c' });
    B(DAM, a + 0.7, 0.4, '#a06a3a', { tr, op: 1, z: 0.1 });
    C(DAM_S, a + 0.8, 0.3, { tr, w: 2, renk: '#3a2614', kalemsiz: true, z: 0.3 });
    C(DIREK, a + 0.7, 0.3, { tr, w: 8, renk: '#2a1a0c' });
    C(HALAT, a + 0.9, 0.4, { tr, w: 2, renk: '#d9c8a6', kalemsiz: true });
    B(YELKEN, a + 1.0, 0.4, '#d9c8a6', { tr, op: 0.9 });
    C(YELKEN, a + 0.95, 0.4, { tr, w: 3, renk: '#e8dcc0' });
    I(x + 30 * s, y - 60 * s, 90 * s, a + 1.0, 0.5, { op: 0.6 });
  };
  const dag = (x, y, gw, gh, a, seed, sure = 1.0) => {
    const r = rastgele(seed);
    const pts = [[x - gw / 2, y]]; const n = 9;
    for (let i = 1; i < n; i++) { const k = i / n; const tep = 1 - Math.abs(k - 0.5) * 2; pts.push([x - gw / 2 + gw * k, y - gh * (0.15 + 0.85 * tep) * (0.85 + r() * 0.25)]); }
    pts.push([x + gw / 2, y]);
    const D = yol(pts, true);
    B(D, a, sure * 0.7, '#5d5a5e', { op: 1, z: -0.45, doku: 'kaya' });
    C(D, a, sure * 0.6, { w: 4, renk: '#d8d2c6' });
    T(D, a + sure * 0.5, sure * 0.6, { aci: 35, ara: 13, op: 0.35, renk: '#151018' });
    let S = ''; for (let i = 0; i < 6; i++) { const xx = x - gw * 0.35 + r() * gw * 0.7, yy = y - gh * 0.2 - r() * gh * 0.4; S += `M ${f1(xx)} ${f1(yy)} L ${f1(xx + 30 + r() * 30)} ${f1(yy + 40 + r() * 30)} `; }
    C(S, a + sure * 0.6, sure * 0.4, { w: 2.5, renk: '#2a2428', kalemsiz: true });
  };
  const lamba = (x, y, s, a, renk = '#b8653a', cizgi = GA) => {
    const tr = { x, y, s };
    C(KANDIL, a, 0.4, { tr, w: 4, renk: cizgi });
    B(KANDIL, a + 0.2, 0.4, renk, { tr, op: 0.92 });
    B(ALEV, a + 0.35, 0.3, '#f6d06a', { tr, op: 0.95 });
    I(x + 160 * s, y - 55 * s, 110 * s, a + 0.35, 0.5, { op: 0.55, z: -1 });
  };
  const bulut = (x, y, s, a) => { const d = BULUT(x, y, s); B(d, a, 0.6, '#3a4456', { op: 0.95, z: -0.8 }); C(d, a, 0.6, { renk: '#9fb0c8', w: 3 }); };

  // ================= 0 · SORU (fırtına gecesi; ilk karede deniz, gemi, soru işareti) · x≈540 =================
  bulut(380, 280, 1.2, 0); bulut(820, 360, 0.9, 0.1);
  deniz(0, 1080, 1120, 0, 0.9, 7);
  gemi(560, 1040, 0.9, 0.15);
  C(yagmur(40, 1040, 420, 1050, 46, 3), 0.3, 0.6, { renk: '#9fb0c8', w: 2, kalemsiz: true, op: 0.6 });
  C(SORU, 0.25, 0.8, { tr: { x: 880, y: 760, s: 0.75 }, w: 16, renk: GA });
  serit(60, 1000, 0.1, 1.0);
  const t0 = w(0, "nûh'un");
  Y("Nûh'un oğlu", 540, 520, Math.min(t0, 0.4), 0.6, { boy: 64, kalin: 700, renk: GA });
  Y('gemiye çağrıldı', 540, 600, w(0, 'gemiye'), 0.7, { boy: 52, kalin: 700, renk: GM });
  Y('A) bindi', 330, 1290, w(0, 'bindi'), 0.4, { boy: 54, font: FONT.E, renk: GM });
  Y('B) binmedi', 740, 1290, w(0, 'binmedi'), 0.4, { boy: 54, font: FONT.E, renk: GA });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1400, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: GA });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 150, y: 1380, s: 0.5 }, w: 5, renk: GM });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 150, y: 1380, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 930, y: 1390, s: 0.5 }, w: 5, renk: GM });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 930, y: 1390, s: 0.5 } });

  // ================= 1 · HÛD 11:42 · DAĞLAR GİBİ DALGALAR · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4);
  const tHd = w(2, 'hûd');
  Y('Hûd 11:42 (özet)', 2540, 280, tHd, 0.6, { boy: 40, renk: GA, italik: 1 });
  bulut(2300, 420, 1.1, tHd + 0.2);
  const tGm = w(2, 'gemi');
  gemi(2540, 860, 1.0, tGm - 0.2, -8);
  const tDg = w(2, 'dağlar');
  buyukDalga(2000, 3080, 1120, 420, tDg - 0.2, 0.9, 13);
  Y('dağlar gibi dalgalar', 2540, 1330, w(2, 'dalgaların'), 0.8, { boy: 56, kalin: 700, renk: GM });
  const tAk = w(2, 'akıp');
  C(OK(90), tAk, 0.4, { tr: { x: 2880, y: 620 }, renk: GA, w: 7 });
  Y('akıp gidiyordu', 2760, 560, tAk + 0.1, 0.6, { boy: 44, font: FONT.E, renk: GA });
  C(SIMSEK, tAk + 0.4, 0.3, { tr: { x: 2250, y: 460, s: 0.8 }, renk: '#f6d06a', w: 4 });
  B(SIMSEK, tAk + 0.5, 0.3, '#f6d06a', { tr: { x: 2250, y: 460, s: 0.8 }, op: 0.9 });

  // ================= 2 · "YAVRUM, BİZİMLE BİN" · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  deniz(4000, 5080, 1120, L(3) - 0.4, 0.8, 21);
  const tNh = w(3, "nûh");
  gemi(4330, 1040, 0.62, tNh - 0.1, -4);
  const tAy = w(3, 'ayrı');
  dag(4880, 1130, 360, 300, tAy - 0.1, 27, 0.8);
  Y('ayrı bir yerde', 4840, 760, tAy + 0.2, 0.6, { boy: 40, font: FONT.E, renk: GM });
  const tSs = w(3, 'seslendi');
  C('M -60 -40 C -20 -10 -20 10 -60 40 M -20 -70 C 40 -20 40 20 -20 70', tSs, 0.5, { tr: { x: 4620, y: 900 }, renk: GA, w: 5 });
  const tYv = w(3, 'yavrum');
  I(4540, 420, 280, tYv - 0.2, 0.8, { op: 0.45, z: -1 });
  Y('يَا بُنَيَّ ارْكَبْ مَعَنَا', 4540, 380, tYv, 1.0, { boy: 78, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('"Yavrum, bizimle bin!"', 4540, 500, w(3, 'bizimle'), 0.8, { boy: 54, kalin: 700, renk: GM });
  Y('inkâr edenlerle olma', 4540, 580, w(3, 'inkâr'), 0.7, { boy: 44, renk: GA });
  Y('Hûd 11:42 (özet)', 4540, 1330, w(3, 'bizimle') + 0.9, 0.5, { boy: 34, renk: GA, italik: 1 });

  // ================= 3 · "BİR DAĞA SIĞINACAĞIM" · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tOg = w(4, 'oğul');
  dag(6540, 1160, 900, 540, tOg - 0.3, 33, 1.2);
  deniz(6000, 7080, 1160, tOg + 0.4, 0.8, 35);
  const tSd = w(4, 'sudan');
  C(OK(60), tSd, 0.4, { tr: { x: 6250, y: 1080, r: -90 }, renk: '#cfe0e8', w: 6 });
  Y('su yükseliyor', 6260, 1330, tSd + 0.1, 0.5, { boy: 40, font: FONT.E, renk: GM });
  const tDa = w(4, 'dağa');
  Y('سَآوِي إِلَىٰ جَبَلٍ', 6540, 300, tDa - 0.4, 0.9, { boy: 70, font: FONT.AR, renk: GA, rtl: 1 });
  Y('"Bir dağa sığınacağım"', 6540, 400, tDa, 0.9, { boy: 52, kalin: 700, renk: GM });
  Y('beni sudan korur', 6540, 470, w(4, 'koruyacak'), 0.6, { boy: 42, font: FONT.E, renk: GA });
  Y('Hûd 11:43 (özet)', 6800, 1400, w(4, 'dağa'), 0.5, { boy: 34, renk: GA, italik: 1 });

  // ================= 4 · "BUGÜN KORUYAN YOK" · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4);
  yildizlar(41, 8010, 30, L(5) + 0.7, 1.0, 180, 520);
  const tBg2 = w(5, 'bugün');
  I(8540, 470, 320, tBg2 - 0.2, 0.8, { op: 0.45, z: -1 });
  Y('لَا عَاصِمَ الْيَوْمَ', 8540, 470, tBg2, 1.0, { boy: 90, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('"Bugün Allah\'ın emrinden', 8540, 640, w(5, "allah'ın"), 0.8, { boy: 50, kalin: 700, renk: GM });
  Y('koruyan yok..."', 8540, 720, w(5, 'koruyan') - 0.6, 0.6, { boy: 50, kalin: 700, renk: GM });
  const tMr = w(5, 'merhamet');
  lamba(8500, 980, 1.2, tMr - 0.3);
  Y('ancak O\'nun merhamet ettiği', 8540, 1180, tMr, 0.9, { boy: 46, renk: GA, kalin: 700 });
  Y('Hûd 11:43 (özet)', 8540, 1300, w(5, 'dedi'), 0.5, { boy: 34, renk: GA, italik: 1 });

  // ================= 5 · CEVAP: BİNMEDİ · ARALARINA DALGA GİRDİ · x≈10540 =================
  serit(9000, 11000, L(6) - 0.8, 1.4);
  const tCv = w(6, 'cevap');
  I(10540, 300, 240, tCv - 0.2, 0.8, { op: 0.5, z: -1 });
  Y('CEVAP: B', 10540, 300, tCv, 0.5, { boy: 74, renk: GA, kalin: 700, harf: 8 });
  Y('binmedi', 10540, 400, w(6, 'binmedi'), 0.4, { boy: 64, renk: GM, kalin: 700 });
  const tAr = w(6, 'aralarına');
  gemi(10230, 980, 0.5, tAr - 0.6, -6);
  dag(10860, 1100, 340, 260, tAr - 0.5, 47, 0.6);
  const tDl = w(6, 'dalga');
  buyukDalga(10280, 10800, 1130, 540, tDl - 0.1, 0.8, 49, 60);
  Y('araya bir dalga girdi', 10540, 520, tDl + 0.1, 0.8, { boy: 48, font: FONT.E, renk: GA });
  const tBo = w(6, 'boğulanlardan');
  deniz(10000, 11080, 1040, tBo - 0.4, 0.8, 51, '#173a50');
  Y('boğulanlardan oldu', 10540, 1330, tBo, 0.7, { boy: 52, kalin: 700, renk: GM });

  // ================= 6 · HÛD 11:46 · "O SENİN AİLENDEN DEĞİLDİR" · x≈12540 =================
  serit(11000, 13000, L(7) - 0.8, 1.4);
  yildizlar(61, 12010, 50, L(7) - 0.5, 1.2, 180, 1420);
  const tKa = w(7, 'kırk');
  Y('Hûd 11:46 (özet)', 12540, 300, tKa, 0.6, { boy: 40, renk: GA, italik: 1 });
  const tSn = w(7, 'senin');
  I(12540, 600, 320, tSn - 0.4, 0.8, { op: 0.45, z: -1 });
  Y('إِنَّهُ لَيْسَ مِنْ أَهْلِكَ', 12540, 620, tSn - 0.2, 1.1, { boy: 84, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  Y('O senin ailenden değildir,', 12540, 820, w(7, 'ailenden'), 0.9, { boy: 50, renk: GM, kalin: 700 });
  const tSl = w(7, 'salih');
  Y('çünkü salih olmayan', 12540, 920, tSl - 0.2, 0.7, { boy: 50, renk: GA, kalin: 700 });
  Y('bir iş yaptı.', 12540, 1000, w(7, 'iş'), 0.5, { boy: 50, renk: GA, kalin: 700 });
  lamba(12500, 1230, 1.0, w(7, 'yaptı'));

  // ================= 7 · KAPANIŞ: SOY DEĞİL, AMEL (krem) · x≈14540 =================
  serit(13000, 15100, L(8) - 0.8, 1.4, A);
  const tKr = w(8, 'kurtaran');
  C(TERAZI, tKr - 0.2, 0.7, { tr: { x: 14540, y: 470, s: 0.9 }, w: 6, renk: M });
  B(KEFE, tKr + 0.3, 0.5, '#c9a24a', { tr: { x: 14540, y: 470, s: 0.9 }, op: 0.9 });
  Y('soy', 14330, 560, w(8, 'soy'), 0.4, { boy: 44, renk: M, kalin: 700 });
  Y('iman ve amel', 14750, 560, w(8, 'amel'), 0.4, { boy: 44, renk: K, kalin: 700 });
  Y('Kurtaran soy değil, iman ve amel.', 14540, 720, tKr, 1.0, { boy: 52, renk: K, kalin: 700 });
  const tAb2 = w(8, 'abone');
  Y('EZELDEN EBEDE', 14540, 880, tAb2 - 0.2, 0.7, { boy: 54, renk: A, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1040, s: 0.85 }, w: 5, renk: M });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1040, s: 0.85 } });
    Y(etiket, x, 1145, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 14540 - 300, tAb2 - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 14540, w(8, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 14540 + 300, w(8, 'gönder') - 0.3, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 14540, 1300, w(8, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: K });
  C(dalgaCizgi(14100, 14980, 1400, 14, 71), w(8, 'cevap'), 0.8, { renk: A, w: 3, kalemsiz: true });

  // ---------- kamera (zamanlar yalnız sese bağlı) ----------
  const kamera = []; let son = null;
  const Kk = (t, x, y, z) => { kamera.push({ t, x, y, z }); son = { x, y, z }; };
  const ucus = (t0, x, y, z) => { Kk(t0, son.x, son.y, son.z); Kk(t0 + 1.25, x, y, z); };
  Kk(0, 540, 880, 1.03); Kk(L(1) - 0.2, 540, 900, 1.0); Kk(L(2) - 0.7, 540, 910, 1.0);
  for (let i = 2; i <= 8; i++) {
    const X = 540 + (i - 1) * 2000;
    ucus(L(i) - 0.7, X, 860, 1.0);
    Kk(i < 8 ? L(i + 1) - 0.7 : lines.at(-1).end + 4, X, 890, 1.03);
  }
  kamera.sort((p, q) => p.t - q.t);

  const sesler = [2, 3, 4, 5, 6, 7, 8].map((i) => ({ t: L(i) - 0.6, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(6, 'cevap') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: fırtına gecesi (soru, dalgalar, çağrı, dağ, ayet, cevap, ayet) → krem (kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38], FR = [24, 32, 48];
export const ARKA = [[0, FR], [1250, FR], [1850, GC], [5250, GC], [5850, FR], [7250, FR], [7850, GC], [13250, GC], [13850, KR]];
