// Ezelden Ebede · "Balık Onu Neden Yuttu? Yûnus'un Yolculuğu" (uzun, 1920x1080). Yûnus 10:98, Enbiyâ 21:87-88, Saffât 37:139-148, Kalem 68:48-50.
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez. Yûnus hiçbir şekilde çizilmez (yüz, siluet, gölge, el dahil); yalnız şehir,
// sur, kapı, gemi, deniz, fırtına, balık, karanlık, sahil, kabak yaprakları, ışık ve yazı. Allah için yalnız hat/yazı.
// Yerleşim: her satır tuvalde kendi "sayfasında" (x ekseninde 1.500 px arayla; bölüm aralarında 2.400 px). Her sayfa
// satır başlarken suluboya bir zeminle açılır (boş kare olmasın), sonra söylenen nesneler o kelimede çizilir.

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

// ---------- çizim varlıkları (yerel koordinat, yaklaşık ±200) ----------
const SORU = 'M -80 -110 C -80 -200 90 -205 90 -110 C 90 -50 0 -45 0 20 L 0 60 ' + daire(0, 118, 14);
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const PAYLAS = 'M -60 50 C -60 -10 -10 -30 30 -30 L 30 -60 L 75 -10 L 30 40 L 30 10 C 0 10 -40 20 -60 50 Z';
const KITAP = 'M 0 -60 C -60 -82 -130 -76 -172 -54 L -172 72 C -130 52 -60 46 0 66 Z M 0 -60 C 60 -82 130 -76 172 -54 L 172 72 C 130 52 60 46 0 66 Z';
let KITAP_S = '';
for (let i = 0; i < 6; i++) { const y = -34 + i * 18; KITAP_S += `M -150 ${y + 6} C -110 ${y - 8} -60 ${y - 8} -22 ${y + 4} M 22 ${y + 4} C 60 ${y - 8} 110 ${y - 8} 150 ${y + 6} `; }
const AY = 'M 0 -44 A 44 44 0 1 0 0 44 A 34 34 0 1 1 0 -44 Z';
const KALP = 'M 0 60 C -90 0 -80 -70 -30 -70 C -10 -70 0 -55 0 -45 C 0 -55 10 -70 30 -70 C 80 -70 90 0 0 60 Z';
const GOZ = 'M -60 0 C -35 -34 35 -34 60 0 C 35 34 -35 34 -60 0 Z ' + daire(0, 0, 15);
const ONAY = 'M -60 0 L -20 40 L 70 -50';
const CARPI = 'M -50 -50 L 50 50 M 50 -50 L -50 50';
const OK = 'M -130 0 L 130 0 M 88 -36 L 130 0 L 88 36';
const ALEV = 'M 0 -170 C 50 -100 110 -60 90 10 C 80 60 40 90 0 90 C -40 90 -80 60 -90 10 C -110 -60 -40 -80 0 -170 Z';
const ALEV_I = 'M 0 -60 C 25 -20 45 0 38 35 C 32 60 -32 60 -38 35 C -45 0 -20 -30 0 -60 Z';
const KANDIL = 'M -86 -18 C -98 36 -52 56 0 56 C 54 56 92 26 150 0 C 160 -6 158 -22 146 -22 C 108 -22 88 -32 58 -36 C 16 -46 -56 -46 -86 -18 Z M -84 -22 C -158 -54 -168 36 -80 30 L -77 17 C -134 18 -128 -28 -81 -7 Z M -42 54 L -54 74 L 42 74 L 30 54 Z M -26 -41 C -26 -52 24 -52 24 -42 Z';
const KAPI = 'M -70 140 L -70 -40 C -70 -120 70 -120 70 -40 L 70 140 Z M 0 -100 L 0 140 ' + daire(-22, 30, 6) + ' ' + daire(22, 30, 6);
const KUM = 'M -80 -120 L 80 -120 M -80 120 L 80 120 M -70 -120 C -70 -40 -10 -20 -10 0 C -10 20 -70 40 -70 120 M 70 -120 C 70 -40 10 -20 10 0 C 10 20 70 40 70 120';
const AGAC = 'M -20 160 L -14 20 C -60 0 -80 -40 -40 -60 M 20 160 L 14 20 C 60 0 80 -40 40 -60 ' + yol(puruz(0, -90, 170, 110, 48, 0.3, rastgele(12)), true);
const SATIR = (n, en) => { let d = ''; for (let i = 0; i < n; i++) d += `M ${-en / 2} ${i * 34} C ${-en / 6} ${i * 34 - 6} ${en / 6} ${i * 34 + 6} ${en / 2 - (i % 3) * 30} ${i * 34} `; return d; };

// deniz: dalga sıraları (çizgi) + zemin (boya) + köpük (nokta)
const DALGA = (en, n, ara, gen = 16) => { const N = Math.max(2, Math.round(en / 120)); let d = ''; for (let j = 0; j < n; j++) { const y = j * ara, x0 = -N * 60 + j * 34, g = (N * 120 - j * 68) / N; d += `M ${f1(x0)} ${y}`; for (let k = 0; k < N; k++) { const x = x0 + k * g; d += ` C ${f1(x + g * 0.25)} ${y - gen} ${f1(x + g * 0.75)} ${y - gen} ${f1(x + g)} ${y}`; } d += ' '; } return d; };
const DENIZ_Z = (en, h) => { const N = Math.max(2, Math.round(en / 120)), y = N * 60; let d = `M ${-y} 0`; for (let k = 0; k < N; k++) { const x = -y + k * 120; d += ` C ${x + 30} -16 ${x + 90} -16 ${x + 120} 0`; } return d + ` C ${f1(y * 0.94)} ${f1(h * 0.62)} ${f1(y * 0.78)} ${h} ${f1(y * 0.5)} ${h} L ${f1(-y * 0.5)} ${h} C ${f1(-y * 0.78)} ${h} ${f1(-y * 0.94)} ${f1(h * 0.62)} ${-y} 0 Z`; };
// gemi: gövde, kalaslar, direk, yelken, halatlar
const GOVDE = 'M -300 -10 L 300 -10 C 285 40 255 78 220 90 L -220 90 C -255 78 -285 40 -300 -10 Z';
const KALAS = 'M -292 18 L 292 18 M -272 46 L 272 46 M -242 70 L 242 70 M -150 -10 L -150 90 M 0 -10 L 0 90 M 150 -10 L 150 90';
const DIREK = 'M 0 -10 L 0 -330 M -125 -262 L 125 -262';
const YELKEN = 'M -112 -256 C -82 -190 -82 -112 -112 -52 L 112 -52 C 82 -112 82 -190 112 -256 Z';
const HALAT = 'M 0 -330 L -296 -10 M 0 -330 L 296 -10 M 0 -300 C 30 -282 60 -284 92 -300';
const DELIK = 'M -46 22 L 46 22 L 46 44 L -46 44 Z';
const TAHTA = 'M -60 -14 L 60 -14 L 60 14 L -60 14 Z M -48 -6 L -40 6 M 40 -6 L 48 6';
// balık, sepet, kaya, serçe, keser
const BALIK = 'M -110 0 C -60 -52 40 -52 82 0 C 40 52 -60 52 -110 0 Z M 82 0 L 132 -42 L 120 0 L 132 42 Z';
const BALIK_I = daire(-70, -8, 7) + ' M -45 -26 C -36 -8 -36 8 -45 26 M -10 -30 C 10 -10 30 -10 50 -24';
const SEPET = 'M -130 -40 L 130 -40 L 100 90 L -100 90 Z';
const SEPET_O = 'M -124 -10 L 124 -10 M -116 22 L 116 22 M -108 56 L 108 56 M -80 -40 L -70 90 M -30 -40 L -26 90 M 20 -40 L 22 90 M 70 -40 L 66 90 M -130 -40 C -120 -110 120 -110 130 -40';
const KAYA = yol(puruz(0, 0, 250, 165, 52, 0.2, rastgele(21)), true);
const KAYA_C = 'M -130 -70 L -70 -20 L -90 50 M 60 -100 L 90 -30 L 150 0 M -20 60 L 30 110';
const SERCE = 'M -62 0 C -44 -40 28 -42 50 -12 L 84 -18 L 58 2 C 40 32 -30 40 -62 0 Z M -62 0 L -118 -22 L -106 12 Z';
const SERCE_I = daire(30, -14, 5) + ' M -24 -8 C -4 -32 26 -28 38 -6 M -10 34 L -16 58 M 10 34 L 16 58';
const KESER = 'M -9 -120 L 9 -120 L 9 110 L -9 110 Z M -9 -118 C -64 -128 -98 -106 -106 -74 L -9 -92';
const DAMLA = 'M 0 -30 C 16 -6 22 10 0 26 C -22 10 -16 -6 0 -30 Z';
// kara: kıyı, köy, evler, duvar, hazine
const EV = 'M -90 80 L -90 -20 L 0 -92 L 90 -20 L 90 80 Z M -26 80 L -26 18 L 26 18 L 26 80 M 44 -10 L 70 -10 L 70 14 L 44 14 Z';
const TASDUVAR = (() => { let d = ''; const h = 50; for (let r = 0; r < 6; r++) { const y = -150 + r * h, kay = (r % 2) * 45; for (let x = -270 + kay; x < 250; x += 90) { const x2 = Math.min(270, x + 86); d += `M ${Math.max(-270, x)} ${y} L ${x2} ${y} L ${x2} ${y + h - 4} L ${Math.max(-270, x)} ${y + h - 4} Z `; } } return d; })();
const DUVAR_Z = 'M -274 -154 L 274 -154 L 274 150 L -274 150 Z';
const SANDIK = 'M -120 -30 L 120 -30 L 120 80 L -120 80 Z M -120 -30 C -120 -92 120 -92 120 -30 M -20 0 L 20 0 L 20 34 L -20 34 Z M -120 20 L 120 20';
const TAC = 'M -100 40 L -100 -30 L -50 10 L 0 -56 L 50 10 L 100 -30 L 100 40 Z';
const TOP = daire(0, 0, 40) + ' M -40 0 C -20 -18 20 -18 40 0';
const CIMEN = (en, n, r) => { let d = ''; for (let k = 0; k < n; k++) { const x = -en / 2 + (en * k) / n + (r() - 0.5) * 12, h = 26 + r() * 34; d += `M ${f1(x)} 0 C ${f1(x + 4)} ${f1(-h * 0.5)} ${f1(x + 10)} ${f1(-h * 0.8)} ${f1(x + 16)} ${f1(-h)} `; } return d; };
const FIDAN = 'M 0 60 C 2 20 -2 -10 0 -40 M 0 -10 C -30 -20 -44 -44 -30 -60 C -14 -50 -4 -30 0 -10 M 0 -26 C 28 -36 44 -58 32 -74 C 14 -66 4 -46 0 -26';
const EKMEK = 'M -110 30 C -110 -42 110 -42 110 30 Z M -60 -8 L -40 -28 M -10 -10 L 10 -30 M 40 -8 L 60 -28';
const IKIDENIZ = 'M -520 -210 C -320 -230 -160 -120 -36 -14 C 40 -120 200 -230 520 -210 L 520 -60 C 280 -40 130 20 40 64 L -40 64 C -130 20 -280 -40 -520 -60 Z';
const KIYI = 'M -560 120 C -400 90 -260 150 -100 120 C 60 90 200 150 380 116 C 470 100 520 110 560 120';
const PERDE = 'M -300 -300 C -280 -100 -310 100 -260 300 L -40 300 C -80 100 -60 -100 -40 -300 Z M 300 -300 C 280 -100 310 100 260 300 L 40 300 C 80 100 60 -100 40 -300 Z';
const PERDE_C = 'M -330 -300 L 330 -300 M -220 -290 C -210 -100 -230 100 -200 290 M -130 -290 C -120 -100 -140 100 -110 290 M 220 -290 C 210 -100 230 100 200 290 M 130 -290 C 120 -100 140 100 110 290';
const KESIK = (x0, y0, x1, y1, n) => { let d = ''; for (let k = 0; k < n; k++) { const a = k / n, b = (k + 0.55) / n; d += `M ${f1(x0 + (x1 - x0) * a)} ${f1(y0 + (y1 - y0) * a + Math.sin(a * 6) * 14)} L ${f1(x0 + (x1 - x0) * b)} ${f1(y0 + (y1 - y0) * b + Math.sin(b * 6) * 14)} `; } return d; };
const BIR_UC = (x) => `M ${x - 70} -60 L ${x + 70} -60 L ${x + 70} 60 L ${x - 70} 60 Z`;

// şehir: sur, kule, put; gök: bulut, şimşek, güneş; kur'a çubukları; sahil: kum, kabak yaprağı; terazi
const SUR = (() => { let d = 'M -420 140 L -420 -20'; for (let x = -420; x < 420; x += 60) d += ` L ${x} -60 L ${x + 30} -60 L ${x + 30} -20 L ${x + 60} -20`; return d + ' L 420 140 Z'; })();
const SUR_T = (() => { let d = ''; for (let r = 0; r < 4; r++) { const y = 10 + r * 34, kay = (r % 2) * 40; for (let x = -400 + kay; x < 400; x += 80) d += `M ${x} ${y} L ${x} ${y + 30} `; d += `M -420 ${y} L 420 ${y} `; } return d; })();
const KULE = 'M -60 160 L -60 -120 L -75 -120 L -75 -160 L -45 -160 L -45 -140 L -15 -140 L -15 -160 L 15 -160 L 15 -140 L 45 -140 L 45 -160 L 75 -160 L 75 -120 L 60 -120 L 60 160 Z M -14 -60 L 14 -60 L 14 -20 L -14 -20 Z';
const PUT = 'M -40 120 L -40 -20 C -40 -80 40 -80 40 -20 L 40 120 Z M -64 120 L 64 120 L 64 150 L -64 150 Z M -20 -30 L 20 -30 M -20 10 L 20 10';
const BULUT = 'M -200 40 C -262 40 -262 -40 -190 -40 C -180 -112 -60 -122 -30 -60 C 0 -122 120 -112 130 -40 C 222 -52 232 40 170 40 Z';
const SIMSEK = 'M 20 -140 L -40 0 L 10 0 L -30 140 L 60 -30 L 10 -30 L 50 -140 Z';
const KURA = 'M -70 -90 L -70 110 M 0 -90 L 0 110 M 70 -90 L 70 110 ' + daire(-70, -104, 14) + ' ' + daire(0, -104, 14) + ' ' + daire(70, -104, 14);
const GUNES = (() => { let d = daire(0, 0, 70); for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; d += ` M ${f1(Math.cos(a) * 92)} ${f1(Math.sin(a) * 92)} L ${f1(Math.cos(a) * 130)} ${f1(Math.sin(a) * 130)}`; } return d; })();
const KUM_Z = 'M -720 0 C -420 -60 -200 -20 0 -40 C 200 -60 450 -10 720 -30 C 700 90 600 170 420 176 L -420 176 C -600 170 -700 100 -720 0 Z';
const YAPRAK = 'M 0 0 C -70 -10 -120 -80 -80 -150 C -50 -120 -30 -150 0 -180 C 30 -150 50 -120 80 -150 C 120 -80 70 -10 0 0 Z';
const YAPRAK_D = 'M 0 0 L 0 -160 M 0 -60 L -50 -100 M 0 -60 L 50 -100 M 0 -110 L -36 -140 M 0 -110 L 36 -140';
const SAP = 'M -300 120 C -200 60 -100 100 0 40 C 100 -20 200 30 300 -10';
const TERAZI = 'M 0 -150 L 0 150 M -160 -110 L 160 -110 M -160 -110 L -220 10 M -160 -110 L -100 10 M -230 10 C -230 50 -90 50 -90 10 Z M 160 -110 L 100 10 M 160 -110 L 220 10 M 90 10 C 90 50 230 50 230 10 Z M -60 150 L 60 150';
const SES = 'M -160 0 C -140 -40 -120 40 -100 0 C -80 -40 -60 40 -40 0 C -20 -40 0 40 20 0 C 40 -40 60 40 80 0 C 100 -40 120 40 140 0';
const DIS = 'M -40 -40 L 40 -40 L 30 30 L 10 50 L 0 20 L -10 50 L -30 30 Z';
const MEZAR = 'M -90 140 L -90 -40 C -90 -130 90 -130 90 -40 L 90 140 Z';
const SAAT = daire(0, 0, 110) + ' M 0 0 L 0 -74 M 0 0 L 52 30';
const OK_GERI = 'M 130 0 C 60 -110 -80 -110 -130 0 M -130 0 L -150 -50 M -130 0 L -80 -16';
const PARCA = (n) => { let d = ''; for (let k = 0; k < n; k++) d += `M ${-60 + k * 60 - 22} -22 L ${-60 + k * 60 + 22} -22 L ${-60 + k * 60 + 22} 22 L ${-60 + k * 60 - 22} 22 Z `; return d; };
const BUYUK_BALIK = 'M -380 0 C -260 -170 120 -190 300 -40 L 420 -150 L 390 0 L 420 150 L 300 40 C 120 190 -260 170 -380 0 Z';
const BUYUK_BALIK_I = daire(-250, -50, 16) + ' M -380 0 C -330 20 -300 30 -260 34 M -160 -110 C -120 -40 -120 40 -160 110 M -40 60 C 20 100 100 90 160 60';

// ---------- sayfa konumları (ARKA ile ortak) ----------
const BOL = [[0, 'SORU'], [5, 'TERK EDİLEN ŞEHİR'], [15, 'DOLU GEMİ'], [23, 'BALIĞIN KARNI'], [34, 'BİR CÜMLE'], [45, 'ÇIPLAK SAHİL'], [53, 'GERİ DÖNEN AZAP'], [62, 'CEZA MI, TERBİYE Mİ?'], [71, 'BALIK SAHİBİ GİBİ OLMA']];
const GECE_BOL = new Set([3, 4]);
const SATIR_SAYISI = 80;
function sayfaX(n) { const sx = []; let x = 960; for (let i = 0; i < n; i++) { if (i > 0) x += BOL.some(([s]) => s === i) ? 2400 : 1500; if (i === n - 1) x += 900; sx.push(x); } return sx; }

export function sahneKur(words, lines) {
  const w = (li, on) => {
    const k = on.toLocaleLowerCase('tr');
    const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k));
    if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; }
    return x.s;
  };
  const ls = (i) => lines[i].start, le = (i) => lines[i].end;
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.5, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });

  const bolumNo = (i) => { let b = 0; BOL.forEach(([s], j) => { if (i >= s) b = j; }); return b; };
  const n = lines.length;
  if (n !== SATIR_SAYISI) console.log(`UYARI satır sayısı ${n}, ARKA ${SATIR_SAYISI} satıra göre`);
  const SX = sayfaX(n);
  const SY = 540;
  const gece = (i) => GECE_BOL.has(bolumNo(i));
  const ink = (i) => (gece(i) ? GM : M), altin = (i) => (gece(i) ? GA : A), vurgu = (i) => (gece(i) ? GA : K);

  // ---------- yardımcılar: sayfa içi göreli konum (dx, dy) ----------
  const ic = (i, kel, d, dx, dy, s, dolgu, o = {}) => {
    const t = (kel === null ? ls(i) : w(i, kel)) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    C(d, t, o.cs ?? 0.6, { tr, w: o.w ?? 4.5, renk: o.renk ?? ink(i), kalemsiz: o.kalemsiz });
    if (dolgu) B(o.fd ?? d, t + 0.3, 0.6, dolgu, { tr, op: o.op ?? 0.88, kural: o.kural, doku: o.doku, z: o.z });
    if (o.tara) T(o.fd ?? d, t + 0.55, 0.4, { tr, renk: gece(i) ? '#05080f' : M, op: 0.4, kalemsiz: true });
    return t;
  };
  const yz = (i, kel, metin, dx, dy, boy, o = {}) => {
    const t = (kel === null ? ls(i) : w(i, kel)) + (o.ofs ?? 0);
    const s = o.s ?? Math.min(1.5, Math.max(0.4, metin.length * 0.035 + 0.2));
    Y(metin, SX[i] + dx, SY + dy, t, s, { boy, renk: o.renk ?? ink(i), font: o.font ?? FONT.S, kalin: o.kalin, italik: o.italik, harf: o.harf, rtl: o.rtl, parla: o.parla });
    return t;
  };
  const ar = (i, kel, metin, dx, dy, boy, o = {}) => yz(i, kel, metin, dx, dy, boy, { font: FONT.AR, rtl: 1, renk: altin(i), parla: 1, s: 0.8, ...o });
  const kay = (i, kel, metin, dx, dy, o = {}) => yz(i, kel, metin, dx, dy, 32, { italik: 1, renk: altin(i), ...o });
  const cizik = (i, kel, dx, dy, en, o = {}) => { const t = w(i, kel) + (o.ofs ?? 0.5); C(`M ${-en / 2} 0 C ${-en / 6} -8 ${en / 6} 6 ${en / 2} -4`, t, 0.3, { tr: { x: SX[i] + dx, y: SY + dy }, renk: o.renk ?? altin(i), w: 6 }); };
  const isik = (i, kel, dx, dy, r, o = {}) => I(SX[i] + dx, SY + dy, r, w(i, kel) + (o.ofs ?? 0), 1.2, { op: o.op ?? 0.6, renk: o.renk ?? 'altin', z: -0.5 });

  // ---------- birleşik çizimler ----------
  const deniz = (i, kel, dx, dy, en, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s: o.s ?? 1 };
    B(DENIZ_Z(en, o.h ?? 170), t, 0.7, gece(i) ? '#1f4a6e' : '#6fa3bf', { tr, op: 0.72, z: -1 });
    C(DALGA(en, o.sira ?? 4, 40), t + 0.1, o.cs ?? 0.9, { tr, w: 3.5, renk: gece(i) ? '#9fc2dc' : '#2f6f96' });
    const r = rastgele(500 + i), kop = [];
    for (let k = 0; k < 22; k++) kop.push([tr.x + (r() - 0.5) * en * 0.78 * tr.s, tr.y + (Math.floor(r() * (o.sira ?? 4)) * 40 - 12) * tr.s, 3 + r() * 4]);
    N(kop, t + 0.6, 0.6, { renk: '#f7f3e8' });
    return t;
  };
  const gemi = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    C(GOVDE, t, 0.6, { tr, w: 5, renk: ink(i) });
    B(GOVDE, t + 0.3, 0.6, o.renk ?? '#8a5a32', { tr, op: 0.9 });
    C(KALAS, t + 0.5, 0.5, { tr, w: 2.5, renk: gece(i) ? '#e8d6b0' : '#4a2e18', kalemsiz: true });
    T(GOVDE, t + 0.7, 0.4, { tr, renk: gece(i) ? '#05080f' : M, op: 0.35, kalemsiz: true });
    if (!o.yelkensiz) {
      C(DIREK, t + 0.6, 0.4, { tr, w: 5, renk: ink(i) });
      C(YELKEN, t + 0.9, 0.5, { tr, w: 4, renk: ink(i) });
      B(YELKEN, t + 1.1, 0.5, gece(i) ? '#c9bfa6' : '#f4ead2', { tr, op: 0.9 });
      C(HALAT, t + 1.2, 0.5, { tr, w: 2, renk: gece(i) ? '#d8c79e' : '#6b4a2a', kalemsiz: true });
    }
    return t;
  };
  const kaya = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(KAYA, t, 0.7, { tr, w: 5, renk: ink(i) });
    B(KAYA, t + 0.3, 0.7, gece(i) ? '#5a6272' : '#9a8f80', { tr, op: 0.92, doku: 'kaya' });
    C(KAYA_C, t + 0.7, 0.4, { tr, w: 3, renk: gece(i) ? '#1a1f2a' : '#4a4036', kalemsiz: true });
    T(KAYA, t + 0.8, 0.4, { tr, renk: gece(i) ? '#05080f' : M, op: 0.3, kalemsiz: true });
    return t;
  };
  const balik = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    C(BALIK, t, 0.5, { tr, w: 4, renk: ink(i) });
    B(BALIK, t + 0.25, 0.5, o.renk ?? '#8fb3b8', { tr, op: 0.9 });
    C(BALIK_I, t + 0.45, 0.35, { tr, w: 2.5, renk: ink(i), kalemsiz: true });
    return t;
  };
  const sepet = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(SEPET, t, 0.5, { tr, w: 4.5, renk: ink(i) });
    B(SEPET, t + 0.25, 0.5, '#b98a4a', { tr, op: 0.9 });
    C(SEPET_O, t + 0.4, 0.5, { tr, w: 2.5, renk: '#5a3a18', kalemsiz: true });
    return t;
  };
  const serce = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    C(SERCE, t, 0.5, { tr, w: 4, renk: ink(i) });
    B(SERCE, t + 0.25, 0.5, '#a0784a', { tr, op: 0.92 });
    C(SERCE_I, t + 0.45, 0.35, { tr, w: 2.5, renk: ink(i), kalemsiz: true });
    return t;
  };
  const duvar = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    B(DUVAR_Z, t + 0.2, 0.7, gece(i) ? '#6a6458' : '#b8a488', { tr, op: 0.9, doku: 'kaya' });
    C(TASDUVAR, t, 1.0, { tr, w: 3, renk: ink(i) });
    T(DUVAR_Z, t + 0.8, 0.4, { tr, renk: gece(i) ? '#05080f' : M, op: 0.25, kalemsiz: true });
    return t;
  };
  const ev = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(EV, t, 0.5, { tr, w: 4, renk: ink(i) });
    B(EV, t + 0.25, 0.5, o.renk ?? (gece(i) ? '#7a6a52' : '#d8b98a'), { tr, op: 0.9 });
    return t;
  };
  const sandik = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(SANDIK, t, 0.6, { tr, w: 4.5, renk: ink(i) });
    B(SANDIK, t + 0.3, 0.6, '#7a4a22', { tr, op: 0.9 });
    const r = rastgele(900 + i), alt = [];
    for (let k = 0; k < 16; k++) alt.push([tr.x + (r() - 0.5) * 200 * s, tr.y - 40 * s - r() * 30 * s, 6 + r() * 5]);
    N(alt, t + 0.6, 0.6, { renk: '#e8b84a', parla: 1 });
    I(tr.x, tr.y - 30 * s, 220 * s, t + 0.6, 1.0, { op: 0.6, z: -0.5 });
    return t;
  };
  const ayet = (i, kel, arapca, meal, kaynak, dx, dy, o = {}) => {
    ar(i, kel, arapca, dx, dy, o.boy ?? 66, { ofs: o.ofs ?? 0 });
    meal.forEach((m, j) => yz(i, kel, m, dx, dy + 80 + j * 52, o.mboy ?? 42, { ofs: (o.ofs ?? 0) + 0.6 + j * 0.5 }));
    kay(i, kel, kaynak, dx, dy + 90 + meal.length * 52, { ofs: (o.ofs ?? 0) + 0.8 + meal.length * 0.5 });
  };

  // ---------- bu kıssaya özel birleşik çizimler ----------
  const sehir = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(SUR, t, 0.8, { tr, w: 4.5, renk: ink(i) });
    B(SUR, t + 0.35, 0.7, gece(i) ? '#5c5a58' : '#c9a878', { tr, op: 0.9, doku: 'kaya' });
    C(SUR_T, t + 0.6, 0.5, { tr, w: 2, renk: gece(i) ? '#2a2620' : '#6b4a2a', kalemsiz: true });
    for (const kx of [-330, 330]) { const tk = { x: tr.x + kx * s, y: tr.y - 20 * s, s }; C(KULE, t + 0.5, 0.5, { tr: tk, w: 4, renk: ink(i) }); B(KULE, t + 0.8, 0.5, gece(i) ? '#4a4844' : '#b8956a', { tr: tk, op: 0.9, doku: 'kaya' }); }
    if (!o.kapisiz) { const tk = { x: tr.x, y: tr.y + 20 * s, s: s * 0.8 }; C(KAPI, t + 0.7, 0.5, { tr: tk, w: 4, renk: ink(i) }); B(KAPI, t + 0.95, 0.4, '#6b3e1e', { tr: tk, op: 0.9 }); }
    T(SUR, t + 0.9, 0.4, { tr, renk: gece(i) ? '#05080f' : M, op: 0.25, kalemsiz: true });
    return t;
  };
  const bulut = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s };
    C(BULUT, t, 0.6, { tr, w: 4, renk: ink(i) });
    B(BULUT, t + 0.3, 0.6, o.renk ?? '#55606e', { tr, op: 0.85 });
    T(BULUT, t + 0.6, 0.4, { tr, renk: '#05080f', op: 0.3, kalemsiz: true });
    return t;
  };
  const simsek = (i, kel, dx, dy, s, o = {}) => { const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s }; C(SIMSEK, t, 0.3, { tr, w: 4, renk: ink(i) }); B(SIMSEK, t + 0.15, 0.3, '#f2d36b', { tr, op: 0.95 }); I(tr.x, tr.y, 260 * s, t + 0.2, 0.6, { op: 0.6, z: -0.5 }); return t; };
  const buyukBalik = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s, r: o.r ?? 0 };
    C(BUYUK_BALIK, t, 1.0, { tr, w: 5, renk: ink(i) });
    B(BUYUK_BALIK, t + 0.4, 0.8, o.renk ?? (gece(i) ? '#2f4f66' : '#5f7f8f'), { tr, op: 0.92 });
    C(BUYUK_BALIK_I, t + 0.8, 0.5, { tr, w: 3, renk: ink(i), kalemsiz: true });
    T(BUYUK_BALIK, t + 1.0, 0.5, { tr, renk: '#05080f', op: 0.35, kalemsiz: true });
    return t;
  };
  const kum = (i, kel, dx, dy, o = {}) => { const t = (kel === null ? ls(i) : w(i, kel)) + (o.ofs ?? 0), tr = { x: SX[i] + dx, y: SY + dy, s: o.s ?? 1 }; B(KUM_Z, t, 0.7, '#e3c48c', { tr, op: 0.85, z: -1 }); C('M -720 0 C -420 -60 -200 -20 0 -40 C 200 -60 450 -10 720 -30', t + 0.1, 0.7, { tr, w: 3.5, renk: '#8a6a3a' }); return t; };
  const kabak = (i, kel, dx, dy, s, o = {}) => {
    const t = w(i, kel) + (o.ofs ?? 0);
    C(SAP, t, 0.6, { tr: { x: SX[i] + dx, y: SY + dy, s }, w: 5, renk: '#3f6a2a' });
    [[-220, 80, -20], [-60, 40, 10], [110, -10, -15], [250, 20, 25], [30, 70, 40]].forEach(([x, y, r], k) => {
      const tr = { x: SX[i] + dx + x * s, y: SY + dy + y * s, s: s * (0.9 + (k % 2) * 0.2), r };
      C(YAPRAK, t + 0.3 + k * 0.2, 0.4, { tr, w: 3.5, renk: '#2f5a22' });
      B(YAPRAK, t + 0.45 + k * 0.2, 0.4, '#6f9a45', { tr, op: 0.9 });
      C(YAPRAK_D, t + 0.6 + k * 0.2, 0.3, { tr, w: 2, renk: '#2f5a22', kalemsiz: true });
    });
    return t;
  };
  const karanlik = (i, kel, dx, dy, en, boy, renk, o = {}) => { const t = (kel === null ? ls(i) : w(i, kel)) + (o.ofs ?? 0); B(`M ${-en / 2} ${-boy / 2} L ${en / 2} ${-boy / 2} L ${en / 2} ${boy / 2} L ${-en / 2} ${boy / 2} Z`, t, 0.7, renk, { tr: { x: SX[i] + dx, y: SY + dy }, op: o.op ?? 0.9, z: o.z ?? -1 }); return t; };
  const kalabalik = (i, kel, dx, dy, rx, ry, adet, o = {}) => { const r = rastgele(700 + i), pts = []; for (let k = 0; k < adet; k++) { const a = r() * Math.PI * 2, R = Math.sqrt(r()); pts.push([SX[i] + dx + Math.cos(a) * rx * R, SY + dy + Math.sin(a) * ry * R, 5 + r() * 3]); } N(pts, w(i, kel) + (o.ofs ?? 0), o.s ?? 1.4, { renk: o.renk ?? '#6b4a2a', parla: o.parla }); };

  // her sayfa: satır başlarken (kamera gelirken) suluboya zemin → hiçbir an boş kare kalmaz
  const SOLDA = new Set([24, 34, 57, 78, 79]); // kapak kareleri ve bitiş ekranı: sağ yarı sade
  for (let i = 0; i < n; i++) {
    const r = rastgele(100 + i), sol = SOLDA.has(i);
    const cx = SX[i] + (sol ? -470 : 0), rx = sol ? 430 : 820;
    const renk = gece(i) ? '#2c3d5e' : ['#e2c79a', '#dcc3a0', '#e6cf9f', '#d9c0a4'][i % 4];
    B(yol(puruz(cx, SY - 20, rx, 400, 64, 0.12, r), true), Math.max(0, ls(i) - 0.45), 0.9, renk, { op: gece(i) ? 0.75 : 0.62, z: -3 });
  }

  // ================= 0 · SORU =================
  {
    const i = 0;
    sehir(i, 'yûnus', -520, 40, 0.7);
    yz(i, 'şehrini', 'terk edilen şehir', -520, -250, 46, { font: FONT.E });
    ic(i, 'terk', OK, -520, 230, 0.9, null, { renk: K, w: 7 });
    yz(i, 'azabı', 'azabı geri dönen tek kavim', 400, -300, 46, { kalin: 700, renk: K });
    ic(i, 'geri', OK_GERI, 400, -170, 0.9, null, { renk: A, w: 7 });
    buyukBalik(i, 'balığın', 400, 20, 0.6);
    deniz(i, 'balığın', 400, 140, 760, { sira: 2, ofs: 0.3 });
    yz(i, 'ceza', 'A) Bir ceza mı?', -420, 300, 54, { font: FONT.E, renk: M });
    yz(i, 'terbiye', 'B) Bir terbiye mi?', 420, 300, 54, { font: FONT.E, renk: K });
  }
  {
    const i = 1;
    yz(i, 'cevabı', 'Cevap: videonun ikinci yarısında', 0, -300, 58, { font: FONT.E, renk: K });
    cizik(i, 'cevabı', 0, -270, 720, { ofs: 1.0 });
    ic(i, 'beğen', BAS, -300, -20, 1.5, '#c0392b');
    yz(i, 'beğen', 'BEĞEN', -300, 160, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    ic(i, 'abone', ZIL, 300, -20, 1.5, '#d4a437');
    yz(i, 'abone', 'ABONE OL', 300, 160, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    yz(i, 'karanlık', '3 karanlık · 1 cümle', 0, 290, 60, { kalin: 700, renk: A });
  }
  {
    const i = 2;
    ic(i, 'kur', KITAP, -380, 0, 1.2, '#2e6b4f');
    C(KITAP_S, w(i, 'kur') + 0.7, 0.4, { tr: { x: SX[i] - 380, y: SY, s: 1.2 }, w: 2.2, renk: GA });
    yz(i, 'dört', '4 kez', -380, -230, 60, { kalin: 700, renk: K });
    kay(i, 'dört', 'Nisâ 163 · En‘âm 86 · Yûnus 98 · Saffât 139', -380, 210, { ofs: 0.5 });
    yz(i, 'onuncu', '10. sure', 360, -150, 52, { font: FONT.E });
    yz(i, 'suresi', 'YÛNUS SURESİ', 360, -40, 66, { kalin: 700, harf: 6, renk: K });
    ar(i, 'taşır', 'سُورَةُ يُونُسَ', 360, 80, 70);
  }
  {
    const i = 3;
    yz(i, 'lakap', 'iki lakap', 0, -310, 56, { kalin: 700 });
    ar(i, 'zünnûn', 'ذُو النُّونِ', -400, -160, 76);
    yz(i, 'zünnûn', 'Zünnûn', -400, -60, 54, { kalin: 700, renk: K, ofs: 0.4 });
    balik(i, 'balık', -400, 120, 1.0);
    ar(i, 'sâhibü', 'صَاحِبُ الْحُوتِ', 400, -160, 72);
    yz(i, 'sâhibü', 'Sâhibü’l-hût', 400, -60, 54, { kalin: 700, renk: K, ofs: 0.4 });
    balik(i, 'balığın', 400, 120, 1.0, { r: 8, renk: '#7fa0a8' });
    kay(i, 'balığın', 'Enbiyâ 21:87 · Kalem 68:48', 0, 300, { ofs: 0.4 });
  }
  {
    const i = 4;
    const D = [['şehir', -660, (x) => sehir(i, 'şehir', x, 40, 0.32, { kapisiz: 1 })], ['gemi', -220, (x) => gemi(i, 'gemi', x, 60, 0.45)], ['balık', 220, (x) => buyukBalik(i, 'balık', x, 40, 0.42)], ['sahil', 660, (x) => kabak(i, 'sahil', x, 60, 0.45)]];
    D.forEach(([k, x, f], j) => { f(x); yz(i, k, `${j + 1}. ${['şehir', 'gemi', 'balık', 'sahil'][j]}`, x, -220, 46, { kalin: 700, renk: j === 0 ? K : M, ofs: 0.2 }); });
    C(KESIK(-700, 250, 700, 250, 18), w(i, 'dört'), 1.2, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    yz(i, 'dört', '4 durak', 0, -320, 56, { kalin: 700, renk: A });
  }

  // ================= 1 · TERK EDİLEN ŞEHİR =================
  {
    const i = 5;
    yz(i, 'vermez', 'Kur’an şehrin adını vermez', 0, -310, 54, { kalin: 700 });
    C('M -520 -180 C -360 -60 -260 80 -120 140 C 40 210 160 180 300 250', w(i, 'dicle'), 1.0, { tr: { x: SX[i], y: SY }, w: 26, renk: '#6fa3bf', op: 0.8 });
    yz(i, 'dicle', 'Dicle', -330, 60, 46, { font: FONT.E, renk: '#2f6f96' });
    sehir(i, 'ninova', 260, -20, 0.6);
    yz(i, 'ninova', 'NİNOVA', 260, 200, 66, { kalin: 700, harf: 8, renk: K });
    kay(i, 'tefsirlerde', 'tefsirlerde ve tarih kaynaklarında', 260, 270);
  }
  {
    const i = 6;
    sehir(i, 'büyük', 0, 0, 1.0, { kapisiz: 1 });
    ic(i, 'kapıları', KAPI, 0, 20, 0.8, '#6b3e1e');
    kalabalik(i, 'çarşıları', 0, 220, 520, 40, 40);
    ic(i, 'putlara', PUT, -560, 110, 0.9, '#9a8f80', { doku: 'kaya' });
    ic(i, 'putlara', PUT, 560, 110, 0.9, '#9a8f80', { doku: 'kaya', ofs: 0.3 });
    yz(i, 'putlara', 'putlar', 0, -300, 54, { font: FONT.E, renk: K });
  }
  {
    const i = 7;
    yz(i, 'allah', 'Allah birdir', 0, -180, 92, { kalin: 700, renk: K, parla: 1 });
    ar(i, 'allah', 'لَا إِلٰهَ إِلَّا اللّٰهُ', 0, -20, 86, { ofs: 0.5 });
    isik(i, 'allah', 0, -100, 520, { op: 0.5 });
    yz(i, 'yalnız', 'yalnız O’na kulluk edin', 0, 170, 54, { font: FONT.E });
    cizik(i, 'yalnız', 0, 200, 620, { ofs: 0.8 });
  }
  {
    const i = 8;
    ic(i, 'yıllarca', SAAT, -460, -40, 1.2, '#f3e6c8');
    yz(i, 'yıllarca', 'yıllarca', -460, 160, 50, { font: FONT.E });
    ic(i, 'dinlemedi', SES, -460, 260, 1.0, null, { renk: '#7a7064', w: 4 });
    ic(i, 'kapılar', KAPI, 140, 0, 1.2, '#6b3e1e');
    ic(i, 'kapandı', CARPI, 140, 0, 1.6, null, { renk: K, w: 9 });
    ic(i, 'kimse', KAPI, 480, 20, 1.0, '#7a4a28');
    yz(i, 'kimse', 'kimse dönüp bakmadı', 310, -260, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 9;
    bulut(i, 'azapla', -380, -180, 1.2);
    simsek(i, 'azapla', -380, 20, 0.9, { ofs: 0.5 });
    yz(i, 'uyardı', 'uyarı', -380, 230, 54, { kalin: 700, renk: K });
    sehir(i, 'şehirden', 360, 0, 0.55);
    C(KESIK(200, 220, 760, 260, 10), w(i, 'ayrıldı'), 0.9, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'ayrıldı', OK, 620, 240, 0.5, null, { renk: A, w: 6 });
  }
  {
    const i = 10;
    yz(i, 'kelimeyle', 'tek kelime', 0, -310, 50, { font: FONT.E });
    ar(i, 'öfkeli', 'مُغَاضِبًا', 0, -120, 120);
    yz(i, 'öfkeli', 'ÖFKELİ', 0, 60, 96, { kalin: 700, harf: 10, renk: K, ofs: 0.4 });
    kay(i, 'enbiyâ', 'Enbiyâ 21:87', 0, 150);
    ic(i, 'öfkeli', ALEV, -600, 80, 0.8, '#d9622a', { ofs: 0.2 });
    ic(i, 'öfkeli', ALEV, 600, 80, 0.8, '#d9622a', { ofs: 0.4 });
  }
  {
    const i = 11;
    ar(i, 'ayetin', 'وَذَا النُّونِ إِذْ ذَهَبَ مُغَاضِبًا', 0, -300, 66);
    yz(i, 'öfkeli', '“Hani o öfkeli bir hâlde gitmişti', 0, -190, 44);
    yz(i, 'sıkıştırmayacağımızı', 've Bizim kendisini asla sıkıştırmayacağımızı sanmıştı.”', 0, -136, 44);
    kay(i, 'sanmıştı', 'Enbiyâ 21:87 (özet)', 0, -80, { ofs: 0.3 });
    C(KESIK(-640, 160, 640, 160, 18), w(i, 'gitmişti'), 1.2, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'gitmişti', OK, 500, 160, 0.6, null, { renk: A, w: 6, ofs: 0.8 });
    sehir(i, 'ayetin', -520, 140, 0.35, { kapisiz: 1, ofs: 0.6 });
  }
  {
    const i = 12;
    yz(i, 'hatası', 'Hata neydi?', 0, -310, 58, { kalin: 700, renk: K });
    sehir(i, 'kavmini', -380, 40, 0.55);
    ic(i, 'izni', SAAT, 380, -20, 1.1, '#f3e6c8');
    yz(i, 'izni', 'izin gelmeden', 380, 160, 52, { font: FONT.E, renk: K });
    C(KESIK(-200, 250, 200, 250, 6), w(i, 'bırakıp'), 0.6, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    kay(i, 'tefsirlerin', 'tefsirlerin çoğuna göre', 0, 300);
  }
  {
    const i = 13;
    yz(i, 'yanlış', 'Söylediği doğruydu', -400, -200, 52, { kalin: 700 });
    ic(i, 'yanlış', ONAY, -400, -60, 1.3, null, { renk: '#2e7d4f', w: 12 });
    yz(i, 'vazifesini', 'vazife, vakti gelmeden', 400, -200, 52, { kalin: 700, renk: K });
    ic(i, 'bıraktı', SAAT, 400, -20, 0.9, '#f3e6c8');
    ic(i, 'anahtarıdır', 'M -120 0 L 90 0 M 50 0 L 50 40 M 80 0 L 80 30 ' + daire(-150, 0, 40), 0, 220, 1.3, null, { renk: A, w: 9 });
    yz(i, 'anahtarıdır', 'hikâyenin anahtarı', 0, 310, 46, { font: FONT.E });
  }
  {
    const i = 14;
    yz(i, 'sabrı', 'sabrı daralabilir', -380, -280, 52, { font: FONT.E });
    ic(i, 'sabrı', KUM, -380, -40, 1.0, null, { renk: A });
    ic(i, 'saklamaz', KITAP, 380, -60, 1.0, '#2e6b4f');
    yz(i, 'saklamaz', 'Kur’an saklamaz', 380, -260, 50, { kalin: 700 });
    yz(i, 'kahramanlık', 'kahramanlık değil', -380, 220, 50, { font: FONT.E });
    ic(i, 'kahramanlık', CARPI, -380, 210, 1.0, null, { renk: K, w: 7, ofs: 0.4 });
    ic(i, 'dönüş', OK_GERI, 380, 160, 1.1, null, { renk: '#2e7d4f', w: 8 });
    yz(i, 'dönüş', 'bir geri dönüş', 380, 270, 56, { kalin: 700, renk: '#2e7d4f' });
  }

  // ================= 2 · DOLU GEMİ =================
  {
    const i = 15;
    deniz(i, 'kıyıya', 120, 180, 1400, { sira: 3 });
    C('M -760 120 C -640 100 -560 150 -460 130 L -460 300 L -760 300 Z', w(i, 'kıyıya'), 0.6, { tr: { x: SX[i], y: SY }, w: 4 });
    B('M -760 120 C -640 100 -560 150 -460 130 L -460 300 L -760 300 Z', w(i, 'kıyıya') + 0.3, 0.6, '#d8b98a', { tr: { x: SX[i], y: SY }, op: 0.9 });
    gemi(i, 'gemi', 160, 120, 0.95);
    kalabalik(i, 'insanla', 160, 80, 230, 20, 26, { renk: '#3a2a1c' });
    yz(i, 'limanda', 'liman', -560, -260, 50, { font: FONT.E });
    yz(i, 'dolu', 'yükü ağır, dolu bir gemi', 160, -310, 50, { kalin: 700 });
  }
  {
    const i = 16;
    ar(i, 'hani', 'إِذْ أَبَقَ إِلَى الْفُلْكِ الْمَشْحُونِ', 0, -300, 68);
    yz(i, 'kaçmıştı', '“Hani o, dolu bir gemiye kaçmıştı.”', 0, -190, 48);
    kay(i, 'saffât', 'Saffât 37:140 (özet)', 0, -130);
    gemi(i, 'gemiye', 0, 140, 0.75);
    deniz(i, 'gemiye', 0, 210, 1300, { sira: 2, ofs: 0.4 });
    cizik(i, 'kaçmıştı', 120, -165, 220, { ofs: 0.6, renk: K });
  }
  {
    const i = 17;
    ar(i, 'arapçadaki', 'أَبَقَ', -380, -60, 170);
    yz(i, 'ebeka', 'ebeka', -380, 120, 72, { kalin: 700, renk: K });
    yz(i, 'efendisinden', 'efendisinden kaçan', 380, -120, 54, { font: FONT.E });
    yz(i, 'kul', 'bir kul için', 380, -40, 54, { font: FONT.E });
    ic(i, 'kaçan', OK, 380, 120, 1.1, null, { renk: K, w: 8 });
    kay(i, 'kullanılır', 'Arapçada kaçak köle için', 380, 230);
  }
  {
    const i = 18;
    yz(i, 'yolculuk', 'bir yolculuk değil', -400, -240, 52, { font: FONT.E });
    ic(i, 'yolculuk', CARPI, -400, -250, 1.0, null, { renk: K, w: 7, ofs: 0.5 });
    yz(i, 'kaçış', 'BİR KAÇIŞ', 400, -240, 68, { kalin: 700, renk: K, harf: 6 });
    C(KESIK(-700, 100, 700, 60, 18), w(i, 'kaçışın'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'çıkar', KAPI, 620, 40, 0.8, '#e8c77a');
    isik(i, 'çıkar', 620, 40, 260);
    yz(i, 'kaçışın', 'her kaçışın sonu bir yere çıkar', 0, 270, 48, { font: FONT.E });
  }
  {
    const i = 19;
    deniz(i, 'gemi', 0, 160, 1500, { sira: 4, h: 220 });
    gemi(i, 'açıldı', 0, 110, 0.85, { r: -6 });
    C(DALGA(1300, 2, 70, 60), w(i, 'dalgalar'), 0.8, { tr: { x: SX[i], y: SY + 40 }, w: 6, renk: '#2f6f96' });
    bulut(i, 'sarsılmaya', -480, -260, 0.8, { renk: '#5a6270' });
    simsek(i, 'sarsılmaya', -440, -120, 0.6, { ofs: 0.4 });
    kay(i, 'tefsirlerde', 'tefsirlerde', 420, -300);
  }
  {
    const i = 20;
    gemi(i, 'gemidekiler', -380, 110, 0.7, { r: 5 });
    deniz(i, 'gemidekiler', -380, 180, 800, { sira: 3, ofs: 0.3 });
    yz(i, 'hafifletmek', 'yükü hafifletmek', -380, -280, 50, { font: FONT.E });
    ic(i, 'kur', KURA, 400, 20, 1.3, null, { renk: ink(i), w: 7 });
    B(daire(0, -104, 14), w(i, 'kur') + 0.5, 0.3, K, { tr: { x: SX[i] + 400 + 70 * 1.3, y: SY + 20, s: 1.3 }, op: 0.95 });
    yz(i, 'çektiler', 'kur’a', 400, 250, 60, { kalin: 700, renk: K });
  }
  {
    const i = 21;
    ar(i, 'anı', 'فَسَاهَمَ فَكَانَ مِنَ الْمُدْحَضِينَ', 0, -300, 68);
    yz(i, 'kur', '“Gemidekilerle kur’a çekmiş ve kaybedenlerden olmuştu.”', 0, -190, 44);
    kay(i, 'saffât', 'Saffât 37:141 (özet)', 0, -130);
    ic(i, 'kaybedenlerden', KURA, 0, 120, 1.0, null, { renk: ink(i), w: 6 });
    B(daire(0, -104, 14), w(i, 'kaybedenlerden') + 0.5, 0.3, K, { tr: { x: SX[i], y: SY + 120, s: 1.0 }, op: 0.95 });
  }
  {
    const i = 22;
    ic(i, 'kur', KURA, -420, 0, 1.3, null, { renk: ink(i), w: 7 });
    B(daire(0, -104, 14), w(i, 'çıktı') + 0.2, 0.3, K, { tr: { x: SX[i] - 420, y: SY, s: 1.3 }, op: 0.95 });
    yz(i, 'çıktı', 'kur’a ona çıktı', -420, 250, 52, { kalin: 700, renk: K });
    yz(i, 'vazife', 'kaçtığı vazife', 380, -200, 56, { font: FONT.E });
    deniz(i, 'denizin', 380, 60, 760, { sira: 3 });
    yz(i, 'bulmuştu', 'onu denizin ortasında buldu', 380, -110, 46, { kalin: 700 });
    ic(i, 'bilmiyordu', SORU, 380, 240, 0.5, null, { renk: A, w: 10 });
  }

  // ================= 3 · BALIĞIN KARNI (gece) =================
  {
    const i = 23;
    deniz(i, 'denize', 0, 100, 1500, { sira: 5, h: 300 });
    C(daire(0, 0, 40) + ' ' + daire(0, 0, 90) + ' ' + daire(0, 0, 150), w(i, 'bırakıldı'), 0.8, { tr: { x: SX[i], y: SY + 120, s: 1 }, w: 3, renk: '#9fc2dc' });
    ic(i, 'gece', AY, -560, -260, 1.3, '#e8d9a8');
    bulut(i, 'fırtına', 300, -260, 0.9, { renk: '#3a4452' });
    simsek(i, 'fırtına', 380, -120, 0.6, { ofs: 0.4 });
    yz(i, 'kapkara', 'kapkara bir deniz', -300, -60, 50, { font: FONT.E, renk: GM });
  }
  {
    const i = 24; // kapak A: sağ yarı sade
    deniz(i, 've', -470, 160, 860, { sira: 4, h: 200 });
    buyukBalik(i, 'balık', -470, 0, 0.95, { r: -12 });
    C(KESIK(-470, 300, -470, 180, 4), w(i, 'derinliğinden'), 0.5, { tr: { x: SX[i] - 200, y: SY }, renk: '#9fc2dc', w: 5 });
    yz(i, 'büyük', 'büyük bir balık', -470, -300, 60, { kalin: 700, renk: GA });
  }
  {
    const i = 25;
    ar(i, 'kur', 'فَالْتَقَمَهُ الْحُوتُ وَهُوَ مُلِيمٌ', 0, -300, 68);
    yz(i, 'yuttu', '“Onu balık yuttu.', 0, -190, 48);
    yz(i, 'kınanmayı', 'O kınanmayı hak etmişti.”', 0, -134, 48);
    kay(i, 'saffât', 'Saffât 37:142 (özet)', 0, -76);
    buyukBalik(i, 'balık', 0, 160, 0.75);
    deniz(i, 'balık', 0, 280, 1300, { sira: 2, ofs: 0.4 });
  }
  {
    const i = 26;
    yz(i, 'sitem', 'önce bir sitem', -380, -220, 58, { kalin: 700, renk: GA });
    ic(i, 'sitem', 'M 0 -120 L 120 90 L -120 90 Z M 0 -50 L 0 30 ' + daire(0, 60, 8), -380, 30, 1.0, '#e8b84a');
    yz(i, 'peygamberdi', 'bir peygamber', 380, -220, 54, { font: FONT.E });
    ic(i, 'görmezden', GOZ, 380, 20, 2.2, null, { w: 5 });
    yz(i, 'gelinmedi', 'hata görmezden gelinmedi', 380, 220, 46, { kalin: 700 });
  }
  {
    const i = 27;
    buyukBalik(i, 'yuttu', -300, -40, 0.7);
    yz(i, 'öldürmedi', 'ama öldürmedi', 380, -200, 60, { kalin: 700, renk: GA });
    ic(i, 'diş', DIS, 260, 80, 1.6, '#efe3c4');
    ic(i, 'diş', CARPI, 260, 80, 1.2, null, { renk: '#e57a5a', w: 7, ofs: 0.4 });
    ic(i, 'yara', DAMLA, 520, 80, 2.4, '#b04030');
    ic(i, 'yara', CARPI, 520, 80, 1.2, null, { renk: '#e57a5a', w: 7, ofs: 0.4 });
  }
  {
    const i = 28;
    ic(i, 'mezar', MEZAR, -400, 0, 1.4, '#5a6272', { doku: 'kaya' });
    ic(i, 'değildi', CARPI, -400, 0, 2.0, null, { renk: '#e57a5a', w: 10 });
    yz(i, 'mezar', 'bir mezar değil', -400, 260, 50, { font: FONT.E });
    ic(i, 'bekleme', KUM, 400, -20, 1.2, null, { renk: GA });
    yz(i, 'bekleme', 'bir bekleme odası', 400, 260, 54, { kalin: 700, renk: GA });
  }
  {
    const i = 29;
    yz(i, 'zindan', 'zindan gibi görünür', -400, -280, 50, { font: FONT.E });
    ic(i, 'zindan', 'M -200 -150 L 200 -150 L 200 150 L -200 150 Z M -120 -150 L -120 150 M -40 -150 L -40 150 M 40 -150 L 40 150 M 120 -150 L 120 150', -400, 0, 0.9, null, { w: 6 });
    buyukBalik(i, 'koruyan', 360, -20, 0.55);
    C(DALGA(900, 3, 50, 30), w(i, 'fırtınadan'), 0.7, { tr: { x: SX[i] + 360, y: SY + 150 }, w: 4, renk: '#9fc2dc' });
    yz(i, 'gemidir', 'canlı bir gemi', 360, -260, 58, { kalin: 700, renk: GA });
    kay(i, 'âlimler', 'bazı âlimlerin yorumu', 0, 300);
  }
  {
    const i = 30;
    karanlik(i, 'gecenin', -560, 0, 360, 520, '#0c1424');
    ic(i, 'gecenin', AY, -560, -120, 0.9, '#e8d9a8', { ofs: 0.2 });
    yz(i, 'gecenin', 'gece', -560, 160, 50, { kalin: 700, renk: GM, ofs: 0.4 });
    karanlik(i, 'denizin', 0, 0, 360, 520, '#081a2c');
    C(DALGA(300, 4, 50, 14), w(i, 'denizin') + 0.3, 0.6, { tr: { x: SX[i], y: SY - 120 }, w: 3, renk: '#4f7898' });
    yz(i, 'denizin', 'deniz', 0, 160, 50, { kalin: 700, renk: GM, ofs: 0.4 });
    karanlik(i, 'balığın', 560, 0, 360, 520, '#05080f');
    C(BUYUK_BALIK, w(i, 'balığın') + 0.3, 0.7, { tr: { x: SX[i] + 560, y: SY - 80, s: 0.38 }, w: 3, renk: '#3a5068' });
    yz(i, 'balığın', 'balığın karnı', 560, 160, 50, { kalin: 700, renk: GM, ofs: 0.4 });
    yz(i, 'üç', '3 KARANLIK', 0, -320, 68, { kalin: 700, harf: 8, renk: GA });
    kay(i, 'tefsirlerde', 'tefsirlerde', 0, 300);
  }
  {
    const i = 31;
    karanlik(i, null, 0, 0, 1700, 760, '#05080f', { op: 0.7, ofs: 0.1 });
    yz(i, 'ışık', 'ışık yok', -500, -200, 48, { font: FONT.E, renk: '#9fb0c8' });
    yz(i, 'ses', 'ses yok', 0, -200, 48, { font: FONT.E, renk: '#9fb0c8' });
    yz(i, 'yol', 'yol yok', 500, -200, 48, { font: FONT.E, renk: '#9fb0c8' });
    ic(i, 'kaçacak', OK, 0, 20, 1.6, null, { renk: '#5a6a80', w: 7 });
    ic(i, 'kaçacak', CARPI, 0, 20, 1.2, null, { renk: '#e57a5a', w: 8, ofs: 0.4 });
    yz(i, 'bıraktı', 'kaçmayı bıraktı', 0, 220, 66, { kalin: 700, renk: GA, parla: 1 });
  }
  {
    const i = 32;
    ar(i, 'anı', 'فَنَادٰى فِي الظُّلُمَاتِ', 0, -260, 84);
    yz(i, 'karanlıklar', '“Karanlıklar içinde niyaz etti.”', 0, -120, 54);
    kay(i, 'enbiyâ', 'Enbiyâ 21:87 (özet)', 0, -60);
    ic(i, 'niyaz', KANDIL, 0, 160, 0.9, '#c99a3a');
    isik(i, 'niyaz', 0, 120, 360, { op: 0.7 });
    ic(i, 'niyaz', ALEV_I, 140, 112, 0.6, '#ffd27a', { ofs: 0.4 });
  }
  {
    const i = 33;
    yz(i, 'karanlığın', 'üç karanlığın içinde', 0, -300, 54, { font: FONT.E });
    ic(i, 'ne', SORU, 0, -60, 1.1, null, { renk: GA, w: 16 });
    yz(i, 'yardım', 'A) yardım mı ister?', -420, 220, 54, { font: FONT.E, renk: GM });
    yz(i, 'itiraf', 'B) itiraf mı eder?', 420, 220, 54, { font: FONT.E, renk: GA });
  }

  // ================= 4 · BİR CÜMLE (gece) =================
  {
    const i = 34; // kapak C: sağ yarı sade
    ar(i, 'duası', 'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ', -470, -300, 56);
    ar(i, 'gerçekten', 'إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', -470, -210, 56);
    yz(i, 'senden', '“Senden başka hiçbir ilah yoktur.', -470, -90, 40);
    yz(i, 'tenzih', 'Seni tenzih ederim.', -470, -38, 40);
    yz(i, 'gerçekten', 'Gerçekten ben zalimlerden oldum.”', -470, 14, 40, { ofs: 0.8 });
    kay(i, 'gerçekten', 'Enbiyâ 21:87 (özet)', -470, 70, { ofs: 1.0 });
    ic(i, 'duası', KANDIL, -470, 220, 0.7, '#c99a3a');
    isik(i, 'duası', -470, 190, 280, { op: 0.6 });
  }
  {
    const i = 35;
    yz(i, 'kurtar', '“kurtar beni”', -380, -160, 66, { font: FONT.E, renk: '#9fb0c8' });
    ic(i, 'yok', CARPI, -380, -170, 2.2, null, { renk: '#e57a5a', w: 10 });
    yz(i, 'yok', 'bu kelime yok', -380, 40, 50, { kalin: 700, renk: GM });
    ic(i, 'üç', PARCA(3), 400, -40, 2.0, '#e6c46c');
    yz(i, 'parça', '3 parça', 400, 140, 66, { kalin: 700, renk: GA });
  }
  {
    const i = 36;
    yz(i, 'birinci', '1', -600, -60, 160, { kalin: 700, renk: GA });
    ar(i, 'senden', 'لَا إِلٰهَ إِلَّا أَنْتَ', 120, -200, 80);
    yz(i, 'ilah', 'Senden başka ilah yoktur.', 120, -70, 56, { kalin: 700 });
    sehir(i, 'kavmine', 120, 180, 0.4, { kapisiz: 1 });
    yz(i, 'kendisidir', 'kavmine anlattığı cümle', 120, 310, 46, { font: FONT.E, renk: GA });
  }
  {
    const i = 37;
    yz(i, 'ikinci', '2', -600, -60, 160, { kalin: 700, renk: GA });
    ar(i, 'seni', 'سُبْحَانَكَ', 120, -200, 96);
    yz(i, 'tenzih', 'Seni tenzih ederim.', 120, -70, 56, { kalin: 700 });
    ic(i, 'haksızlığın', TERAZI, 120, 160, 0.8, null, { renk: GA, w: 5 });
    yz(i, 'haksızlığın', 'Senin bir haksızlığın yok.', 120, 310, 46, { font: FONT.E });
  }
  {
    const i = 38;
    yz(i, 'üçüncü', '3', -600, -60, 160, { kalin: 700, renk: GA });
    ar(i, 'ben', 'إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', 120, -220, 72);
    yz(i, 'zalimlerden', 'Ben zalimlerden oldum.', 120, -100, 56, { kalin: 700 });
    yz(i, 'kavmine', 'kavmine değil', -160, 60, 42, { font: FONT.E, renk: '#9fb0c8' });
    yz(i, 'denize', 'denize değil', 380, 60, 42, { font: FONT.E, renk: '#9fb0c8' });
    yz(i, 'kendine', 'KENDİNE', 120, 220, 84, { kalin: 700, harf: 8, renk: GA, parla: 1 });
  }
  {
    const i = 39;
    ar(i, 'cevap', 'فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ', 0, -300, 66);
    yz(i, 'kabul', '“Biz de onun duasını kabul ettik', 0, -190, 46);
    yz(i, 'kederden', 've onu kederden kurtardık.”', 0, -136, 46);
    kay(i, 'enbiyâ', 'Enbiyâ 21:88 (özet)', 0, -80);
    isik(i, 'kurtardık', 0, 140, 520, { op: 0.8 });
    ic(i, 'kurtardık', 'M -300 160 C -120 120 120 120 300 160 M 0 160 L 0 -40 M -40 0 L 0 -40 L 40 0', 0, 120, 1.0, null, { renk: GA, w: 8 });
  }
  {
    const i = 40;
    ar(i, 'sonu', 'وَكَذٰلِكَ نُنْجِي الْمُؤْمِنِينَ', 0, -200, 84);
    yz(i, 'işte', '“İşte biz müminleri böyle kurtarırız.”', 0, -60, 56, { kalin: 700 });
    kay(i, 'kurtarırız', 'Enbiyâ 21:88 (özet)', 0, 0, { ofs: 0.3 });
    kalabalik(i, 'herkese', 0, 200, 600, 70, 90, { renk: '#e6c46c', parla: 1 });
  }
  {
    const i = 41;
    yz(i, 'tirmizî', 'Tirmizî, Daavât 3505', 0, -310, 52, { kalin: 700, renk: GA });
    ic(i, 'hadiste', KITAP, -460, 40, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'hadiste') + 0.7, 0.4, { tr: { x: SX[i] - 460, y: SY + 40, s: 1.0 }, w: 2.4 });
    yz(i, 'balık', 'balık sahibinin duası', 300, -150, 50, { font: FONT.E });
    yz(i, 'herhangi', 'herhangi bir şey için', 300, -60, 50, { font: FONT.E });
    yz(i, 'icabet', '→ icabet', 300, 60, 72, { kalin: 700, renk: GA, parla: 1 });
    isik(i, 'icabet', 300, 40, 300, { op: 0.6 });
  }
  {
    const i = 42;
    yz(i, 'yûnus', 'YÛNUS DUASI', 0, -280, 72, { kalin: 700, harf: 8, renk: GA });
    ic(i, 'dar', 'M -400 -150 L -260 0 L -400 150 M 400 -150 L 260 0 L 400 150', 0, 60, 1.0, null, { renk: '#9fb0c8', w: 6 });
    yz(i, 'dar', 'dar ve sıkıntılı anlar', 0, 40, 52, { font: FONT.E });
    ic(i, 'tekrar', KANDIL, 0, 220, 0.7, '#c99a3a');
    isik(i, 'tekrar', 0, 190, 300, { op: 0.6 });
  }
  {
    const i = 43;
    ar(i, 'tesbih', 'فَلَوْلَا أَنَّهُ كَانَ مِنَ الْمُسَبِّحِينَ', 0, -310, 64);
    yz(i, 'eğer', '“Eğer o tesbih edenlerden olmasaydı,', 0, -200, 44);
    yz(i, 'diriltileceği', 'diriltilecekleri güne kadar balığın karnında kalırdı.”', 0, -148, 42);
    kay(i, 'yüz', 'Saffât 37:143-144 (özet)', 0, -94);
    const r = rastgele(43), pts = []; for (let k = 0; k < 33; k++) { const a = (k / 33) * Math.PI * 2; pts.push([SX[i] + Math.cos(a) * 170, SY + 140 + Math.sin(a) * 120, 9]); }
    N(pts, w(i, 'tesbih') + 0.4, 1.6, { renk: '#e6c46c', parla: 1 });
    ic(i, 'karnında', BUYUK_BALIK, 0, 140, 0.25, null, { renk: '#9fb0c8', w: 3 });
  }
  {
    const i = 44;
    yz(i, 'cümle', 'bir cümle', -420, -200, 60, { kalin: 700, renk: GA });
    ic(i, 'yardı', SIMSEK, -420, 60, 1.0, '#f2d36b');
    isik(i, 'yardı', -420, 60, 340, { op: 0.7 });
    ic(i, 'beğeni', BAS, 380, -40, 1.6, '#c0392b');
    yz(i, 'beğeni', 'BEĞEN', 380, 150, 46, { kalin: 700, harf: 4, ofs: 0.4 });
    yz(i, 'sıradaki', 'sıradaki durak: sahil', 380, 260, 44, { font: FONT.E, renk: GA });
  }

  // ================= 5 · ÇIPLAK SAHİL =================
  {
    const i = 45;
    deniz(i, 'balık', -540, 120, 640, { sira: 3, h: 200 });
    kum(i, 'sahile', 300, 120, { s: 0.7 });
    ic(i, 'çıplak', GUNES, 520, -240, 0.8, '#f2c75a');
    yz(i, 'çıplak', 'ÇIPLAK', 0, -260, 84, { kalin: 700, harf: 10, renk: K });
    yz(i, 'ağaç', 'ne bir ağaç, ne bir gölge', 300, 270, 46, { font: FONT.E });
  }
  {
    const i = 46;
    ar(i, 'ayetin', 'فَنَبَذْنَاهُ بِالْعَرَاءِ وَهُوَ سَقِيمٌ', 0, -300, 68);
    yz(i, 'hasta', '“Hasta bir hâlde onu çıplak bir sahile attık.”', 0, -190, 46);
    kay(i, 'saffât', 'Saffât 37:145 (özet)', 0, -130);
    kum(i, 'sahile', 0, 140, {});
    ic(i, 'attık', GUNES, 560, -20, 0.6, '#f2c75a');
  }
  {
    const i = 47;
    yz(i, 'hasta', 'hasta', -420, -230, 64, { kalin: 700, renk: K });
    kum(i, 'hasta', 0, 200, {});
    ic(i, 'zayıf', DAMLA, -420, 0, 2.6, '#6fa3bf');
    yz(i, 'zayıf', 'çok zayıf', -420, 140, 50, { font: FONT.E });
    ic(i, 'güneşe', GUNES, 380, -60, 1.3, '#f2c75a');
    isik(i, 'güneşe', 380, -60, 380, { op: 0.6 });
    kay(i, 'tefsirlerde', 'tefsirlerde', 380, 140);
  }
  {
    const i = 48;
    ar(i, 'ayrıntılarından', 'وَأَنْبَتْنَا عَلَيْهِ شَجَرَةً مِنْ يَقْطِينٍ', 0, -300, 66);
    yz(i, 'üzerine', '“Üzerine kabak türünden bir ağaç bitirdik.”', 0, -190, 46);
    kay(i, 'saffât', 'Saffât 37:146 (özet)', 0, -130);
    kum(i, 'kabak', 0, 200, { s: 1.0 });
    kabak(i, 'ağaç', 0, 120, 0.8);
  }
  {
    const i = 49;
    kum(i, 'kumun', 0, 200, {});
    ic(i, 'filiz', FIDAN, -420, 120, 1.8, null, { renk: '#3f6a2a', w: 6 });
    kabak(i, 'geniş', 260, 100, 1.0);
    B('M -320 0 C -200 -30 200 -30 320 0 C 200 30 -200 30 -320 0 Z', w(i, 'gölge'), 0.8, '#3a2a1c', { tr: { x: SX[i] + 260, y: SY + 200 }, op: 0.3 });
    yz(i, 'gölge', 'bir gölge', 260, -260, 60, { kalin: 700, renk: '#2e6b2a' });
  }
  {
    const i = 50;
    yz(i, 'ağaç', 'bir ağaç', -400, -260, 60, { kalin: 700 });
    kay(i, 'söyler', 'Saffât 37:146', -400, -190);
    ic(i, 'yapraklarının', YAPRAK, -400, 160, 1.6, '#6f9a45', { renk: '#2f5a22' });
    C(YAPRAK_D, w(i, 'yapraklarının') + 0.6, 0.4, { tr: { x: SX[i] - 400, y: SY + 160, s: 1.6 }, w: 2.5, renk: '#2f5a22', kalemsiz: true });
    yz(i, 'gölgesinde', 'gölgesinde dinlenmek', 380, -100, 50, { font: FONT.E });
    kay(i, 'tefsirlerde', 'tefsirlerde', 380, -30);
    ic(i, 'dinlendiği', GUNES, 380, 160, 0.6, '#f2c75a');
  }
  {
    const i = 51;
    deniz(i, 'deniz', -600, 40, 340, { sira: 3 });
    yz(i, 'yuttu', 'yuttu', -600, -120, 44, { font: FONT.E });
    buyukBalik(i, 'balık', -200, 40, 0.3);
    yz(i, 'taşıdı', 'taşıdı', -200, -120, 44, { font: FONT.E });
    kum(i, 'sahil', 200, 80, { s: 0.25 });
    yz(i, 'karşıladı', 'karşıladı', 200, -120, 44, { font: FONT.E });
    kabak(i, 'bitki', 600, 60, 0.35);
    yz(i, 'gölgeledi', 'gölgeledi', 600, -120, 44, { font: FONT.E });
    yz(i, 'emirle', 'hepsi aynı emirle', 0, 260, 62, { kalin: 700, renk: K });
  }
  {
    const i = 52;
    yz(i, 'şaşırtıcı', 'En şaşırtıcı soru', 0, -300, 58, { kalin: 700 });
    sehir(i, 'terk', 0, 60, 0.8);
    ic(i, 'oldu', SORU, 560, -40, 0.9, null, { renk: K, w: 14 });
    yz(i, 'şehre', 'O şehre ne oldu?', 0, 280, 56, { font: FONT.E, renk: K });
  }

  // ================= 6 · GERİ DÖNEN AZAP =================
  {
    const i = 53;
    sehir(i, 'şehrin', 0, 100, 0.85);
    bulut(i, 'işaretleri', -300, -220, 1.1, { renk: '#3a4452' });
    bulut(i, 'karardı', 300, -240, 1.0, { renk: '#2c3440' });
    simsek(i, 'korku', 0, -140, 0.6);
    kay(i, 'tefsirlere', 'tefsirlere göre', 600, 300);
  }
  {
    const i = 54;
    sehir(i, 'ninova', -300, 40, 0.6);
    kalabalik(i, 'birlikte', -300, 230, 360, 40, 60, { renk: '#3a2a1c' });
    yz(i, 'iman', 'iman ettiler', 420, -200, 56, { kalin: 700, renk: '#2e7d4f' });
    yz(i, 'tövbe', 'tövbe ettiler', 420, -110, 56, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'yöneldi', KANDIL, 420, 120, 0.7, '#c99a3a');
    isik(i, 'yöneldi', 420, 90, 320);
  }
  {
    const i = 55;
    ar(i, 'kur', 'إِلَّا قَوْمَ يُونُسَ لَمَّا آمَنُوا كَشَفْنَا عَنْهُمْ عَذَابَ الْخِزْيِ', 0, -310, 54);
    yz(i, 'kavmi', '“Yûnus’un kavmi iman edince, dünya hayatında', 0, -210, 42);
    yz(i, 'rüsvaylık', 'onlardan rüsvaylık azabını kaldırdık.”', 0, -158, 42);
    kay(i, 'doksan', 'Yûnus 10:98 (özet)', 0, -104);
    sehir(i, 'kaldırdık', 0, 160, 0.6);
    bulut(i, 'azabını', 0, -10, 0.7, { renk: '#3a4452' });
    ic(i, 'kaldırdık', OK_GERI, 520, 0, 1.0, null, { renk: '#2e7d4f', w: 8, ofs: 0.4 });
    isik(i, 'kaldırdık', 0, 120, 420, { op: 0.6, ofs: 0.4 });
  }
  {
    const i = 56;
    yz(i, 'şaşırtıcı', 'Kur’an’da başka bir örneği anlatılmaz', 0, -300, 48, { kalin: 700 });
    ic(i, 'kapıya', KAPI, -400, 60, 1.4, '#6b3e1e');
    yz(i, 'kapıya', 'azap kapıda', -400, 280, 50, { font: FONT.E, renk: K });
    ic(i, 'fayda', KALP, 400, 60, 1.8, '#d9a73a');
    yz(i, 'fayda', 'iman fayda verdi', 400, 280, 50, { font: FONT.E, renk: '#2e7d4f' });
  }
  {
    const i = 57; // kapak B: sağ yarı sade
    const ad = [['nûh', 'Nûh’un kavmi'], ['âd', 'Âd'], ['semûd', 'Semûd'], ['lût', 'Lût’un kavmi']];
    ad.forEach(([k, m], j) => { const y = -300 + j * 80; yz(i, k, m, -620, y, 42, { kalin: 700 }); ic(i, k, CARPI, -380, y - 14, 0.4, null, { renk: '#7a7064', w: 6, ofs: 0.3 }); });
    yz(i, 'yûnus', 'Yûnus’un kavmi', -470, 80, 58, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'geri', OK_GERI, -470, 210, 1.0, null, { renk: '#2e7d4f', w: 8 });
    yz(i, 'döndü', 'azap geri döndü', -470, 300, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 58;
    yz(i, 'umudunu', 'Yûnus umudunu kesmişti', -380, -260, 50, { font: FONT.E });
    ic(i, 'kesmişti', KAPI, -380, 40, 1.2, '#7a4a28');
    ic(i, 'kesmişti', CARPI, -380, 40, 1.4, null, { renk: K, w: 8, ofs: 0.4 });
    yz(i, 'kapatmamıştı', 'kapı kapanmamıştı', 380, -260, 54, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'kapısını', KAPI, 380, 40, 1.2, '#e8c77a');
    isik(i, 'kapatmamıştı', 380, 40, 320);
  }
  {
    const i = 59;
    sehir(i, 'peygamberleri', -380, 60, 0.5);
    C(KESIK(-200, 220, 200, 260, 6), w(i, 'ayrılmıştı'), 0.6, { tr: { x: SX[i] - 380, y: SY }, renk: A, w: 6 });
    yz(i, 'tövbenin', 'tövbenin kapısı', 380, -260, 56, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'açıktı', KAPI, 380, 40, 1.4, '#f3e6c8');
    isik(i, 'açıktı', 380, 40, 380, { op: 0.75 });
    yz(i, 'ardına', 'ardına kadar açık', 380, 280, 46, { font: FONT.E });
  }
  {
    const i = 60;
    ar(i, 'kur', 'وَأَرْسَلْنَاهُ إِلٰى مِائَةِ أَلْفٍ أَوْ يَزِيدُونَ', 0, -310, 62);
    yz(i, 'gönderdik', '“Onu yüz bin ya da daha fazla kişiye gönderdik.”', 0, -200, 44);
    kay(i, 'saffât', 'Saffât 37:147 (özet)', 0, -140);
    kalabalik(i, 'yüz', 0, 140, 720, 130, 260, { s: 2.0 });
    yz(i, 'bin', '100.000+', 0, 150, 96, { kalin: 700, renk: K, ofs: 0.3 });
  }
  {
    const i = 61;
    yz(i, 'aynı', 'aynı şehir mi?', -400, -200, 52, { font: FONT.E });
    sehir(i, 'aynı', -400, 40, 0.4, { kapisiz: 1, ofs: 0.3 });
    yz(i, 'başka', 'başka bir topluluk mu?', 400, -200, 52, { font: FONT.E });
    kalabalik(i, 'topluluk', 400, 40, 260, 80, 60);
    kay(i, 'farklı', 'tefsirlerde farklı görüşler', 0, 180);
    yz(i, 'devamı', '“Onlar iman ettiler.” Saffât 37:148', 0, 280, 48, { kalin: 700, renk: '#2e7d4f' });
  }

  // ================= 7 · CEZA MI, TERBİYE Mİ? =================
  {
    const i = 62;
    yz(i, 'başa', 'Başa dönelim', 0, -300, 54, { font: FONT.E });
    buyukBalik(i, 'balığın', 0, -40, 0.6);
    yz(i, 'ceza', 'A) Bir ceza mı?', -420, 240, 58, { font: FONT.E });
    yz(i, 'terbiye', 'B) Bir terbiye mi?', 420, 240, 58, { font: FONT.E, renk: K });
  }
  {
    const i = 63;
    yz(i, 'cevap', 'Cevap: B · bir terbiye', 0, -290, 70, { kalin: 700, renk: K });
    cizik(i, 'cevap', 0, -255, 720, { ofs: 1.0 });
    ic(i, 'ceza', MEZAR, -400, 60, 0.9, '#9a8f80', { doku: 'kaya' });
    yz(i, 'bitirmek', 'ceza: bitirmek', -400, 260, 50, { kalin: 700 });
    ic(i, 'terbiye', OK_GERI, 400, 60, 1.2, null, { renk: '#2e7d4f', w: 10 });
    yz(i, 'getirmek', 'terbiye: geri getirmek', 400, 260, 50, { kalin: 700, renk: '#2e7d4f' });
  }
  {
    const i = 64;
    ar(i, 'kalem', 'فَاجْتَبَاهُ رَبُّهُ فَجَعَلَهُ مِنَ الصَّالِحِينَ', 0, -280, 72);
    yz(i, 'rabbi', '“Rabbi onu seçti ve onu salihlerden kıldı.”', 0, -160, 52, { kalin: 700 });
    kay(i, 'ellinci', 'Kalem 68:50 (özet)', 0, -96);
    isik(i, 'seçti', 0, 120, 520, { op: 0.8 });
    ic(i, 'salihlerden', ONAY, 0, 140, 1.6, null, { renk: '#2e7d4f', w: 12 });
  }
  {
    const i = 65;
    ic(i, 'ceza', MEZAR, -400, 40, 0.9, '#9a8f80', { doku: 'kaya' });
    yz(i, 'bırakır', 'ceza geride bırakır', -400, 250, 50, { font: FONT.E });
    C(KESIK(200, 200, 720, 40, 10), w(i, 'çıktıktan'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'yola', OK, 460, 120, 0.7, null, { renk: '#2e7d4f', w: 7, r: -18 });
    yz(i, 'yeniden', 'yeniden yola çıkarıldı', 400, -200, 52, { kalin: 700, renk: '#2e7d4f' });
  }
  {
    const i = 66;
    yz(i, 'sitem', 'sitem: kınanmayı hak etti', 0, -260, 52, { kalin: 700, renk: K });
    kay(i, 'kınanmayı', 'Saffât 37:142', 0, -200);
    C(KESIK(-600, 40, 600, 40, 16), w(i, 'ama'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    yz(i, 'seçilmiş', 'son: seçilmiş biri', 0, 200, 64, { kalin: 700, renk: '#2e7d4f' });
    kay(i, 'bitirir', 'Kalem 68:50', 0, 270, { ofs: 0.3 });
  }
  {
    const i = 67;
    ar(i, 'kalem', 'لَوْلَا أَنْ تَدَارَكَهُ نِعْمَةٌ مِنْ رَبِّهِ', 0, -310, 62);
    yz(i, 'rabbinden', '“Rabbinden ona bir nimet yetişmeseydi, kınanmış', 0, -210, 42);
    yz(i, 'çıplak', 'olarak çıplak bir yere atılırdı.”', 0, -158, 42);
    kay(i, 'kırk', 'Kalem 68:49 (özet)', 0, -104);
    yz(i, 'nimet', 'Ama nimet yetişti.', 0, 180, 70, { kalin: 700, renk: '#2e7d4f', ofs: 0 });
    isik(i, 'yetişti', 0, 160, 420, { op: 0.7 });
    kum(i, 'çıplak', 0, 40, { s: 0.6 });
  }
  {
    const i = 68;
    ic(i, 'kaçan', OK_GERI, -560, 0, 0.9, null, { renk: '#2e7d4f', w: 8 });
    yz(i, 'döndü', 'kul döndü', -560, 160, 48, { kalin: 700 });
    sehir(i, 'şehir', 0, 0, 0.4, { kapisiz: 1 });
    yz(i, 'iman', 'şehir iman etti', 0, 160, 48, { kalin: 700 });
    kalabalik(i, 'yüz', 560, 0, 220, 100, 80);
    yz(i, 'inandı', '100.000 kişi inandı', 560, 160, 48, { kalin: 700, renk: K });
  }
  {
    const i = 69;
    buyukBalik(i, 'balık', -560, -40, 0.32);
    deniz(i, 'deniz', 0, 0, 380, { sira: 3 });
    kum(i, 'sahil', 560, 0, { s: 0.25 });
    yz(i, 'tehlike', 'önce bir tehlike', 0, -280, 54, { font: FONT.E, renk: K });
    yz(i, 'kurtuluşa', 'sonra bir kurtuluş', 0, 240, 62, { kalin: 700, renk: '#2e7d4f' });
    isik(i, 'kurtuluşa', 0, 200, 420, { op: 0.5 });
  }
  {
    const i = 70;
    yz(i, 'yargı', 'bir yargı değil', -400, -200, 54, { font: FONT.E });
    ic(i, 'yargı', TERAZI, -400, 60, 0.8, null, { w: 5 });
    ic(i, 'yargı', CARPI, -400, 60, 1.6, null, { renk: K, w: 8, ofs: 0.5 });
    yz(i, 'ders', 'bir ders', 400, -200, 64, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'ders', KITAP, 400, 60, 1.0, '#2e6b4f');
    C(KITAP_S, w(i, 'ders') + 0.7, 0.4, { tr: { x: SX[i] + 400, y: SY + 60, s: 1.0 }, w: 2.2, renk: GA });
  }

  // ================= 8 · BALIK SAHİBİ GİBİ OLMA =================
  {
    const i = 71;
    ar(i, 'kalem', 'فَاصْبِرْ لِحُكْمِ رَبِّكَ وَلَا تَكُنْ كَصَاحِبِ الْحُوتِ', 0, -300, 60);
    yz(i, 'rabbinin', '“Rabbinin hükmüne sabret ve balık sahibi gibi olma.”', 0, -190, 44);
    kay(i, 'kırk', 'Kalem 68:48 (özet)', 0, -130);
    ic(i, 'sabret', KUM, -360, 140, 0.9, null, { renk: A });
    yz(i, 'sabret', 'sabret', -360, 300, 48, { kalin: 700 });
    balik(i, 'balık', 360, 140, 1.2);
    yz(i, 'olma', 'gibi olma', 360, 300, 48, { kalin: 700, renk: K });
  }
  {
    const i = 72;
    yz(i, 'zor', 'en zor anda bile', 0, -300, 52, { font: FONT.E });
    ic(i, 'pes', CARPI, -400, 0, 1.4, null, { renk: K, w: 9 });
    yz(i, 'pes', 'pes etme', -400, 200, 56, { kalin: 700 });
    ic(i, 'kapıyı', KAPI, 400, 0, 1.2, '#e8c77a');
    yz(i, 'kapatma', 'kapıyı kendin kapatma', 400, 220, 50, { kalin: 700, renk: K });
  }
  {
    const i = 73;
    yz(i, 'buhârî', 'Buhârî, Enbiyâ 3395', 0, -310, 50, { kalin: 700, renk: K });
    ic(i, 'hadiste', KITAP, -440, 20, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'hadiste') + 0.7, 0.4, { tr: { x: SX[i] - 440, y: SY + 20, s: 1.0 }, w: 2.4 });
    yz(i, 'hiçbir', '“Hiçbir kul, ben Yûnus bin Mettâ’dan', 300, -80, 44, { font: FONT.E });
    yz(i, 'hayırlıyım', 'daha hayırlıyım demesin.”', 300, -20, 44, { font: FONT.E });
    cizik(i, 'demesin', 300, 20, 560, { ofs: 0.3 });
  }
  {
    const i = 74;
    yz(i, 'âlimler', 'Âlimlerin açıklaması', 0, -300, 52, { kalin: 700 });
    ic(i, 'küçük', TERAZI, -380, 40, 0.8, null, { renk: A, w: 5 });
    yz(i, 'küçük', 'küçük görmek için sebep değil', -380, 260, 44, { font: FONT.E });
    yz(i, 'üstünlük', 'peygamberler arasında', 400, -60, 48, { font: FONT.E });
    yz(i, 'taslanmaz', 'üstünlük taslanmaz', 400, 20, 56, { kalin: 700, renk: K });
  }
  {
    const i = 75;
    sehir(i, 'şehri', -560, 20, 0.35, { kapisiz: 1 });
    yz(i, 'işi', 'bir iş', -100, -160, 48, { font: FONT.E });
    yz(i, 'insanı', 'bir insan', 160, -60, 48, { font: FONT.E });
    yz(i, 'sözü', 'bir söz', 420, -160, 48, { font: FONT.E });
    yz(i, 'yarım', 'yarım bırakırız', 160, 60, 54, { kalin: 700, renk: K });
    karanlik(i, 'karanlığımıza', 0, 240, 1500, 140, '#1a2232', { op: 0.85, z: 0 });
    yz(i, 'karanlığımıza', 'kendi karanlığımız', 0, 260, 48, { kalin: 700, renk: '#efe3c4', ofs: 0.3 });
  }
  {
    const i = 76;
    ar(i, 'karanlıkta', 'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', 0, -260, 58);
    yz(i, 'senden', 'Senden başka ilah yoktur, seni tenzih ederim,', 0, -150, 44);
    yz(i, 'ben', 'ben zalimlerden oldum.', 0, -96, 44);
    ic(i, 'cümlesidir', KANDIL, 0, 160, 0.9, '#c99a3a');
    isik(i, 'cümlesidir', 0, 120, 420, { op: 0.75 });
  }
  {
    const i = 77;
    ar(i, 'ayet', 'وَكَذٰلِكَ نُنْجِي الْمُؤْمِنِينَ', 0, -240, 88);
    yz(i, 'işte', '“İşte biz müminleri böyle kurtarırız.”', 0, -100, 56, { kalin: 700 });
    kay(i, 'kurtarırız', 'Enbiyâ 21:88 (özet)', 0, -40, { ofs: 0.3 });
    kalabalik(i, 'yalnız', 0, 170, 640, 90, 120, { renk: '#b9862a', parla: 1 });
  }
  {
    const i = 78; // bitiş: sağ yarı boş
    yz(i, 'sen', 'Kendi karanlığından', -470, -250, 52, { kalin: 700 });
    yz(i, 'cümleyle', 'tek bir cümleyle çıktın mı?', -470, -170, 52, { kalin: 700, renk: K });
    ic(i, 'yorumlarda', 'M -200 -80 L 200 -80 L 200 60 L -40 60 L -100 120 L -100 60 L -200 60 Z', -470, 80, 1.0, '#f3e6c8');
    yz(i, 'yorumlarda', 'yorumlarda anlat', -470, 90, 44, { font: FONT.E, ofs: 0.2 });
  }
  {
    const i = 79; // bitiş ekranı: sağ yarı boş
    yz(i, 'bu', 'Bu video sana bir şey kattıysa', -470, -320, 44, { kalin: 700 });
    const ik = (d, dx, kel, renk, et) => { ic(i, kel, d, dx, -110, 1.0, renk); yz(i, kel, et, dx, 0, 34, { kalin: 700, harf: 3, ofs: 0.4 }); };
    ik(ZIL, -740, 'abone', '#d4a437', 'ABONE OL'); ik(BAS, -470, 'beğen', '#c0392b', 'BEĞEN'); ik(PAYLAS, -200, 'sevdiğin', '#2e7d6b', 'PAYLAŞ');
    yz(i, 'sevdiğin', 'sevdiğin birine gönder', -470, 110, 48, { font: FONT.E, renk: K, ofs: 0.5 });
    yz(i, 'belki', 'belki onun da aradığı cevap budur', -470, 200, 42, { font: FONT.E });
    yz(i, 'budur', 'EZELDEN EBEDE', -470, 310, 44, { kalin: 700, harf: 10, renk: A, ofs: 0.4 });
  }

  // ---------- kamera: her satırın sayfası; zamanlar yalnız sese bağlı ----------
  const kamera = [];
  const yeniBolum = (i) => BOL.some(([s]) => s === i);
  kamera.push({ t: 0, x: SX[0], y: SY, z: 1.03 });
  for (let i = 1; i < n; i++) {
    const p = i - 1, bitP = ls(i) - (yeniBolum(i) ? 1.3 : 0.55);
    kamera.push({ t: Math.max(bitP, ls(p) + 0.6), x: SX[p], y: SY + 8, z: 1.0 }); // bekleme (sayfa içinde hafif kayma)
    kamera.push({ t: ls(i) + (yeniBolum(i) ? 0.3 : 0.25), x: SX[i], y: SY - 6, z: 1.03 }); // uçuş
  }
  kamera.push({ t: le(n - 1) + 6, x: SX[n - 1], y: SY + 6, z: 1.0 });
  kamera.sort((p, q) => p.t - q.t);
  for (let i = 1; i < kamera.length; i++) if (kamera[i].t < kamera[i - 1].t) kamera[i].t = kamera[i - 1].t;

  const sesler = BOL.slice(1).map(([s]) => ({ t: ls(s) - 1.3, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(39, 'kabul') - 0.4, type: 'nur', dur: 2.4 }, { t: w(64, 'rabbi') - 0.4, type: 'nur', dur: 2.2 }, { t: w(63, 'cevap') - 0.4, type: 'nur', dur: 2.0 });
  const bolumler = BOL.map(([s, m]) => ({ t: s === 0 ? 0.3 : ls(s), metin: m }));
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı (sayfa konumlarıyla eşleşir): krem; Balığın karnı ve Bir cümle bölümleri gece mavisi
const KR = [239, 228, 204], GC = [13, 22, 38];
const _sx = sayfaX(SATIR_SAYISI);
export const ARKA = [
  [0, KR], [_sx[22] + 900, KR], [_sx[23] - 900, GC], [_sx[44] + 900, GC], [_sx[45] - 900, KR], [_sx[79] + 3000, KR],
];
