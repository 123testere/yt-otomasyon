// Ezelden Ebede · "Gemiyi Neden Deldi? Mûsâ ile Hızır'ın Yolculuğu" (uzun, 1920x1080). Kehf 18:60-82.
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez. Mûsâ, Hızır, Yûşa ve kıssadaki hiçbir kişi çizilmez (yüz, siluet, gölge,
// el dahil); yalnız deniz, kaya, gemi, balık, köy, duvar, hazine, ışık ve yazı. Allah için yalnız hat/yazı.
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

// ---------- sayfa konumları (ARKA ile ortak) ----------
const BOL = [[0, 'SORU'], [5, 'EN BİLGİLİ KİM?'], [14, 'İKİ DENİZİN BULUŞTUĞU YER'], [24, 'KAYADAKİ KUL'], [35, 'GEMİ'], [47, 'ÇOCUK'], [55, 'YIKILMAK ÜZERE DUVAR'], [64, 'PERDENİN ARKASI'], [74, 'BİR GAGA DOLUSU SU']];
const GECE_BOL = new Set([5, 7]);
const SATIR_SAYISI = 84;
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

  // her sayfa: satır başlarken (kamera gelirken) suluboya zemin → hiçbir an boş kare kalmaz
  const SOLDA = new Set([40, 42, 59, 82, 83]); // kapak kareleri ve bitiş ekranı: sağ yarı sade
  for (let i = 0; i < n; i++) {
    const r = rastgele(100 + i), sol = SOLDA.has(i);
    const cx = SX[i] + (sol ? -470 : 0), rx = sol ? 430 : 820;
    const renk = gece(i) ? '#2c3d5e' : ['#e2c79a', '#dcc3a0', '#e6cf9f', '#d9c0a4'][i % 4];
    B(yol(puruz(cx, SY - 20, rx, 400, 64, 0.12, r), true), Math.max(0, ls(i) - 0.45), 0.9, renk, { op: gece(i) ? 0.75 : 0.62, z: -3 });
  }

  // ================= 0 · SORU =================
  {
    const i = 0;
    B(daire(0, 0, 170), 0, 0.9, '#e8c77a', { tr: { x: SX[0] - 580, y: SY - 120 }, op: 0.7 });
    C(SORU, 0.05, 0.8, { tr: { x: SX[0] - 580, y: SY - 120, s: 1.1 }, w: 20, renk: K });
    yz(i, 'mûsâ', 'Kehf 18:60-82', 300, -340, 44, { renk: A, kalin: 700, harf: 6, s: 0.5 });
    deniz(i, 'iki', 140, 120, 1100, { sira: 3 });
    yz(i, 'bedava', 'bedava taşıyan gemi', 140, -230, 44, { font: FONT.E });
    gemi(i, 'gemiyi', 200, 90, 0.75);
    ic(i, 'deldi', DELIK, 200, 90, 0.75, '#1a120c', { cs: 0.3 });
    ic(i, 'deldi', CARPI, 420, -60, 0.8, null, { renk: K, w: 9, ofs: 0.3 });
    yz(i, 'kötülük', 'A) Kötülük mü?', -520, 170, 56, { font: FONT.E, renk: M });
    yz(i, 'iyilik', 'B) Görülmeyen bir iyilik mi?', -300, 290, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 1;
    yz(i, 'cevabı', 'Cevap: videonun ikinci yarısında', 0, -300, 58, { font: FONT.E, renk: K });
    cizik(i, 'cevabı', 0, -270, 720, { ofs: 1.0 });
    ic(i, 'beğen', BAS, -280, 0, 1.5, '#c0392b');
    yz(i, 'beğen', 'BEĞEN', -280, 180, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    ic(i, 'abone', ZIL, 280, 0, 1.5, '#d4a437');
    yz(i, 'abone', 'ABONE OL', 280, 180, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    yz(i, 'üç', '3 sır', 0, 310, 64, { kalin: 700, renk: A });
  }
  {
    const i = 2;
    yz(i, 'kıssa', "Kur'an-ı Kerîm", 0, -320, 56, { kalin: 700 });
    ic(i, 'kur', KITAP, -360, 0, 1.2, '#2e6b4f');
    C(KITAP_S, w(i, 'kur') + 0.7, 0.4, { tr: { x: SX[i] - 360, y: SY, s: 1.2 }, w: 2.2, renk: GA });
    yz(i, 'kehf', 'KEHF SURESİ', 320, -60, 64, { kalin: 700, harf: 6, renk: K });
    yz(i, 'altmışıncı', 'ayet 60', 320, 40, 48, { font: FONT.E });
    ic(i, 'seksen', OK, 320, 110, 0.6, null, { renk: A, w: 5 });
    yz(i, 'seksen', 'ayet 82', 320, 200, 48, { font: FONT.E });
  }
  {
    const i = 3;
    gemi(i, 'gemi', -560, 20, 0.55);
    deniz(i, 'gemi', -560, 80, 520, { sira: 2, ofs: 0.2 });
    ic(i, 'çocuk', TOP, 0, 40, 1.4, '#c0392b');
    duvar(i, 'duvar', 560, 0, 0.6);
    yz(i, 'üç', '3 olay', -560, -300, 56, { kalin: 700 });
    yz(i, 'itiraz', '3 itiraz', 0, -300, 56, { kalin: 700, renk: K });
    yz(i, 'cevap', '3 cevap', 560, -300, 56, { kalin: 700, renk: '#2e7d4f' });
    yz(i, 'cevap', '?  ?  ?', 0, 280, 72, { kalin: 700, renk: A, ofs: 0.3 });
  }
  {
    const i = 4;
    ic(i, 'soruyla', SORU, -360, -40, 1.3, null, { renk: K, w: 16 });
    yz(i, 'soruyla', 'bir soru', -360, 210, 50, { font: FONT.E });
    ic(i, 'tek', BIR_UC(0), 360, -20, 1.6, '#f3e6c8');
    yz(i, 'kelimelik', '“Benim.”', 360, 0, 72, { kalin: 700, renk: K });
    yz(i, 'kelimelik', 'tek kelimelik bir cevap', 360, 210, 50, { font: FONT.E });
  }

  // ================= 1 · EN BİLGİLİ KİM? =================
  {
    const i = 5;
    yz(i, 'buhârî', "Buhârî, Sahîh · İlim 122", 0, -320, 50, { kalin: 700, renk: K });
    ic(i, 'sahîh', KITAP, -380, 0, 1.1, '#e9d6a8');
    C(KITAP_S, w(i, 'sahîh') + 0.7, 0.4, { tr: { x: SX[i] - 380, y: SY, s: 1.1 }, w: 2.4 });
    const r = rastgele(55), pts = [];
    for (let k = 0; k < 46; k++) { const a = Math.PI * (0.05 + 0.9 * r()), R = 200 + r() * 110; pts.push([SX[i] + 380 + Math.cos(a) * R, SY + 60 + Math.sin(a) * R * 0.45, 8]); }
    N(pts, w(i, 'isrâil'), 1.2, { renk: '#6b4a2a' });
    yz(i, 'hitap', 'kalabalık bir topluluk', 380, -60, 46, { font: FONT.E });
    yz(i, 'isrâil', 'İsrâiloğulları', 380, 270, 46, { kalin: 700, renk: A });
  }
  {
    const i = 6;
    yz(i, 'biri', '“İnsanların en bilgilisi kim?”', 0, -300, 60, { font: FONT.E });
    ic(i, 'bilgilisi', SORU, -480, 60, 1.0, null, { renk: A, w: 14 });
    ic(i, 'tek', BIR_UC(0), 160, 60, 2.2, '#f3e6c8');
    yz(i, 'benim', '“BENİM.”', 160, 90, 96, { kalin: 700, renk: K, s: 0.5 });
  }
  {
    const i = 7;
    yz(i, 'uyardı', 'Uyarı', -400, -300, 70, { kalin: 700, renk: K });
    ic(i, 'uyardı', 'M 0 -120 L 120 90 L -120 90 Z M 0 -50 L 0 30 ' + daire(0, 60, 8), -400, 0, 1.1, '#e8b84a');
    yz(i, 'çünkü', 'Bilgiyi Allah’a havale etmek', 340, -60, 52, { kalin: 700 });
    yz(i, 'havale', '“Allahu a‘lem: Allah en iyisini bilir.”', 340, 40, 40, { font: FONT.E });
    isik(i, 'havale', 340, 0, 420, { op: 0.45 });
    cizik(i, 'çünkü', 340, -30, 680, { ofs: 0.9 });
  }
  {
    const i = 8;
    deniz(i, 'iki', 0, 100, 1300, { sira: 4 });
    yz(i, 'iki', 'İki denizin buluştuğu yer', 0, -320, 60, { kalin: 700 });
    ic(i, 'kulum', 'M -20 0 C -10 -40 10 -40 20 0', 0, 20, 2, null, { renk: A, w: 5 });
    isik(i, 'kulum', 0, -40, 320, { op: 0.75 });
    yz(i, 'kulum', 'bir kul', 0, -150, 56, { font: FONT.E, renk: K });
    yz(i, 'bilgilidir', '“O, senden daha bilgilidir.”', 0, -60, 46, { font: FONT.E, ofs: 0.3 });
  }
  {
    const i = 9;
    yz(i, 'nasıl', 'Nasıl ulaşırım?', 0, -320, 56, { font: FONT.E });
    sepet(i, 'sepete', -360, 60, 1.3);
    balik(i, 'balık', -360, 0, 0.9, { r: -8 });
    ic(i, 'kaybedersen', SORU, 360, -40, 0.9, null, { renk: K, w: 14 });
    yz(i, 'kaybedersen', 'Balığı kaybettiğin yer', 360, 150, 46, { kalin: 700 });
    yz(i, 'oradadır', '= buluşma yeri', 360, 220, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 10;
    C('M -300 -200 L 300 -200 L 300 200 L -300 200 Z ' + SATIR(6, 440), w(i, 'harita'), 0.8, { tr: { x: SX[i] - 380, y: SY - 20, s: 0.8 }, w: 3 });
    ic(i, 'verilmedi', CARPI, -380, -20, 2.2, null, { renk: K, w: 10 });
    yz(i, 'harita', 'harita yok', -380, 230, 50, { font: FONT.E });
    balik(i, 'işaret', 380, -20, 1.4, { r: 10 });
    yz(i, 'işaret', 'bir işaret', 380, -230, 56, { kalin: 700, renk: K });
    yz(i, 'kaybolacak', 'kaybolacak bir balık', 380, 180, 50, { font: FONT.E });
  }
  {
    const i = 11;
    yz(i, 'genç', 'genç bir yol arkadaşı', 0, -310, 56, { font: FONT.E });
    C(KESIK(-600, 200, 600, 120, 14), w(i, 'yol'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'yol', KUM, -420, -20, 0.8, null, { renk: A });
    yz(i, 'yûşa', 'Yûşa bin Nûn', 300, -80, 72, { kalin: 700, renk: K });
    kay(i, 'yûşa', 'Buhârî, İlim 122', 300, 10, { ofs: 0.6 });
  }
  {
    const i = 12;
    sepet(i, 'sepet', -380, 40, 1.2);
    balik(i, 'balık', -380, -20, 0.8, { r: -6 });
    yz(i, 'hazırdı', 'hazır', -380, 240, 50, { font: FONT.E });
    C(KESIK(-80, 160, 620, 60, 12), w(i, 'yolcu'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'bilmeden', SORU, 360, -100, 0.8, null, { renk: K, w: 14 });
    yz(i, 'koyuldu', 'yola koyuldular', 360, 120, 50, { font: FONT.E });
  }
  {
    const i = 13;
    ar(i, 'kararlılığını', 'لَا أَبْرَحُ حَتَّى أَبْلُغَ مَجْمَعَ الْبَحْرَيْنِ', 0, -300, 64);
    yz(i, 'durmayacağım', '“İki denizin birleştiği yere varıncaya kadar', 0, -190, 42);
    yz(i, 'gerekirse', 'durmayacağım, gerekirse uzun zaman yürüyeceğim.”', 0, -136, 42);
    kay(i, 'kehf', 'Kehf 18:60 (özet)', 0, -80);
    C(KESIK(-640, 160, 640, 160, 18), w(i, 'yürüyeceğim'), 1.2, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'yürüyeceğim', KUM, 0, 130, 0.7, null, { renk: ink(i), ofs: 0.4 });
  }

  // ================= 2 · İKİ DENİZİN BULUŞTUĞU YER =================
  {
    const i = 14;
    ic(i, 'yerin', IKIDENIZ, 0, 40, 1.1, '#6fa3bf', { op: 0.8 });
    C(DALGA(900, 2, 60, 10), w(i, 'yerin') + 0.6, 0.6, { tr: { x: SX[i], y: SY - 120 }, w: 2.5, renk: '#2f6f96', kalemsiz: true });
    yz(i, 'vermez', 'Kur’an yer adı vermez', 0, -320, 54, { kalin: 700 });
    yz(i, 'körfezin', 'iki körfez mi?', -380, 230, 46, { font: FONT.E });
    yz(i, 'denizin', 'iki büyük deniz mi?', 380, 230, 46, { font: FONT.E });
    kay(i, 'tefsirlerde', 'tefsirlerde farklı görüşler', 0, 310, { ofs: 0.4 });
  }
  {
    const i = 15;
    C(KESIK(-600, 0, 600, 0, 16), w(i, 'harita'), 0.8, { tr: { x: SX[i], y: SY - 100 }, renk: '#7a7064', w: 5 });
    ic(i, 'noktası', CARPI, -300, -100, 0.6, null, { renk: K, w: 8 });
    yz(i, 'noktası', 'bir harita noktası değil', -300, -230, 46, { font: FONT.E });
    ic(i, 'buluşma', KALP, 300, 80, 1.6, '#d9a73a');
    isik(i, 'buluşma', 300, 80, 280);
    yz(i, 'anıdır', 'bir buluşma anı', 300, 270, 56, { kalin: 700, renk: K });
  }
  {
    const i = 16;
    deniz(i, 'kaya', 0, 200, 1400, { sira: 3, ofs: 0.4 });
    kaya(i, 'kaya', -120, 20, 1.1);
    yz(i, 'bilinen', 'Bilinen: bir kaya', 0, -320, 58, { kalin: 700 });
    ic(i, 'dinlendi', AY, 520, -170, 1.2, '#e8c77a');
    yz(i, 'yorgun', 'yorgun iki yolcu', 450, 0, 46, { font: FONT.E });
  }
  {
    const i = 17;
    kaya(i, 'uyudu', -420, 40, 0.8);
    sepet(i, 'sepetteki', 0, 130, 0.9);
    balik(i, 'kıpırdadı', 0, 70, 0.6, { r: -20 });
    deniz(i, 'denize', 470, 170, 640, { sira: 3 });
    balik(i, 'atladı', 450, 10, 0.75, { r: 30 });
    C('M -300 120 C -200 -150 -50 -180 60 -30', w(i, 'kayıp'), 0.6, { tr: { x: SX[i] + 300, y: SY }, renk: A, w: 5 });
    yz(i, 'hadise', 'Hadise göre', 0, -320, 46, { italik: 1, renk: A });
  }
  {
    const i = 18;
    ar(i, 'kur', 'فَاتَّخَذَ سَبِيلَهُ فِي الْبَحْرِ سَرَبًا', 0, -310, 64);
    yz(i, 'tünel', '“Balık denizde bir tünel gibi yolunu tuttu.”', 0, -210, 44);
    kay(i, 'kehf', 'Kehf 18:61 (özet)', 0, -150);
    deniz(i, 'balık', 0, 120, 1400, { sira: 4, h: 220 });
    C('M -560 60 C -300 160 -60 -40 200 80 C 360 150 480 40 600 80', w(i, 'tünel'), 1.0, { tr: { x: SX[i], y: SY + 80 }, renk: '#f7f3e8', w: 14, op: 0.85 });
    balik(i, 'yolunu', 560, 160, 0.6, { r: 10 });
  }
  {
    const i = 19;
    ic(i, 'gördü', GOZ, -400, -40, 2.2, null, { w: 5 });
    yz(i, 'gördü', 'gördü', -400, 120, 50, { font: FONT.E });
    ic(i, 'unuttu', 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z', 80, -40, 1.0, null, { renk: '#7a7064', w: 4 });
    yz(i, 'unuttu', '…unuttu', 80, 120, 50, { font: FONT.E, renk: K });
    C(KESIK(200, 200, 700, 140, 8), w(i, 'yola'), 0.9, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    yz(i, 'devam', 'yol devam ediyor', 460, -80, 46, { font: FONT.E });
  }
  {
    const i = 20;
    ic(i, 'günün', 'M -40 0 A 40 40 0 1 1 40 0', -520, -120, 2.4, '#f0b43a');
    ic(i, 'gece', AY, -200, -180, 1.4, '#e8c77a');
    C(KESIK(-700, 60, -100, 60, 10), w(i, 'yürüdüler'), 0.9, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'kahvaltımızı', EKMEK, 360, -20, 1.6, '#d9a060');
    yz(i, 'kahvaltımızı', '“Kahvaltımızı getir.”', 360, 150, 52, { font: FONT.E });
    yz(i, 'yorulduk', 'çok yorulduk', 360, 240, 44, { font: FONT.E, renk: K });
  }
  {
    const i = 21;
    yz(i, 'ilginç', 'İlginç bir ayrıntı', 0, -320, 52, { italik: 1, renk: A });
    C(KESIK(-640, 60, 640, 60, 18), w(i, 'gideceği'), 1.2, { tr: { x: SX[i], y: SY }, renk: '#7a7064', w: 7 });
    ic(i, 'yeri', CARPI, 0, 60, 0.5, null, { renk: K, w: 8 });
    yz(i, 'yeri', 'buluşma yeri', 0, -40, 44, { font: FONT.E, ofs: 0.3 });
    yz(i, 'yorgunluk', 'geçene kadar: yorgunluk yok', -320, 200, 46, { kalin: 700 });
    yz(i, 'hissetmemişti', 'geçince: yorgunluk', 360, 280, 46, { kalin: 700, renk: K });
  }
  {
    const i = 22;
    kaya(i, 'kayanın', -380, 40, 0.9);
    balik(i, 'balığı', 360, -40, 1.0, { r: 25 });
    deniz(i, 'şaşılacak', 360, 160, 700, { sira: 3 });
    yz(i, 'hatırladı', '“Balığı unuttum!”', -380, -300, 56, { font: FONT.E, renk: K });
    yz(i, 'şaşılacak', 'şaşılacak bir şekilde', 360, -250, 46, { font: FONT.E });
  }
  {
    const i = 23;
    ar(i, 'aradığımız', 'ذَلِكَ مَا كُنَّا نَبْغِ', 0, -310, 72);
    yz(i, 'aradığımız', '“İşte aradığımız buydu.”', 0, -200, 52, { kalin: 700, ofs: 0.6 });
    kay(i, 'kehf', 'Kehf 18:64 (özet)', 0, -140);
    C(KESIK(600, 140, -560, 140, 16), w(i, 'izlerini'), 1.2, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'geri', 'M 130 0 L -130 0 M -88 -36 L -130 0 L -88 36', -380, 40, 1.0, null, { renk: K, w: 7 });
    kaya(i, 'döndüler', -560, 220, 0.45);
  }

  // ================= 3 · KAYADAKİ KUL =================
  {
    const i = 24;
    kaya(i, 'kayaya', -360, 80, 1.0);
    isik(i, 'birini', -360, -40, 380, { op: 0.75 });
    yz(i, 'adıyla', 'adı verilmez', 380, -160, 46, { font: FONT.E });
    ar(i, 'kullarımızdan', 'عَبْدًا مِنْ عِبَادِنَا', 380, -40, 72);
    yz(i, 'kullarımızdan', '“kullarımızdan bir kul”', 380, 60, 52, { kalin: 700, renk: K, ofs: 0.6 });
    kay(i, 'kullarımızdan', 'Kehf 18:65', 380, 120, { ofs: 1.0 });
  }
  {
    const i = 25;
    ar(i, 'rahmet', 'آتَيْنَاهُ رَحْمَةً مِنْ عِنْدِنَا', 0, -300, 66);
    yz(i, 'rahmet', '“Ona katımızdan bir rahmet verdik', 0, -200, 44);
    ar(i, 'ilim', 'وَعَلَّمْنَاهُ مِنْ لَدُنَّا عِلْمًا', 0, -60, 66);
    yz(i, 'ilim', 've ona katımızdan bir ilim öğrettik.”', 0, 40, 44);
    kay(i, 'kehf', 'Kehf 18:65 (özet)', 0, 110);
    isik(i, 'ilim', 0, -60, 520, { op: 0.4 });
    ic(i, 'kehf', KANDIL, 0, 260, 0.8, '#c99a3a');
  }
  {
    const i = 26;
    yz(i, 'ledün', 'İLM-İ LEDÜN', 0, -310, 80, { kalin: 700, harf: 8, renk: K });
    ic(i, 'okuyarak', KITAP, -380, 20, 1.0, '#e9d6a8');
    ic(i, 'değil', CARPI, -380, 20, 1.2, null, { renk: K, w: 8 });
    yz(i, 'okuyarak', 'okuyarak öğrenilen', -380, 190, 44, { font: FONT.E });
    isik(i, 'allah', 380, 0, 360, { op: 0.75 });
    ic(i, 'allah', ALEV_I, 380, 0, 1.4, '#f6c64a', { renk: A });
    yz(i, 'verilen', 'Allah katından verilen', 380, 190, 44, { font: FONT.E, renk: K });
  }
  {
    const i = 27;
    ic(i, 'tevrat', KITAP, -400, 0, 1.2, '#e3cfa0');
    C(KITAP_S, w(i, 'tevrat') + 0.7, 0.4, { tr: { x: SX[i] - 400, y: SY, s: 1.2 }, w: 2.4 });
    yz(i, 'tevrat', 'Tevrat', -400, -170, 64, { kalin: 700, renk: K });
    yz(i, 'öğretmenin', 'bir öğretmen', 300, -100, 50, { kalin: 700 });
    ic(i, 'ders', OK, 300, 0, 0.8, null, { renk: A, w: 6, r: 90 });
    yz(i, 'ders', 'ders istiyor', 300, 140, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 28;
    yz(i, 'hızır', 'HIZIR', 0, -310, 96, { kalin: 700, harf: 12, renk: '#2e7d4f' });
    yz(i, 'hızır', '“yeşil olan”', 0, -220, 44, { font: FONT.E, ofs: 0.4 });
    B('M -560 0 L 560 0 L 560 140 L -560 140 Z', w(i, 'kuru'), 0.7, '#d8c8a8', { tr: { x: SX[i], y: SY + 120 }, op: 0.9 });
    yz(i, 'kuru', 'kuru toprak', -380, 0, 46, { font: FONT.E });
    const r = rastgele(28);
    C(CIMEN(1100, 70, r), w(i, 'yeşillenmesi'), 1.0, { tr: { x: SX[i], y: SY + 130 }, renk: '#2e7d4f', w: 4 });
    ic(i, 'yeşillenmesi', FIDAN, 380, 40, 1.2, '#5aa06a', { renk: '#2e7d4f', ofs: 0.4 });
    kay(i, 'almıştır', 'Buhârî, Enbiyâ 3402', 0, 330);
  }
  {
    const i = 29;
    yz(i, 'peygamber', 'Peygamber mi?', -380, -120, 60, { kalin: 700 });
    yz(i, 'veli', 'Veli mi?', 380, -120, 60, { kalin: 700, renk: K });
    ic(i, 'âlimler', KITAP, -200, 120, 0.7, '#e9d6a8');
    ic(i, 'farklı', KITAP, 200, 120, 0.7, '#d8b0a0');
    yz(i, 'görüşler', 'âlimler arasında farklı görüşler', 0, 290, 46, { font: FONT.E });
  }
  {
    const i = 30;
    yz(i, 'öğretilenden', '“Sana öğretilenden', 0, -300, 54, { font: FONT.E });
    yz(i, 'doğruya', 'doğruya götüren bir bilgi', 0, -220, 54, { font: FONT.E });
    yz(i, 'öğretmen', 'öğretmen için seninle gelebilir miyim?”', 0, -140, 50, { font: FONT.E, renk: K });
    kay(i, 'gelebilir', 'Kehf 18:66 (özet)', 0, -80, { ofs: 0.4 });
    C(KESIK(-500, 160, 500, 160, 12), w(i, 'seninle'), 1.0, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    ic(i, 'gelebilir', SORU, 0, 100, 0.7, null, { renk: A, w: 12 });
  }
  {
    const i = 31;
    ar(i, 'sabredemezsin', 'إِنَّكَ لَنْ تَسْتَطِيعَ مَعِيَ صَبْرًا', 0, -300, 64);
    yz(i, 'sabredemezsin', '“Sen benimle birlikte sabredemezsin.”', 0, -200, 48, { kalin: 700, ofs: 0.6 });
    kay(i, 'hakkında', 'Kehf 18:67-68 (özet)', 0, -140);
    ic(i, 'bilgin', GOZ, -260, 120, 1.8, null, { w: 5 });
    ic(i, 'olmayan', 'M -140 0 L 140 0', -260, 120, 1.0, null, { renk: K, w: 10, r: -20 });
    ic(i, 'nasıl', KUM, 300, 120, 1.0, null, { renk: A });
    yz(i, 'sabredersin', 'sabır?', 300, 290, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 32;
    ar(i, 'inşallah', 'سَتَجِدُنِي إِنْ شَاءَ اللَّهُ صَابِرًا', 0, -300, 64);
    yz(i, 'sabırlı', '“İnşallah beni sabırlı bulacaksın.”', 0, -200, 48, { kalin: 700 });
    kay(i, 'gelmeyeceğim', 'Kehf 18:69 (özet)', 0, -140);
    ic(i, 'söz', ONAY, 0, 120, 2.0, null, { renk: '#2e7d4f', w: 12 });
    yz(i, 'karşı', 'bir söz', 0, 280, 50, { font: FONT.E });
  }
  {
    const i = 33;
    yz(i, 'şart', 'TEK ŞART', 0, -320, 72, { kalin: 700, harf: 8, renk: K });
    ar(i, 'sorma', 'فَلَا تَسْأَلْنِي عَنْ شَيْءٍ', 0, -200, 64);
    yz(i, 'sorma', '“Ben anlatana kadar bana hiçbir şey sorma.”', 0, -100, 46, { ofs: 0.6 });
    kay(i, 'kehf', 'Kehf 18:70 (özet)', 0, -40);
    ic(i, 'hiçbir', SORU, 0, 180, 0.9, null, { renk: ink(i), w: 14 });
    ic(i, 'sorma', CARPI, 0, 180, 1.8, null, { renk: K, w: 10, ofs: 0.8 });
  }
  {
    const i = 34;
    yz(i, 'kural', 'Tek kural: SORU YOK', 0, -300, 64, { kalin: 700 });
    ic(i, 'üç', 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z', -360, 80, 1.3, '#f3e6c8');
    ic(i, 'üç', 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z', 0, 80, 1.3, '#f3e6c8', { ofs: 0.3 });
    ic(i, 'üç', 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z', 360, 80, 1.3, '#f3e6c8', { ofs: 0.6 });
    yz(i, 'zorlandığını', '1', -360, 104, 72, { kalin: 700, renk: K });
    yz(i, 'zorlandığını', '2', 0, 104, 72, { kalin: 700, renk: K, ofs: 0.3 });
    yz(i, 'zorlandığını', '3', 360, 104, 72, { kalin: 700, renk: K, ofs: 0.6 });
  }

  // ================= 4 · GEMİ =================
  {
    const i = 35;
    deniz(i, 'sahile', 0, 200, 1500, { sira: 4 });
    C(KIYI, w(i, 'sahile') + 0.3, 0.8, { tr: { x: SX[i] - 200, y: SY + 160, s: 0.8 }, w: 5, renk: '#8a6a3a' });
    gemi(i, 'gemi', 220, 130, 0.9);
    yz(i, 'tanıdı', 'tanıdılar', -480, -220, 50, { font: FONT.E });
    yz(i, 'ücret', 'ücretsiz', -480, -130, 64, { kalin: 700, renk: '#2e7d4f' });
    kay(i, 'ücret', 'Buhârî, İlim 122', -480, -70, { ofs: 0.4 });
  }
  {
    const i = 36;
    yz(i, 'iyilik', 'iyilik eden insanlar', 0, -310, 60, { kalin: 700 });
    ic(i, 'parasız', 'M -90 0 C -90 -50 90 -50 90 0 C 90 50 -90 50 -90 0 Z M -40 0 L 40 0', -380, 40, 1.3, '#e8b84a');
    ic(i, 'parasız', CARPI, -380, 40, 1.3, null, { renk: K, w: 8, ofs: 0.4 });
    yz(i, 'parasız', 'parasız', -380, 190, 48, { font: FONT.E });
    ic(i, 'misafir', EKMEK, 380, 40, 1.4, '#d9a060');
    yz(i, 'misafir', 'misafir gibi', 380, 190, 48, { font: FONT.E });
  }
  {
    const i = 37;
    deniz(i, 'gemi', 0, 230, 1500, { sira: 3 });
    gemi(i, 'gemi', -200, 160, 1.0);
    serce(i, 'serçe', 140, 120, 0.9, { r: 20 });
    N([[SX[i] + 200, SY + 230, 6], [SX[i] + 214, SY + 250, 4]], w(i, 'gagasını'), 0.5, { renk: '#f7f3e8' });
    yz(i, 'serçe', 'bir serçe', 380, -150, 56, { font: FONT.E, renk: K });
    kay(i, 'hadise', 'Hadise göre', 380, -240);
  }
  {
    const i = 38;
    yz(i, 'mûsâ', '“Benim bilgim ve senin bilgin…”', 0, -320, 52, { font: FONT.E });
    deniz(i, 'allah', 200, 180, 1100, { sira: 4, h: 220 });
    yz(i, 'allah', 'Allah’ın bilgisi: deniz', 200, 60, 50, { kalin: 700, renk: '#2f6f96' });
    serce(i, 'serçenin', -480, -40, 1.0, { r: 25 });
    ic(i, 'denizden', DAMLA, -400, 80, 0.9, '#6fa3bf', { renk: '#2f6f96' });
    yz(i, 'kadardır', 'bir gaga dolusu', -480, 180, 46, { font: FONT.E, renk: K });
    kay(i, 'serçenin', 'Buhârî, İlim 122', -480, 240, { ofs: 0.8 });
  }
  {
    const i = 39;
    yz(i, 'biraz', '“En bilgili benim.”', -380, -200, 58, { font: FONT.E });
    ic(i, 'benim', CARPI, -380, -200, 2.4, null, { renk: K, w: 7, ofs: 0.4 });
    serce(i, 'ders', 380, -40, 1.1, { r: 15 });
    ic(i, 'ders', DAMLA, 470, 80, 0.8, '#6fa3bf', { renk: '#2f6f96', ofs: 0.5 });
    yz(i, 'ders', 'büyük bir ders', 0, 260, 64, { kalin: 700, renk: K });
  }
  {
    const i = 40; // kapak C: sağ yarı sade
    serce(i, 'kuşun', -680, -80, 1.2, { r: 20 });
    ic(i, 'gagası', DAMLA, -580, 60, 1.0, '#6fa3bf', { renk: '#2f6f96' });
    deniz(i, 'deniz', -470, 220, 840, { sira: 3 });
    yz(i, 'ölçüyü', 'Bir gaga', -280, -150, 58, { kalin: 700, renk: K });
    yz(i, 'resim', 've bir deniz', -280, -70, 58, { kalin: 700 });
  }
  {
    const i = 41;
    gemi(i, 'gemi', 140, 160, 1.1, { yelkensiz: 1 });
    ic(i, 'keserle', KESER, -480, 0, 1.2, '#8a6a3a', { r: -25 });
    yz(i, 'keserle', 'bir keser', -480, -230, 50, { font: FONT.E });
    ic(i, 'söküp', TAHTA, 160, -120, 1.2, '#a0703a', { r: -15 });
    ic(i, 'çıkardı', OK, 160, -40, 0.4, null, { renk: K, w: 6, r: -90 });
    yz(i, 'kalaslarından', 'bir kalas söküldü', 300, -260, 50, { kalin: 700, renk: K });
  }
  {
    const i = 42; // kapak A: sağ yarı sade
    deniz(i, 'gemide', -470, 230, 860, { sira: 3 });
    gemi(i, 'gemide', -470, 150, 1.05);
    ic(i, 'delik', DELIK, -470, 150, 1.05, '#1a120c', { cs: 0.3 });
    C('M -470 196 C -500 214 -520 236 -524 262 M -470 196 C -474 220 -476 244 -474 270 M -470 196 C -440 212 -424 236 -420 262', w(i, 'sızabilirdi') - 0.2, 0.5, { tr: { x: SX[i], y: SY }, w: 6, renk: '#dff0f7' });
    N([[SX[i] - 500, SY + 210, 6], [SX[i] - 470, SY + 222, 7], [SX[i] - 440, SY + 214, 5]], w(i, 'sızabilirdi'), 0.6, { renk: '#9fc2dc' });
    yz(i, 'delik', 'Bir delik', -470, -260, 64, { kalin: 700, renk: K });
    yz(i, 'iyilik', 'iyilik edenlerin gemisinde', -470, -180, 44, { font: FONT.E });
  }
  {
    const i = 43;
    ar(i, 'boğmak', 'أَخَرَقْتَهَا لِتُغْرِقَ أَهْلَهَا', 0, -300, 64);
    yz(i, 'boğmak', '“İçindekileri boğmak için mi deldin onu?”', 0, -200, 46, { ofs: 0.6 });
    yz(i, 'kötü', 'çok kötü bir iş', 0, -130, 46, { font: FONT.E, renk: K });
    kay(i, 'kehf', 'Kehf 18:71 (özet)', 0, -70);
    yz(i, 'dayanamadı', '!', -520, 160, 140, { kalin: 700, renk: K });
    gemi(i, 'deldin', 120, 230, 0.6, { yelkensiz: 1 });
    ic(i, 'deldin', DELIK, 120, 230, 0.6, '#1a120c', { cs: 0.3, ofs: 0.8 });
  }
  {
    const i = 44;
    yz(i, 'hatırlattı', '“Ben sana,', 0, -240, 60, { font: FONT.E });
    yz(i, 'sabredemezsin', 'benimle sabredemezsin demedim mi?”', 0, -150, 54, { font: FONT.E, renk: K });
    kay(i, 'demedim', 'Kehf 18:72 (özet)', 0, -90, { ofs: 0.4 });
    ic(i, 'sakince', KUM, 0, 150, 1.0, null, { renk: A });
  }
  {
    const i = 45;
    yz(i, 'özür', '“Unuttuğum şey yüzünden beni kınama.”', 0, -300, 48, { font: FONT.E });
    kay(i, 'kınama', 'Kehf 18:73 (özet)', 0, -240);
    yz(i, 'ilk', '1. itiraz = unutma', 0, 20, 70, { kalin: 700, renk: K });
    kay(i, 'unutmaydı', 'Buhârî, İlim 122', 0, 90, { ofs: 0.3 });
    ic(i, 'unutmaydı', 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z', 0, 230, 0.9, '#f3e6c8', { ofs: 0.3 });
  }
  {
    const i = 46;
    yz(i, 'birinci', 'Birinci itiraz', -380, -260, 56, { kalin: 700 });
    ic(i, 'beğeni', BAS, 0, 0, 2.0, '#c0392b');
    yz(i, 'beğeni', 'BEĞEN', 0, 225, 50, { kalin: 700, harf: 4, ofs: 0.4 });
    yz(i, 'sıradaki', 'sıradaki daha zor', 400, -260, 50, { font: FONT.E, renk: K });
  }

  // ================= 5 · ÇOCUK (gece) =================
  {
    const i = 47;
    C(KESIK(-640, 220, 640, 200, 18), w(i, 'gemiden'), 1.2, { tr: { x: SX[i], y: SY }, renk: GA, w: 7 });
    const r = rastgele(47);
    C(CIMEN(1200, 80, r), w(i, 'çocuklar'), 1.0, { tr: { x: SX[i], y: SY + 120 }, renk: '#7fae86', w: 4 });
    ic(i, 'oyun', TOP, -200, 70, 1.2, '#c0392b');
    ic(i, 'oyun', TOP, 260, 80, 0.9, '#d4a437', { ofs: 0.4 });
    yz(i, 'çocuklar', 'çocuklar oynuyordu', 0, -260, 56, { font: FONT.E });
    N([[SX[i] - 500, SY - 330, 4], [SX[i] + 200, SY - 360, 5], [SX[i] + 560, SY - 300, 4], [SX[i] - 120, SY - 380, 3]], ls(i) + 0.3, 1.0, { renk: GM, parla: 1 });
  }
  {
    const i = 48;
    ic(i, 'karşılaştı', KANDIL, 0, 40, 1.4, '#c99a3a');
    ic(i, 'karşılaştı', ALEV, 222, -24, 0.35, '#f0a030', { ofs: 0.4, cs: 0.3 });
    B(ALEV, w(i, 'canını'), 0.6, '#2c3d5e', { tr: { x: SX[i] + 222, y: SY - 24, s: 0.36 }, op: 1 });
    yz(i, 'canını', 'bir can', 0, -260, 64, { kalin: 700, renk: GA });
    kay(i, 'kehf', 'Kehf 18:74', 0, 250);
  }
  {
    const i = 49;
    ar(i, 'tertemiz', 'أَقَتَلْتَ نَفْسًا زَكِيَّةً بِغَيْرِ نَفْسٍ', 0, -300, 64);
    yz(i, 'tertemiz', '“Tertemiz bir canı mı?”', 0, -200, 52, { kalin: 700, ofs: 0.6 });
    yz(i, 'fena', 'çok fena bir şey', 0, -120, 46, { font: FONT.E, renk: GA });
    kay(i, 'fena', 'Kehf 18:74 (özet)', 0, -60, { ofs: 0.5 });
    yz(i, 'sertti', '!', 0, 170, 160, { kalin: 700, renk: GA });
  }
  {
    const i = 50;
    gemi(i, 'gemi', -400, 60, 0.6, { yelkensiz: 1 });
    ic(i, 'tamir', TAHTA, -400, -60, 1.0, '#a0703a');
    yz(i, 'eşyaydı', 'eşya: onarılır', -400, 230, 46, { font: FONT.E });
    ic(i, 'candı', KALP, 380, 20, 1.6, '#c0392b');
    yz(i, 'geri', 'can: geri gelmez', 380, 230, 46, { font: FONT.E, renk: GA });
    yz(i, 'anlaşılırdır', 'Mûsâ’nın öfkesi anlaşılır', 0, -300, 50, { kalin: 700 });
  }
  {
    const i = 51;
    yz(i, 'keskin', '“SANA,', 0, -220, 80, { kalin: 700, renk: GA });
    cizik(i, 'sana', 0, -190, 300, { ofs: 0.4 });
    yz(i, 'sabredemezsin', 'benimle sabredemezsin demedim mi?”', 0, -100, 54, { font: FONT.E });
    kay(i, 'demedim', 'Kehf 18:75 (özet)', 0, -40, { ofs: 0.4 });
    ic(i, 'aynı', KUM, 0, 180, 0.9, null, { renk: GA });
  }
  {
    const i = 52;
    yz(i, 'sınır', 'kendine bir sınır', 0, -320, 56, { kalin: 700 });
    C('M -600 0 L 600 0', w(i, 'sınır') + 0.3, 0.6, { tr: { x: SX[i], y: SY - 60 }, renk: GA, w: 9 });
    yz(i, 'sorarsam', '“Bir daha sorarsam,', 0, 60, 52, { font: FONT.E });
    yz(i, 'arkadaşlık', 'benimle arkadaşlık etme.”', 0, 140, 52, { font: FONT.E, renk: GA });
    kay(i, 'kehf', 'Kehf 18:76 (özet)', 0, 200);
  }
  {
    const i = 53;
    yz(i, 'vahiyle', 'yalnız vahiyle bilinen', 0, -300, 54, { kalin: 700 });
    isik(i, 'vahiyle', 0, -40, 400, { op: 0.6 });
    ic(i, 'örnek', 'M -200 -60 L 200 -60 L 200 60 L -200 60 Z', 0, 60, 1.6, '#3a4a6a');
    yz(i, 'örnek', 'kimseye örnek değil', 0, 50, 50, { renk: GM, ofs: 0.3 });
    yz(i, 'hüküm', 'kimseye hüküm değil', 0, 120, 50, { renk: GA });
    yz(i, 'özel', 'özel bir durum', 0, 270, 50, { font: FONT.E });
  }
  {
    const i = 54;
    yz(i, 'hızır', '“…kendi isteğimle değil”', -300, -140, 54, { font: FONT.E });
    kay(i, 'sözüyle', 'Kehf 18:82 · birazdan', -300, -80);
    C(KESIK(0, 160, 680, 100, 10), w(i, 'son'), 0.9, { tr: { x: SX[i], y: SY }, renk: GA, w: 7 });
    yz(i, 'durak', 'son durak', 420, -40, 60, { kalin: 700, renk: GA });
  }

  // ================= 6 · YIKILMAK ÜZERE DUVAR =================
  {
    const i = 55;
    ev(i, 'köye', -480, 60, 1.2);
    ev(i, 'köye', -180, 80, 1.0, { ofs: 0.4, renk: '#cfae7e' });
    ev(i, 'köye', 120, 60, 1.2, { ofs: 0.8 });
    yz(i, 'köye', 'bir köy', -180, -260, 56, { font: FONT.E });
    ic(i, 'yiyecek', EKMEK, 470, 40, 1.4, '#d9a060');
    yz(i, 'yiyecek', 'yiyecek istediler', 470, 190, 46, { font: FONT.E });
  }
  {
    const i = 56;
    ic(i, 'kapılar', KAPI, -380, 0, 1.6, '#7a4a22');
    ic(i, 'kapandı', 'M -70 0 L 70 0', -380, 30, 1.6, null, { renk: K, w: 10 });
    yz(i, 'reddetti', 'misafir edilmediler', -380, -280, 50, { kalin: 700, renk: K });
    ic(i, 'sofra', 'M -200 0 C -200 40 200 40 200 0 Z', 380, 40, 1.4, '#c9a46a');
    ic(i, 'açılmadı', CARPI, 380, 20, 1.2, null, { renk: K, w: 8 });
    yz(i, 'sofra', 'boş sofra', 380, 190, 46, { font: FONT.E });
  }
  {
    const i = 57;
    yz(i, 'vermez', 'köyün adı verilmez', 0, -300, 54, { kalin: 700 });
    ev(i, 'köyün', -300, 80, 1.0);
    ev(i, 'köyün', 0, 90, 0.9, { ofs: 0.3 });
    ic(i, 'çevirdiklerini', OK, 380, 80, 1.0, null, { renk: K, w: 7, r: 180 });
    yz(i, 'çevirdiklerini', 'geri çevrildiler', 380, 230, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 58;
    duvar(i, 'duvar', -40, 60, 1.1, { r: -9 });
    ar(i, 'yıkılmak', 'جِدَارًا يُرِيدُ أَنْ يَنْقَضَّ فَأَقَامَهُ', 0, -310, 60);
    yz(i, 'yıkılmak', 'yıkılmak üzere bir duvar', 0, -220, 46, { ofs: 0.6 });
    kay(i, 'kehf', 'Kehf 18:77 (özet)', 0, -170);
    yz(i, 'düzeltti', 'düzeltti', 520, 100, 56, { font: FONT.E, renk: K });
  }
  {
    const i = 59; // kapak B: sağ yarı sade
    duvar(i, 'eğri', -620, 80, 0.7, { r: -9 });
    ic(i, 'doğruldu', OK, -470, -170, 0.45, null, { renk: A, w: 6 });
    duvar(i, 'doğruldu', -320, 80, 0.7, { ofs: 0.4 });
    yz(i, 'taşlar', 'eğri → dik', -470, -250, 56, { kalin: 700, renk: K });
    yz(i, 'çeviren', 'kapıdan çeviren köyde', -470, 300, 44, { font: FONT.E });
  }
  {
    const i = 60;
    yz(i, 'ücret', '“İsteseydin bir ücret alabilirdin.”', 0, -300, 52, { font: FONT.E });
    kay(i, 'ücret', 'Kehf 18:77 (özet)', 0, -240, { ofs: 0.8 });
    ic(i, 'ücret', 'M -90 0 C -90 -50 90 -50 90 0 C 90 50 -90 50 -90 0 Z M -40 0 L 40 0', -380, 40, 1.3, '#e8b84a');
    ic(i, 'doyurmayan', EKMEK, 0, 60, 1.1, '#d9a060');
    ic(i, 'doyurmayan', CARPI, 0, 40, 1.0, null, { renk: K, w: 8, ofs: 0.4 });
    ic(i, 'karşılıksız', KALP, 380, 40, 1.4, '#c0392b');
    yz(i, 'iyilik', 'karşılıksız iyilik?', 380, 200, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 61;
    yz(i, 'üçüncü', '3. SORU', 0, -280, 96, { kalin: 700, renk: K, harf: 8 });
    ic(i, 'şart', 'M -160 0 L -20 0 M 20 0 L 160 0 M -20 0 L -30 -30 M 20 0 L 30 30', 0, 80, 2.0, null, { renk: K, w: 10 });
    yz(i, 'bozulmuştu', 'şart bozuldu', 0, 240, 56, { font: FONT.E });
  }
  {
    const i = 62;
    ar(i, 'ayrılmasıdır', 'هَذَا فِرَاقُ بَيْنِي وَبَيْنِكَ', 0, -300, 66);
    yz(i, 'ayrılmasıdır', '“İşte bu, aramızın ayrılmasıdır.”', 0, -200, 50, { kalin: 700, ofs: 0.6 });
    kay(i, 'kehf', 'Kehf 18:78 (özet)', 0, -140);
    C(KESIK(-80, 120, -640, 200, 8), w(i, 'ayrılmasıdır') + 0.4, 0.8, { tr: { x: SX[i], y: SY }, renk: A, w: 7 });
    C(KESIK(80, 120, 640, 200, 8), w(i, 'ayrılmasıdır') + 0.4, 0.8, { tr: { x: SX[i], y: SY }, renk: A, w: 7, kalemsiz: true });
    yz(i, 'içyüzünü', 'içyüzü', 0, 60, 64, { font: FONT.E, renk: K });
  }
  {
    const i = 63;
    gemi(i, 'zarar', -520, 60, 0.45, { yelkensiz: 1 });
    yz(i, 'zarar', 'iyilere zarar', -520, 200, 42, { font: FONT.E });
    ic(i, 'canın', KANDIL, 0, 60, 0.8, '#c99a3a');
    yz(i, 'canın', 'bir can', 0, 200, 42, { font: FONT.E });
    duvar(i, 'cimri', 520, 40, 0.45);
    yz(i, 'cimri', 'cimrilere iyilik', 520, 200, 42, { font: FONT.E });
    yz(i, 'perdenin', 'Peki perdenin arkası?', 0, -280, 60, { kalin: 700, renk: K });
  }

  // ================= 7 · PERDENİN ARKASI (gece) =================
  {
    const i = 64;
    ic(i, 'başa', PERDE, 0, 20, 1.0, '#7a2a2a');
    C(PERDE_C, w(i, 'başa') + 0.5, 0.6, { tr: { x: SX[i], y: SY + 20 }, w: 3, renk: '#3a1010', kalemsiz: true });
    yz(i, 'kötülük', 'A) Kötülük mü?', -470, -340, 50, { font: FONT.E });
    yz(i, 'iyilik', 'B) Görülmeyen bir iyilik mi?', 380, -340, 50, { font: FONT.E, renk: GA });
    isik(i, 'iyilik', 0, 20, 360, { op: 0.7 });
  }
  {
    const i = 65;
    yz(i, 'cevap', 'Cevap: B · İYİLİK', 0, -300, 76, { kalin: 700, renk: '#8fd1a5' });
    ic(i, 'iyilik', ONAY, 400, -310, 0.8, null, { renk: '#8fd1a5', w: 10 });
    gemi(i, 'cevap', 0, 140, 0.8, { ofs: 0.5 });
    isik(i, 'kurtaran', 0, 60, 400, { op: 0.6 });
    deniz(i, 'sahiplerini', 0, 220, 1200, { sira: 2 });
  }
  {
    const i = 66;
    ar(i, 'yoksul', 'أَمَّا السَّفِينَةُ فَكَانَتْ لِمَسَاكِينَ', 0, -320, 60);
    yz(i, 'yoksul', 'gemi yoksul insanlarındı', 0, -230, 44, { ofs: 0.6 });
    kay(i, 'kehf', 'Kehf 18:79 (özet)', 0, -175);
    gemi(i, 'gemi', -360, 150, 0.6);
    ic(i, 'kral', TAC, 400, 0, 1.3, '#d4a437');
    yz(i, 'zorla', 'her sağlam gemiye el koyan kral', 360, 140, 40, { font: FONT.E, renk: GA });
    deniz(i, 'denizde', -360, 210, 700, { sira: 2 });
  }
  {
    const i = 67;
    gemi(i, 'kusurlu', -380, 120, 0.75, { yelkensiz: 1 });
    ic(i, 'kusurlu', DELIK, -380, 120, 0.75, '#05080f', { cs: 0.3, ofs: 0.8 });
    ic(i, 'kralın', TAC, 380, -120, 0.8, '#d4a437');
    ic(i, 'geçip', OK, 380, 0, 0.9, null, { renk: GA, w: 6 });
    yz(i, 'geçip', 'geçip gittiler', 380, 70, 44, { font: FONT.E });
    ic(i, 'tahtayla', TAHTA, -380, -60, 1.1, '#a0703a');
    yz(i, 'tahtayla', 'bir tahtayla onarıldı', -380, -160, 44, { font: FONT.E, renk: GA });
    kay(i, 'hadise', 'Buhârî, Tefsîr 4725', 0, -300);
    yz(i, 'yamanır', 'kalas yamanır · gemi kalır', 0, 300, 48, { kalin: 700 });
  }
  {
    const i = 68;
    ev(i, 'anne', -380, 60, 1.4, { renk: '#7a6a52' });
    I(SX[i] - 318, SY + 60, 120, w(i, 'mümin'), 1.0, { op: 0.9 });
    yz(i, 'mümin', 'mümin bir anne baba', -380, -200, 46, { font: FONT.E });
    yz(i, 'azgınlık', 'azgınlık ve inkâr', 380, -60, 50, { kalin: 700, renk: GA });
    ic(i, 'korkulmuştu', 'M -160 0 C -60 -60 60 60 160 0', 380, 40, 1.0, null, { renk: GA, w: 6 });
    kay(i, 'kehf', 'Kehf 18:80 (özet)', 380, 120);
  }
  {
    const i = 69;
    ev(i, 'rableri', -380, 60, 1.3, { renk: '#7a6a52' });
    isik(i, 'merhametli', -380, 0, 360, { op: 0.75 });
    ic(i, 'evlat', KALP, 380, 0, 1.4, '#e8b84a');
    yz(i, 'temiz', 'daha temiz', 380, -180, 48, { kalin: 700 });
    yz(i, 'merhametli', 'daha merhametli', 380, 160, 48, { kalin: 700, renk: GA });
    kay(i, 'kehf', 'Kehf 18:81 (özet)', 380, 230);
  }
  {
    const i = 70;
    duvar(i, 'duvar', -300, -60, 0.8);
    sandik(i, 'hazine', -300, 210, 0.8);
    yz(i, 'yetim', 'iki yetim', 420, -140, 60, { kalin: 700, renk: GA });
    ic(i, 'babaları', KANDIL, 420, 60, 0.8, '#c99a3a');
    yz(i, 'salih', 'salih bir baba', 420, 190, 46, { font: FONT.E });
  }
  {
    const i = 71;
    sandik(i, 'hazinelerini', -380, 120, 1.0);
    yz(i, 'büyüyüp', 'büyüyünce kendileri çıkarsın', 0, -300, 50, { kalin: 700 });
    kay(i, 'istedi', 'Kehf 18:82 (özet)', 0, -240);
    duvar(i, 'yıkılsaydı', 380, 60, 0.55, { r: -12 });
    ic(i, 'koruyamazdı', CARPI, 380, 60, 1.4, null, { renk: GA, w: 8 });
    kay(i, 'tefsirlere', 'tefsirlere göre', 380, 230);
  }
  {
    const i = 72;
    ic(i, 'babalarının', AGAC, -300, 20, 1.2, '#3e6b4a', { renk: GM });
    yz(i, 'iyiliğiydi', 'babanın iyiliği', -300, 250, 50, { kalin: 700, renk: GA });
    sandik(i, 'yetimleri', 380, 120, 0.6);
    yz(i, 'gölge', 'sonrakilere gölge', 380, -120, 50, { font: FONT.E });
  }
  {
    const i = 73;
    ar(i, 'önemli', 'وَمَا فَعَلْتُهُ عَنْ أَمْرِي', 0, -280, 80);
    yz(i, 'isteğimle', '“Ben bunları kendi isteğimle yapmadım.”', 0, -160, 54, { kalin: 700, ofs: 0.5 });
    kay(i, 'kehf', 'Kehf 18:82 (özet)', 0, -95);
    isik(i, 'yapmadım', 0, 120, 520, { op: 0.6 });
    ic(i, 'yapmadım', ALEV_I, 0, 140, 1.6, '#f6c64a', { renk: GA });
  }

  // ================= 8 · BİR GAGA DOLUSU SU =================
  {
    const i = 74;
    yz(i, 'peki', 'Bu kıssa ne söylüyor?', 0, -310, 56, { kalin: 700 });
    ic(i, 'gördüğümüz', GOZ, -380, 40, 2.2, null, { w: 5 });
    yz(i, 'gördüğümüz', 'gördüğümüz', -380, 180, 48, { font: FONT.E });
    ic(i, 'tamamı', PERDE, 380, 40, 0.6, '#9a3a2a');
    yz(i, 'değildir', 'tamamı değil', 380, 260, 48, { font: FONT.E, renk: K });
  }
  {
    const i = 75;
    yz(i, 'itirazları', 'İtiraz anlaşılırdı', 0, -300, 56, { kalin: 700 });
    ic(i, 'gözünün', GOZ, -360, 40, 1.8, null, { w: 5 });
    ic(i, 'ölçüyle', 'M 0 -90 L 0 80 M -60 80 L 60 80 M -110 -60 L 110 -60 M -110 -60 L -140 10 L -80 10 Z M 110 -60 L 80 10 L 140 10 Z', 360, 40, 1.3, null, { renk: A, w: 5 });
    yz(i, 'doğru', 'herkesin bildiği ölçü', 360, 220, 46, { font: FONT.E });
  }
  {
    const i = 76;
    yz(i, 'hesap', 'perdenin arkasındaki hesap', 0, -320, 52, { kalin: 700, renk: K });
    gemi(i, 'gemi', -520, 80, 0.45);
    ic(i, 'kurtuldu', ONAY, -520, -100, 0.8, null, { renk: '#2e7d4f', w: 9 });
    ic(i, 'evlat', KALP, 0, 60, 1.0, '#e8b84a');
    ic(i, 'dilendi', ONAY, 0, -100, 0.8, null, { renk: '#2e7d4f', w: 9 });
    sandik(i, 'hazinesini', 520, 100, 0.55);
    ic(i, 'sakladı', ONAY, 520, -100, 0.8, null, { renk: '#2e7d4f', w: 9 });
  }
  {
    const i = 77;
    yz(i, 'dersi', 'Âlimlerin çoğuna göre ders:', 0, -300, 50, { font: FONT.E });
    yz(i, 'kayıp', 'Her kayıp göründüğü gibi', 0, -180, 60, { kalin: 700 });
    yz(i, 'olmayabilir', 'bir kayıp olmayabilir.', 0, -100, 60, { kalin: 700, renk: K });
    ic(i, 'kayıp', KUM, 0, 160, 1.0, null, { renk: A });
    isik(i, 'olmayabilir', 0, 140, 320, { op: 0.5 });
  }
  {
    const i = 78;
    ic(i, 'kapı', KAPI, -380, 20, 1.8, '#7a4a22');
    ic(i, 'kapanır', 'M -70 0 L 70 0', -380, 40, 1.8, null, { renk: K, w: 8 });
    yz(i, 'görürüz', 'kapanan kapı', -380, 300, 46, { font: FONT.E });
    sandik(i, 'korunduğunu', 380, 100, 0.8);
    yz(i, 'anlarız', 'sonra anlaşılan', 380, 300, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 79;
    yz(i, 'rahmet', '“Allah Mûsâ’ya rahmet etsin.”', 0, -300, 56, { font: FONT.E, renk: K });
    yz(i, 'keşke', '“Keşke sabretseydi de', 0, -190, 48, { font: FONT.E });
    yz(i, 'haberlerinden', 'bize daha fazlası anlatılsaydı.”', 0, -120, 48, { font: FONT.E });
    kay(i, 'buhârî', 'Buhârî, İlim 122', 0, -60);
    ic(i, 'anlattıktan', KITAP, 0, 160, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'anlattıktan') + 0.7, 0.4, { tr: { x: SX[i], y: SY + 160 }, w: 2.4 });
  }
  {
    const i = 80;
    deniz(i, 'denizden', 0, 160, 1500, { sira: 4, h: 240 });
    serce(i, 'serçe', -300, -60, 1.3, { r: 25 });
    ic(i, 'gaga', DAMLA, -190, 80, 1.0, '#6fa3bf', { renk: '#2f6f96' });
    yz(i, 'bilgisi', 'iki büyük kulun bilgisi', -300, -280, 48, { font: FONT.E });
    yz(i, 'allah', 'Allah’ın bilgisi yanında', 300, -200, 52, { kalin: 700, renk: K });
    yz(i, 'kadardı', 'bir gaga dolusu su', 300, -120, 52, { kalin: 700, renk: '#2f6f96' });
  }
  {
    const i = 81;
    yz(i, 'asıl', 'Asıl ders', 0, -310, 64, { kalin: 700, renk: K });
    yz(i, 'bildiğini', '“Her şeyi biliyorum” diyen biri değil', 0, -160, 50, { font: FONT.E });
    ic(i, 'bildiğini', CARPI, -560, -170, 0.6, null, { renk: K, w: 8, ofs: 0.6 });
    ic(i, 'öğrenci', KITAP, 0, 100, 1.0, '#e9d6a8');
    ic(i, 'öğrenci', KANDIL, 300, 140, 0.5, '#c99a3a', { ofs: 0.3 });
    yz(i, 'kabul', 'bilmediğini kabul eden bir öğrenci', 0, 270, 50, { kalin: 700 });
  }
  {
    const i = 82; // bitiş: sağ yarı boş
    yz(i, 'sen', 'Sonradan hayırlı çıkan', -470, -250, 52, { kalin: 700 });
    yz(i, 'kayıp', 'bir kayıp yaşadın mı?', -470, -170, 52, { kalin: 700, renk: K });
    ic(i, 'yorumlarda', 'M -200 -80 L 200 -80 L 200 60 L -40 60 L -100 120 L -100 60 L -200 60 Z', -470, 80, 1.0, '#f3e6c8');
    yz(i, 'yorumlarda', 'yorumlarda anlat', -470, 90, 44, { font: FONT.E, ofs: 0.2 });
  }
  {
    const i = 83; // bitiş ekranı: sağ yarı boş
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
    const p = i - 1, bitP = ls(i) - (yeniBolum(i) ? 1.0 : 0.55);
    kamera.push({ t: Math.max(bitP, ls(p) + 0.6), x: SX[p], y: SY + 8, z: 1.0 }); // bekleme (sayfa içinde hafif kayma)
    kamera.push({ t: ls(i) + (yeniBolum(i) ? 0.3 : 0.25), x: SX[i], y: SY - 6, z: 1.03 }); // uçuş
  }
  kamera.push({ t: le(n - 1) + 6, x: SX[n - 1], y: SY + 6, z: 1.0 });
  kamera.sort((p, q) => p.t - q.t);
  for (let i = 1; i < kamera.length; i++) if (kamera[i].t < kamera[i - 1].t) kamera[i].t = kamera[i - 1].t;

  const sesler = BOL.slice(1).map(([s]) => ({ t: ls(s) - 1.3, type: 'whoosh', gain: 0.45 }));
  sesler.push({ t: w(25, 'rahmet') - 0.4, type: 'nur', dur: 2.4 }, { t: w(73, 'önemli') - 0.4, type: 'nur', dur: 2.2 }, { t: w(65, 'cevap') - 0.4, type: 'nur', dur: 2.0 });
  const bolumler = BOL.map(([s, m]) => ({ t: s === 0 ? 0.3 : ls(s), metin: m }));
  return { ops, kamera, sesler, bolumler };
}

// arka plan rengi kamera x'ine bağlı (sayfa konumlarıyla eşleşir): krem; Çocuk ve Perdenin arkası bölümleri gece mavisi
const KR = [239, 228, 204], GC = [13, 22, 38];
const _sx = sayfaX(SATIR_SAYISI);
export const ARKA = [
  [0, KR], [_sx[46] + 900, KR], [_sx[47] - 900, GC], [_sx[54] + 900, GC], [_sx[55] - 900, KR],
  [_sx[63] + 900, KR], [_sx[64] - 900, GC], [_sx[73] + 900, GC], [_sx[74] - 900, KR], [_sx[83] + 3000, KR],
];
