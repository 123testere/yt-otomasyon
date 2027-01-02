// Ezelden Ebede · Short (dikey 1080x1920): "Sokrates hapisten kaçtı mı?" (Platon, Kriton 43a-54e; Fussilet 41:34)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; Allah için hiçbir simge yok, yalnız hat/yazı. Bu işte insan figürü de yok: hücre, kapı, kese, anahtar, yol, ev, terazi, sütunlar.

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
const kumul = (x0, x1, y, seed) => { const r = rastgele(seed); const f = [r() * 6, r() * 6]; let d = '', i = 0; for (let x = x0; x <= x1 + 1; x += 30) { const yy = y - 34 - 30 * Math.sin(x / 210 + f[0]) - 13 * Math.sin(x / 83 + f[1]); d += (i++ ? ' L ' : 'M ') + f1(x) + ' ' + f1(yy); } return d; };
const tepe = (x0, x1, y, h, seed) => kumul(x0, x1, y, seed) + ` L ${x1} ${y + h} L ${x0} ${y + h} Z`;
const tepeCizgi = (x0, x1, y, seed) => kumul(x0, x1, y, seed);
const cakil = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1.5 + r() * 3.5]); return p; };
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const KANDIL = 'M -86 -18 C -98 36 -52 56 0 56 C 54 56 92 26 150 0 C 160 -6 158 -22 146 -22 C 108 -22 88 -32 58 -36 C 16 -46 -56 -46 -86 -18 Z M -84 -22 C -158 -54 -168 36 -80 30 L -77 17 C -134 18 -128 -28 -81 -7 Z M -42 54 L -54 74 L 42 74 L 30 54 Z M -26 -41 C -26 -52 24 -52 24 -42 Z';
const ALEV = 'M 150 -14 C 130 -40 146 -66 160 -104 C 176 -68 190 -40 168 -14 C 162 -8 155 -8 150 -14 Z';
// hücre kapısı: çerçeve + aralanmış ahşap kanat (içeri ışık sızar)
const KAPI_C = 'M -150 -290 L 150 -290 L 150 290 L -150 290 Z';
const KAPI_K = 'M -150 -290 L -30 -250 L -30 330 L -150 290 Z';
const KAPI_S = 'M -120 -230 L -60 -215 M -120 -120 L -60 -108 M -120 0 L -60 8 M -120 120 L -60 128 M -120 230 L -60 240 ' + daire(-50, 30, 8);
// parmaklıklı pencere
const PENCERE = 'M -90 -80 L 90 -80 L 90 80 L -90 80 Z';
const PARMAK = 'M -45 -80 L -45 80 M 0 -80 L 0 80 M 45 -80 L 45 80 M -90 0 L 90 0';
const GUNES = 'M -150 0 A 150 150 0 0 1 150 0 Z';
const PARSOMEN = 'M -220 -70 C -240 -70 -240 -30 -220 -30 L -220 70 L 220 70 C 240 70 240 30 220 30 L 220 -70 Z';
const KESE = 'M -60 -60 C -100 -30 -120 60 -80 85 L 80 85 C 120 60 100 -30 60 -60 C 40 -72 -40 -72 -60 -60 Z M -48 -66 C -30 -95 30 -95 48 -66 M -70 -50 L 70 -50';
const ANAHTAR = daire(-90, 0, 42) + ' ' + daire(-90, 0, 18) + ' M -50 -9 L 122 -9 L 122 42 L 100 42 L 100 9 L 84 9 L 84 32 L 62 32 L 62 9 L -50 9 Z';
const EV = 'M -130 0 L 0 -110 L 130 0 L 130 130 L -130 130 Z M -30 130 L -30 50 L 30 50 L 30 130 M 60 30 L 100 30 L 100 70 L 60 70 Z';
const BALON = 'M -120 -60 C -120 -100 120 -100 120 -60 L 120 20 C 120 50 90 60 60 60 L -20 60 L -60 100 L -50 60 C -100 60 -120 40 -120 20 Z';
const TERAZI = 'M 0 -170 L 0 140 M -90 140 L 90 140 M -200 -130 L 200 -130 M -200 -130 L -250 -10 M -200 -130 L -150 -10 M 200 -130 L 150 -10 M 200 -130 L 250 -10 ' + daire(0, -175, 12);
const KEFE = 'M -265 -10 C -250 40 -150 40 -135 -10 Z M 135 -10 C 150 40 250 40 265 -10 Z';
const TAPINAK = (() => { let d = 'M -330 -120 L 0 -230 L 330 -120 Z M -350 -120 L 350 -120 L 350 -95 L -350 -95 Z M -370 210 L 370 210 L 370 240 L -370 240 Z '; for (let i = 0; i < 6; i++) { const x = -290 + i * 116; d += `M ${x - 24} -95 L ${x + 24} -95 L ${x + 20} 210 L ${x - 20} 210 Z `; } return d; })();
const KADEH = 'M -80 -70 L 80 -70 C 78 10 40 40 12 46 L 12 85 L 55 100 L -55 100 L -12 85 L -12 46 C -40 40 -78 10 -80 -70 Z';
const KADEH_I = 'M -80 -70 C -60 -52 60 -52 80 -70 C 60 -88 -60 -88 -80 -70 Z';
const TABLET = 'M -120 -150 C -120 -190 120 -190 120 -150 L 120 150 L -120 150 Z';
let TABLET_S = ''; for (let i = 0; i < 7; i++) { const y = -110 + i * 36; TABLET_S += `M -85 ${y} L ${i % 2 ? 60 : 85} ${y} `; }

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
  // taş hücre duvarı (kaya dokusu, taş sıraları)
  const duvar = (x, y, gw, gh, a, seed, renk = '#9a8f80', sure = 1.0) => {
    const r = rastgele(seed);
    const kn = []; const kenar = (ax, ay, bx, by) => { for (let i = 0; i < 12; i++) kn.push([ax + (bx - ax) * i / 12 + (r() - 0.5) * 9, ay + (by - ay) * i / 12 + (r() - 0.5) * 9]); }; const sx = x - gw / 2, sy = y - gh / 2, ex = x + gw / 2, ey = y + gh / 2; kenar(sx, sy, ex, sy); kenar(ex, sy, ex, ey); kenar(ex, ey, sx, ey); kenar(sx, ey, sx, sy); const D = yol(kn, true);
    B(D, a, sure * 0.7, renk, { op: 1, z: -0.6, doku: 'kaya' });
    C(D, a, sure * 0.6, { w: 4, renk: '#3a2e22' });
    let S = ''; for (let yy = y - gh / 2 + 70; yy < y + gh / 2 - 20; yy += 70) { S += `M ${x - gw / 2 + 20} ${yy} L ${x + gw / 2 - 20} ${yy} `; const k = ((yy / 70) | 0) % 2 ? 0 : 60; for (let xx = x - gw / 2 + 60 + k; xx < x + gw / 2 - 30; xx += 120) S += `M ${xx} ${yy} L ${xx} ${yy - 70} `; }
    C(S, a + sure * 0.4, sure * 0.6, { w: 2, renk: '#5a4c3e', kalemsiz: true, op: 0.7 });
    T(D, a + sure * 0.6, sure * 0.5, { aci: 35, ara: 14, op: 0.22, renk: '#2a1e14' });
  };
  const kapi = (x, y, s, a, isikla = true) => {
    const tr = { x, y, s };
    B(KAPI_C, a, 0.5, '#1c140d', { tr, op: 0.95, z: -0.4 });
    C(KAPI_C, a, 0.6, { tr, w: 6, renk: '#3a2614' });
    if (isikla) I(x + 50 * s, y, 260 * s, a + 0.5, 0.8, { op: 0.7, z: -0.3 });
    C(KAPI_K, a + 0.4, 0.5, { tr, w: 5, renk: '#3a2614' });
    B(KAPI_K, a + 0.6, 0.5, '#8a5a32', { tr, op: 0.95 });
    T(KAPI_K, a + 0.8, 0.4, { tr, aci: 90, ara: 12, op: 0.35, renk: '#3a2614' });
    C(KAPI_S, a + 0.8, 0.4, { tr, w: 3, renk: '#2a1a0c' });
  };
  const lamba = (x, y, s, a, renk = '#b8653a', cizgi = GA) => {
    const tr = { x, y, s };
    C(KANDIL, a, 0.4, { tr, w: 4, renk: cizgi });
    B(KANDIL, a + 0.2, 0.4, renk, { tr, op: 0.92 });
    B(ALEV, a + 0.35, 0.3, '#f6d06a', { tr, op: 0.95 });
    I(x + 160 * s, y - 55 * s, 110 * s, a + 0.35, 0.5, { op: 0.55, z: -1 });
  };
  const nesne = (d, x, y, s, a, renk, o = {}) => {
    const tr = { x, y, s, r: o.r ?? 0 };
    C(d, a, o.cs ?? 0.5, { tr, w: o.w ?? 4.5, renk: o.cizgi ?? M });
    if (renk) B(d, a + 0.25, 0.5, renk, { tr, op: o.op ?? 0.9, kural: o.kural });
    if (o.tara) T(d, a + 0.45, 0.4, { tr, aci: 40, ara: 10, op: 0.3, renk: o.cizgi ?? M });
  };

  // ================= 0 · SORU (krem; ilk karede hücre duvarı, aralık kapı, soru işareti) · x≈540 =================
  toprak(10, 1070, 1080, 0, 0.9, 7);
  duvar(540, 760, 980, 600, 0, 11, '#a99d8b', 0.9);
  kapi(540, 820, 0.85, 0.1);
  nesne(PENCERE, 850, 580, 0.8, 0.3, '#2a2a36', { cizgi: '#2a1a0c' });
  C(PARMAK, 0.5, 0.4, { tr: { x: 850, y: 580, s: 0.8 }, w: 7, renk: '#1a1a20' });
  C(SORU, 0.25, 0.8, { tr: { x: 230, y: 760, s: 0.8 }, w: 16, renk: GA });
  serit(60, 1000, 0.1, 1.0);
  const t0 = w(0, 'sokrates');
  Y('Sokrates idamını bekliyor', 540, 300, Math.min(t0, 0.4), 0.8, { boy: 56, kalin: 700, renk: M });
  Y('kaçmak için bir yol açıldı', 540, 380, w(0, 'kaçmak'), 0.8, { boy: 50, kalin: 700, renk: K });
  Y('A) kaçtı', 540, 1190, w(0, 'kaçtı'), 0.4, { boy: 52, font: FONT.E, renk: M });
  Y('B) kaldı', 540, 1270, w(0, 'kaldı'), 0.4, { boy: 52, font: FONT.E, renk: K });
  // satır 1: cevap birazdan · beğen · abone
  Y('Cevap birazdan…', 540, 1370, w(1, 'cevap'), 0.7, { boy: 44, font: FONT.E, renk: A });
  const tBg = w(1, 'beğen'), tAb = w(1, 'abone');
  C(BAS, tBg - 0.1, 0.45, { tr: { x: 150, y: 1340, s: 0.5 }, w: 5 });
  B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 150, y: 1340, s: 0.5 } });
  C(ZIL, tAb - 0.05, 0.45, { tr: { x: 930, y: 1350, s: 0.5 }, w: 5 });
  B(ZIL, tAb + 0.25, 0.5, '#d4a437', { tr: { x: 930, y: 1350, s: 0.5 } });

  // ================= 1 · ŞAFAK, KRİTON HÜCREYE GELİR (gece mavisi) · x≈2540 =================
  serit(1000, 3000, L(2) - 0.8, 1.4, GA);
  yildizlar(31, 2010, 40, L(2) - 0.5, 1.2, 200, 560);
  const tPl = w(2, "platon");
  nesne(PARSOMEN, 2540, 340, 1.0, tPl - 0.1, '#efe0bc', { cizgi: GA });
  Y('Platon · Kriton', 2540, 355, tPl + 0.1, 0.7, { boy: 50, kalin: 700, renk: M });
  const tSf = w(2, 'şafak');
  C(tepeCizgi(2010, 3070, 760, 21), tSf - 0.3, 0.6, { renk: GA, w: 4 });
  B(GUNES, tSf, 0.7, '#e8a85a', { tr: { x: 2540, y: 760 }, op: 0.9, z: -0.7 });
  I(2540, 740, 420, tSf, 0.9, { op: 0.6, z: -1 });
  Y('şafak vakti', 2540, 560, tSf + 0.1, 0.6, { boy: 50, font: FONT.E, renk: GA });
  const tHc = w(2, 'hücreye');
  duvar(2540, 1080, 900, 420, tHc - 0.8, 23, '#4e4a52', 0.8);
  kapi(2540, 1100, 0.6, tHc - 0.3);
  lamba(2240, 1120, 0.6, w(2, 'dostu'));
  Y('yaşıtı ve dostu Kriton', 2540, 1360, w(2, 'yaşıtı'), 0.8, { boy: 46, renk: GM, kalin: 700 });
  Y('Kriton 43a (özet)', 2540, 1430, w(2, 'gelir'), 0.5, { boy: 32, renk: GA, italik: 1 });

  // ================= 2 · PARA, ADAMLAR, TESELYA (krem) · x≈4540 =================
  serit(3000, 5000, L(3) - 0.8, 1.4);
  const tPr = w(3, 'para');
  nesne(KESE, 4340, 420, 1.2, tPr - 0.1, '#b08a4a', { tara: 1, cizgi: '#3a2614' });
  N([[4470, 500, 14], [4510, 480, 14], [4545, 505, 14], [4490, 530, 14], [4530, 535, 14]], tPr + 0.4, 0.5, { renk: '#d4a437' });
  Y('para hazır', 4760, 440, tPr + 0.1, 0.5, { boy: 52, font: FONT.E, renk: K });
  const tAd = w(3, 'kaçıracak');
  nesne(ANAHTAR, 4440, 740, 1.3, tAd - 0.1, '#c9a24a', { cizgi: '#3a2614', w: 7 });
  Y('kaçıracak adamlar hazır', 4540, 880, w(3, 'adamlar'), 0.8, { boy: 46, renk: M, kalin: 700 });
  const tTs = w(3, 'teselya');
  toprak(4020, 5060, 1170, tTs - 0.4, 0.8, 41, '#c9b07a');
  C('M 4120 1330 C 4300 1250 4600 1300 4720 1180 S 4900 1060 4960 1040', tTs, 0.8, { renk: K, w: 6, op: 0.9 });
  C(OK(40), tTs + 0.7, 0.3, { tr: { x: 4940, y: 1050, r: -25 }, renk: K, w: 6 });
  Y('Teselya', 4800, 1000, tTs + 0.2, 0.5, { boy: 50, kalin: 700, renk: K });
  Y('dostlar bekliyor', 4400, 1080, w(3, 'dostlar'), 0.6, { boy: 42, font: FONT.E, renk: M });

  // ================= 3 · KRİTON YALVARIR: ÇOCUKLAR, İNSANLAR (krem) · x≈6540 =================
  serit(5000, 7000, L(4) - 0.8, 1.4);
  const tYl = w(4, 'yalvarır');
  Y('Kriton yalvarır:', 6540, 300, tYl - 0.2, 0.6, { boy: 54, kalin: 700, renk: M });
  const tCc = w(4, 'çocuklarını');
  nesne(EV, 6540, 560, 1.4, tCc - 0.4, '#d9a56a', { tara: 1, cizgi: '#3a2614' });
  I(6540 + 80 * 1.4, 560 + 50 * 1.4, 90, tCc + 0.3, 0.5, { op: 0.6 });
  Y('çocuklarını', 6540, 830, tCc, 0.5, { boy: 56, kalin: 700, renk: K });
  Y('yüzüstü bırakırsın', 6540, 905, w(4, 'yüzüstü'), 0.7, { boy: 48, font: FONT.E, renk: M });
  const tIn = w(4, 'insanlar'), tSc = w(4, 'suçlar');
  [[6330, 1130, 0], [6750, 1130, 1]].forEach(([x, y, j]) => { const tr = { x, y, s: j ? -0.9 : 0.9 }; C(BALON, tIn + j * 0.3, 0.5, { tr, w: 4 }); B(BALON, tIn + 0.2 + j * 0.3, 0.4, j ? '#e8c77a' : '#d9c8a6', { tr, op: 0.9 }); });
  Y('!', 6330, 1150, tIn + 0.3, 0.3, { boy: 80, kalin: 700, renk: K });
  Y('!', 6750, 1150, tIn + 0.6, 0.3, { boy: 80, kalin: 700, renk: K });
  Y('dostlarını suçlar', 6540, 1330, tSc - 0.4, 0.7, { boy: 48, kalin: 700, renk: K });

  // ================= 4 · CEVAP: KALDI · HAKSIZLIĞA HAKSIZLIKLA KARŞILIK YOK (gece) · x≈8540 =================
  serit(7000, 9000, L(5) - 0.8, 1.4, GA);
  yildizlar(53, 8010, 50, L(5) - 0.5, 1.2);
  const tCv = w(5, 'cevap');
  I(8540, 330, 260, tCv - 0.2, 0.8, { op: 0.5, z: -1 });
  Y('CEVAP: B', 8540, 340, tCv, 0.5, { boy: 74, renk: GA, kalin: 700, harf: 8 });
  Y('kaldı', 8540, 440, w(5, 'kaldı'), 0.4, { boy: 64, renk: GM, kalin: 700 });
  const tHz = w(5, 'haksızlığa');
  C(TERAZI, tHz - 0.2, 0.8, { tr: { x: 8540, y: 760, s: 1.1 }, w: 6, renk: GA });
  B(KEFE, tHz + 0.4, 0.5, '#c9a24a', { tr: { x: 8540, y: 760, s: 1.1 }, op: 0.9 });
  C(KEFE, tHz + 0.3, 0.5, { tr: { x: 8540, y: 760, s: 1.1 }, w: 4, renk: GA });
  Y('Haksızlığa uğrasan bile', 8540, 1040, tHz, 0.8, { boy: 50, renk: GM, kalin: 700 });
  Y('haksızlıkla karşılık verme', 8540, 1130, w(5, 'haksızlıkla'), 0.9, { boy: 50, renk: GA, kalin: 700 });
  C('M 8300 1170 L 8780 1170', w(5, 'vermemelisin'), 0.4, { renk: K, w: 6 });
  Y('Platon, Kriton 49b-c (özet)', 8540, 1260, w(5, 'dedi'), 0.6, { boy: 34, renk: GA, italik: 1 });

  // ================= 5 · YETMİŞ YIL, ŞEHRİN YASALARI (krem) · x≈10540 =================
  serit(9000, 11000, L(6) - 0.8, 1.4);
  const tYt = w(6, 'yetmiş');
  Y('70 yıl', 10540, 360, tYt, 0.5, { boy: 130, kalin: 700, renk: K });
  const tSh = w(6, 'şehrin');
  nesne(TAPINAK, 10540, 700, 1.15, tSh - 0.3, '#e2d3b2', { tara: 1, cizgi: '#4a3c2e', cs: 0.9 });
  Y('Atina', 10540, 1020, tSh + 0.3, 0.4, { boy: 44, font: FONT.E, renk: A });
  const tYs = w(6, 'yasalarıyla');
  nesne(TABLET, 10540, 1200, 0.7, tYs - 0.1, '#bfb5a4', { cizgi: '#4a3c2e' });
  C(TABLET_S, tYs + 0.3, 0.4, { tr: { x: 10540, y: 1200, s: 0.7 }, w: 3, renk: '#4a3c2e', kalemsiz: true });
  Y('yasalarıyla', 10260, 1100, tYs + 0.1, 0.5, { boy: 42, kalin: 700, renk: M });
  const tKc = w(6, 'kaçamazdı');
  Y('işine gelmeyince kaçmak?', 10540, 1362, w(6, 'işine'), 0.8, { boy: 44, font: FONT.E, renk: K });
  C('M -70 -70 L 70 70 M 70 -70 L -70 70', tKc, 0.4, { tr: { x: 10800, y: 1200 }, renk: K, w: 9 });
  const tZh = w(6, 'zehri');
  nesne(KADEH, 10270, 1235, 0.75, tZh - 0.1, '#8a5a34', { tara: 1, cizgi: '#3a2614' });
  B(KADEH_I, tZh + 0.3, 0.4, '#3f5a3a', { tr: { x: 10270, y: 1235, s: 0.75 }, op: 0.95 });
  Y('zehri kendi eliyle içti', 10540, 1432, w(6, 'kendi'), 0.6, { boy: 44, kalin: 700, renk: K });
  Y('Kriton 52e (özet)', 10840, 1040, tKc + 0.2, 0.4, { boy: 32, renk: A, italik: 1 });

  // ================= 6 · FUSSİLET 41:34 (gece, hat) · x≈12540 =================
  serit(11000, 13000, L(7) - 0.8, 1.4, GA);
  yildizlar(61, 12010, 50, L(7) - 0.5, 1.2);
  const tFs = w(7, 'fussilet');
  Y('Fussilet 41:34 (özet)', 12540, 320, tFs, 0.6, { boy: 38, renk: GA, italik: 1 });
  const tAn = w(7, 'anlamı');
  I(12540, 620, 320, tAn - 0.2, 0.8, { op: 0.45, z: -1 });
  Y('ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ', 12540, 640, tAn, 1.2, { boy: 84, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
  const tKt = w(7, 'kötülüğü');
  Y('Kötülüğü', 12540, 860, tKt, 0.4, { boy: 60, renk: GM, kalin: 700 });
  Y('en güzel şekilde sav.', 12540, 950, w(7, 'en'), 0.8, { boy: 56, renk: GA, kalin: 700 });
  lamba(12500, 1200, 1.1, w(7, 'şekilde'));

  // ================= 7 · KAPANIŞ (krem) · x≈14540 =================
  serit(13000, 15100, L(8) - 0.8, 1.4);
  const tAb2 = w(8, 'abone');
  kapi(14540, 560, 0.6, tAb2 + 0.5);
  Y('EZELDEN EBEDE', 14540, 900, tAb2 - 0.2, 0.7, { boy: 54, renk: A, kalin: 700, harf: 8 });
  const ikon = (d, x, a, renk, etiket) => {
    C(d, a, 0.42, { tr: { x, y: 1060, s: 0.85 }, w: 5, renk: M });
    B(d, a + 0.22, 0.5, renk, { tr: { x, y: 1060, s: 0.85 } });
    Y(etiket, x, 1165, a + 0.42, 0.3, { boy: 32, renk: M, kalin: 700, harf: 3 });
  };
  ikon(ZIL, 14540 - 300, tAb2 - 0.05, '#d4a437', 'ABONE OL');
  ikon(BAS, 14540, w(8, 'beğen'), '#c0392b', 'BEĞEN');
  ikon(PAYLAS, 14540 + 300, w(8, 'gönder') - 0.3, '#2e7d6b', 'GÖNDER');
  Y('Belki onun da aradığı cevap budur.', 14540, 1320, w(8, 'belki'), 1.0, { boy: 40, font: FONT.E, renk: K });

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
  sesler.push({ t: w(5, 'cevap') - 0.15, type: 'nur', dur: 2.0 });
  const bolumler = [];
  return { ops, kamera, sesler, bolumler };
}

// arka plan: krem (soru) → gece mavisi (şafak, hücre) → krem (para, yalvarış) → gece (cevap) → krem (yasalar) → gece (ayet) → krem (kapanış)
const KR = [239, 228, 204], GC = [13, 22, 38];
export const ARKA = [[0, KR], [1250, KR], [1850, GC], [3250, GC], [3850, KR], [7250, KR], [7850, GC], [9250, GC], [9850, KR], [11250, KR], [11850, GC], [13250, GC], [13850, KR]];
