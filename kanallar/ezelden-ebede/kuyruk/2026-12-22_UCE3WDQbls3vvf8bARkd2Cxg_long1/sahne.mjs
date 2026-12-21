// Ezelden Ebede · "Ateş Pamuğu Yakar mı? Gazâlî ile İbn Rüşd" (uzun, 1920x1080).
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez; Gazâlî, İbn Rüşd ve diğer kişiler de yüzsüz: yalnız mekân, nesne, ışık ve yazı.
// Yerleşim: her satır tuvalde kendi "sayfasında" (x ekseninde 1.500 px arayla; bölüm aralarında 2.400 px). Her sayfa
// satır başlarken suluboya bir zeminle açılır (boş kare olmasın), sonra söylenen nesneler o kelimede çizilir.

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

// ---------- çizim varlıkları (yerel koordinat, yaklaşık ±200) ----------
const SORU = 'M -80 -110 C -80 -200 90 -205 90 -110 C 90 -50 0 -45 0 20 L 0 60 ' + daire(0, 118, 14);
const BAS = 'M -60 10 L -30 10 L -30 75 L -60 75 Z M -30 15 C -10 0 0 -20 5 -45 C 8 -62 30 -60 30 -40 C 30 -25 25 -10 22 0 L 55 0 C 72 0 75 18 65 26 C 75 34 72 48 62 52 C 70 60 64 74 54 75 L -30 75';
const ZIL = 'M 0 -70 C -45 -70 -50 -30 -50 0 L -50 35 L -65 55 L 65 55 L 50 35 L 50 0 C 50 -30 45 -70 0 -70 Z M -14 62 C -10 80 10 80 14 62 M 0 -70 L 0 -82';
const PAYLAS = 'M -60 50 C -60 -10 -10 -30 30 -30 L 30 -60 L 75 -10 L 30 40 L 30 10 C 0 10 -40 20 -60 50 Z';
const KAMIS = 'M -190 -9 L 120 -11 L 175 0 L 120 11 L -190 9 Z';
const HOKKA = 'M -62 -28 C -66 -60 66 -60 62 -28 L 74 48 C 74 74 -74 74 -74 48 Z M -26 -50 L -28 -78 L 28 -78 L 26 -50';
const KITAP = 'M 0 -60 C -60 -82 -130 -76 -172 -54 L -172 72 C -130 52 -60 46 0 66 Z M 0 -60 C 60 -82 130 -76 172 -54 L 172 72 C 130 52 60 46 0 66 Z';
let KITAP_S = '';
for (let i = 0; i < 6; i++) { const y = -34 + i * 18; KITAP_S += `M -150 ${y + 6} C -110 ${y - 8} -60 ${y - 8} -22 ${y + 4} M 22 ${y + 4} C 60 ${y - 8} 110 ${y - 8} 150 ${y + 6} `; }
const AY = 'M 0 -44 A 44 44 0 1 0 0 44 A 34 34 0 1 1 0 -44 Z';
const KALP = 'M 0 60 C -90 0 -80 -70 -30 -70 C -10 -70 0 -55 0 -45 C 0 -55 10 -70 30 -70 C 80 -70 90 0 0 60 Z';
const TERAZI = 'M 0 -90 L 0 80 M -60 80 L 60 80 M -110 -60 L 110 -60 M -110 -60 L -140 10 M -110 -60 L -80 10 M 110 -60 L 80 10 M 110 -60 L 140 10 ' + daire(0, -95, 10);
const KEFE = 'M -150 10 C -150 42 -70 42 -70 10 Z M 70 10 C 70 42 150 42 150 10 Z';
const GOZ = 'M -60 0 C -35 -34 35 -34 60 0 C 35 34 -35 34 -60 0 Z ' + daire(0, 0, 15);
const GOZ_K = 'M -60 0 C -35 22 35 22 60 0 M -40 14 L -48 30 M 0 19 L 0 38 M 40 14 L 48 30';
const ONAY = 'M -60 0 L -20 40 L 70 -50';
const CARPI = 'M -50 -50 L 50 50 M 50 -50 L -50 50';
const OK = 'M -130 0 L 130 0 M 88 -36 L 130 0 L 88 36';
const PAMUK = yol(puruz(0, 0, 150, 92, 56, 0.34, rastgele(3)), true);
const PAMUK_I = yol(puruz(-20, -10, 80, 40, 30, 0.4, rastgele(8)));
const ALEV = 'M 0 -170 C 50 -100 110 -60 90 10 C 80 60 40 90 0 90 C -40 90 -80 60 -90 10 C -110 -60 -40 -80 0 -170 Z';
const ALEV_I = 'M 0 -60 C 25 -20 45 0 38 35 C 32 60 -32 60 -38 35 C -45 0 -20 -30 0 -60 Z';
const ODUN = 'M -150 110 L 150 70 L 156 92 L -144 132 Z M -150 70 L 150 110 L 144 132 L -156 92 Z';
const KANDIL = 'M -150 20 C -140 85 120 85 140 20 C 110 -12 -120 -12 -150 20 Z M 140 22 L 205 -6 L 214 10 L 150 44 M -150 30 C -205 18 -212 74 -158 66 M -40 -2 C -40 -22 40 -22 40 -2';
const KUBBE = (() => {
  let d = 'M -260 130 L -260 -20 L 260 -20 L 260 130 Z M -190 -20 C -190 -210 190 -210 190 -20 M 0 -160 L 0 -220 M -14 -226 C -4 -246 22 -240 12 -222 ';
  for (let k = -2; k <= 2; k++) { const x = k * 95 - 26; d += `M ${x} 130 L ${x} 50 C ${x} 14 ${x + 52} 14 ${x + 52} 50 L ${x + 52} 130 `; }
  return d + 'M 300 130 L 300 -250 L 340 -250 L 340 130 M 288 -190 L 352 -190 M 300 -250 L 320 -320 L 340 -250';
})();
const DUVAR = 'M -260 130 L -260 -20 L 260 -20 L 260 130 Z M 300 130 L 300 -250 L 340 -250 L 340 130 Z';
const NEHIR = (() => { let d = ''; for (let j = 0; j < 4; j++) { const y = j * 26; d += `M -520 ${y} C -400 ${y - 14} -300 ${y + 14} -180 ${y} C -60 ${y - 14} 60 ${y + 14} 180 ${y} C 300 ${y - 14} 400 ${y + 14} 520 ${y} `; } return d; })();
const RAHLE = 'M -150 70 L 150 -50 M -150 -50 L 150 70 M -160 -50 C -80 -90 -20 -70 0 -40 C 20 -70 80 -90 160 -50';
const SATIR = (n, en) => { let d = ''; for (let i = 0; i < n; i++) d += `M ${-en / 2} ${i * 34} C ${-en / 6} ${i * 34 - 6} ${en / 6} ${i * 34 + 6} ${en / 2 - (i % 3) * 30} ${i * 34} `; return d; };
const GUNES = (() => { let d = daire(0, 0, 70) + ' '; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; d += `M ${f1(Math.cos(a) * 92)} ${f1(Math.sin(a) * 92)} L ${f1(Math.cos(a) * 130)} ${f1(Math.sin(a) * 130)} `; } return d; })();
const DUNYA = daire(0, 0, 120) + ' ' + yol(puruz(-30, -30, 50, 36, 20, 0.4, rastgele(5)), true) + ' ' + yol(puruz(50, 40, 40, 28, 18, 0.4, rastgele(6)), true);
const TOP = daire(0, 0, 70) + ' ' + daire(0, 0, 26);
const SISE = 'M -20 -110 L 20 -110 L 20 -70 C 70 -50 70 110 50 110 L -50 110 C -70 110 -70 -50 -20 -70 Z M -50 20 L 50 20';
const BASAK = (() => { let d = 'M 0 150 C 4 60 -4 -40 0 -130 '; for (let k = 0; k < 6; k++) { const y = -110 + k * 32; d += `M 0 ${y} C -30 ${y - 4} -38 ${y - 26} -26 ${y - 34} C -10 ${y - 26} -4 ${y - 12} 0 ${y} M 0 ${y + 10} C 30 ${y + 6} 38 ${y - 16} 26 ${y - 24} C 10 ${y - 16} 4 ${y - 2} 0 ${y + 10} `; } return d; })();
const CAYDANLIK = 'M -100 100 C -120 0 -90 -80 0 -80 C 90 -80 120 0 100 100 Z M 100 10 C 150 0 170 -40 190 -60 M -100 0 C -150 -10 -150 60 -100 60 M -30 -80 C -30 -110 30 -110 30 -80';
const AGAC = 'M -20 160 L -14 20 C -60 0 -80 -40 -40 -60 M 20 160 L 14 20 C 60 0 80 -40 40 -60 ' + yol(puruz(0, -90, 170, 110, 48, 0.3, rastgele(12)), true);
const MINARE = 'M -40 300 L -40 -200 L 40 -200 L 40 300 Z M -62 -120 L 62 -120 L 62 -98 L -62 -98 Z M -40 -200 L 0 -310 L 40 -200 M -12 -40 L -12 20 L 12 20 L 12 -40 Z';
const KAPI = 'M -70 140 L -70 -40 C -70 -120 70 -120 70 -40 L 70 140 Z M 0 -100 L 0 140 ' + daire(-22, 30, 6) + ' ' + daire(22, 30, 6);
const KOPRU = (() => { let d = 'M -460 -40 L 460 -40 L 460 -10 L -460 -10 Z '; for (let k = 0; k < 6; k++) { const x = -460 + k * 153; d += `M ${x} -10 L ${x} 90 M ${x + 20} 90 C ${x + 20} 20 ${x + 133} 20 ${x + 133} 90 `; } return d + 'M 458 -10 L 458 90'; })();
const TABUT = 'M -170 0 C -160 -80 160 -80 170 0 Z M -220 0 L 220 0 M -200 0 L -200 36 M 200 0 L 200 36 M -120 -40 C -60 -60 60 -60 120 -40';
const YIGIN = (() => { let d = ''; for (let k = 0; k < 5; k++) { const y = -k * 34, x = ((k * 37) % 30) - 15; d += `M ${x - 120} ${y} L ${x + 120} ${y} L ${x + 120} ${y - 30} L ${x - 120} ${y - 30} Z M ${x - 100} ${y - 15} L ${x + 60} ${y - 15} `; } return d; })();
const ZINCIR = (() => { let d = ''; for (let k = 0; k < 5; k++) { const x = -240 + k * 120; d += k % 2 ? `M ${x - 60} 0 C ${x - 60} -26 ${x + 60} -26 ${x + 60} 0 C ${x + 60} 26 ${x - 60} 26 ${x - 60} 0 ` : `M ${x - 64} 0 C ${x - 64} -40 ${x + 64} -40 ${x + 64} 0 C ${x + 64} 40 ${x - 64} 40 ${x - 64} 0 `; } return d; })();
const TUTULMA_G = daire(0, 0, 120);
const HARITA = 'M -600 -40 C -520 -90 -420 -60 -330 -20 C -250 10 -160 -40 -60 -10 C 40 20 120 -30 220 0 C 320 30 420 -10 520 20 M -600 60 C -500 40 -420 90 -320 80 C -200 70 -120 110 0 90 C 120 70 200 120 320 100';
const KUM = (() => { let d = 'M -80 -120 L 80 -120 M -80 120 L 80 120 M -70 -120 C -70 -40 -10 -20 -10 0 C -10 20 -70 40 -70 120 M 70 -120 C 70 -40 10 -20 10 0 C 10 20 70 40 70 120'; return d; })();
const IKILI = 'M -200 -20 L -40 -20 L -40 20 L -200 20 Z M 40 -20 L 200 -20 L 200 20 L 40 20 Z';
const BEYIT = 'M -300 0 C -150 -14 150 14 300 0';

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

  // ---------- bölümler ve sayfa konumları ----------
  const BOL = [[0, 'SORU'], [5, 'BAĞDAT, 1095'], [14, 'PAMUK VE ATEŞ'], [23, 'ÂDET VE MUCİZE'], [35, 'SUSAN DİL'], [44, "KURTUBA'DAN CEVAP"], [52, 'AKLI İNKÂR ETMEK'], [62, 'TUTULMA'], [71, 'KİTAPLAR VE TABUT'], [78, '650 YIL SONRA']];
  const GECE_BOL = new Set([3, 4, 7]);
  const bolumNo = (i) => { let b = 0; BOL.forEach(([s], j) => { if (i >= s) b = j; }); return b; };
  const n = lines.length;
  const SX = []; let x = 960;
  for (let i = 0; i < n; i++) { if (i > 0) x += BOL.some(([s]) => s === i) ? 2400 : 1500; if (i === n - 1) x += 900; SX.push(x); }
  const SY = 540;
  const gece = (i) => GECE_BOL.has(bolumNo(i));
  const ink = (i) => (gece(i) ? GM : M), vurgu = (i) => (gece(i) ? GA : K), altin = (i) => (gece(i) ? GA : A);

  // ---------- yardımcılar: sayfa içi göreli konum (dx, dy) ----------
  // ic: çizgi → (tarama) → boya; kelime söylenirken başlar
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

  // her sayfa: satır başlarken (kamera gelirken) suluboya zemin → hiçbir an boş kare kalmaz
  const SOLDA = new Set([15, 16, 36, 37, 53, 54, 87, 88]); // kapak kareleri ve bitiş ekranı: sağ yarı sade
  for (let i = 0; i < n; i++) {
    const r = rastgele(100 + i), sol = SOLDA.has(i);
    const cx = SX[i] + (sol ? -470 : 0), rx = sol ? 430 : 820;
    const renk = gece(i) ? '#2c3d5e' : ['#e2c79a', '#dcc3a0', '#e6cf9f', '#d9c0a4'][i % 4];
    B(yol(puruz(cx, SY - 20, rx, 400, 64, 0.12, r), true), Math.max(0, ls(i) - 0.45), 0.9, renk, { op: gece(i) ? 0.75 : 0.62, z: -3 });
  }

  // ================= 0 · SORU =================
  {
    B(daire(0, 0, 170), 0, 0.9, '#e8c77a', { tr: { x: SX[0] - 560, y: SY - 40 }, op: 0.7 });
    C(SORU, 0.05, 0.8, { tr: { x: SX[0] - 560, y: SY - 40, s: 1.25 }, w: 20, renk: K });
    yz(0, 'dokuz', 'Bağdat, 1095', 180, -330, 46, { renk: A, kalin: 700, harf: 6, s: 0.5 });
    ic(0, 'ateşin', ALEV, 60, -80, 0.9, '#e0782a', { fd: ALEV });
    B(ALEV_I, w(0, 'ateşin') + 0.5, 0.5, '#f6c64a', { tr: { x: SX[0] + 60, y: SY - 60, s: 0.9 } });
    ic(0, 'pamuğu', PAMUK, 400, -40, 0.75, '#fbf6ea', { tara: 1 });
    C(PAMUK_I, w(0, 'pamuğu') + 0.5, 0.4, { tr: { x: SX[0] + 400, y: SY - 40, s: 0.75 }, renk: '#a89a80', w: 2.5, kalemsiz: true });
    ic(0, 'yakmadığını', CARPI, 230, -60, 1.1, null, { renk: K, w: 9 });
    yz(0, 'sence', 'A) Bilime mi karşıydı?', -60, 200, 56, { font: FONT.E, renk: M });
    yz(0, 'yoksa', 'B) Görmediğimiz bir şeyi mi görüyordu?', 0, 300, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 1;
    yz(i, 'cevabı', 'Cevap: videonun sonunda', 0, -300, 60, { font: FONT.E, renk: K });
    cizik(i, 'cevabı', 0, -270, 640, { ofs: 1.0 });
    ic(i, 'beğen', BAS, -260, 20, 1.5, '#c0392b');
    yz(i, 'beğen', 'BEĞEN', -260, 200, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    ic(i, 'abone', ZIL, 260, 20, 1.5, '#d4a437');
    yz(i, 'abone', 'ABONE OL', 260, 200, 42, { kalin: 700, harf: 4, ofs: 0.4 });
    ic(i, 'yolculuk', KUM, 0, 40, 1.1, null, { renk: A, w: 4 });
    yz(i, 'dokuz', '900 yıllık yolculuk', 0, 340, 46, { font: FONT.E });
  }
  {
    const i = 2;
    yz(i, 'gazâlî', 'GAZÂLÎ', -430, -290, 84, { kalin: 700, harf: 8, renk: K });
    ic(i, 'gazâlî', KANDIL, -430, -60, 1.0, '#c99a3a', { ofs: 0.3 });
    ic(i, 'gazâlî', ALEV, -225, -170, 0.25, '#f0a030', { ofs: 0.8, cs: 0.3 });
    yz(i, 'gazâlî', 'Bağdat · 1095', -430, 120, 40, { font: FONT.E, ofs: 0.6 });
    ic(i, 'seksen', OK, 0, -80, 1.0, null, { renk: A, w: 6 });
    yz(i, 'seksen', '85 yıl sonra', 0, -150, 40, { renk: A, italik: 1 });
    yz(i, 'endülüs', 'İBN RÜŞD', 430, -290, 84, { kalin: 700, harf: 8, renk: K });
    ic(i, 'endülüs', KITAP, 430, -60, 1.0, '#e9d6a8', { ofs: 0.2 });
    C(KITAP_S, w(i, 'endülüs') + 0.7, 0.4, { tr: { x: SX[i] + 430, y: SY - 60 }, w: 2.5, renk: M });
    yz(i, 'kadı', 'Endülüs · kadı', 430, 120, 40, { font: FONT.E });
  }
  {
    const i = 3;
    yz(i, 'iki', 'İki dev', 0, -320, 64, { kalin: 700 });
    ic(i, 'pamuk', PAMUK, -320, -40, 0.9, '#fbf6ea', { tara: 1 });
    ic(i, 'ateş', ALEV, 320, -60, 1.0, '#e0782a');
    B(ALEV_I, w(i, 'ateş') + 0.6, 0.5, '#f6c64a', { tr: { x: SX[i] + 320, y: SY - 40, s: 1.0 } });
    ic(i, 'ateş', ODUN, 320, -60, 1.0, '#7a5230', { ofs: 0.2 });
    yz(i, 'ünlü', 'en ünlü tartışmalardan biri', 0, 250, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 4;
    yz(i, 'eskimedi', 'sorusu hiç eskimedi', 0, -235, 40, { font: FONT.E, renk: K });
    yz(i, 'felsefe', 'Bugün hâlâ okunuyor', 0, -320, 56, { kalin: 700 });
    ic(i, 'derslerinde', RAHLE, -380, -40, 1.0, '#a0703a');
    ic(i, 'derslerinde', KITAP, -380, -110, 0.6, '#f2e4c0', { ofs: 0.4 });
    ic(i, 'anlıyor', GOZ, 120, 0, 2.0, null, { w: 5 });
    yz(i, 'anlıyor', 'Anlıyor muyuz?', 120, 160, 50, { font: FONT.E });
    ic(i, 'alışıyor', KUM, 470, -10, 0.9, null, { renk: A });
    yz(i, 'alışıyor', 'Alışıyor muyuz?', 470, 160, 50, { font: FONT.E, renk: K });
  }

  // ================= 1 · BAĞDAT, 1095 =================
  {
    const i = 5;
    yz(i, 'yıl', '1095', -520, -320, 96, { kalin: 700, renk: K, harf: 6 });
    ic(i, 'bağdat', DUVAR, 0, -20, 1.2, '#d9b98a', { tara: 1, cs: 0.4 });
    C(KUBBE, w(i, 'bağdat') + 0.1, 0.9, { tr: { x: SX[i], y: SY - 20, s: 1.2 }, w: 4.5 });
    B('M -190 -20 C -190 -210 190 -210 190 -20 Z', w(i, 'ilim') , 0.6, '#5f8fa6', { tr: { x: SX[i], y: SY - 20, s: 1.2 } });
    ic(i, 'dicle', NEHIR, 0, 230, 1.3, null, { renk: '#3d7ea6', w: 4 });
    B('M -540 -10 L 540 -10 L 540 100 L -540 100 Z', w(i, 'dicle') + 0.3, 0.6, '#7fb0c8', { tr: { x: SX[i], y: SY + 230, s: 1.3 }, op: 0.6 });
    yz(i, 'nizâmiye', 'NİZÂMİYE MEDRESESİ', 0, -330, 50, { kalin: 700, harf: 4, renk: A });
  }
  {
    const i = 6;
    yz(i, 'medresenin', 'En ünlü hocası', 0, -330, 52, { font: FONT.E });
    yz(i, 'ebû', 'Ebû Hâmid Gazâlî', 0, -230, 76, { kalin: 700, renk: K });
    cizik(i, 'ebû', 0, -200, 620, { ofs: 1.0 });
    ic(i, 'otuzlu', KUM, -430, 60, 0.9, null, { renk: A });
    yz(i, 'otuzlu', 'otuzlu yaşların sonu', -430, 240, 42, { font: FONT.E });
    ic(i, 'horasan', HARITA, 280, 60, 0.6, null, { renk: '#5a7d8c', w: 3 });
    N([[SX[i] + 140, SY + 40, 9], [SX[i] + 420, SY + 30, 11]], w(i, 'tûs'), 0.5, { renk: K });
    yz(i, 'tûs', 'TÛS', 420, -20, 50, { kalin: 700, renk: K, harf: 6 });
    yz(i, 'horasan', 'Horasan', 280, 200, 44, { font: FONT.E });
  }
  {
    const i = 7;
    ic(i, 'ders', RAHLE, -380, 40, 1.1, '#a0703a');
    ic(i, 'ders', KITAP, -380, -40, 0.65, '#f2e4c0', { ofs: 0.4 });
    const r = rastgele(77); const pts = []; for (let k = 0; k < 40; k++) { const a = Math.PI * (0.05 + 0.9 * r()), R = 260 + r() * 70; pts.push([SX[i] - 380 + Math.cos(a) * R, SY + 60 + Math.sin(a) * R * 0.4, 9]); }
    N(pts, w(i, 'kalabalık'), 1.2, { renk: '#6b4a2a' });
    yz(i, 'kalabalık', 'kalabalık bir ders halkası', -380, -300, 44, { font: FONT.E });
    yz(i, 'vezir', 'Vezir Nizâmülmülk', 380, -200, 56, { kalin: 700, renk: K });
    ic(i, 'atamış', KAMIS, 380, 0, 1.2, '#8a6a3a', { r: -12 });
    ic(i, 'atamış', HOKKA, 560, 110, 0.8, '#2b2b3a', { ofs: 0.3 });
    yz(i, 'atamış', 'atama fermanı', 380, 260, 44, { font: FONT.E });
  }
  {
    const i = 8;
    yz(i, 'filozofları', 'Filozofları okuyor', 0, -320, 60, { kalin: 700 });
    const kit = (kel, dx, ad, renk) => { ic(i, kel, KITAP, dx, -20, 0.75, renk); C(KITAP_S, w(i, kel) + 0.6, 0.35, { tr: { x: SX[i] + dx, y: SY - 20, s: 0.75 }, w: 2.2 }); yz(i, kel, ad, dx, 120, 46, { renk: K, kalin: 700, ofs: 0.4 }); };
    kit('fârâbî', -520, 'Fârâbî', '#e9d6a8'); kit('sînâ', 0, 'İbn Sînâ', '#e3cfa0'); kit('aristoteles', 520, 'Aristoteles', '#dfc89a');
    C('M -360 220 C -200 260 -80 260 0 230 C 80 260 200 260 360 220', w(i, 'üzerinden'), 0.6, { tr: { x: SX[i], y: SY }, renk: A, w: 4 });
  }
  {
    const i = 9;
    yz(i, 'hocası', 'Hocasız', -420, -300, 64, { kalin: 700, renk: K });
    ic(i, 'hocası', CARPI, -420, -110, 1.3, null, { renk: K, w: 8 });
    ic(i, 'ders', KANDIL, 300, -60, 1.1, '#c99a3a');
    ic(i, 'boş', ALEV, 525, -190, 0.28, '#f0a030', { cs: 0.3 });
    I(SX[i] + 525, SY - 190, 220, w(i, 'boş') + 0.2, 1.0, { op: 0.6, z: -0.5 });
    ic(i, 'iki', KITAP, 300, 160, 0.6, '#f2e4c0');
    yz(i, 'iki', '~2 yıl, boş vakitlerinde', -360, 120, 48, { font: FONT.E });
  }
  {
    const i = 10;
    ic(i, 'kitap', KITAP, -420, -30, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'kitap') + 0.6, 0.4, { tr: { x: SX[i] - 420, y: SY - 30 }, w: 2.4 });
    yz(i, 'filozofların', 'Filozofların Amaçları', -420, -230, 50, { kalin: 700, renk: K });
    yz(i, 'filozofların', '1) anlamak', -420, 150, 44, { font: FONT.E, ofs: 0.7 });
    ic(i, 'ikinci', KITAP, 420, -30, 1.0, '#d8b0a0');
    C(KITAP_S, w(i, 'ikinci') + 0.6, 0.4, { tr: { x: SX[i] + 420, y: SY - 30 }, w: 2.4 });
    yz(i, 'itirazlarını', '2) itiraz etmek', 420, 150, 44, { font: FONT.E, renk: K });
    ic(i, 'sonra', OK, 0, -30, 0.7, null, { renk: A, w: 6 });
  }
  {
    const i = 11;
    yz(i, 'adı', "Tehâfütü'l-Felâsife", 0, -310, 76, { kalin: 700, renk: K });
    yz(i, 'filozofların', 'Filozofların Tutarsızlığı', 0, -220, 48, { font: FONT.E });
    let d = ''; for (let k = 0; k < 20; k++) { const xx = -570 + k * 60; d += `M ${xx} 120 L ${xx + 44} 120 L ${xx + 44} -100 L ${xx} -100 Z `; }
    C(d, w(i, 'yirmi') - 0.2, 1.2, { tr: { x: SX[i], y: SY + 40 }, w: 3 });
    B(d, w(i, 'yirmi') + 0.4, 0.8, '#c9a46a', { tr: { x: SX[i], y: SY + 40 } });
    yz(i, 'meseleden', '20 MESELE', 0, 260, 56, { kalin: 700, harf: 8, renk: A });
  }
  {
    const i = 12;
    yz(i, 'üçünde', 'En sert üç itiraz', 0, -330, 56, { kalin: 700, renk: K });
    const kart = (kel, dx, m1, m2, d) => { ic(i, kel, 'M -250 -120 L 250 -120 L 250 170 L -250 170 Z', dx, 20, 1, '#f3e6c8', { cs: 0.4 }); ic(i, kel, d, dx, -10, 0.55, null, { ofs: 0.3, renk: K }); yz(i, kel, m1, dx, 110, 36, { kalin: 700, ofs: 0.5 }); yz(i, kel, m2, dx, 156, 32, { font: FONT.E, ofs: 0.8 }); };
    kart('âlemin', -540, 'âlem ezelî mi?', 'başlangıçsız âlem', DUNYA);
    kart('allah', 0, 'tek tek olaylar', 'bilinmez mi?', GOZ);
    kart('bedenlerin', 540, 'bedenler', 'dirilmez mi?', BASAK);
  }
  {
    const i = 13;
    yz(i, 'on', '17. MESELE', 0, -320, 84, { kalin: 700, harf: 8, renk: K });
    ic(i, 'fizik', KITAP, -330, 0, 1.1, '#e9d6a8');
    C(KITAP_S, w(i, 'fizik') + 0.6, 0.4, { tr: { x: SX[i] - 330, y: SY }, w: 2.4 });
    yz(i, 'fizik', 'Fizik bölümü · ilk mesele', -330, 170, 40, { font: FONT.E, ofs: 0.4 });
    ic(i, 'pamuk', PAMUK, 380, 0, 1.0, '#fbf6ea', { tara: 1 });
    yz(i, 'sıradan', 'sıradan bir pamuk', 380, 170, 46, { font: FONT.E, renk: K });
  }

  // ================= 2 · PAMUK VE ATEŞ =================
  {
    const i = 14;
    ic(i, 'pamuk', PAMUK, -380, 40, 1.2, '#fbf6ea', { tara: 1 });
    C(PAMUK_I, w(i, 'pamuk') + 0.5, 0.4, { tr: { x: SX[i] - 380, y: SY + 40, s: 1.2 }, renk: '#a89a80', w: 2.5, kalemsiz: true });
    ic(i, 'ateşe', ALEV, 330, -20, 1.2, '#e0782a');
    B(ALEV_I, w(i, 'ateşe') + 0.6, 0.5, '#f6c64a', { tr: { x: SX[i] + 330, y: SY, s: 1.2 } });
    ic(i, 'yaklaştırıyorsun', OK, -20, 40, 0.8, null, { renk: A, w: 6 });
    ic(i, 'tutuşuyor', ALEV, -380, -70, 0.6, '#e0782a', { cs: 0.4 });
    B(PAMUK, w(i, 'kararıyor'), 0.7, '#4a3a2a', { tr: { x: SX[i] - 380, y: SY + 40, s: 1.2 }, op: 0.75 });
    const r = rastgele(14); const kul = []; for (let k = 0; k < 60; k++) kul.push([SX[i] - 380 + (r() - 0.5) * 320, SY + 170 + r() * 50, 3 + r() * 4]);
    N(kul, w(i, 'küle'), 0.8, { renk: '#6d6660' });
    yz(i, 'küle', 'kül', -380, 290, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 15; // kapak A: sağ yarı sade
    yz(i, 'herkes', '“Ateş pamuğu yaktı.”', -470, -300, 54, { font: FONT.E });
    ic(i, 'ateş', ALEV, -680, -40, 0.85, '#e0782a');
    B(ALEV_I, w(i, 'ateş') + 0.6, 0.5, '#f6c64a', { tr: { x: SX[i] - 680, y: SY - 26, s: 0.85 } });
    ic(i, 'pamuğu', PAMUK, -300, 0, 0.85, '#fbf6ea', { tara: 1 });
    yz(i, 'gerçekten', 'Bunu gerçekten', -470, 210, 58, { kalin: 700, renk: K });
    yz(i, 'gördün', 'gördün mü?', -470, 290, 58, { kalin: 700, renk: K });
    ic(i, 'gördün', GOZ, -470, -200, 1.4, null, { w: 5, ofs: 0.3 });
  }
  {
    const i = 16; // sağ yarı sade
    yz(i, 'gördüğün', 'İki olay yan yana', -470, -320, 54, { kalin: 700 });
    ic(i, 'ateş', ALEV, -700, -60, 0.75, '#e0782a');
    yz(i, 'ateş', '1) ateş değdi', -700, 120, 40, { font: FONT.E, ofs: 0.3 });
    ic(i, 'pamuk', PAMUK, -260, -40, 0.75, '#4a3a2a', { op: 0.7 });
    yz(i, 'pamuk', '2) pamuk yandı', -260, 120, 40, { font: FONT.E, ofs: 0.3 });
    ic(i, 'biri', OK, -480, -50, 0.55, null, { renk: A, w: 6 });
    yz(i, 'sonra', 'önce → sonra', -470, 240, 52, { renk: K, kalin: 700 });
  }
  {
    const i = 17;
    ic(i, 'yakmanın', ALEV, -480, -20, 0.9, '#e0782a');
    ic(i, 'pamuğa', PAMUK, 480, 0, 0.9, '#fbf6ea', { tara: 1 });
    ic(i, 'zorunlu', ZINCIR, 0, -10, 0.9, null, { renk: '#7a7064', w: 6 });
    yz(i, 'zorunlu', '?', 0, -110, 120, { kalin: 700, renk: K, ofs: 0.4 });
    yz(i, 'zorunlu', 'zorunlu bağ', 0, 120, 56, { kalin: 700, ofs: 0.5 });
    yz(i, 'kimse', 'Hiç kimse görmedi', 0, 250, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 18;
    ic(i, 'çayını', CAYDANLIK, -320, -20, 1.2, '#9c4a32', { tara: 1 });
    ic(i, 'su', ALEV, -320, 190, 0.4, '#e0782a', { cs: 0.3 });
    const r = rastgele(18); const kb = []; for (let k = 0; k < 24; k++) kb.push([SX[i] - 320 + (r() - 0.5) * 140, SY - 150 - r() * 180, 5 + r() * 7]);
    N(kb, w(i, 'kaynıyor'), 1.0, { renk: '#9fb0c8' });
    yz(i, 'kaynatmanın', 'kaynatmanın kendisi?', 380, -160, 50, { font: FONT.E, renk: K });
    yz(i, 'ocağı', 'gördüğün: ocak', 380, 20, 48, { kalin: 700, ofs: 0.1 });
    yz(i, 'kabarcıkları', 've kabarcıklar', 380, 100, 48, { kalin: 700 });
  }
  {
    const i = 19;
    ic(i, 'gözlem', GOZ, 0, -225, 1.5, null, { w: 5 });
    yz(i, 'gazâlî', 'Gazâlî, Tehâfüt, 17. mesele (anlamı)', 0, -330, 34, { italik: 1, renk: A });
    yz(i, 'birlikte', 'ateşle BİRLİKTE', -380, -120, 60, { kalin: 700 });
    ic(i, 'birlikte', ONAY, -380, 40, 1.2, null, { renk: '#2e7d4f', w: 10, ofs: 0.6 });
    yz(i, 'yüzünden', 'ateş YÜZÜNDEN', 380, -120, 60, { kalin: 700, renk: K });
    ic(i, 'yüzünden', CARPI, 380, 40, 1.2, null, { renk: K, w: 10, ofs: 0.6 });
    yz(i, 'göstermez', 'gözlem bunu göstermez', 0, 250, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 20;
    ic(i, 'görmeyen', GOZ_K, -480, -120, 2.0, null, { w: 5 });
    ic(i, 'açılsa', GOZ, -480, 60, 2.0, null, { w: 5 });
    ic(i, 'renkleri', daire(0, 0, 40), -620, 230, 1, '#c0392b', { cs: 0.3 }); ic(i, 'renkleri', daire(0, 0, 40), -480, 230, 1, '#2e7d4f', { cs: 0.3, ofs: 0.2 }); ic(i, 'renkleri', daire(0, 0, 40), -340, 230, 1, '#3d6ea6', { cs: 0.3, ofs: 0.4 });
    ic(i, 'gündüz', GUNES, 380, -120, 1.0, '#f0b43a');
    ic(i, 'batınca', 'M -300 0 L 300 0', 380, 30, 1, null, { renk: M, w: 6 });
    B('M -150 -130 L 150 -130 L 150 0 L -150 0 Z', w(i, 'batınca') + 0.2, 0.8, '#3a3a4a', { tr: { x: SX[i] + 380, y: SY - 120 + 0 }, op: 0.55 });
    yz(i, 'sebep', 'asıl sebep: ışık', 380, 200, 54, { kalin: 700, renk: K });
  }
  {
    const i = 21;
    yz(i, 'sebep', 'sebep sandığımız şeyler', 0, -320, 52, { font: FONT.E });
    ic(i, 'arkada', 'M -400 -200 L 400 -200 L 400 200 L -400 200 Z', 0, 20, 1, '#5a4a3a', { op: 0.5 });
    ic(i, 'görmediğimiz', SORU, 0, 30, 1.2, null, { renk: GA, w: 14 });
    I(SX[i], SY + 20, 360, w(i, 'fail'), 1.2, { op: 0.6 });
    yz(i, 'fail', 'görünmeyen bir fail', 0, 290, 54, { kalin: 700, renk: K });
  }
  {
    const i = 22;
    yz(i, 'peki', 'Fail kim?', 0, -320, 60, { kalin: 700 });
    I(SX[i], SY - 60, 440, w(i, 'yaratan') - 0.3, 1.5, { op: 0.8, z: -1 });
    yz(i, 'yaratan', 'ٱللَّه', 0, -40, 170, { font: FONT.AR, rtl: 1, renk: A, parla: 1, s: 0.8, ofs: -0.4 });
    yz(i, 'yaratan', 'Yanmayı yaratan Allah’tır.', 0, 120, 56, { kalin: 700 });
    ic(i, 'cansız', ALEV, -560, 200, 0.6, '#9a8a7a', { op: 0.6 });
    yz(i, 'cansız', 'ateş: cansız bir nesne', 0, 230, 48, { font: FONT.E, renk: K });
  }

  // ================= 3 · ÂDET VE MUCİZE (gece) =================
  {
    const i = 23;
    yz(i, 'dikkat', 'Dikkat!', 0, -320, 56, { font: FONT.E });
    ic(i, 'her', ALEV, -360, -20, 0.9, '#e0782a');
    ic(i, 'her', PAMUK, -120, 20, 0.6, '#efe3c4', { ofs: 0.3 });
    yz(i, 'inkâr', 'inkâr etmiyor', -240, 170, 44, { font: FONT.E });
    yz(i, 'âdet', 'ÂDET', 360, 0, 130, { kalin: 700, renk: GA, harf: 14, parla: 1 });
    I(SX[i] + 360, SY - 30, 380, w(i, 'âdet'), 1.2, { op: 0.6 });
  }
  {
    const i = 24;
    yz(i, 'allah', 'Allah’ın âdeti', 0, -320, 60, { kalin: 700, renk: GA });
    const r = rastgele(24);
    ['pamuk', 'yanar', 'çünkü', 'öyle'].forEach((kel, k) => { const dx = -540 + k * 360; ic(i, kel, PAMUK, dx, -20, 0.55, '#efe3c4'); ic(i, kel, ALEV, dx, -110, 0.35, '#e0782a', { ofs: 0.4, cs: 0.3 }); });
    yz(i, 'aynı', 'hep aynı düzen', 0, 160, 54, { font: FONT.E, renk: GM });
    yz(i, 'her', 'her seferinde yeniden', 0, 250, 50, { font: FONT.E, renk: GA });
    void r;
  }
  {
    const i = 25;
    yz(i, 'neden', 'Neden önemli?', 0, -320, 56, { kalin: 700 });
    ic(i, 'zorunlu', ZINCIR, -300, -40, 0.9, null, { renk: GS, w: 6 });
    yz(i, 'zorunlu', 'bağ zorunlu olsaydı', -300, 100, 44, { font: FONT.E });
    ic(i, 'mucizeye', GUNES, 380, -40, 0.9, '#e6c46c');
    ic(i, 'kalmazdı', CARPI, 380, -40, 1.6, null, { renk: '#e06a4a', w: 8 });
    yz(i, 'mucizeye', 'mucizeye yer kalmazdı', 380, 120, 44, { font: FONT.E, renk: GA });
  }
  {
    const i = 26;
    yz(i, 'örnek', 'Bir örnek', 0, -330, 48, { font: FONT.E });
    yz(i, 'ibrâhim', 'Hz. İbrâhim’in ateşi', 0, -250, 60, { kalin: 700, renk: GA });
    const tA = w(i, 'ateş') - 0.4;
    for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2, xx = Math.cos(a) * 360, yy = 60 + Math.sin(a) * 140; C(ALEV, tA + k * 0.08, 0.35, { tr: { x: SX[i] + xx, y: SY + yy, s: 0.6 }, renk: '#ffb060', w: 3, kalemsiz: k % 2 === 1 }); B(ALEV, tA + 0.25 + k * 0.08, 0.5, '#e0602a', { tr: { x: SX[i] + xx, y: SY + yy, s: 0.6 }, op: 0.9 }); }
    I(SX[i], SY + 60, 460, tA + 0.3, 1.2, { op: 0.8 });
  }
  {
    const i = 27;
    yz(i, 'enbiyâ', 'Enbiyâ 21:69 (özet)', 0, 330, 34, { italik: 1, renk: GA });
    ar(i, 'anlamı', 'يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ', 0, -150, 80, { ofs: -0.4, s: 1.2 });
    I(SX[i], SY - 160, 520, w(i, 'anlamı') - 0.5, 1.5, { op: 0.7, z: -1 });
    yz(i, 'ateş', 'Ey ateş!', 0, 20, 64, { kalin: 700, renk: GM });
    yz(i, 'serin', 'İbrâhim’e karşı serin ve esenlik ol.', 0, 130, 54, { renk: GM });
    ic(i, 'esenlik', ALEV, -620, 220, 0.5, '#7fb0c8', { op: 0.7 });
    ic(i, 'esenlik', ALEV, 620, 220, 0.5, '#7fb0c8', { op: 0.7, ofs: 0.2 });
  }
  {
    const i = 28;
    ic(i, 'ateş', ALEV, -420, -40, 1.1, '#e0602a');
    ic(i, 'alevler', ALEV, -180, 0, 0.8, '#e0782a', { cs: 0.4 });
    B(ALEV_I, w(i, 'alevler') + 0.5, 0.4, '#f6c64a', { tr: { x: SX[i] - 180, y: SY + 15, s: 0.8 } });
    yz(i, 'yanma', 'Yanma olmadı.', 380, -140, 64, { kalin: 700, renk: GA });
    ic(i, 'zorunlu', ZINCIR, 380, 50, 0.8, null, { renk: GS, w: 6 });
    ic(i, 'zorunlu', 'M -40 -40 L 40 40', 380, 50, 1.4, null, { renk: '#e06a4a', w: 10, ofs: 0.6 });
    yz(i, 'mümkündür', 'mümkündür', 380, 200, 54, { font: FONT.E, renk: GM });
  }
  {
    const i = 29;
    yz(i, 'kur', 'Kur’an da sorar', 0, -300, 58, { kalin: 700, renk: GA });
    ic(i, 'dikkatini', GOZ, 0, -100, 2.0, null, { renk: GM, w: 5 });
    yz(i, 'vâkıa', 'Vâkıa 56:71-72', 0, 110, 60, { kalin: 700, renk: GM });
    ic(i, 'ayetler', KITAP, 0, 260, 0.6, '#c99a3a');
  }
  {
    const i = 30;
    ar(i, 'anlamı', 'أَفَرَأَيْتُمُ النَّارَ الَّتِي تُورُونَ', 0, -280, 86, { ofs: -0.4 });
    yz(i, 'yaktığınız', 'Yaktığınız ateşi gördünüz mü?', 0, -150, 52, { renk: GM });
    ic(i, 'ağacını', AGAC, -440, 100, 0.9, '#3e6a3a');
    ic(i, 'ağacını', ALEV, -440, 50, 0.4, '#e0782a', { ofs: 0.6, cs: 0.3 });
    yz(i, 'siz', 'Onun ağacını siz mi yarattınız,', 230, 40, 46, { renk: GM });
    yz(i, 'yoksa', 'yoksa yaratan biz miyiz?', 230, 110, 46, { renk: GA });
    yz(i, 'anlamı', 'Vâkıa 56:71-72 (özet)', 0, 330, 34, { italik: 1, renk: GA, ofs: 1.0 });
  }
  {
    const i = 31;
    yz(i, 'itirazı', 'İtiraz', 0, -330, 52, { font: FONT.E });
    ic(i, 'evde', KAPI, -460, 0, 1.4, '#6a4a2a', { tara: 1 });
    ic(i, 'kitap', KITAP, -100, 60, 0.7, '#efe3c4');
    ic(i, 'hayvana', OK, 180, 60, 0.6, null, { renk: GA, w: 6 });
    ic(i, 'hayvana', SORU, 430, 40, 1.1, null, { renk: GA, w: 14 });
    yz(i, 'dönüşebilir', 'kitap hayvana dönüşebilir mi?', 0, 270, 50, { kalin: 700, renk: GM });
  }
  {
    const i = 32;
    yz(i, 'allah', 'Allah bize bilme gücü verdi', 0, -245, 40, { font: FONT.E, renk: GM });
    yz(i, 'cevabı', 'Gazâlî’nin cevabı', 0, -320, 54, { kalin: 700, renk: GA });
    I(SX[i], SY - 40, 320, w(i, 'bilme'), 1.2, { op: 0.6 });
    ic(i, 'bilme', ANAHTARI(), 0, -60, 1.0, '#d9a73a', { kural: 'evenodd' });
    yz(i, 'güvenilirdir', 'güvenilir', -330, 160, 64, { kalin: 700, renk: GM });
    ic(i, 'güvenilirdir', ONAY, -330, 260, 0.8, null, { renk: '#6fc08a', w: 9, ofs: 0.4 });
    yz(i, 'zorunlu', 'zorunlu değil', 330, 160, 64, { kalin: 700, renk: GA });
    ic(i, 'zorunlu', CARPI, 330, 260, 0.8, null, { renk: '#e06a4a', w: 9, ofs: 0.4 });
  }
  {
    const i = 33;
    yz(i, 'doğanın', 'doğanın düzeni', 0, -300, 54, { kalin: 700, renk: GA });
    ic(i, 'zincir', ZINCIR, -340, -80, 1.0, null, { renk: GS, w: 6 });
    ic(i, 'değil', CARPI, -340, -80, 2.0, null, { renk: '#e06a4a', w: 8 });
    yz(i, 'zincir', 'kendi kendine dönen zincir', -340, 80, 44, { font: FONT.E });
    const r = rastgele(33); const yd = []; for (let k = 0; k < 50; k++) yd.push([SX[i] + 360 + (r() - 0.5) * 520, SY - 40 + (r() - 0.5) * 320, 1.5 + r() * 3]);
    N(yd, w(i, 'her'), 1.4, { renk: GM, parla: 1 });
    I(SX[i] + 360, SY - 40, 300, w(i, 'yeniden'), 1.2, { op: 0.6 });
    yz(i, 'yeniden', 'her an yeniden yaratılan', 360, 200, 48, { kalin: 700, renk: GA });
  }
  {
    const i = 34;
    yz(i, 'buraya', 'Buraya kadar geldiysen', 0, -300, 56, { kalin: 700, renk: GM });
    ic(i, 'beğen', BAS, 0, -40, 2.4, '#c0392b');
    yz(i, 'beğen', 'BEĞEN', 0, 170, 56, { kalin: 700, harf: 8, renk: GA, ofs: 0.4 });
    yz(i, 'kişiye', 'daha çok kişiye ulaşsın', 0, 270, 46, { font: FONT.E, renk: GM });
  }

  // ================= 4 · SUSAN DİL (gece) =================
  {
    const i = 35;
    yz(i, 'şaşırtıcı', 'En şaşırtıcı yer', 0, -320, 56, { font: FONT.E, renk: GA });
    ic(i, 'kitabı', KITAP, -400, -40, 0.9, '#c9a46a');
    yz(i, 'bitirdiği', '1095: kitap biter', -400, 130, 44, { font: FONT.E });
    ic(i, 'kürsüde', RAHLE, 380, 0, 1.2, '#8a6a3a');
    yz(i, 'konuşamaz', 'kürsüde konuşamaz', 380, 170, 50, { kalin: 700, renk: GA });
  }
  {
    const i = 36; // kapak C: sağ yarı sade
    yz(i, 'el-munkız', 'el-Munkız mine’d-Dalâl', -470, -320, 44, { italik: 1, renk: GA });
    yz(i, 'dili', 'Dili tutulur.', -470, -200, 74, { kalin: 700, renk: GM });
    ic(i, 'ders', RAHLE, -470, 30, 1.1, '#8a6a3a');
    ic(i, 'ders', KITAP, -470, -40, 0.6, '#c9a46a', { ofs: 0.4 });
    yz(i, 'tek', 'tek kelime çıkmaz', -470, 220, 52, { font: FONT.E, renk: GA });
  }
  {
    const i = 37; // sağ yarı sade
    ic(i, 'yemek', 'M -120 0 C -120 70 120 70 120 0 Z M -140 0 L 140 0', -680, -150, 1, '#8a6a3a');
    ic(i, 'hekimler', SISE, -280, -150, 0.9, '#5a8a7a');
    yz(i, 'çare', 'çare yok', -480, 10, 48, { font: FONT.E });
    ic(i, 'kalptedir', KALP, -470, 180, 1.3, '#c0392b');
    yz(i, 'bedende', 'bedende değil, kalpte', -470, 330, 46, { kalin: 700, renk: GA });
  }
  {
    const i = 38;
    yz(i, 'şöhretin', 'şöhret', -520, -200, 60, { kalin: 700, renk: GA });
    yz(i, 'makamın', 'makam', 0, -200, 60, { kalin: 700, renk: GA });
    yz(i, 'övgünün', 'övgü', 520, -200, 60, { kalin: 700, renk: GA });
    ic(i, 'nereye', SORU, 0, 80, 1.1, null, { renk: GM, w: 14 });
    yz(i, 'sorgulamaya', 'beni nereye götürüyor?', 0, 290, 50, { font: FONT.E, renk: GM });
  }
  {
    const i = 39;
    ic(i, 'aylarca', TERAZI, 0, -20, 1.4, null, { renk: GM, w: 5 });
    ic(i, 'dünya', KEFE, 0, -20, 1.4, '#8a6a3a', { ofs: 0.3 });
    yz(i, 'dünya', 'dünya arzusu', -330, 170, 46, { font: FONT.E });
    yz(i, 'ahiret', 'ahiret çağrısı', 330, 170, 46, { font: FONT.E, renk: GA });
    yz(i, 'karar', 'bir gün karar · ertesi gün vazgeçiş', 0, 290, 42, { renk: GM });
  }
  {
    const i = 40;
    yz(i, 'bin', '1095 sonu', 0, -330, 56, { kalin: 700, renk: GA });
    ic(i, 'bağdat', HARITA, 0, 0, 1.1, null, { renk: GS, w: 3 });
    const P = [[-560, -60, 'Bağdat', 'bağdat'], [-180, 40, 'Şam', 'şam'], [140, 130, 'Kudüs', 'kudüs'], [480, 240, 'Hac', 'hacca']];
    P.forEach(([dx, dy, ad, kel], k) => { N([[SX[i] + dx, SY + dy, 12]], w(i, kel), 0.3, { renk: '#e06a4a', parla: 1 }); yz(i, kel, ad, dx, dy - 40, 44, { kalin: 700, renk: GM, ofs: 0.1 }); if (k) C(`M ${P[k - 1][0]} ${P[k - 1][1]} C ${(P[k - 1][0] + dx) / 2} ${Math.min(P[k - 1][1], dy) - 80} ${(P[k - 1][0] + dx) / 2} ${Math.min(P[k - 1][1], dy) - 80} ${dx} ${dy}`, w(i, kel) - 0.4, 0.4, { tr: { x: SX[i], y: SY }, renk: GA, w: 4 }); });
  }
  {
    const i = 41;
    yz(i, 'şam', 'Şam · Emevî Camii', 380, -320, 50, { kalin: 700, renk: GA });
    ic(i, 'minaresine', MINARE, -300, 20, 1.0, '#c9b48a', { tara: 1 });
    I(SX[i] - 300, SY - 90, 200, w(i, 'kapıyı'), 1.0, { op: 0.6 });
    ic(i, 'kapıyı', KAPI, 380, 40, 1.2, '#6a4a2a', { tara: 1 });
    yz(i, 'bütün', 'bütün gün, tek başına', 380, 250, 46, { font: FONT.E });
    const r = rastgele(41); const yd = []; for (let k = 0; k < 40; k++) yd.push([SX[i] + (r() - 0.5) * 1500, SY - 360 + r() * 200, 1.2 + r() * 2.4]);
    N(yd, ls(i) + 0.3, 1.0, { renk: GM });
  }
  {
    const i = 42;
    ic(i, 'yolculuk', KITAP, -380, -20, 1.3, '#c9a46a');
    C(KITAP_S, w(i, 'eser') + 0.2, 0.5, { tr: { x: SX[i] - 380, y: SY - 20, s: 1.3 }, w: 2.4, renk: M });
    yz(i, 'ihyâu', "İhyâu Ulûmi'd-Dîn", 300, -100, 64, { kalin: 700, renk: GA });
    yz(i, 'din', 'Din İlimlerinin Diriltilmesi', 300, 0, 46, { font: FONT.E });
    I(SX[i] - 380, SY - 20, 360, w(i, 'okunur'), 1.2, { op: 0.6 });
  }
  {
    const i = 43;
    ic(i, 'ateşin', ALEV, -440, -40, 0.9, '#e0782a');
    ic(i, 'yakmadığını', CARPI, -440, -40, 1.2, null, { renk: GM, w: 7 });
    ic(i, 'kendi', KALP, 260, -40, 2.2, '#8b2a1e');
    ic(i, 'yanan', ALEV, 260, -60, 0.6, '#f0a030', { cs: 0.4 });
    yz(i, 'söndürmek', 'içindeki ateşi söndürmek için', 0, 220, 54, { kalin: 700, renk: GA });
  }

  // ================= 5 · KURTUBA'DAN CEVAP =================
  {
    const i = 44;
    yz(i, 'gazâlî', '1111 · Tûs', -480, -300, 54, { kalin: 700 });
    ic(i, 'vefat', KANDIL, -480, -60, 0.8, '#8a7a5a');
    yz(i, 'on', '15 yıl sonra', 0, -60, 44, { font: FONT.E, renk: A });
    ic(i, 'on', OK, 0, 0, 0.8, null, { renk: A, w: 6 });
    yz(i, 'kurtuba', '1126 · Kurtuba', 480, -300, 54, { kalin: 700, renk: K });
    ic(i, 'çocuk', ALEV, 480, -20, 0.5, '#f0a030', { cs: 0.4 });
    I(SX[i] + 480, SY - 40, 240, w(i, 'çocuk'), 1.0, { op: 0.6 });
    yz(i, 'öbür', 'dünyanın öbür ucu', 0, 240, 50, { font: FONT.E });
  }
  {
    const i = 45;
    yz(i, 'adı', 'Ebü’l-Velîd Muhammed', 0, -320, 52, { font: FONT.E });
    ic(i, 'kadısı', TERAZI, -420, 0, 1.2, null, { w: 5 });
    ic(i, 'kadısı', KEFE, -420, 0, 1.2, '#b9862a', { ofs: 0.3 });
    yz(i, 'dedesi', 'dedesi: baş kadı', -420, 190, 44, { font: FONT.E, ofs: 0.4 });
    yz(i, 'averroes', 'AVERROES', 380, -100, 74, { kalin: 700, harf: 6 });
    yz(i, 'rüşd', 'İBN RÜŞD', 380, 40, 84, { kalin: 700, harf: 6, renk: K });
    cizik(i, 'rüşd', 380, 70, 520);
  }
  {
    const i = 46;
    yz(i, 'avrupa', 'Avrupa’nın en büyük şehirlerinden', -480, -255, 38, { font: FONT.E });
    yz(i, 'kurtuba', 'Kurtuba', 0, -320, 64, { kalin: 700, renk: K });
    ic(i, 'kütüphaneleri', YIGIN, -540, -40, 0.9, '#b98a5a');
    ic(i, 'camisi', KUBBE, 0, -60, 0.7, '#d9b98a', { tara: 1 });
    ic(i, 'köprüsüyle', KOPRU, 0, 200, 1.0, '#c9b08a', { tara: 1 });
    ic(i, 'guadalquivir', NEHIR, 0, 300, 1.0, null, { renk: '#3d7ea6', w: 4 });
    yz(i, 'guadalquivir', 'Guadalquivir', 520, 100, 40, { font: FONT.E, renk: '#3d7ea6' });
  }
  {
    const i = 47;
    ic(i, 'hekimdir', SISE, -540, -40, 0.9, '#5a8a7a');
    yz(i, 'hekimdir', 'hekim', -540, 120, 46, { font: FONT.E });
    ic(i, 'fakihtir', KITAP, -180, -40, 0.6, '#e9d6a8');
    yz(i, 'fakihtir', 'fakih', -180, 120, 46, { font: FONT.E });
    ic(i, 'kadıdır', TERAZI, 180, -40, 0.8, null, { w: 5 });
    yz(i, 'kadıdır', 'kadı', 180, 120, 46, { font: FONT.E });
    yz(i, 'aristoteles', 'ARİSTOTELES', 400, 260, 64, { kalin: 700, renk: K, harf: 6 });
    ic(i, 'tutkusu', KALP, 560, -40, 1.0, '#c0392b');
  }
  {
    const i = 48;
    yz(i, 'rivayete', 'rivayete göre', 0, -330, 40, { italik: 1, renk: A });
    yz(i, 'tufeyl', 'İbn Tufeyl', -460, -200, 56, { kalin: 700 });
    ic(i, 'tanıtır', OK, 0, -210, 0.9, null, { renk: A, w: 6 });
    yz(i, 'halife', 'Halife Ebû Yakub Yûsuf', 420, -200, 50, { kalin: 700, renk: K });
    ic(i, 'aristoteles', KITAP, -160, 90, 0.9, '#dfc89a');
    ic(i, 'şerh', KAMIS, 300, 90, 1.0, '#8a6a3a', { r: -20 });
    yz(i, 'açık', 'Aristoteles’i açıkla!', 0, 290, 54, { font: FONT.E, renk: K });
  }
  {
    const i = 49;
    ic(i, 'yıllarca', YIGIN, -420, 60, 1.2, '#b98a5a');
    ic(i, 'çalışır', KANDIL, -420, -170, 0.6, '#c99a3a');
    yz(i, 'avrupa', 'Avrupa’da:', 340, -200, 48, { font: FONT.E });
    yz(i, 'şârih', 'ŞÂRİH', 340, -60, 110, { kalin: 700, renk: K, harf: 10 });
    yz(i, 'açıklayıcı', 'açıklayıcı', 340, 70, 56, { font: FONT.E });
    cizik(i, 'açıklayıcı', 340, 100, 360);
  }
  {
    const i = 50;
    yz(i, 'bin', '~1180', 0, -320, 76, { kalin: 700, renk: K });
    ic(i, 'gazâlî', KITAP, -400, 0, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'kitabına') + 0.2, 0.4, { tr: { x: SX[i] - 400, y: SY }, w: 2.4 });
    ic(i, 'satır', SATIR(6, 460), 400, -80, 1.0, null, { renk: M, w: 3 });
    ic(i, 'cevap', KAMIS, 560, 120, 0.8, '#8a6a3a', { r: -30 });
    yz(i, 'cevap', 'satır satır cevap', 0, 260, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 51;
    yz(i, 'tehâfütü', "Tehâfütü't-Tehâfüt", 0, -200, 84, { kalin: 700, renk: K });
    yz(i, 'tutarsızlığın', 'Tutarsızlığın Tutarsızlığı', 0, -80, 56, { font: FONT.E });
    ic(i, 'adı', KITAP, -320, 170, 0.8, '#e9d6a8');
    ic(i, 'cevap', KITAP, 320, 170, 0.8, '#d8b0a0');
    ic(i, 'tehâfütü', IKILI, 0, 170, 0.6, null, { renk: A, w: 4 });
  }

  // ================= 6 · AKLI İNKÂR ETMEK =================
  {
    const i = 52;
    yz(i, 'ibn', 'İbn Rüşd, Tehâfütü’t-Tehâfüt (anlamı)', 0, -330, 34, { italik: 1, renk: A });
    yz(i, 'sebepleri', 'Sebepleri inkâr eden,', 0, -160, 66, { kalin: 700 });
    yz(i, 'aklı', 'aklı inkâr etmiş olur.', 0, -60, 66, { kalin: 700, renk: K });
    ic(i, 'sert', ZINCIR, 0, 170, 1.0, null, { renk: '#7a7064', w: 6 });
  }
  {
    const i = 53; // kapak B: sağ yarı sade
    yz(i, 'akıl', 'AKIL', -470, -270, 110, { kalin: 700, renk: K, harf: 10 });
    yz(i, 'akıl', '=', -470, -150, 60, { kalin: 700, ofs: 0.5 });
    ic(i, 'sebeplerini', ZINCIR, -470, 0, 0.9, null, { renk: '#7a7064', w: 6 });
    yz(i, 'kavramaktan', 'sebepleri kavramak', -470, 170, 54, { font: FONT.E, renk: K });
    I(SX[i] - 470, SY - 270, 300, w(i, 'akıl'), 1.0, { op: 0.5 });
  }
  {
    const i = 54; // sağ yarı sade
    ic(i, 'ateşin', ALEV, -620, -60, 1.0, '#e0782a');
    ic(i, 'yakma', PAMUK, -320, 0, 0.7, '#4a3a2a', { op: 0.7 });
    yz(i, 'ateş', 'ateş ne demek?', -470, 170, 58, { kalin: 700, renk: K });
    yz(i, 'ne', 'ne yaptığından biliriz', -470, 260, 46, { font: FONT.E, ofs: 1.0 });
  }
  {
    const i = 55;
    yz(i, 'sebepler', 'Sebep yoksa bilgi yok', 0, -320, 56, { kalin: 700, renk: K });
    ic(i, 'hekim', SISE, -520, -40, 0.9, '#5a8a7a'); ic(i, 'veremez', CARPI, -520, -40, 1.4, null, { renk: K, w: 8 });
    ic(i, 'çiftçi', BASAK, 0, -40, 0.9, '#c99a3a'); ic(i, 'ekemez', CARPI, 0, -40, 1.4, null, { renk: K, w: 8 });
    ic(i, 'kadı', TERAZI, 520, -40, 0.9, null, { w: 5 }); ic(i, 'çözemez', CARPI, 520, -40, 1.4, null, { renk: K, w: 8 });
    yz(i, 'hekim', 'hekim', -520, 160, 44, { font: FONT.E, ofs: 0.3 }); yz(i, 'çiftçi', 'çiftçi', 0, 160, 44, { font: FONT.E, ofs: 0.3 }); yz(i, 'kadı', 'kadı', 520, 160, 44, { font: FONT.E, ofs: 0.3 });
  }
  {
    const i = 56;
    I(SX[i], SY - 210, 360, w(i, 'allah'), 1.2, { op: 0.7 });
    yz(i, 'allah', 'ٱللَّه', 0, -180, 140, { font: FONT.AR, rtl: 1, renk: A, parla: 1, s: 0.8, ofs: -0.3 });
    yz(i, 'fail', 'asıl fail', 0, -70, 48, { font: FONT.E });
    ic(i, 'sebepleri', ZINCIR, 0, 80, 0.9, null, { renk: A, w: 6 });
    yz(i, 'güç', 'sebepleri yaratarak, güç vererek', 0, 240, 50, { kalin: 700, renk: K });
  }
  {
    const i = 57;
    yz(i, 'düzeni', 'Düzen ve ayet', 0, -300, 56, { kalin: 700 });
    ic(i, 'ayetle', KITAP, 0, -40, 1.1, '#e9d6a8');
    C(KITAP_S, w(i, 'ayetle') + 0.6, 0.4, { tr: { x: SX[i], y: SY - 40, s: 1.1 }, w: 2.4 });
    yz(i, 'fâtır', 'Fâtır 35:43', 0, 200, 64, { kalin: 700, renk: K });
  }
  {
    const i = 58;
    I(SX[i], SY - 160, 520, ls(i) - 0.2, 1.4, { op: 0.7, z: -1 });
    ar(i, 'anlamı', 'فَلَنْ تَجِدَ لِسُنَّتِ اللَّهِ تَبْدِيلًا', 0, -150, 96, { ofs: -0.4 });
    yz(i, 'allah', 'Allah’ın kanununda hiçbir değişiklik', 0, 30, 52, { renk: M });
    yz(i, 'bulamazsın', 'bulamazsın.', 0, 100, 52, { renk: M });
    yz(i, 'anlamı', 'Fâtır 35:43 (özet)', 0, 220, 34, { italik: 1, renk: A, ofs: 1.0 });
  }
  {
    const i = 59;
    yz(i, 'faslü', "Faslü'l-Makâl", 0, -320, 64, { kalin: 700, renk: K });
    ic(i, 'hikmet', KITAP, -380, 0, 0.9, '#e9d6a8');
    yz(i, 'hikmet', 'hikmet', -380, 150, 52, { kalin: 700 });
    ic(i, 'şeriatın', KITAP, 380, 0, 0.9, '#c9a46a');
    yz(i, 'şeriatın', 'şeriat', 380, 150, 52, { kalin: 700 });
    ic(i, 'süt', KALP, 0, 0, 1.0, '#c0392b');
    yz(i, 'kardeşidir', 'süt kardeş', 0, 270, 56, { font: FONT.E, renk: K });
  }
  {
    const i = 60;
    ic(i, 'akılla', GOZ, -380, -60, 2.0, null, { w: 5 });
    yz(i, 'akılla', 'akıl', -380, 80, 54, { kalin: 700 });
    ic(i, 'vahiy', KITAP, 380, -60, 0.9, '#c9a46a');
    yz(i, 'vahiy', 'vahiy', 380, 80, 54, { kalin: 700 });
    ic(i, 'hakikate', GUNES, 0, -230, 0.6, '#f0b43a');
    C('M -380 0 C -200 -100 -60 -150 0 -170 M 380 0 C 200 -100 60 -150 0 -170', w(i, 'ikisi'), 0.6, { tr: { x: SX[i], y: SY - 80 }, renk: A, w: 4 });
    yz(i, 'hakikate', 'ikisi de hakikate', 0, 230, 52, { font: FONT.E, renk: K });
  }
  {
    const i = 61;
    ic(i, 'ateş', ALEV, -400, -40, 1.1, '#e0782a');
    ic(i, 'yakar', PAMUK, -120, 40, 0.6, '#4a3a2a', { op: 0.7 });
    yz(i, 'tabiatı', 'yakma tabiatı', 380, -120, 58, { kalin: 700, renk: K });
    yz(i, 'sanatını', 'yaratılışın sanatı', 380, 0, 52, { font: FONT.E });
    ic(i, 'tanımak', GOZ, 380, 140, 1.6, null, { w: 5 });
  }

  // ================= 7 · TUTULMA (gece) =================
  {
    const i = 62;
    const r = rastgele(62); const yd = []; for (let k = 0; k < 70; k++) yd.push([SX[i] + (r() - 0.5) * 1700, SY - 420 + r() * 820, 1.2 + r() * 2.6]);
    N(yd, ls(i), 1.2, { renk: GM });
    yz(i, 'ayrıntı', 'pek bilinmeyen bir ayrıntı', 0, -260, 50, { font: FONT.E, renk: GA });
    yz(i, 'bilime', 'Gazâlî bilime karşı mıydı?', 0, 0, 68, { kalin: 700, renk: GM });
    ic(i, 'karşı', SORU, 0, 230, 0.8, null, { renk: GA, w: 12 });
  }
  {
    const i = 63;
    yz(i, 'tehâfüt', 'Tehâfüt · giriş', 0, -320, 52, { italik: 1, renk: GA });
    ic(i, 'güneş', GUNES, -300, -20, 1.2, '#f0b43a');
    ic(i, 'ay', AY, 300, -20, 2.6, '#f4e7c3', { renk: GM });
    yz(i, 'tutulmasından', 'tutulma', 0, 220, 64, { kalin: 700, renk: GM });
  }
  {
    const i = 64;
    ic(i, 'ay', DUNYA, -420, -100, 0.9, '#3d6ea6');
    B('M 0 -60 L 380 -30 L 380 30 L 0 60 Z', w(i, 'gölgesine'), 0.6, '#05080f', { tr: { x: SX[i] - 420, y: SY - 100 }, op: 0.9 });
    ic(i, 'gölgesine', AY, -60, -100, 1.6, '#6a5a4a', { renk: GM });
    yz(i, 'ay', 'ay tutulması', -300, 70, 46, { font: FONT.E });
    ic(i, 'güneş', GUNES, 220, 220, 0.9, '#f0b43a');
    ic(i, 'aramıza', daire(0, 0, 66), 340, 220, 1, '#05080f', { renk: GM });
    yz(i, 'aramıza', 'güneş tutulması', 470, 70, 46, { font: FONT.E });
  }
  {
    const i = 65;
    ic(i, 'astronomlarının', KAMIS, -380, -60, 1.0, '#8a6a3a', { r: -20 });
    ic(i, 'hesapladığı', SATIR(5, 420), -380, 60, 1.0, null, { renk: GM, w: 3 });
    ic(i, 'tutulma', TUTULMA_G, 380, -60, 1.0, '#f0b43a');
    ic(i, 'tutulma', daire(30, 0, 110), 380, -60, 1.0, '#0b1222', { ofs: 0.5, renk: GM });
    yz(i, 'kesin', 'kesin ve gerçek bilgi', 0, 240, 56, { kalin: 700, renk: GA });
  }
  {
    const i = 66;
    yz(i, 'ekler', 'Gazâlî, Tehâfüt girişi (anlamı)', 0, -330, 34, { italik: 1, renk: GA });
    yz(i, 'inkâr', 'Bunu din adına inkâr eden', 0, -190, 56, { kalin: 700, renk: GM });
    yz(i, 'zarar', 'dine zarar verir.', 0, -100, 60, { kalin: 700, renk: GA });
    ic(i, 'hesaplar', SATIR(4, 420), -300, 120, 1.0, null, { renk: GM, w: 3 });
    ic(i, 'delillere', ONAY, 300, 140, 1.3, null, { renk: '#6fc08a', w: 10 });
  }
  {
    const i = 67;
    yz(i, 'hadiste', 'Bir hadis', 0, -300, 54, { font: FONT.E, renk: GA });
    ic(i, 'buhârî', KITAP, 0, -40, 1.1, '#c9a46a');
    yz(i, 'küsûf', 'Buhârî, Küsûf 1043', 0, 180, 64, { kalin: 700, renk: GM });
  }
  {
    const i = 68;
    ic(i, 'güneş', TUTULMA_G, 0, -120, 1.1, '#f0b43a');
    ic(i, 'tutulur', daire(20, 0, 115), 0, -120, 1.1, '#0b1222', { renk: GM });
    I(SX[i], SY - 120, 420, w(i, 'tutulur') + 0.4, 1.2, { op: 0.4 });
    yz(i, 'vefat', 'Medine · bir yas günü', 0, 120, 50, { font: FONT.E });
    yz(i, 'insanlar', '“ölümü yüzünden oldu”', 0, 220, 52, { kalin: 700, renk: GA });
  }
  {
    const i = 69;
    yz(i, 'hadisin', 'Buhârî, Küsûf 1043 (anlamı)', 0, -330, 34, { italik: 1, renk: GA });
    ic(i, 'güneş', GUNES, -260, -150, 0.7, '#f0b43a');
    ic(i, 'ay', AY, 260, -150, 2.0, '#f4e7c3', { renk: GM });
    yz(i, 'kimsenin', 'Güneş ve ay kimsenin ölümü', 0, 50, 52, { renk: GM });
    yz(i, 'doğumu', 'ya da doğumu için tutulmaz;', 0, 120, 52, { renk: GM });
    yz(i, 'ayetlerindendir', 'onlar Allah’ın ayetlerindendir.', 0, 200, 52, { kalin: 700, renk: GA });
  }
  {
    const i = 70;
    yz(i, 'gözleme', 'gözleme değil', -380, -200, 56, { kalin: 700, renk: GM });
    ic(i, 'gözleme', GOZ, -380, -40, 2.0, null, { renk: GM, w: 5 });
    yz(i, 'iddiaya', 'bir iddiaya itiraz', 380, -200, 56, { kalin: 700, renk: GA });
    ic(i, 'bağın', ZINCIR, 380, -30, 0.8, null, { renk: GS, w: 6 });
    yz(i, 'zorunlu', '“bağ kendi başına zorunludur”', 0, 220, 50, { font: FONT.E, renk: GA });
  }

  // ================= 8 · KİTAPLAR VE TABUT =================
  {
    const i = 71;
    yz(i, 'hüzünlü', 'hüzünlü bir son', 0, -320, 50, { font: FONT.E });
    yz(i, 'bin', '1195', -420, -170, 76, { kalin: 700, renk: K });
    ic(i, 'gözden', KAPI, -420, 60, 1.1, '#6a4a2a', { tara: 1 });
    ic(i, 'sürülür', OK, 0, 60, 0.8, null, { renk: K, w: 6 });
    N([[SX[i] + 420, SY + 60, 14]], w(i, 'elîsâne'), 0.3, { renk: K });
    yz(i, 'elîsâne', 'Elîsâne', 420, 0, 56, { kalin: 700 });
    yz(i, 'sürülür', 'sürgün', 420, 160, 50, { font: FONT.E, renk: K, ofs: 0.3 });
  }
  {
    const i = 72;
    ic(i, 'sarayda', KUBBE, -420, -20, 0.8, '#d9b98a', { tara: 1 });
    yz(i, 'sarayda', 'dün: sarayda', -420, 170, 46, { font: FONT.E });
    ic(i, 'hor', KAPI, 380, -20, 1.0, '#6a4a2a', { tara: 1 });
    ic(i, 'çıkarılır', OK, 380, 160, 0.6, null, { renk: K, w: 6 });
    yz(i, 'rivayete', 'rivayete göre', 380, -250, 36, { italik: 1, renk: A });
    yz(i, 'camiden', 'camiden çıkarılır', 380, 260, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 73;
    yz(i, 'kaynaklara', 'kaynaklara göre', 0, -330, 36, { italik: 1, renk: A });
    ic(i, 'felsefe', YIGIN, -380, 60, 1.2, '#b98a5a');
    ic(i, 'yakılması', ALEV, -380, -120, 0.8, '#e0602a');
    ic(i, 'yakılması', ALEV, -260, -80, 0.55, '#f0a030', { ofs: 0.2 });
    ic(i, 'affedilir', ONAY, 300, -80, 1.2, null, { renk: '#2e7d4f', w: 10 });
    yz(i, 'merakeş', 'Merakeş’e çağrı', 300, 120, 54, { kalin: 700, renk: K });
  }
  {
    const i = 74;
    yz(i, 'bin', '1198 · Merakeş', 0, -320, 60, { kalin: 700 });
    ic(i, 'vefat', KANDIL, -380, -40, 0.9, '#8a7a5a');
    ic(i, 'kurtuba', HARITA, 300, 40, 0.8, null, { renk: '#5a7d8c', w: 3 });
    N([[SX[i] + 60, SY + 90, 10], [SX[i] + 540, SY - 10, 10]], w(i, 'kurtuba'), 0.4, { renk: K });
    C('M 60 90 C 200 -60 400 -80 540 -10', w(i, 'götürülür'), 0.6, { tr: { x: SX[i], y: SY }, renk: K, w: 4 });
    yz(i, 'götürülür', 'Merakeş → Kurtuba', 300, 220, 46, { font: FONT.E, renk: K });
  }
  {
    const i = 75;
    yz(i, 'gözlemci', 'Gözlemci: İbn Arabî', 0, -320, 56, { kalin: 700, renk: K });
    ic(i, 'naaş', TERAZI, 0, 40, 1.6, null, { w: 5 });
    ic(i, 'naaş', KEFE, 0, 40, 1.6, '#8a6a3a', { ofs: 0.3 });
    ic(i, 'yanına', TABUT, -200, -20, 0.6, '#2e4a3a', { tara: 1 });
    yz(i, 'binek', 'bir yanda naaş', -200, 230, 44, { font: FONT.E });
  }
  {
    const i = 76;
    ic(i, 'öbür', TERAZI, 0, 40, 1.6, null, { w: 5 });
    ic(i, 'öbür', KEFE, 0, 40, 1.6, '#8a6a3a', { ofs: 0.3 });
    ic(i, 'öbür', TABUT, -200, -20, 0.6, '#2e4a3a', { ofs: 0.2 });
    ic(i, 'kitapları', YIGIN, 200, -10, 0.55, '#b98a5a', { tara: 1 });
    yz(i, 'denge', 'denge için: kendi kitapları', 0, 260, 50, { kalin: 700, renk: K });
  }
  {
    const i = 77;
    yz(i, 'beyit', 'İbn Arabî’nin beyti (anlamı)', 0, -330, 36, { italik: 1, renk: A });
    yz(i, 'bir', 'Bir yanda imam,', 0, -180, 60, { kalin: 700 });
    yz(i, 'öbür', 'öbür yanda eserleri;', 0, -90, 60, { kalin: 700 });
    ic(i, 'keşke', BEYIT, 0, 0, 1, null, { renk: A, w: 5 });
    yz(i, 'keşke', 'keşke bilseydim,', 0, 110, 56, { font: FONT.E, renk: K });
    yz(i, 'umutlarına', 'umutlarına kavuştu mu?', 0, 190, 56, { font: FONT.E, renk: K });
    I(SX[i], SY + 150, 380, w(i, 'umutlarına'), 1.2, { op: 0.5 });
  }

  // ================= 9 · 650 YIL SONRA + CEVAP =================
  {
    const i = 78;
    yz(i, 'bin', '1748', -420, -260, 96, { kalin: 700, renk: K });
    yz(i, 'iskoç', 'İskoç filozof', -420, -120, 46, { font: FONT.E });
    yz(i, 'david', 'DAVID HUME', 300, -200, 76, { kalin: 700, harf: 6 });
    ic(i, 'kitap', KITAP, 300, 80, 1.0, '#e9d6a8');
    C(KITAP_S, w(i, 'yayımlar'), 0.4, { tr: { x: SX[i] + 300, y: SY + 80 }, w: 2.4 });
  }
  {
    const i = 79;
    yz(i, 'insan', 'İnsan Anlığı Üzerine', 0, -320, 56, { kalin: 700, renk: K });
    yz(i, 'soruşturma', 'Bir Soruşturma', 0, -240, 56, { kalin: 700, renk: K });
    ic(i, 'bilardo', 'M -520 -150 L 520 -150 L 520 200 L -520 200 Z', 0, 40, 1, '#2e6a4a', { op: 0.8 });
    ic(i, 'toplarıyla', TOP, -200, 40, 1.0, '#f4ead2');
    ic(i, 'toplarıyla', TOP, 200, 40, 1.0, '#c0392b', { ofs: 0.4 });
    yz(i, 'aynı', 'aynı soru', 0, 300, 50, { font: FONT.E, renk: K });
  }
  {
    const i = 80;
    ic(i, 'topun', TOP, -460, -40, 1.0, '#f4ead2');
    ic(i, 'ötekine', OK, -150, -40, 0.9, null, { renk: A, w: 6 });
    ic(i, 'çarptığını', TOP, 160, -40, 1.0, '#c0392b');
    ic(i, 'zorunlu', ZINCIR, 480, -40, 0.5, null, { renk: '#7a7064', w: 6 });
    ic(i, 'görmeyiz', CARPI, 480, -40, 1.3, null, { renk: K, w: 8 });
    yz(i, 'alışkanlıktır', 'gördüğümüz: alışkanlık', 0, 220, 58, { kalin: 700, renk: K });
  }
  {
    const i = 81;
    yz(i, 'gazâlî', 'Gazâlî: ÂDET', -420, -220, 64, { kalin: 700, renk: K });
    yz(i, 'hume', 'Hume: ALIŞKANLIK', 420, -220, 64, { kalin: 700 });
    yz(i, 'altı', '~650 yıl', 0, -80, 48, { font: FONT.E, renk: A });
    ic(i, 'altı', OK, 0, -20, 1.0, null, { renk: A, w: 6 });
    I(SX[i] - 420, SY + 120, 260, w(i, 'allah'), 1.0, { op: 0.6 });
    yz(i, 'allah', 'Allah’a bağlar', -420, 130, 50, { font: FONT.E });
    ic(i, 'zihnine', GOZ, 420, 60, 1.6, null, { w: 5 });
    yz(i, 'zihnine', 'insan zihnine', 420, 170, 50, { font: FONT.E });
  }
  {
    const i = 82;
    yz(i, 'hume', 'Hume Gazâlî’yi okudu mu?', 0, -300, 58, { kalin: 700 });
    ic(i, 'kaynak', KITAP, -380, 20, 0.9, '#e9d6a8');
    yz(i, 'yok', 'kaynak yok', -380, 180, 50, { font: FONT.E, renk: K });
    C('M -160 0 C -60 -80 60 -80 160 0 M -160 0 C -60 80 60 80 160 0', w(i, 'iki'), 0.8, { tr: { x: SX[i] + 380, y: SY + 40 }, renk: A, w: 5 });
    N([[SX[i] + 220, SY + 40, 12], [SX[i] + 540, SY + 40, 12]], w(i, 'iki') + 0.6, 0.4, { renk: K });
    yz(i, 'varılmış', 'iki çağ, iki yol, aynı soru', 380, 200, 44, { font: FONT.E });
  }
  {
    const i = 83;
    yz(i, 'başa', 'Başa dönelim', 0, -320, 50, { font: FONT.E });
    ic(i, 'gazâlî', ALEV, -560, -60, 0.6, '#e0782a');
    ic(i, 'gazâlî', PAMUK, -380, -30, 0.45, '#fbf6ea', { ofs: 0.3 });
    yz(i, 'bilime', 'A) Bilime mi karşıydı?', 140, -80, 54, { font: FONT.E });
    yz(i, 'yoksa', 'B) Görmediğimiz bir şeyi mi görüyordu?', 0, 80, 54, { font: FONT.E, renk: K });
  }
  {
    const i = 84;
    yz(i, 'cevap', 'Cevap: B', 0, -320, 76, { kalin: 700, renk: '#2e7d4f' });
    ic(i, 'ikincisi', ONAY, 260, -330, 0.8, null, { renk: '#2e7d4f', w: 10 });
    ic(i, 'düzeni', ZINCIR, -520, -30, 0.6, null, { renk: '#7a7064', w: 6 });
    yz(i, 'düzeni', 'düzeni kabul etti', -520, 100, 40, { font: FONT.E });
    ic(i, 'tutulma', TUTULMA_G, 0, -40, 0.6, '#f0b43a'); ic(i, 'tutulma', daire(20, 0, 110), 0, -40, 0.6, '#2b2b3a', { ofs: 0.4 });
    yz(i, 'hesabını', 'tutulma hesabını savundu', 0, 100, 40, { font: FONT.E });
    ic(i, 'pamuğun', PAMUK, 520, -30, 0.55, '#fbf6ea');
    ic(i, 'yanacağını', ALEV, 520, -90, 0.35, '#e0782a', { cs: 0.3 });
    yz(i, 'kabul', 'pamuk her gün yanar', 520, 100, 40, { font: FONT.E });
  }
  {
    const i = 85;
    yz(i, 'sorguladığı', 'Sorguladığı:', 0, -320, 50, { font: FONT.E });
    yz(i, 'kendi', '“düzen kendi kendine yeter”', 0, -220, 56, { kalin: 700 });
    ic(i, 'güvenilirdir', ONAY, -320, 0, 1.0, null, { renk: '#2e7d4f', w: 10 });
    yz(i, 'güvenilirdir', 'düzen güvenilir', -320, 140, 52, { kalin: 700 });
    ic(i, 'sahibi', ANAHTARI(), 320, 0, 0.8, '#d9a73a', { kural: 'evenodd' });
    yz(i, 'sahibi', 'ama bir sahibi var', 320, 140, 52, { kalin: 700, renk: K });
  }
  {
    const i = 86;
    yz(i, 'ibn', 'İbn Rüşd', 0, -320, 64, { kalin: 700, renk: K });
    ic(i, 'sebepler', ZINCIR, -380, -60, 0.8, null, { renk: '#7a7064', w: 6 });
    ic(i, 'aklın', GOZ, 380, -60, 1.6, null, { w: 5 });
    yz(i, 'çökeceğini', 'sebep yoksa akıl ve bilgi çöker', 0, 120, 50, { font: FONT.E });
    ic(i, 'ikisi', KITAP, -200, 260, 0.5, '#e9d6a8');
    ic(i, 'ikisi', KITAP, 200, 260, 0.5, '#d8b0a0', { ofs: 0.3 });
    yz(i, 'okunuyor', 'ikisi de hâlâ okunuyor', 0, 360, 40, { italik: 1, renk: A });
  }
  {
    const i = 87; // bitiş: sağ yarı boş
    yz(i, 'belki', 'Belki de ders şu:', -470, -320, 50, { font: FONT.E });
    ic(i, 'ateşin', ALEV, -620, -110, 0.8, '#e0782a');
    ic(i, 'yaktığını', PAMUK, -340, -60, 0.6, '#4a3a2a', { op: 0.7 });
    yz(i, 'bil', 'Ateşin yaktığını bil,', -470, 110, 54, { kalin: 700 });
    yz(i, 'yaratanı', 'ama yaratanı unutma.', -470, 200, 54, { kalin: 700, renk: K });
    I(SX[i] - 470, SY + 150, 360, w(i, 'yaratanı'), 1.2, { op: 0.5 });
  }
  {
    const i = 88; // bitiş ekranı: sağ yarı boş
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
  sesler.push({ t: w(27, 'anlamı') - 0.4, type: 'nur', dur: 2.4 }, { t: w(58, 'anlamı') - 0.4, type: 'nur', dur: 2.2 }, { t: w(22, 'yaratan') - 0.4, type: 'nur', dur: 2.0 });
  const bolumler = BOL.map(([s, m]) => ({ t: s === 0 ? 0.3 : ls(s), metin: m }));
  return { ops, kamera, sesler, bolumler };
}

function ANAHTARI() { return `${daire(-150, 0, 58)} ${daire(-150, 0, 26)} M -92 -12 L 170 -12 L 170 12 L -92 12 M 105 12 L 105 52 L 128 52 L 128 12 M 142 12 L 142 40 L 160 40 L 160 12`; }

// arka plan rengi kamera x'ine bağlı (sayfa konumlarıyla eşleşir): krem; Âdet, Susan dil ve Tutulma bölümleri gece mavisi
const KR = [239, 228, 204], GC = [13, 22, 38];
const _sx = (() => { const B = [0, 5, 14, 23, 35, 44, 52, 62, 71, 78]; const sx = []; let x = 960; for (let i = 0; i < 89; i++) { if (i > 0) x += B.includes(i) ? 2400 : 1500; if (i === 88) x += 900; sx.push(x); } return sx; })();
export const ARKA = [
  [0, KR], [_sx[22] + 900, KR], [_sx[23] - 900, GC], [_sx[43] + 900, GC], [_sx[44] - 900, KR],
  [_sx[61] + 900, KR], [_sx[62] - 900, GC], [_sx[70] + 900, GC], [_sx[71] - 900, KR], [_sx[88] + 3000, KR],
];
