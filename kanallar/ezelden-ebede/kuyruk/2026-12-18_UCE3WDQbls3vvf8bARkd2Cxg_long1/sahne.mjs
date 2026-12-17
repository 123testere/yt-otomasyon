// Ezelden Ebede · Uzun video: "Yıldız, Ay, Güneş: İbrâhim Neyi Arıyordu?" (En'âm 6:74-83, Enbiyâ 21:51-69, Bakara 2:258, 2:260)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez. Hz. İbrâhim, babası Âzer, kavmi ve hükümdar da çizilmez:
// yalnız gök (yıldız, ay, güneş), mekân (tapınak, kule, ufuk), nesne (put, balta, taht, taç), hayvan, ışık ve yazı.
// Putlar yüzsüz, soyut taş kütleler olarak çizilir. Ayet mealleri özet (Diyanet sitesine bu oturumdan erişilemedi): ekranda "(özet)".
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
let GUNES_I = '';
for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; GUNES_I += `M ${f1(Math.cos(a) * 78)} ${f1(Math.sin(a) * 78)} L ${f1(Math.cos(a) * (i % 2 ? 105 : 120))} ${f1(Math.sin(a) * (i % 2 ? 105 : 120))} `; }
const KUM = 'M -90 -130 L 90 -130 L 90 -115 C 90 -40 15 -20 15 0 C 15 20 90 40 90 115 L 90 130 L -90 130 L -90 115 C -90 40 -15 20 -15 0 C -15 -20 -90 -40 -90 -115 Z';
const KUM_C = 'M -112 -148 L 112 -148 L 112 -130 L -112 -130 Z M -112 130 L 112 130 L 112 148 L -112 148 Z M -100 -130 L -100 130 M 100 -130 L 100 130';
const KUM_ALT = 'M -76 122 C -50 62 50 62 76 122 Z';
const TAKVIM = 'M -140 -160 L 140 -160 L 140 160 L -140 160 Z';
const TAKVIM_U = 'M -140 -160 L 140 -160 L 140 -85 L -140 -85 Z';
const TAKVIM_H = 'M -80 -185 L -80 -140 M 80 -185 L 80 -140';
const KOPEK = 'M -150 22 C -152 -26 -96 -50 -24 -46 C 26 -44 58 -40 78 -62 C 94 -82 128 -82 140 -60 L 162 -54 C 174 -48 168 -36 152 -34 L 136 -30 C 126 -18 116 -8 112 6 L 204 10 C 220 12 220 30 204 30 L 92 30 C 40 32 -60 34 -122 32 C -142 32 -150 30 -150 22 Z';
const KOPEK_I = 'M 94 -70 L 100 -94 L 114 -72 M -150 12 C -182 2 -198 -14 -204 -32 M 112 18 L 196 20 M 136 -54 L 138 -54';
const KALP = 'M 0 60 C -90 0 -80 -70 -30 -70 C -10 -70 0 -55 0 -45 C 0 -55 10 -70 30 -70 C 80 -70 90 0 0 60 Z';
const TERAZI = 'M 0 -90 L 0 80 M -60 80 L 60 80 M -110 -60 L 110 -60 M -110 -60 L -140 10 M -110 -60 L -80 10 M 110 -60 L 80 10 M 110 -60 L 140 10 ' + daire(0, -95, 10);
const KEFE = 'M -150 10 C -150 42 -70 42 -70 10 Z M 70 10 C 70 42 150 42 150 10 Z';
const EKMEK = 'M -90 20 C -100 -40 -40 -70 0 -70 C 40 -70 100 -40 90 20 C 60 40 -60 40 -90 20 Z';
const EKMEK_I = 'M -50 -30 L -30 -10 M -10 -45 L 10 -25 M 30 -40 L 50 -20';
const BELGE = 'M -80 -110 L 80 -110 L 80 110 L -80 110 Z M -55 -75 L 55 -75 M -55 -45 L 55 -45 M -55 -15 L 40 -15 M -55 15 L 50 15';
const ONAY = 'M -40 0 L -10 30 L 50 -40';
const ATES = 'M 0 -130 C 34 -70 80 -50 70 10 C 64 56 24 80 0 80 C -24 80 -64 56 -70 10 C -80 -50 -34 -70 0 -130 Z M 0 -40 C 18 -6 34 18 24 48 C 12 64 -12 64 -24 48 C -34 18 -18 -6 0 -40 Z';
const SUNAK = 'M -70 160 L 70 160 L 55 90 L -55 90 Z M -80 90 L 80 90 L 80 75 L -80 75 Z';
const OK_YUKARI = 'M 0 90 L 0 -80 M -45 -35 L 0 -85 L 45 -35';
const OK_SAG = 'M -120 0 L 120 0 M 80 -35 L 125 0 L 80 35';
// sikke (gümüş para): kenar, iç halka, defne dalı
const SIKKE = daire(0, 0, 70) + ' ' + daire(0, 0, 56);
let SIKKE_I = 'M -30 38 C -46 14 -46 -16 -28 -38 M 30 38 C 46 14 46 -16 28 -38 ';
for (let i = 0; i < 4; i++) { const y = 26 - i * 18; SIKKE_I += `M ${-38 + i * 2} ${y} l -12 -6 M ${38 - i * 2} ${y} l 12 -6 `; }
SIKKE_I += 'M -14 4 L 0 -18 L 14 4 L 0 -2 Z';
// şehir kapısı (kuleler + kemer + mazgallar)
let KAPI = 'M -240 160 L -240 -140 L 240 -140 L 240 160 M -90 160 L -90 10 C -90 -90 90 -90 90 10 L 90 160';
for (let x = -240; x < 240; x += 60) KAPI += ` M ${x} -140 L ${x} -172 L ${x + 30} -172 L ${x + 30} -140`;
const KAPI_TAS = 'M -240 -60 L -90 -60 M 90 -60 L 240 -60 M -240 40 L -90 40 M 90 40 L 240 40 M -165 -140 L -165 -60 M 165 -140 L 165 -60 M -165 40 L -165 160 M 165 40 L 165 160';
const KAPI_ACIK = 'M -90 160 L -90 10 C -90 -90 90 -90 90 10 L 90 160 Z';
// tapınak (sütunlu, alınlıklı)
let TAPINAK = 'M -240 140 L 240 140 L 240 118 L -240 118 Z M -220 118 L 220 118 L 220 100 L -220 100 Z M -215 -60 L 215 -60 L 215 -84 L -215 -84 Z M -230 -84 L 0 -170 L 230 -84 Z';
for (let i = 0; i < 6; i++) { const x = -190 + i * 72; TAPINAK += ` M ${x} 100 L ${x} -60 M ${x + 26} 100 L ${x + 26} -60`; }
const TAPINAK_G = 'M -230 -84 L 0 -170 L 230 -84 Z';
// put (heykel kaidesi üstünde soyut figür; yüz yok)
const PUT = 'M -45 150 L 45 150 L 45 110 L -45 110 Z M -30 110 L -36 0 C -36 -50 36 -50 36 0 L 30 110 Z ' + daire(0, -70, 22);
const EV = (x, y, en, h) => `M ${x} ${y} L ${x} ${y - h} L ${x + en / 2} ${y - h - en * 0.35} L ${x + en} ${y - h} L ${x + en} ${y} Z`;
const TAC = 'M -70 40 L -80 -40 L -40 0 L 0 -60 L 40 0 L 80 -40 L 70 40 Z';
// yağlı kandil
const KANDIL = 'M -80 10 C -80 50 60 52 90 10 C 60 -6 -50 -6 -80 10 Z M 90 10 L 120 -2 M -80 14 C -110 6 -112 -24 -86 -22';
const ALEV = 'M 120 -4 C 104 -30 116 -56 124 -74 C 134 -52 146 -30 128 -4 Z';
// levha (Rakîm)
const LEVHA = 'M -150 -110 L 150 -110 L 150 110 L -150 110 Z M -130 -90 L 130 -90 L 130 90 L -130 90 Z';
let LEVHA_S = ''; for (let i = 0; i < 5; i++) { const y = -60 + i * 30; LEVHA_S += `M -105 ${y} L ${90 - (i % 3) * 25} ${y} `; }
// harita parşömeni ve kıyılar (stilize)
const HARITA = 'M -280 -170 L 280 -170 L 280 170 L -280 170 Z';
const KIYI = 'M -270 -80 C -200 -110 -90 -96 0 -104 C 90 -110 180 -112 270 -96 M -270 -20 C -240 -10 -250 20 -220 30 C -190 36 -150 30 -110 48 C -50 70 10 52 60 44 C 110 52 140 70 150 110 L 160 170';
// dört kıssa simgesi
const S_MAG = 'M -60 50 L -60 0 C -60 -60 60 -60 60 0 L 60 50 Z';
const S_AGAC = 'M 0 60 L 0 0 ' + daire(0, -25, 40) + ' M -80 60 L 80 60';
const S_GEMI = 'M -70 10 L 70 10 L 50 45 L -50 45 Z M 0 10 L 0 -60 L 45 -5 Z';
const S_SED = 'M -70 60 L -70 -40 L 70 -40 L 70 60 M -70 -10 L 70 -10 M -70 25 L 70 25 M -30 -40 L -30 -10 M 30 -40 L 30 -10 M 0 -10 L 0 25 M -40 25 L -40 60 M 40 25 L 40 60';
// mevsimler
let KAR = ''; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; KAR += `M ${f1(Math.cos(a) * -55)} ${f1(Math.sin(a) * -55)} L ${f1(Math.cos(a) * 55)} ${f1(Math.sin(a) * 55)} `; }
const YAPRAK1 = 'M -50 50 C -50 -10 -10 -50 50 -50 C 50 10 10 50 -50 50 Z M -50 50 L 30 -30';
const BULUT = 'M -120 30 C -150 30 -150 -20 -110 -20 C -105 -60 -40 -70 -20 -40 C 0 -80 80 -70 80 -20 C 130 -25 140 30 100 30 Z';
const YAGMUR = Array.from({ length: 9 }, (_, i) => `M ${-100 + i * 25} ${55 + (i % 3) * 12} l -10 30`).join(' ');
const FIDAN = 'M 0 80 L 0 0 M 0 30 C -40 10 -55 -20 -45 -45 C -12 -38 0 -8 0 30 M 0 6 C 34 -12 52 -44 44 -66 C 12 -58 0 -28 0 6';
// mescit (kubbeli bina) ve dükkân
const MESCIT = 'M -170 140 L -170 0 L 170 0 L 170 140 Z M -120 0 C -120 -140 120 -140 120 0 M -32 140 L -32 70 C -32 36 32 36 32 70 L 32 140 M 0 -112 L 0 -150';
const DUKKAN = (x) => `M ${x - 110} 120 L ${x - 110} -40 L ${x + 110} -40 L ${x + 110} 120 Z M ${x - 130} -40 L ${x - 100} -95 L ${x + 100} -95 L ${x + 130} -40 M ${x - 60} 120 L ${x - 60} 20 L ${x + 60} 20 L ${x + 60} 120`;
const TENTE = (x) => `M ${x - 130} -40 L ${x - 100} -95 L ${x + 100} -95 L ${x + 130} -40 Z`;
// basamaklar
const BASAMAK = 'M -560 160 L -560 80 L -280 80 L -280 0 L 0 0 L 0 -80 L 280 -80 L 280 -160 L 560 -160 L 560 160 Z';

// ---------- Yûsuf kıssası için yeni varlıklar (yerel koordinat) ----------
// beş köşeli yıldız
const YILDIZ = (() => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 16 : 40; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return yol(p, true); })();
// kuyu: ağız kenarı, toprak, gövde (kesit)
const KUYU = 'M -300 0 L -120 0 M 120 0 L 300 0 M -120 0 L -120 420 C -120 455 120 455 120 420 L 120 0 M -150 0 L -150 -36 L -96 -36 L -96 0 M 96 0 L 96 -36 L 150 -36 L 150 0';
const KUYU_IC = 'M -120 0 L 120 0 L 120 420 C 120 455 -120 455 -120 420 Z';
const KUYU_TOP = 'M -300 0 L -120 0 L -120 440 L -300 440 Z M 120 0 L 300 0 L 300 440 L 120 440 Z';
// gömlek (uzun entari)
const GOMLEK = 'M -55 -130 L -150 -96 L -196 4 L -146 26 L -112 -40 L -112 150 L 112 150 L 112 -40 L 146 26 L 196 4 L 150 -96 L 55 -130 C 36 -100 -36 -100 -55 -130 Z';
const GOMLEK_I = 'M -55 -130 C -40 -80 40 -80 55 -130 M 0 -96 L 0 -20 M -112 120 L 112 120';
const YIRTIK = 'M -20 150 L 6 112 L -14 78 L 10 40 L -8 8';
// kova ve ip
const KOVA = 'M -48 -40 L 48 -40 L 36 50 L -36 50 Z M -48 -40 C -48 -92 48 -92 48 -40 M -48 -18 L 48 -18 M -42 20 L 42 20';
// deve (yan görünüş, sade)
const DEVE = 'M -120 20 C -124 -36 -94 -58 -62 -60 C -44 -112 2 -112 12 -60 C 42 -60 70 -50 80 -30 L 108 -88 C 114 -108 140 -114 156 -100 L 172 -94 L 168 -82 L 142 -84 L 106 -8 C 100 10 90 20 80 26 L 82 112 L 68 112 L 64 36 L -62 36 L -70 112 L -84 112 L -92 34 C -110 32 -120 28 -120 20 Z';
const YUK = 'M -84 -110 L 16 -110 L 16 -70 L -84 -70 Z M -34 -110 L -34 -70';
// inek (kalınlık ayarlı)
const INEK = (k) => `M -130 ${-40 * k} L 90 ${-40 * k} C 110 ${-40 * k} 114 -58 130 -68 L 170 -58 L 176 -30 L 150 -20 L 122 -20 C 112 0 102 ${12 * k} 100 ${22 * k} L 100 92 L 86 92 L 82 ${30 * k} L -100 ${30 * k} L -104 92 L -118 92 L -124 ${26 * k} C -142 ${10 * k} -142 ${-28 * k} -130 ${-40 * k} Z M 134 -66 L 138 -90 M 150 -62 L 160 -84`;
// başak
const BASAK = (() => { let d = 'M 0 120 L 0 -70 '; for (let i = 0; i < 6; i++) { const y = -60 + i * 20; d += `M 0 ${y} C -16 ${y - 4} -20 ${y - 20} -8 ${y - 26} C 0 ${y - 18} 2 ${y - 8} 0 ${y} M 0 ${y} C 16 ${y - 4} 20 ${y - 20} 8 ${y - 26} C 0 ${y - 18} -2 ${y - 8} 0 ${y} `; } return d + 'M 0 40 C -30 20 -40 0 -46 -16 M 0 70 C 30 50 40 34 44 18'; })();
// zindan penceresi ve taş duvar
let PARMAK = 'M -130 -150 L 130 -150 L 130 150 L -130 150 Z M -150 -170 L 150 -170 L 150 170 L -150 170 Z';
for (let i = 1; i < 5; i++) PARMAK += ` M ${-130 + i * 52} -150 L ${-130 + i * 52} 150`;
PARMAK += ' M -130 0 L 130 0';
const PARMAK_C = 'M -150 -170 L 150 -170 L 150 170 L -150 170 Z M -130 -150 L -130 150 L 130 150 L 130 -150 Z';
let DUVAR = ''; for (let r = 0; r < 6; r++) { const y = -300 + r * 100; DUVAR += `M -420 ${y} L 420 ${y} `; for (let c = 0; c < 6; c++) { const x = -420 + c * 160 + (r % 2 ? 80 : 0); if (x > -420 && x < 420) DUVAR += `M ${x} ${y} L ${x} ${y + 100} `; } }
const DUVAR_Z = 'M -420 -300 L 420 -300 L 420 300 L -420 300 Z';
// kilit, kapı
const KILIT = 'M -40 -10 L 40 -10 L 40 62 L -40 62 Z M -26 -10 L -26 -40 C -26 -74 26 -74 26 -40 L 26 -10 M 0 18 L 0 38';
const KAPI2 = 'M -90 160 L -90 -140 L 90 -140 L 90 160 Z M -70 140 L -70 -120 L 70 -120 L 70 140 Z M 50 20 L 50 24';
// üzüm salkımı, kuş
const UZUM = (() => { let d = 'M 0 -90 C 10 -110 30 -116 44 -112 '; const p = [[0, -60], [-26, -50], [26, -50], [-40, -22], [-12, -24], [14, -24], [40, -22], [-26, 4], [0, 4], [26, 4], [-12, 30], [12, 30], [0, 54]]; for (const [x, y] of p) d += daire(x, y, 14) + ' '; return d; })();
const KUS = 'M -36 0 C -20 -18 -6 -12 0 0 C 6 -12 20 -18 36 0';
// ambar (kubbeli tahıl deposu), çuval
const AMBAR = 'M -90 140 L -90 -20 C -90 -120 90 -120 90 -20 L 90 140 Z M -30 140 L -30 70 L 30 70 L 30 140 M -90 -20 L 90 -20';
const CUVAL = 'M -50 60 C -72 0 -52 -38 -30 -50 L -22 -70 L 22 -70 L 30 -50 C 52 -38 72 0 50 60 Z M -26 -58 L 26 -58';
// piramit ve Nil
const PIRAMIT = 'M -220 100 L 0 -150 L 220 100 Z M 0 -150 L 40 100';
const NIL = 'M -300 150 C -220 130 -160 170 -80 150 C 0 130 60 170 140 150 C 200 136 250 160 300 150';
// pati izi, koku dalgası, kâbe, zar
const PATI = daire(0, 10, 14) + ' ' + daire(-20, -14, 6) + ' ' + daire(-7, -24, 6) + ' ' + daire(7, -24, 6) + ' ' + daire(20, -14, 6);
const KOKU = 'M -120 0 C -90 -30 -60 30 -30 0 C 0 -30 30 30 60 0 C 90 -30 120 30 150 0 M -120 40 C -90 10 -60 70 -30 40 C 0 10 30 70 60 40 C 90 10 120 70 150 40';
const KABE = 'M -90 -70 L 90 -70 L 90 90 L -90 90 Z M -90 -36 L 90 -36';
const KABE_B = 'M -90 -50 L 90 -50 L 90 -30 L -90 -30 Z';
const ZAR = 'M -60 -60 L 60 -60 L 60 60 L -60 60 Z ' + daire(-30, -30, 9) + ' ' + daire(0, 0, 9) + ' ' + daire(30, 30, 9);
const HALKA = 'M -80 0 a 80 44 0 1 0 160 0 a 80 44 0 1 0 -160 0';
const AG = (() => { let d = daire(0, 0, 100) + ' '; for (let i = -80; i <= 80; i += 32) d += `M ${i} -100 L ${i} 100 M -100 ${i} L 100 ${i} `; return d; })();
const SEPET = 'M -70 0 L 70 0 L 56 50 L -56 50 Z M -70 0 C -70 -40 70 -40 70 0';
const YOLU = 'M -420 60 C -300 20 -200 80 -60 40 C 80 0 180 60 300 20 C 360 0 400 10 420 0';

// ---------- bölüm konumları ve arka plan ----------

// ---------- İbrâhim kıssası için yeni varlıklar (yerel koordinat) ----------
// basamaklı kule (zigurat)
const ZIGURAT = 'M -300 150 L -300 80 L -220 80 L -220 10 L -140 10 L -140 -60 L -60 -60 L -60 -120 L 60 -120 L 60 -60 L 140 -60 L 140 10 L 220 10 L 220 80 L 300 80 L 300 150 Z';
const ZIGURAT_I = 'M -22 150 L -22 -60 M 22 150 L 22 -60 M -22 120 L 22 120 M -22 90 L 22 90 M -22 60 L 22 60 M -22 30 L 22 30 M -22 0 L 22 0 M -22 -30 L 22 -30 M -300 80 L 300 80 M -220 10 L 220 10 M -140 -60 L 140 -60';
// iki nehir (Fırat ve Dicle) harita üstünde
const FIRAT = 'M -240 -150 C -200 -90 -170 -40 -120 0 C -70 40 -10 70 40 110 C 70 130 90 150 110 165';
const DICLE = 'M -60 -165 C -20 -110 20 -70 70 -40 C 120 -10 150 40 170 90 C 180 120 150 150 120 165';
// balta (sap + ağız)
const BALTA = 'M -9 -150 L 9 -150 L 9 150 L -9 150 Z M 9 -140 C 60 -168 104 -136 112 -86 C 88 -64 50 -66 9 -76 Z';
const BALTA_AGIZ = 'M 9 -140 C 60 -168 104 -136 112 -86 C 88 -64 50 -66 9 -76 Z';
// keski (heykeltıraş aleti)
const KESKI = 'M -10 -90 L 10 -90 L 10 30 L -10 30 Z M -7 30 L 0 70 L 7 30';
// kırık taş parçaları
const PARCA = (seed) => { const r = rastgele(seed); return yol(puruz(0, 0, 40, 28, 7, 0.5, r), true); };
// ufuk tepeleri (geniş)
const TEPE = 'M -900 0 C -760 -70 -620 -90 -480 -40 C -360 0 -260 -60 -120 -70 C 20 -80 120 -20 260 -30 C 400 -40 520 -100 680 -60 C 780 -36 840 -20 900 -10 L 900 260 L -900 260 Z';
// taht
const TAHT = 'M -90 120 L -90 -20 L -110 -20 L -110 -160 C -110 -190 110 -190 110 -160 L 110 -20 L 90 -20 L 90 120 M -110 -20 L 110 -20 L 110 20 L -110 20 Z M -80 20 L -80 120 M 80 20 L 80 120';
const TAHT_Z = 'M -110 -160 C -110 -190 110 -190 110 -160 L 110 20 L -110 20 Z';
// mızrak
const MIZRAK = 'M 0 160 L 0 -120 M -14 -110 L 0 -160 L 14 -110 Z';
// dağ
const DAG = 'M -200 100 L -70 -110 L -10 -30 L 60 -140 L 200 100 Z';
const DAG_KAR = 'M -70 -110 L -40 -62 L -58 -56 L -84 -88 Z M 60 -140 L 96 -82 L 74 -78 L 48 -118 Z';
// büyük kuş (uçan)
const KUS2 = 'M -90 0 C -60 -40 -24 -36 0 -6 C 24 -36 60 -40 90 0 C 60 -18 28 -12 0 10 C -28 -12 -60 -18 -90 0 Z';
// ay evreleri için yarım daire
const YARIM = (r) => `M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} Z`;
// eğri ve düz yol
const EGRI = 'M -200 0 C -150 -60 -110 60 -60 0 C -10 -60 30 60 80 0';
const DUZ = 'M -200 0 L 200 0 M 160 -30 L 205 0 L 160 30';

// ---------- bölüm konumları ve arka plan ----------
const SX = (k) => 960 + 2400 * k;
const GECE = [0, 0, 1, 1, 0, 0, 0, 0, 0];
const KREM = [239, 228, 204], LACI = [13, 22, 38];
export const ARKA = (() => {
  const out = [[0, KREM]];
  for (let k = 0; k < GECE.length - 1; k++) {
    if (GECE[k] === GECE[k + 1]) continue;
    const b = SX(k) + 1200; out.push([b - 450, GECE[k] ? LACI : KREM], [b + 450, GECE[k + 1] ? LACI : KREM]);
  }
  out.push([SX(GECE.length) + 2000, GECE.at(-1) ? LACI : KREM]);
  return out;
})();

export function sahneKur(words, lines) {
  const w = (li, on) => { const k = on.toLocaleLowerCase('tr'); const x = words.find((q) => q.line === li && q.w.toLocaleLowerCase('tr').startsWith(k)); if (!x) { console.warn('kelime yok', li, on); const q = words.find((z) => z.line === li); return q ? q.s : lines[li].start; } return x.s; };
  const ls = (i) => lines[i].start, le = (i) => lines[i].end;
  // satır içinde güvenli zaman: kamera vardıktan sonra, satır bitmeden önce
  const tt = (li, on, off = 0) => Math.min(Math.max(w(li, on) + off, ls(li) + 0.45), Math.max(ls(li) + 0.45, le(li) - 1.15));
  const tl = (li, off = 0) => Math.min(ls(li) + 0.45 + off, Math.max(ls(li) + 0.45, le(li) - 1.15));
  const ops = [];
  const C = (d, a, s, o = {}) => ops.push({ k: 'cizgi', d, a, s, w: 4, renk: M, ...o });
  const T = (d, a, s, o = {}) => ops.push({ k: 'tara', d, a, s, renk: M, aci: 55, ara: 9, w: 1.6, op: 0.55, ...o });
  const B = (d, a, s, renk, o = {}) => ops.push({ k: 'boya', d, a, s, renk, op: 0.85, ...o });
  const Y = (metin, x, y, a, s, o = {}) => ops.push({ k: 'yazi', metin, x, y, a, s, boy: 48, font: FONT.S, renk: M, ...o });
  const N = (pts, a, s, o = {}) => ops.push({ k: 'nokta', pts, a, s, renk: GM, ...o });
  const I = (x, y, r, a, s, o = {}) => ops.push({ k: 'isik', x, y, r, a, s, renk: 'altin', op: 0.8, ...o });
  const satirla = (m, max) => { const out = []; let cur = ''; for (const k of m.split(' ')) { if (cur && (cur + ' ' + k).length > max) { out.push(cur); cur = k; } else cur = cur ? cur + ' ' + k : k; } if (cur) out.push(cur); return out; };
  const blok = (m, x, y, a, s, o = {}, max = 46, ara = 56) => { const ss = satirla(m, max), top = m.length; let t = a; ss.forEach((q, j) => { const d = (s * q.length) / top; Y(q, x, y + j * ara, t, d, o); t += d; }); return ss.length; };
  const cizik = (x, y, en, a, renk) => C(`M ${x - en / 2} ${y} C ${x - en / 6} ${y - 8} ${x + en / 6} ${y + 6} ${x + en / 2} ${y - 4}`, a, 0.25, { renk, w: 5 });
  const yildiz = (x0, x1, y0, y1, n, seed) => { const r = rastgele(seed), p = []; for (let i = 0; i < n; i++) p.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 2.4]); return p; };
  const gunes = (x, y, s, a, renk = '#f0b13a', cr = M) => { C(GUNES_D + ' ' + GUNES_I, a, 0.5, { tr: { x, y, s }, w: 4, renk: cr }); B(GUNES_D, a + 0.25, 0.45, renk, { tr: { x, y, s } }); };
  const ay = (x, y, s, a) => { C(AY, a, 0.4, { tr: { x, y, s }, renk: GM, w: 3 }); B(AY, a + 0.2, 0.5, '#f4e7c3', { tr: { x, y, s }, op: 0.95 }); I(x, y, 130 * s, a + 0.3, 1.0, { renk: 'krem', op: 0.4, z: -1 }); };
  const kopek = (x, y, s, a, cr = M) => { C(KOPEK, a, 0.7, { tr: { x, y, s }, w: 4, renk: cr }); B(KOPEK, a + 0.4, 0.6, '#a87a4a', { tr: { x, y, s } }); C(KOPEK_I, a + 0.6, 0.3, { tr: { x, y, s }, w: 3, renk: cr }); T(KOPEK, a + 0.8, 0.35, { tr: { x, y, s }, renk: '#3a2410', ara: 7, op: 0.4, kalemsiz: true }); };
  const kumsaati = (x, y, s, a, cr = M) => { C(KUM + ' ' + KUM_C, a, 0.6, { tr: { x, y, s }, w: 4, renk: cr }); B(KUM_ALT, a + 0.3, 0.5, '#d9a73a', { tr: { x, y, s } }); };
  // ayet: kısa Arapça + özet meal + kaynak satırı
  const ayet = (x, y, ar, meal, kaynak, tAr, tMeal, sMeal, o = {}) => {
    const g = o.gece, max = o.max ?? 46;
    Y(ar, x, y, tAr, 0.6, { boy: o.arBoy ?? 72, font: FONT.AR, renk: g ? GA : A, rtl: 1, parla: g ? 1 : undefined });
    const n = blok(meal, x, y + 88, tMeal, sMeal, { boy: o.boy ?? 42, renk: g ? GM : M }, max, 54);
    Y(kaynak + ' · anlamı (özet)', x, y + 88 + n * 54 + 6, tMeal + sMeal + 0.1, 0.5, { boy: 30, renk: g ? GA : A, italik: 1 });
  };

  // ---------- kamera: her pano için varış + bekleme anahtarı ----------
  const kamera = [];
  const P = (x, y, a, b, z = 1) => { kamera.push({ t: a === 0 ? 0 : ls(a) + 0.35, x, y, z }, { t: le(b) - 0.9, x, y: y + 18, z: z * 1.03 }); };

  // ---------- önceki kıssalardan ortak çizim yardımcıları ----------
  const kuyuC = (x, y, s, a, cr = M) => {
    B(KUYU_TOP, a, 0.7, '#8a7356', { tr: { x, y, s }, op: 0.9, doku: 'kaya', z: -0.6 });
    C(KUYU, a - 0.05, 0.8, { tr: { x, y, s }, w: 4, renk: cr });
    B(KUYU_IC, a + 0.35, 0.7, '#0e0c0a', { tr: { x, y, s }, op: 0.95, doku: 'kaya', z: -0.5 });
    T(KUYU_TOP, a + 0.7, 0.4, { tr: { x, y, s }, ara: 10, op: 0.35, kalemsiz: true });
  };
  const gomlekC = (x, y, s, a, renk = '#e9dcc0', cr = M) => { C(GOMLEK, a, 0.6, { tr: { x, y, s }, w: 4, renk: cr }); B(GOMLEK, a + 0.3, 0.6, renk, { tr: { x, y, s }, op: 0.95 }); C(GOMLEK_I, a + 0.5, 0.35, { tr: { x, y, s }, w: 2.5, renk: cr }); T(GOMLEK, a + 0.75, 0.3, { tr: { x, y, s }, ara: 11, op: 0.25, kalemsiz: true }); };
  const deveC = (x, y, s, a, cr = M) => { C(DEVE, a, 0.6, { tr: { x, y, s }, w: 3.5, renk: cr }); B(DEVE, a + 0.3, 0.5, '#b88a52', { tr: { x, y, s } }); };
  const yukC = (x, y, s, a, cr = M) => { C(YUK, a, 0.3, { tr: { x, y, s }, w: 3, renk: cr }); B(YUK, a + 0.15, 0.35, '#7a4a2a', { tr: { x, y, s } }); };
  const inekC = (x, y, s, k, a, renk) => { C(INEK(k), a, 0.4, { tr: { x, y, s }, w: 3 }); B(INEK(k), a + 0.2, 0.4, renk, { tr: { x, y, s } }); };
  const basakC = (x, y, s, a, renk) => { C(BASAK, a, 0.35, { tr: { x, y, s }, w: 3, renk }); };
  const parmakC = (x, y, s, a, cr = GM) => { B(PARMAK_C, a, 0.6, '#3a3f4c', { tr: { x, y, s }, op: 1, doku: 'kaya', kural: 'evenodd' }); B('M -130 -150 L 130 -150 L 130 150 L -130 150 Z', a + 0.1, 0.6, '#1c2a44', { tr: { x, y, s }, op: 1 }); C(PARMAK, a, 0.8, { tr: { x, y, s }, w: 5, renk: cr }); };
  const sikkeC = (x, y, s, a, cr = M) => { C(SIKKE + ' ' + SIKKE_I, a, 0.45, { tr: { x, y, s }, w: 3, renk: cr }); B(SIKKE, a + 0.2, 0.4, '#c9ccd2', { tr: { x, y, s }, op: 0.95 }); };
  const ambarC = (x, y, s, a) => { C(AMBAR, a, 0.5, { tr: { x, y, s }, w: 3.5 }); B(AMBAR, a + 0.25, 0.5, '#d8b98a', { tr: { x, y, s }, doku: 'kaya' }); };
  const cuvalC = (x, y, s, a) => { C(CUVAL, a, 0.4, { tr: { x, y, s }, w: 3.5 }); B(CUVAL, a + 0.2, 0.4, '#c8a46a', { tr: { x, y, s } }); };
  const piramitC = (x, y, s, a) => { C(PIRAMIT, a, 0.5, { tr: { x, y, s }, w: 3.5 }); B(PIRAMIT, a + 0.25, 0.5, '#e0b872', { tr: { x, y, s } }); T('M 0 -150 L 40 100 L 220 100 Z', a + 0.5, 0.3, { tr: { x, y, s }, op: 0.4, kalemsiz: true }); };
  const tacC = (x, y, s, a) => { C(TAC, a, 0.4, { tr: { x, y, s }, w: 4 }); B(TAC, a + 0.2, 0.4, '#d9a73a', { tr: { x, y, s } }); };
  const kandilC = (x, y, s, a, cr = M) => { C(KANDIL, a, 0.45, { tr: { x, y, s }, w: 4, renk: cr }); B(KANDIL, a + 0.2, 0.4, '#c79a5a', { tr: { x, y, s } }); B(ALEV, a + 0.4, 0.35, '#f0b13a', { tr: { x, y, s }, op: 1 }); I(x + 124 * s, y - 40 * s, 220 * s, a + 0.45, 1.0, { op: 0.6 }); };
  const ok = (x, y, s, a, renk = A, r = 0) => C(OK_SAG, a, 0.3, { tr: { x, y, s, r }, w: 5, renk });


  // ---------- İbrâhim kıssası çizim yardımcıları ----------
  // Kural: Hz. İbrâhim, babası, kavmi ve hükümdar ÇİZİLMEZ; yalnız gök, mekân, nesne, ışık ve yazı.
  const yildizC = (x, y, s, a, renk = '#f0c45a', cr = GA, o = {}) => { C(YILDIZ, a, 0.3, { tr: { x, y, s }, renk: cr, w: 3 }); B(YILDIZ, a + 0.15, 0.35, renk, { tr: { x, y, s }, op: o.op ?? 1 }); if (o.isik) I(x, y, 120 * s * 2, a + 0.2, 0.8, { renk: 'krem', op: 0.5 }); };
  const tepeC = (x, y, s, a, renk = '#1a2233', cr = GS) => { B(TEPE, a, 0.8, renk, { tr: { x, y, s }, op: 1, z: 0.5 }); C(TEPE, a, 0.9, { tr: { x, y, s }, w: 3, renk: cr }); };
  const putC = (x, y, s, a, cr = M) => { C(PUT, a, 0.45, { tr: { x, y, s }, w: 3.5, renk: cr }); B(PUT, a + 0.2, 0.45, '#a79a86', { tr: { x, y, s }, doku: 'kaya' }); };
  const tapinakC = (x, y, s, a) => { C(TAPINAK, a, 0.7, { tr: { x, y, s }, w: 3.5 }); B(TAPINAK, a + 0.3, 0.6, '#e2cfa4', { tr: { x, y, s }, op: 0.9 }); T(TAPINAK_G, a + 0.6, 0.35, { tr: { x, y, s }, op: 0.4, kalemsiz: true }); };
  const ziguratC = (x, y, s, a) => { C(ZIGURAT, a, 0.6, { tr: { x, y, s }, w: 3.5 }); B(ZIGURAT, a + 0.25, 0.55, '#c9a070', { tr: { x, y, s }, doku: 'kaya' }); C(ZIGURAT_I, a + 0.5, 0.4, { tr: { x, y, s }, w: 2, renk: '#6b4a2a' }); };
  const baltaC = (x, y, s, a, r = 0) => { C(BALTA, a, 0.45, { tr: { x, y, s, r }, w: 3.5 }); B(BALTA, a + 0.2, 0.4, '#8a5a2a', { tr: { x, y, s, r } }); B(BALTA_AGIZ, a + 0.35, 0.35, '#9aa3ad', { tr: { x, y, s, r }, op: 1 }); };
  const parcaC = (x, y, s, a, seed) => { const d = PARCA(seed); C(d, a, 0.25, { tr: { x, y, s, r: seed * 37 }, w: 3 }); B(d, a + 0.1, 0.3, '#a79a86', { tr: { x, y, s, r: seed * 37 }, doku: 'kaya' }); };
  const tahtC = (x, y, s, a) => { B(TAHT_Z, a + 0.2, 0.5, '#7a1f1f', { tr: { x, y, s } }); C(TAHT, a, 0.6, { tr: { x, y, s }, w: 3.5 }); };
  const dagC = (x, y, s, a) => { C(DAG, a, 0.4, { tr: { x, y, s }, w: 3 }); B(DAG, a + 0.2, 0.4, '#8a7a66', { tr: { x, y, s }, doku: 'kaya' }); B(DAG_KAR, a + 0.4, 0.3, '#f4efe4', { tr: { x, y, s }, op: 1 }); };
  const kusC = (x, y, s, a, renk = '#c98a3a') => { C(KUS2, a, 0.3, { tr: { x, y, s }, w: 3 }); B(KUS2, a + 0.12, 0.3, renk, { tr: { x, y, s } }); };
  const kitapC = (x, y, s, a) => { B(KITAP, a + 0.05, 0.5, '#f3e6c6', { tr: { x, y, s }, op: 0.95 }); C(KITAP, a, 0.5, { tr: { x, y, s }, w: 3.5 }); C(KITAP_S, a + 0.4, 0.4, { tr: { x, y, s }, w: 2, renk: '#6b5536' }); };
  const ateşC = (x, y, s, a) => { C(ATES, a, 0.5, { tr: { x, y, s }, w: 3.5, renk: K }); B(ATES, a + 0.2, 0.5, '#e8762a', { tr: { x, y, s }, op: 0.95 }); I(x, y, 260 * s, a + 0.3, 1.0, { op: 0.6 }); };
  const kalpC = (x, y, s, a, renk = '#c0392b') => { C(KALP, a, 0.45, { tr: { x, y, s }, w: 4 }); B(KALP, a + 0.25, 0.5, renk, { tr: { x, y, s } }); };
  const soruC = (x, y, s, a, cr = K) => C(SORU, a, 0.6, { tr: { x, y, s }, w: 6, renk: cr });
  const ayetG = (x, y, ar, meal, kaynak, tAr, tMeal, sMeal, o = {}) => ayet(x, y, ar, meal, kaynak, tAr, tMeal, sMeal, { gece: 1, ...o });

  // ================= 0 · SORU (krem) =================
  {
    const X = SX(0);
    P(X, 540, 0, 2); P(X, 1640, 3, 6);
    tepeC(X, 900, 1.05, 0.05, '#c9b48e', M);
    yildizC(330, 280, 1.4, w(0, 'yıldıza'), '#f0c45a', M, { isik: 1 });
    Y('“Bu benim Rabbim”', 330, 470, w(0, 'rabbim'), 0.6, { boy: 46, font: FONT.E, renk: K });
    Y('Bir ilah mı arıyordu,', 1180, 210, w(0, 'sence'), 0.8, { boy: 76, kalin: 700 });
    Y('bir ders mi veriyordu?', 1180, 310, w(0, 'kavmine') - 0.2, 0.8, { boy: 76, kalin: 700, renk: K });
    const tA = w(0, 'gökte');
    yildizC(950, 500, 1.1, tA - 0.1, '#f0c45a', M);
    Y('A) Gökte bir ilah', 950, 630, tA + 0.3, 0.5, { boy: 46, font: FONT.E });
    const tB = w(0, 'ders');
    kitapC(1500, 500, 0.6, tB - 0.1);
    Y('B) Kavmine bir ders', 1500, 630, tB + 0.3, 0.5, { boy: 46, font: FONT.E });
    Y('Cevap: videonun ikinci yarısında', 960, 760, tt(1, 'cevap'), 1.0, { boy: 46, font: FONT.E, renk: K });
    const tBg = tt(1, 'beğen');
    C(BAS, tBg - 0.1, 0.5, { tr: { x: 220, y: 700, s: 0.6 }, w: 5 }); B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 220, y: 700, s: 0.6 } });
    const tAb = tt(1, 'abone');
    C(ZIL, tAb, 0.5, { tr: { x: 1710, y: 700, s: 0.6 }, w: 5 }); B(ZIL, tAb + 0.3, 0.5, '#d4a437', { tr: { x: 1710, y: 700, s: 0.6 } });
    ay(620, 160, 0.8, tt(1, 'gecede'));
    Y("EN'ÂM SURESİ", 560, 880, tt(2, 'en'), 0.6, { boy: 56, renk: K, kalin: 700, harf: 8 });
    Y('6:74 – 6:83', 1300, 880, tt(2, 'yetmiş'), 0.7, { boy: 56, renk: A, kalin: 700 });
    // pano 2: yıldız, ay, güneş
    const tY = tt(3, 'yıldız'), tAy = tt(3, 'ay,'), tG = tt(3, 'güneş');
    yildizC(X - 560, 1340, 1.3, tY, '#f0c45a', M);
    ay(X, 1340, 1.6, tAy);
    gunes(X + 560, 1340, 0.6, tG);
    [[X - 560, 'doğar'], [X, 'doğar'], [X + 560, 'doğar']].forEach(([x], j) => C(OK_YUKARI, tt(3, 'doğar') + j * 0.15, 0.3, { tr: { x: x - 170, y: 1360, s: 0.5 }, w: 4, renk: '#2e7d6b' }));
    const tBt = tt(3, 'batar');
    C('M -800 0 L 800 0', tBt - 0.2, 0.6, { tr: { x: X, y: 1480 }, w: 5, renk: K });
    Y('…ve batar', X, 1550, tBt + 0.2, 0.5, { boy: 46, font: FONT.E, renk: K });
    Y('her batışta bir cümle', X, 1630, tt(3, 'cümle'), 0.6, { boy: 46, renk: M, kalin: 700 });
    kumsaati(X - 700, 1700, 0.4, tt(4, 'binlerce'));
    Y('binlerce yıldır', X - 380, 1720, tt(4, 'yıldır'), 0.5, { boy: 40, font: FONT.E, renk: M });
    Y('daha büyük bir ışığa sorulan bir soru', X + 250, 1720, tt(4, 'büyük'), 1.0, { boy: 44, font: FONT.E, renk: A });
    const tg = tt(5, 'geceyi'), tp = tt(5, 'putların'), th = tt(5, 'hükümdarla');
    yildizC(X - 560, 1850, 0.8, tg, '#f0c45a', M); Y('bir gece', X - 560, 1940, tg + 0.2, 0.4, { boy: 40, font: FONT.E });
    putC(X - 40, 1830, 0.45, tp); Y('putlar', X, 1940, tp + 0.2, 0.4, { boy: 40, font: FONT.E });
    tacC(X + 560, 1850, 0.6, th); Y('bir hükümdar', X + 560, 1940, th + 0.2, 0.4, { boy: 40, font: FONT.E });
    Y('AYET → kaynağıyla', X - 420, 2050, tt(6, 'ayetleri'), 0.6, { boy: 40, renk: M, kalin: 700 });
    Y('RİVAYET / TEFSİR → ayrıca', X + 380, 2050, tt(6, 'rivayet'), 0.7, { boy: 40, renk: K, kalin: 700 });
  }

  // ================= 1 · PUTLARIN ŞEHRİ (krem) =================
  {
    const X = SX(1);
    P(X, 540, 7, 9); P(X, 1640, 10, 12); P(X, 2740, 13, 15); P(X, 3840, 16, 17);
    const tH = tt(7, 'rivayetlere');
    C(HARITA, tH - 0.1, 0.7, { tr: { x: X - 450, y: 470, s: 1.0 }, w: 3.5 }); B(HARITA, tH + 0.2, 0.6, '#ecd9ae', { tr: { x: X - 450, y: 470, s: 1.0 }, op: 0.9 });
    const tF = tt(7, 'fırat');
    C(FIRAT, tF, 0.6, { tr: { x: X - 450, y: 470 }, w: 6, renk: '#2f6f9f' }); Y('Fırat', X - 640, 440, tF + 0.3, 0.4, { boy: 36, font: FONT.E, renk: '#2f6f9f' });
    const tD = tt(7, 'dicle');
    C(DICLE, tD, 0.6, { tr: { x: X - 450, y: 470 }, w: 6, renk: '#2f6f9f' }); Y('Dicle', X - 250, 420, tD + 0.3, 0.4, { boy: 36, font: FONT.E, renk: '#2f6f9f' });
    Y('MEZOPOTAMYA', X - 450, 720, tt(7, 'mezopotamya'), 0.6, { boy: 48, renk: K, kalin: 700, harf: 8 });
    Y('(rivayet)', X - 450, 780, tt(7, 'mezopotamya', 0.3), 0.4, { boy: 30, renk: A, italik: 1 });
    tapinakC(X + 420, 380, 0.75, tt(8, 'tapınaklar'));
    const tHy = tt(8, 'heykeller');
    [[-160, 0], [0, 1], [160, 2]].forEach(([dx, j]) => putC(X + 420 + dx, 610, 0.5, tHy + j * 0.25));
    Y('eğilir, yardım beklerdi', X + 420, 760, tt(8, 'eğilir'), 0.7, { boy: 40, font: FONT.E, renk: M });
    const tUs = tt(9, 'ustaydı');
    C(KESKI, tUs - 0.1, 0.35, { tr: { x: X - 150, y: 880, s: 0.9, r: 30 }, w: 3.5 }); B(KESKI, tUs + 0.1, 0.3, '#7a5a3a', { tr: { x: X - 150, y: 880, s: 0.9, r: 30 } });
    Y('Âzer: heykel ustası (rivayet)', X + 300, 880, tt(9, 'âzer'), 0.8, { boy: 42, renk: M, kalin: 700 });
    // pano 2: En'âm 6:74, baba-oğul
    ayet(X, 1220, 'أَتَتَّخِذُ أَصْنَامًا آلِهَةً', 'Putları ilahlar mı ediniyorsun? Ben seni ve kavmini apaçık bir sapıklık içinde görüyorum.', "En'âm 6:74", tt(10, 'yetmiş'), tt(10, 'ibrâhim'), 3.6, { max: 50 });
    putC(X - 760, 1320, 0.5, tt(10, 'putları'));
    Y('bir genç', X - 400, 1620, tt(11, 'genç'), 0.4, { boy: 46, font: FONT.E, renk: K });
    C(OK_SAG, tt(11, 'karşısındaki'), 0.35, { tr: { x: X, y: 1605, s: 0.8 }, w: 5, renk: A });
    Y('kendi babası', X + 400, 1620, tt(11, 'babası'), 0.4, { boy: 46, font: FONT.E, renk: K });
    Y('يَا أَبَتِ', X - 450, 1780, tt(12, 'meryem'), 0.5, { boy: 72, font: FONT.AR, renk: A, rtl: 1 });
    Y('“babacığım” · Meryem 19:42', X + 200, 1770, tt(12, "'babacığım"), 0.6, { boy: 42, renk: M, kalin: 700 });
    kalpC(X + 760, 1760, 0.6, tt(12, 'yumuşak'), '#d98b7a');
    Y('yumuşak bir dil', X + 200, 1840, tt(12, 'yumuşak', 0.2), 0.5, { boy: 38, font: FONT.E, renk: K });
    // pano 3: Enbiyâ 21:52-53, Şuarâ 26:72-74
    ayet(X + 200, 2330, 'مَا هَٰذِهِ التَّمَاثِيلُ الَّتِي أَنْتُمْ لَهَا عَاكِفُونَ', 'Şu karşısında durup tapındığınız heykeller nedir?', 'Enbiyâ 21:52', tt(13, 'enbiyâ'), tt(13, 'şu'), 2.0, { max: 50, arBoy: 56 });
    [[-820, 0], [-660, 1]].forEach(([dx, j]) => putC(X + dx, 2400, 0.55, tt(13, 'heykeller') + j * 0.2));
    Y('“Babalarımızı onlara tapar bulduk.”', X, 2620, tt(14, 'babalarımızı'), 1.1, { boy: 48, renk: M, kalin: 700 });
    Y('Enbiyâ 21:53 · anlamı (özet)', X, 2680, tt(14, 'babalarımızı', 0.6), 0.5, { boy: 30, renk: A, italik: 1 });
    Y('akıl değil →', X - 300, 2760, tt(14, 'akıl'), 0.4, { boy: 46, font: FONT.E });
    Y('alışkanlık', X + 160, 2760, tt(14, 'alışkanlıktır'), 0.4, { boy: 56, renk: K, kalin: 700 });
    const tIs = tt(15, 'işitiyor');
    soruC(X - 620, 2930, 0.6, tIs - 0.2);
    Y('işitiyor mu?', X - 240, 2900, tIs, 0.4, { boy: 44, font: FONT.E, renk: K });
    Y('fayda?', X + 140, 2900, tt(15, 'fayda'), 0.3, { boy: 44, font: FONT.E, renk: K });
    Y('zarar?', X + 400, 2900, tt(15, 'zarar'), 0.3, { boy: 44, font: FONT.E, renk: K });
    Y('Şuarâ 26:72-74 · anlamı (özet)', X + 100, 2990, tt(15, 'hayır'), 0.6, { boy: 30, renk: A, italik: 1 });
    putC(X + 700, 2960, 0.45, tt(15, 'atalarımızı'));
    // pano 4: alışkanlığa bir soru, melekût
    Y('İşte burada başlar:', X + 120, 3420, tl(16), 0.6, { boy: 42, font: FONT.E, renk: A });
    soruC(X - 650, 3820, 1.3, tt(16, 'soru'));
    Y('bir alışkanlığa', X + 120, 3500, tt(16, 'alışkanlığa'), 0.5, { boy: 56, renk: M, kalin: 700 });
    Y('bir soru sormak', X + 120, 3580, tt(16, 'soru'), 0.5, { boy: 56, renk: K, kalin: 700 });
    C(TERAZI, tt(16, 'akılla') - 0.1, 0.5, { tr: { x: X + 650, y: 3720, s: 0.8 }, w: 4 }); B(KEFE, tt(16, 'akılla') + 0.2, 0.4, '#d4a437', { tr: { x: X + 650, y: 3720, s: 0.8 } });
    ayet(X + 60, 3760, 'وَكَذَٰلِكَ نُرِي إِبْرَاهِيمَ مَلَكُوتَ السَّمَاوَاتِ وَالْأَرْضِ', 'Kesin bilenlerden olsun diye İbrâhim\'e göklerin ve yerin hükümranlığını gösteriyorduk.', "En'âm 6:75", tt(17, 'yetmiş'), tt(17, 'kesin'), 3.2, { max: 44, arBoy: 52, boy: 40 });
    C('M -900 0 C -500 -160 500 -160 900 0', tt(17, 'göklerin'), 0.8, { tr: { x: X, y: 3380 }, w: 4, renk: '#2f6f9f' });
  }

  // ================= 2 · YILDIZ (gece) =================
  {
    const X = SX(2);
    P(X, 540, 18, 20); P(X, 1640, 21, 23); P(X, 2740, 24, 27);
    N(yildiz(X - 950, X + 950, 40, 520, 50, 21), tl(18, -0.2), 1.4, { renk: GM });
    tepeC(X, 880, 1.05, tt(18, 'gece'));
    yildizC(X - 620, 300, 2.0, tt(18, 'yıldız'), '#f0c45a', GA, { isik: 1 });
    ayetG(X + 250, 190, 'فَلَمَّا جَنَّ عَلَيْهِ اللَّيْلُ رَأَىٰ كَوْكَبًا', 'Gecenin karanlığı onu örtünce bir yıldız gördü.', "En'âm 6:76", tt(18, 'yetmiş'), tt(18, 'gecenin'), 2.4, { max: 44, arBoy: 60 });
    Y('“Bu benim Rabbim”', X + 250, 480, tt(19, 'bu'), 0.7, { boy: 56, renk: GA, kalin: 700, parla: 1 });
    Y('en parlak · en yüksek · en uzak', X + 250, 560, tt(19, 'parlak'), 1.2, { boy: 42, font: FONT.E, renk: GM });
    C(HALKA, tt(20, 'yıldızlara'), 0.5, { tr: { x: X + 600, y: 700, s: 1.6 }, w: 3, renk: GS });
    [0, 1, 2, 3, 4].forEach((j) => yildizC(X + 600 + Math.cos(j * 1.256) * 128, 700 + Math.sin(j * 1.256) * 70, 0.4, tt(20, 'gök') + j * 0.12));
    Y('“kaderi yöneten güçler”', X - 200, 700, tt(20, 'kaderi'), 0.8, { boy: 44, font: FONT.E, renk: GM });
    Y('(tefsirlerde)', X - 200, 760, tt(20, 'aktarılır'), 0.4, { boy: 30, renk: GA, italik: 1 });
    // pano 2: yıldız batar
    N(yildiz(X - 950, X + 950, 1140, 1560, 40, 22), tl(21, -0.2), 1.2, { renk: GM });
    const tI = tt(21, 'ufka');
    C('M -700 -260 C -300 -320 200 -200 520 60', tI - 0.4, 1.0, { tr: { x: X, y: 1640 }, w: 3, renk: GS, op: 0.7 });
    [[-700, -260, 1], [-300, -280, 0.85], [100, -210, 0.6], [400, -60, 0.4]].forEach(([dx, dy, op], j) => yildizC(X + dx, 1640 + dy, 1.0, tI + j * 0.35, '#f0c45a', GA, { op }));
    const tBt = tt(21, 'batar');
    yildizC(X + 520, 1700, 1.0, tBt - 0.3, '#c9a24a', GA, { op: 0.35 });
    tepeC(X, 1720, 1.05, tBt);
    Y('gözden kaybolur', X + 520, 1850, tt(21, 'gözden'), 0.6, { boy: 40, font: FONT.E, renk: GM });
    Y('لَا أُحِبُّ الْآفِلِينَ', X - 450, 1820, tt(22, 'ben'), 0.7, { boy: 76, font: FONT.AR, renk: GA, rtl: 1, parla: 1 });
    Y('“Ben batanları sevmem.”', X - 450, 1920, tt(22, 'batanları'), 0.8, { boy: 50, renk: GM, kalin: 700 });
    Y("En'âm 6:76 · anlamı (özet)", X - 450, 1980, tt(22, 'sevmem'), 0.5, { boy: 30, renk: GA, italik: 1 });
    Y("âfil = batan · kaybolan · gözden çekilen", X + 100, 2050, tt(23, 'âfil'), 1.4, { boy: 40, font: FONT.E, renk: GA });
    // pano 3: batana kalp bağlanır mı, beğeni çağrısı
    N(yildiz(X - 950, X + 950, 2240, 2540, 30, 23), tl(24, -0.2), 1.0, { renk: GM });
    C(TERAZI, tt(24, 'tart'), 0.5, { tr: { x: X - 650, y: 2560, s: 0.9 }, w: 4, renk: GM }); B(KEFE, tt(24, 'tart') + 0.3, 0.4, '#d4a437', { tr: { x: X - 650, y: 2560, s: 0.9 } });
    Y('gelip giden', X, 2420, tt(24, 'gelip'), 0.5, { boy: 50, font: FONT.E, renk: GM });
    C(OK_SAG, tt(24, 'giden'), 0.3, { tr: { x: X + 420, y: 2400, s: 0.6 }, w: 5, renk: GA }); C(OK_SAG, tt(24, 'giden', 0.2), 0.3, { tr: { x: X + 420, y: 2440, s: 0.6, r: 180 }, w: 5, renk: GA });
    Y('kendi hâline bile sahip değil', X, 2510, tt(24, 'kendi'), 0.8, { boy: 42, renk: GM });
    kalpC(X + 600, 2700, 0.7, tt(25, 'kalp'));
    Y('Batan şeye kalp bağlanır mı?', X - 140, 2700, tt(25, 'yarın'), 1.2, { boy: 50, renk: GA, kalin: 700 });
    const tBg = tt(26, 'beğen');
    C(BAS, tBg - 0.1, 0.5, { tr: { x: X - 600, y: 2880, s: 0.7 }, w: 5, renk: GM }); B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: X - 600, y: 2880, s: 0.7 } });
    Y('BEĞEN', X - 600, 2990, tBg + 0.4, 0.3, { boy: 36, renk: GM, kalin: 700, harf: 4 });
    yildizC(X + 80, 2890, 0.5, tt(27, 'yıldız'));
    Y('küçük', X + 80, 2980, tt(27, 'küçüktü'), 0.3, { boy: 36, font: FONT.E, renk: GM });
    I(X + 520, 2880, 260, tt(27, 'parlak'), 1.2, { renk: 'krem', op: 0.8 });
    Y('daha parlak?', X + 520, 2990, tt(27, 'parlak', 0.2), 0.4, { boy: 40, font: FONT.E, renk: GA });
  }

  // ================= 3 · AY (gece) =================
  {
    const X = SX(3);
    P(X, 540, 28, 30); P(X, 1640, 31, 34);
    N(yildiz(X - 950, X + 950, 40, 520, 40, 31), tl(28, -0.2), 1.2, { renk: GM });
    tepeC(X, 880, 1.05, tt(28, 'yetmiş'));
    ay(X - 620, 640, 2.4, tt(28, 'ayı'));
    ayetG(X + 250, 190, 'فَلَمَّا رَأَى الْقَمَرَ بَازِغًا قَالَ هَٰذَا رَبِّي', 'Ayı doğarken görünce: Bu benim Rabbim, dedi.', "En'âm 6:77", tt(28, 'yetmiş', 0.4), tt(28, 'ayı'), 2.2, { max: 44, arBoy: 58 });
    C(YOLU, tt(29, 'yolcuya'), 0.7, { tr: { x: X + 300, y: 560, s: 0.9 }, w: 4, renk: GA });
    Y('geceyi aydınlatır, yol gösterir', X + 300, 470, tt(29, 'aydınlatır'), 0.9, { boy: 40, font: FONT.E, renk: GM });
    C('M -300 120 C -150 -80 150 -80 300 120', tt(29, 'yükselir'), 0.8, { tr: { x: X + 300, y: 700 }, w: 3, renk: GS });
    Y('yükselir … alçalır', X + 300, 780, tt(29, 'alçalır'), 0.5, { boy: 38, font: FONT.E, renk: GA });
    const tT = tt(30, 'takvimler');
    [0, 1, 2, 3, 4, 5].forEach((j) => { const x = X - 500 + j * 200, a = tT + j * 0.15; C(daire(0, 0, 40), a, 0.3, { tr: { x, y: 920 }, w: 3, renk: GM }); B(j === 0 ? daire(0, 0, 40) : YARIM(40), a + 0.1, 0.3, '#f4e7c3', { tr: { x, y: 920, s: j === 0 || j === 5 ? 1 : 1, r: j < 3 ? 0 : 180 }, op: 0.95 }); });
    Y('gökyüzünün saati', X + 650, 920, tt(30, 'saatiydi'), 0.5, { boy: 40, font: FONT.E, renk: GA });
    // pano 2: ay batar, dua, ölçü ve dua, kızıllık
    N(yildiz(X - 950, X + 950, 1140, 1560, 30, 32), tl(31, -0.2), 1.0, { renk: GM });
    ay(X - 620, 1600, 1.8, tt(31, 've') - 0.2);
    tepeC(X, 1660, 1.05, tt(31, 'batar'));
    ayetG(X + 200, 1240, 'لَئِنْ لَمْ يَهْدِنِي رَبِّي لَأَكُونَنَّ مِنَ الْقَوْمِ الضَّالِّينَ', 'Rabbim bana doğru yolu göstermezse, elbette yolunu şaşıranlardan olurum.', "En'âm 6:77", tt(32, 'rabbim'), tt(32, 'rabbim', 0.3), 3.0, { max: 40, arBoy: 50, boy: 40 });
    Y('1) ölçü: batan ilah olamaz', X - 380, 1770, tt(33, 'ölçüydü'), 0.9, { boy: 42, renk: GM, kalin: 700 });
    Y('2) dua: yolu gösteren Rabbin', X + 400, 1770, tt(33, 'duadır'), 0.9, { boy: 42, renk: GA, kalin: 700 });
    const tKz = tt(34, 'kızıllık');
    B('M -900 -40 L 900 -40 L 900 60 L -900 60 Z', tKz - 0.3, 1.0, '#c8643a', { tr: { x: X, y: 1880 }, op: 0.75 });
    Y('ufukta bir kızıllık', X, 1980, tKz, 0.6, { boy: 44, font: FONT.E, renk: GA });
  }

  // ================= 4 · GÜNEŞ (krem) =================
  {
    const X = SX(4);
    P(X, 540, 35, 37); P(X, 1640, 38, 41); P(X, 2740, 42, 44);
    const tG = tt(35, 'güneşi');
    I(X - 600, 700, 520, tG, 1.5, { op: 0.9 });
    gunes(X - 600, 700, 1.4, tG);
    tepeC(X, 880, 1.05, tG + 0.3, '#dcc196', M);
    ayet(X + 200, 190, 'فَلَمَّا رَأَى الشَّمْسَ بَازِغَةً قَالَ هَٰذَا رَبِّي هَٰذَا أَكْبَرُ', 'Güneşi doğarken görünce: Bu benim Rabbim, bu daha büyük, dedi.', "En'âm 6:78", tt(35, 'yetmiş'), tt(35, 'güneşi', 0.3), 2.6, { max: 44, arBoy: 54 });
    const tTr = tt(36, 'tarlaları');
    [0, 1, 2, 3].forEach((j) => basakC(X + 60 + j * 60, 560, 0.7, tTr + j * 0.12, '#b9862a'));
    Y('ısıtır · büyütür · gölge çizer', X + 300, 460, tt(36, 'ısıtır'), 1.0, { boy: 38, font: FONT.E, renk: K });
    Y('ay ve güneşe tanrı adları', X + 520, 680, tt(36, 'mezopotamya'), 0.9, { boy: 42, renk: M, kalin: 700 });
    ay(X - 60, 760, 0.9, tt(37, 'ayın'));
    Y('Sin', X - 60, 840, tt(37, 'ayın', 0.3), 0.3, { boy: 44, font: FONT.E, renk: K, kalin: 700 });
    gunes(X + 160, 760, 0.35, tt(37, 'güneşinki'));
    Y('Şamaş', X + 160, 840, tt(37, 'şamaş'), 0.3, { boy: 44, font: FONT.E, renk: K, kalin: 700 });
    ziguratC(X + 620, 870, 0.6, tt(37, 'tapınaklar'));
    // pano 2: güneş batar, berâet, yüzünü çevirme, hanif
    const tA = tt(38, 'akşam');
    B('M -900 -260 L 900 -260 L 900 120 L -900 120 Z', tA, 1.2, '#e9a25a', { tr: { x: X, y: 1420 }, op: 0.55 });
    gunes(X - 600, 1500, 1.0, tA + 0.2, '#e8763a');
    tepeC(X - 520, 1560, 0.45, tt(38, 'batar'), '#7a5236', M);
    Y('gölgeler uzar', X - 620, 1260, tt(38, 'gölgeler'), 0.5, { boy: 42, font: FONT.E, renk: K });
    ayet(X + 300, 1230, 'يَا قَوْمِ إِنِّي بَرِيءٌ مِمَّا تُشْرِكُونَ', 'Ey kavmim, ben sizin ortak koştuğunuz şeylerden uzağım.', "En'âm 6:78", tt(39, 'işte'), tt(39, 'ey'), 2.4, { max: 44, arBoy: 58 });
    ayet(X, 1760, 'إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا', 'Ben yüzümü hanif olarak gökleri ve yeri yaratana çevirdim.', "En'âm 6:79", tt(40, 'yetmiş'), tt(40, 'ben'), 3.0, { max: 50, arBoy: 52 });
    const tHn = tt(41, 'hanif');
    C(EGRI, tHn, 0.5, { tr: { x: X - 560, y: 2010, s: 0.9 }, w: 4, renk: M });
    C(DUZ, tt(41, 'doğruya'), 0.4, { tr: { x: X - 160, y: 2010, s: 0.9 }, w: 5, renk: '#2e7d6b' });
    Y('hanif: eğriden doğruya', X + 450, 2000, tHn + 0.2, 0.7, { boy: 44, renk: K, kalin: 700 });
    // pano 3: hepsi batar; batmayan
    const tY = tt(42, 'yıldızdan'), tAy = tt(42, 'aya,'), tGn = tt(42, 'güneşe');
    yildizC(X - 600, 2400, 0.9, tY, '#f0c45a', M); C(OK_SAG, tAy - 0.2, 0.3, { tr: { x: X - 300, y: 2400, s: 0.6 }, w: 5 });
    ay(X, 2400, 1.3, tAy); C(OK_SAG, tGn - 0.2, 0.3, { tr: { x: X + 300, y: 2400, s: 0.6 }, w: 5 });
    gunes(X + 600, 2400, 0.55, tGn);
    const tHb = tt(42, 'batıyor');
    [X - 600, X, X + 600].forEach((x, j) => Y('batar', x, 2540, tt(42, 'hepsi') + j * 0.3, 0.3, { boy: 40, font: FONT.E, renk: K }));
    C('M -800 0 L 800 0', tHb, 0.5, { tr: { x: X, y: 2480 }, w: 4, renk: K });
    Y('Geriye batmayan tek bir şey:', X, 2680, tt(43, 'geriye'), 0.9, { boy: 52, renk: M, kalin: 700 });
    Y('onları yaratan', X, 2770, tt(43, 'yaratan'), 0.6, { boy: 68, renk: K, kalin: 700, parla: 1 });
    I(X, 2760, 420, tt(43, 'yaratan'), 1.4, { op: 0.5 });
    Y('حَنِيفًا', X - 500, 2930, tt(44, "'hanif"), 0.5, { boy: 72, font: FONT.AR, renk: A, rtl: 1 });
    C(DUZ, tt(44, 'yönüdür'), 0.4, { tr: { x: X - 60, y: 2910, s: 0.9 }, w: 5, renk: '#2e7d6b' });
    Y('bir ömrün yönü', X + 450, 2930, tt(44, 'ömrün'), 0.6, { boy: 46, font: FONT.E, renk: K });
  }

  // ================= 5 · BALTA VE BÜYÜK PUT (krem) =================
  {
    const X = SX(5);
    P(X, 540, 45, 47); P(X, 1640, 48, 51); P(X, 2740, 52, 55);
    tapinakC(X - 560, 400, 0.8, tt(45, 'enbiyâ'));
    Y('“putlarınız için bir plan”', X + 380, 320, tt(45, 'putlarınız'), 1.0, { boy: 48, renk: M, kalin: 700 });
    Y('Enbiyâ 21:57 · anlamı (özet)', X + 380, 385, tt(45, 'plan'), 0.5, { boy: 30, renk: A, italik: 1 });
    C(KAPI, tt(46, 'şehir'), 0.8, { tr: { x: X + 400, y: 600, s: 0.55 }, w: 3.5 }); B(KAPI_ACIK, tt(46, 'şehir') + 0.4, 0.5, '#2a2420', { tr: { x: X + 400, y: 600, s: 0.55 } });
    Y('bayram · şehir boş (tefsir)', X + 400, 730, tt(46, 'bayram'), 0.8, { boy: 38, font: FONT.E, renk: K });
    const tSr = tt(46, 'sıra');
    [0, 1, 2, 3].forEach((j) => putC(X - 820 + j * 130, 690, 0.42, tSr + j * 0.15));
    baltaC(X - 200, 660, 0.55, tt(46, 'balta'), 20);
    const tPr = tt(47, 'paramparça');
    [1, 2, 3, 4, 5, 6].forEach((s, j) => parcaC(X - 760 + j * 90, 880 + (j % 2) * 20, 0.8, tPr + j * 0.1, s));
    putC(X + 100, 830, 0.8, tt(47, 'büyüklerini'));
    Y('yalnız en büyüğü kalır', X + 560, 880, tt(47, 'büyüklerini', 0.3), 0.7, { boy: 40, font: FONT.E, renk: K });
    // pano 2: büyük put, soru, cevap
    putC(X - 620, 1600, 1.6, tt(48, 'büyük'));
    baltaC(X - 560, 1470, 0.6, tt(48, 'omzuna'), -25);
    Y('(rivayet)', X - 620, 1880, tt(48, 'omzuna', 0.3), 0.4, { boy: 30, renk: A, italik: 1 });
    Y('“Bunu ilahlarımıza sen mi yaptın?”', X + 250, 1230, tt(49, 'bunu'), 1.1, { boy: 46, renk: M, kalin: 700 });
    Y('Enbiyâ 21:62 · anlamı (özet)', X + 250, 1290, tt(49, 'yaptın'), 0.4, { boy: 30, renk: A, italik: 1 });
    ayet(X + 200, 1400, 'بَلْ فَعَلَهُ كَبِيرُهُمْ هَٰذَا فَاسْأَلُوهُمْ إِنْ كَانُوا يَنْطِقُونَ', 'Belki de bunu şu büyükleri yaptı; konuşabiliyorlarsa onlara sorun.', 'Enbiyâ 21:63', tt(50, 'altmış'), tt(50, 'belki'), 2.8, { max: 42, arBoy: 50, boy: 40 });
    kalpC(X - 100, 1870, 0.55, tt(51, 'vicdanlarına'), '#d98b7a');
    Y('kendi vicdanlarına dönerler', X + 420, 1860, tt(51, 'vicdanlarına', 0.2), 0.8, { boy: 42, font: FONT.E, renk: K });
    Y('Enbiyâ 21:64 · anlamı (özet)', X + 420, 1920, tt(51, 'haksızlığı'), 0.5, { boy: 30, renk: A, italik: 1 });
    // pano 3: konuşmazlar, fayda-zarar, ateş
    Y('“Sen bunların konuşmadığını bilirsin.”', X, 2340, tt(52, 'sen'), 1.2, { boy: 48, renk: M, kalin: 700 });
    Y('Enbiyâ 21:65 · anlamı (özet)', X, 2400, tt(52, 'derler'), 0.4, { boy: 30, renk: A, italik: 1 });
    ayet(X - 150, 2500, 'أَفَتَعْبُدُونَ مِنْ دُونِ اللَّهِ مَا لَا يَنْفَعُكُمْ شَيْئًا وَلَا يَضُرُّكُمْ', 'Size hiçbir fayda ve zarar veremeyen şeylere mi tapıyorsunuz?', 'Enbiyâ 21:66', tt(53, 'cevap'), tt(53, 'size'), 2.4, { max: 40, arBoy: 48, boy: 40 });
    soruC(X + 620, 2560, 0.9, tt(54, 'düşündürmekti'));
    baltaC(X + 380, 2620, 0.45, tt(54, 'balta'), 15);
    [7, 8, 9].forEach((sd, j) => parcaC(X - 760 + j * 110, 2770, 0.7, tt(55, 'taş') + j * 0.1, sd));
    Y('sorgulanmamış bir alışkanlık', X - 100, 2780, tt(55, 'sorgulanmamış'), 0.8, { boy: 40, font: FONT.E, renk: K });
    const tAt = tt(55, 'ateşe');
    ateşC(X - 620, 2990, 0.75, tAt);
    Y('يَا نَارُ كُونِي بَرْدًا وَسَلَامًا', X + 160, 2930, tt(55, 'serin') - 0.4, 0.6, { boy: 56, font: FONT.AR, renk: A, rtl: 1 });
    Y('“Serin ve esenlik ol” · Enbiyâ 21:69', X + 160, 3020, tt(55, 'serin'), 0.9, { boy: 40, renk: K, kalin: 700 });
    I(X - 620, 2990, 300, tt(55, 'esenlik'), 1.2, { renk: 'krem', op: 0.9 });
  }

  // ================= 6 · HÜKÜMDARLA TARTIŞMA (krem) =================
  {
    const X = SX(6);
    P(X, 540, 56, 58); P(X, 1640, 59, 62); P(X, 2740, 63, 65);
    tahtC(X - 620, 520, 1.0, tt(56, 'hükümdar'));
    tacC(X - 620, 270, 0.8, tt(56, 'mülk'));
    Y('Bakara 2:258', X + 300, 230, tt(56, 'bakara'), 0.6, { boy: 56, renk: K, kalin: 700 });
    Y('Rabbi hakkında tartışan bir hükümdar', X + 300, 310, tt(56, 'tartışır'), 0.8, { boy: 40, font: FONT.E, renk: M });
    Y('Nemrud (tefsirlerde)', X + 300, 440, tt(57, 'nemrud'), 0.6, { boy: 48, renk: M, kalin: 700 });
    C(KAPI, tt(57, 'sarayıyla'), 0.7, { tr: { x: X + 620, y: 600, s: 0.45 }, w: 3 }); B(KAPI_ACIK, tt(57, 'sarayıyla') + 0.4, 0.4, '#3a2a20', { tr: { x: X + 620, y: 600, s: 0.45 } });
    Y('“her şeyin sahibi”', X + 120, 600, tt(57, 'sahibi'), 0.5, { boy: 42, font: FONT.E, renk: K });
    C(FIDAN, tt(58, 'diriltir'), 0.5, { tr: { x: X - 200, y: 820, s: 0.9 }, w: 4, renk: '#2e7d6b' });
    Y('“Rabbim diriltir ve öldürür.”', X + 320, 840, tt(58, 'benim'), 1.0, { boy: 48, renk: M, kalin: 700 });
    // pano 2: hükümdarın cevabı, güneşi batıdan getir
    Y('“Ben de diriltir ve öldürürüm.”', X - 200, 1240, tt(59, 'ben'), 1.0, { boy: 48, renk: K, kalin: 700 });
    const tMh = tt(59, 'mahkûm');
    [0, 1].forEach((j) => { C(KILIT, tMh + j * 0.3, 0.35, { tr: { x: X + 520 + j * 160, y: 1240, s: 0.8 }, w: 3.5 }); B(KILIT, tMh + j * 0.3 + 0.15, 0.3, '#9aa3ad', { tr: { x: X + 520 + j * 160, y: 1240, s: 0.8 } }); });
    Y('(tefsirlerde)', X + 600, 1340, tt(59, 'anlatılır'), 0.4, { boy: 30, renk: A, italik: 1 });
    Y('sözle oyun', X - 200, 1340, tt(60, 'sözle'), 0.5, { boy: 46, font: FONT.E, renk: K });
    C(FIDAN, tt(60, 'hayat'), 0.4, { tr: { x: X + 300, y: 1340, s: 0.5 }, w: 4, renk: '#2e7d6b' });
    Y('tartışmayı uzatmaz', X - 600, 1420, tt(61, 'tartışmayı'), 0.6, { boy: 38, font: FONT.E, renk: M });
    const tDg = tt(61, 'doğudan');
    gunes(X - 650, 1560, 0.6, tDg - 0.2);
    Y('DOĞU', X - 650, 1700, tDg, 0.4, { boy: 40, renk: M, kalin: 700, harf: 6 });
    C('M -460 0 C -200 -140 200 -140 460 0', tt(61, 'batıdan') - 0.3, 0.6, { tr: { x: X, y: 1580 }, w: 4, renk: A, op: 0.8 });
    Y('BATI ?', X + 650, 1700, tt(61, 'batıdan'), 0.4, { boy: 40, renk: K, kalin: 700, harf: 6 });
    Y('فَأْتِ بِهَا مِنَ الْمَغْرِبِ', X, 1500, tt(61, 'sen'), 0.6, { boy: 56, font: FONT.AR, renk: A, rtl: 1 });
    Y('“Sen de onu batıdan getir.”', X, 1580, tt(61, 'batıdan'), 0.7, { boy: 44, renk: M, kalin: 700 });
    Y('فَبُهِتَ الَّذِي كَفَرَ', X - 260, 1880, tt(62, 'ayetin'), 0.6, { boy: 64, font: FONT.AR, renk: A, rtl: 1 });
    Y('şaşırıp kaldı · Bakara 2:258 (özet)', X + 330, 1880, tt(62, 'şaşırıp'), 0.8, { boy: 40, renk: K, kalin: 700 });
    C(OK_SAG, tt(62, 'güneşin'), 0.3, { tr: { x: X - 700, y: 1800, s: 0.5, r: 180 }, w: 5, renk: K });
    Y('…tek kelime yok', X + 600, 1960, tt(62, 'söyleyecek'), 0.6, { boy: 38, font: FONT.E, renk: M });
    // pano 3: aynı güneş, güç de batar
    const tAg = tt(63, 'güneş');
    gunes(X - 500, 2620, 1.0, tAg); I(X - 500, 2620, 380, tAg + 0.2, 1.2, { op: 0.8 });
    Y('aynı güneş: şimdi bir delil', X + 340, 2440, tt(63, 'delil'), 0.8, { boy: 46, renk: K, kalin: 700 });
    tacC(X + 100, 2640, 0.6, tt(64, 'tacı'));
    C(KAPI, tt(64, 'sarayı'), 0.6, { tr: { x: X + 420, y: 2660, s: 0.35 }, w: 3 });
    [0, 1, 2].forEach((j) => C(MIZRAK, tt(64, 'askerleri') + j * 0.15, 0.3, { tr: { x: X + 680 + j * 70, y: 2650, s: 0.6 }, w: 3.5 }));
    Y('sabah güneşi üzerinde hiçbir güç yok', X + 300, 2820, tt(64, 'sabah'), 0.9, { boy: 40, font: FONT.E, renk: M });
    yildizC(X - 500, 2960, 0.8, tt(65, 'yıldız'), '#c9a24a', M, { op: 0.6 });
    Y('Güç de batar.', X + 200, 2960, tt(65, 'batar'), 0.6, { boy: 56, renk: K, kalin: 700 });
  }

  // ================= 7 · KALBİN HUZURU (krem) =================
  {
    const X = SX(7);
    P(X, 540, 66, 68); P(X, 1640, 69, 71); P(X, 2740, 72, 74);
    soruC(X - 650, 460, 1.1, tt(66, 'sorusu'));
    Y('Bakara 2:260', X + 200, 230, tt(66, 'bakara'), 0.6, { boy: 56, renk: K, kalin: 700 });
    ayet(X + 200, 360, 'رَبِّ أَرِنِي كَيْفَ تُحْيِي الْمَوْتَىٰ', 'Rabbim, ölüleri nasıl dirilttiğini bana göster.', 'Bakara 2:260', tt(67, 'ibrâhim'), tt(67, 'rabbim'), 2.0, { max: 50, arBoy: 62 });
    Y('أَوَلَمْ تُؤْمِنْ', X - 400, 790, tt(68, 'allah'), 0.5, { boy: 58, font: FONT.AR, renk: A, rtl: 1 });
    Y('“İnanmadın mı?”', X - 400, 870, tt(68, 'inanmadın'), 0.5, { boy: 44, renk: M, kalin: 700 });
    Y('“İnandım, fakat…”', X + 380, 790, tt(68, 'inandım'), 0.6, { boy: 46, renk: K, kalin: 700 });
    Y('kalbim tam huzur bulsun diye', X + 380, 870, tt(68, 'kalbim'), 0.8, { boy: 42, font: FONT.E, renk: K });
    // pano 2: mutmain kalp, dört kuş, soru imana zıt değil
    Y('لِيَطْمَئِنَّ قَلْبِي', X - 300, 1260, tt(69, 'arapçası'), 0.6, { boy: 80, font: FONT.AR, renk: A, rtl: 1 });
    kalpC(X + 450, 1250, 0.9, tt(69, 'kalbim'));
    I(X + 450, 1250, 260, tt(69, 'mutmain'), 1.0, { op: 0.6 });
    Y('kalbim yatışsın, mutmain olsun', X - 300, 1350, tt(69, 'yatışsın'), 0.9, { boy: 42, font: FONT.E, renk: K });
    const tDg = tt(70, 'dağlara');
    [-600, -200, 200, 600].forEach((dx, j) => dagC(X + dx, 1580, 0.75, tDg + j * 0.2));
    const tKs = tt(70, 'koşarak');
    [-600, -200, 200, 600].forEach((dx, j) => kusC(X + dx * 0.4, 1460 - (j % 2) * 40, 0.7, tt(70, 'kuşlar') + j * 0.15, ['#c98a3a', '#6b8fb3', '#b34a3a', '#7a9a5a'][j]));
    [-600, -200, 200, 600].forEach((dx, j) => C(OK_SAG, tKs + j * 0.1, 0.25, { tr: { x: X + dx * 0.7, y: 1700, s: 0.4, r: dx > 0 ? 180 : 0 }, w: 4, renk: A }));
    Y('dört kuş · dört dağ · bir çağrı', X, 1780, tt(70, 'dört'), 0.9, { boy: 42, font: FONT.E, renk: M });
    Y('soru ≠ imana zıt', X - 450, 1900, tt(71, 'soru'), 0.7, { boy: 46, renk: K, kalin: 700 });
    Y('görmek · anlamak · huzur', X + 400, 1900, tt(71, 'görmek'), 0.9, { boy: 44, font: FONT.E, renk: M });
    // pano 3: kapı, akıl ve kalp
    const tKp = tt(72, 'kapı');
    C(KAPI2, tKp - 0.1, 0.5, { tr: { x: X - 650, y: 2420, s: 0.9 }, w: 4 }); B('M -70 140 L -70 -120 L 70 -120 L 70 140 Z', tKp + 0.2, 0.5, '#f3dca0', { tr: { x: X - 650, y: 2420, s: 0.9 }, op: 0.95 });
    I(X - 650, 2420, 260, tKp + 0.4, 1.0, { op: 0.6 });
    Y('sormak → kalbi yatıştırmak', X + 200, 2400, tt(72, 'sormak'), 1.0, { boy: 44, renk: M, kalin: 700 });
    kandilC(X - 300, 2650, 0.9, tt(73, 'akıl'));
    Y('akıl yolu gösterir', X - 200, 2780, tt(73, 'yolu'), 0.6, { boy: 44, font: FONT.E, renk: M });
    kalpC(X + 450, 2630, 0.7, tt(73, 'kalp'));
    Y('kalp huzur bulur', X + 450, 2780, tt(73, 'huzur'), 0.6, { boy: 44, font: FONT.E, renk: K });
    yildizC(X - 760, 2900, 0.6, tt(73, 'gökyüzüne'), '#f0c45a', M);
    I(X + 450, 2630, 260, tt(73, 'dua'), 1.0, { op: 0.6 });
    Y('akıl + kalp', X - 400, 2960, tt(73, 'dua', 0.4), 0.5, { boy: 42, renk: K, kalin: 700 });
    soruC(X, 2950, 0.6, tt(74, 'baştaki'));
    Y('baştaki soruya dönelim', X + 360, 2960, tt(74, 'soruya'), 0.6, { boy: 42, font: FONT.E, renk: K });
  }

  // ================= 8 · CEVAP (krem) =================
  {
    const X = SX(8);
    P(X, 540, 75, 77); P(X, 1640, 78, 80); P(X, 2740, 81, 84); P(X, 3840, 85, 85);
    Y('Bir ilah mı arıyordu, bir ders mi veriyordu?', X, 200, tt(75, 'gece'), 1.2, { boy: 50, renk: M, kalin: 700 });
    yildizC(X - 500, 380, 1.0, tt(75, 'ilah'), '#f0c45a', M); Y('A) Gökte bir ilah', X - 500, 490, tt(75, 'ilah', 0.2), 0.4, { boy: 42, font: FONT.E });
    kitapC(X + 500, 380, 0.5, tt(75, 'ders')); Y('B) Kavmine bir ders', X + 500, 490, tt(75, 'ders', 0.2), 0.4, { boy: 42, font: FONT.E });
    Y('1. görüş: kendi düşünme yolculuğu', X - 380, 640, tt(76, 'bir'), 1.0, { boy: 40, renk: M, kalin: 700 });
    C('M -280 60 L -140 60 L -140 20 L 0 20 L 0 -20 L 140 -20 L 140 -60 L 280 -60', tt(76, 'adım'), 0.6, { tr: { x: X - 380, y: 760, s: 0.9 }, w: 5, renk: A });
    Y('2. görüş: tartışma yöntemi', X + 420, 640, tt(77, 'pek'), 0.9, { boy: 40, renk: K, kalin: 700 });
    C(TERAZI, tt(77, 'tartışma'), 0.5, { tr: { x: X + 420, y: 800, s: 0.7 }, w: 4 }); B(KEFE, tt(77, 'tartışma') + 0.3, 0.4, '#d4a437', { tr: { x: X + 420, y: 800, s: 0.7 } });
    Y('önce onların sözü → sonra o sözün batışı', X, 920, tt(77, 'önce'), 1.2, { boy: 40, font: FONT.E, renk: K });
    gunes(X + 760, 900, 0.3, tt(77, 'batışını'), '#e8763a');
    // pano 2: 6:83, 6:78, cevap
    kitapC(X - 700, 1150, 0.4, tt(78, 'kendisi'));
    ayet(X, 1230, 'وَتِلْكَ حُجَّتُنَا آتَيْنَاهَا إِبْرَاهِيمَ عَلَىٰ قَوْمِهِ', "İşte bu, kavmine karşı İbrâhim'e verdiğimiz delilimizdir.", "En'âm 6:83", tt(78, 'seksen'), tt(78, 'işte'), 2.6, { max: 50, arBoy: 60 });
    const tGb = tt(79, 'güneş');
    gunes(X - 650, 1620, 0.5, tGb, '#e8763a'); C('M -150 40 L 150 40', tGb + 0.3, 0.3, { tr: { x: X - 650, y: 1620 }, w: 5, renk: K });
    Y('“Ey kavmim…” · yüzü kavmine dönük', X + 160, 1620, tt(79, 'kavmine'), 0.9, { boy: 44, renk: M, kalin: 700 });
    Y("En'âm 6:78 · anlamı (özet)", X + 160, 1680, tt(79, 'ey'), 0.5, { boy: 30, renk: A, italik: 1 });
    Y('CEVAP: B · BİR DERS', X, 1840, tt(80, 'cevap:'), 0.6, { boy: 80, renk: K, kalin: 700, harf: 6 });
    Y('ama yalnız o güne ait değil', X, 1940, tt(80, 'ama'), 0.7, { boy: 44, font: FONT.E, renk: M });
    // pano 3: üç cümle, bizim yıldızlarımız
    Y('önce kendisi yaşadı', X - 400, 2260, tt(81, 'önce'), 0.7, { boy: 46, font: FONT.E, renk: K });
    kalpC(X + 300, 2260, 0.5, tt(81, 'hayatında'));
    const tb = tt(82, 'batana'), td = tt(82, 'yolu'), ty = tt(82, 'yüzünü');
    Y('1. Batana kalp bağlama.', X - 520, 2420, tb, 0.7, { boy: 40, renk: M, kalin: 700 });
    Y('2. Yolu gösterene dua et.', X, 2480, td, 0.7, { boy: 40, renk: M, kalin: 700 });
    Y('3. Yüzünü yaratana çevir.', X + 520, 2420, ty, 0.7, { boy: 40, renk: K, kalin: 700 });
    const tPr = tt(83, 'para'), tSh = tt(83, 'şöhret'), tAl = tt(83, 'alkış'), tOn = tt(83, 'onayı');
    sikkeC(X - 600, 2660, 0.7, tPr); Y('para', X - 600, 2760, tPr + 0.2, 0.3, { boy: 38, font: FONT.E });
    yildizC(X - 200, 2660, 1.0, tSh, '#f0c45a', M); Y('şöhret', X - 200, 2760, tSh + 0.2, 0.3, { boy: 38, font: FONT.E });
    C(BAS, tAl, 0.4, { tr: { x: X + 200, y: 2660, s: 0.6 }, w: 4 }); Y('alkış', X + 200, 2760, tAl + 0.2, 0.3, { boy: 38, font: FONT.E });
    C(ONAY, tOn, 0.3, { tr: { x: X + 600, y: 2660, s: 1.2 }, w: 7, renk: '#2e7d6b' }); Y('onay', X + 600, 2760, tOn + 0.2, 0.3, { boy: 38, font: FONT.E });
    C('M -800 0 L 800 0', tt(83, 'batar'), 0.5, { tr: { x: X, y: 2830 }, w: 4, renk: K });
    Y('hepsi doğar, hepsi batar', X, 2880, tt(83, 'batar', 0.2), 0.6, { boy: 40, font: FONT.E, renk: K });
    kalpC(X - 300, 2980, 0.5, tt(84, 'kalp'), '#5a3a3a');
    Y('…karanlıkta kalır', X + 200, 2990, tt(84, 'karanlıkta'), 0.6, { boy: 46, font: FONT.E, renk: M });
    // pano 4: bu gece sen de bak
    N(yildiz(X - 900, X + 900, 3420, 3700, 30, 85), tl(85, -0.1), 1.2, { renk: A });
    ay(X - 600, 3600, 1.0, tt(85, 'gece'));
    Y('Hangisi batmayacak?', X + 150, 3820, tt(85, 'hangisi'), 0.7, { boy: 72, renk: K, kalin: 700 });
    kalpC(X + 150, 3990, 0.5, tt(85, 'kalbimi'));
    // pano 5: kapanış (sağ yarı boş: bitiş ekranı)
    const LX = X - 480, PY = 5040;
    kamera.push({ t: ls(86) + 0.35, x: X, y: PY, z: 1 }, { t: le(86) - 0.9, x: X, y: PY + 18, z: 1.03 });
    Y('Bu video sana bir şey kattıysa', LX, PY - 320, tl(86, -0.05), 1.2, { boy: 52, renk: M, kalin: 700 });
    const ik = (d, x, a, renk, et) => { C(d, a, 0.42, { tr: { x, y: PY - 100 }, w: 5 }); B(d, a + 0.22, 0.5, renk, { tr: { x, y: PY - 100 } }); Y(et, x, PY + 30, a + 0.42, 0.3, { boy: 36, renk: M, kalin: 700, harf: 4 }); };
    ik(BAS, LX - 300, w(86, 'beğen'), '#c0392b', 'BEĞEN'); ik(ZIL, LX, w(86, 'abone'), '#d4a437', 'ABONE OL'); ik(PAYLAS, LX + 300, w(86, 'sevdiğin'), '#2e7d6b', 'PAYLAŞ');
    Y('belki onun da aradığı cevap budur', LX, PY + 140, w(86, 'belki'), 1.2, { boy: 42, font: FONT.E, renk: K });
    Y('EZELDEN EBEDE', LX, PY + 240, le(86) + 0.3, 0.8, { boy: 44, renk: A, kalin: 700, harf: 12 });
    kamera.push({ t: le(86) + 4, x: X, y: PY + 20, z: 1.03 });
  }

  // kamera: pano geçişleri (2026-12-08 boş kare hatasının düzeltmesi)
  // Eski pano dolu kalırken kamera iki panoyu birlikte gösterecek kadar uzaklaşır; yeni panoda ilk çizimler
  // geniş planda başlar, yeterince mürekkep oluşunca yeni panoya yakınlaşır. Bütün zamanlar işlemlerin
  // (yani ses kelimelerinin) zamanından türetilir.
  const sonAnahtar = kamera.pop();
  const pan = []; for (let i = 0; i < kamera.length; i += 2) pan.push({ v: kamera[i], h: kamera[i + 1] });
  const capaK = (o) => {
    if (o.k === 'yazi' || o.k === 'isik') return [o.x, o.y];
    if (o.k === 'nokta') return o.pts?.[0];
    const mm = String(o.d ?? '').match(/M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/); if (!mm) return null;
    const cx = +mm[1], cy = +mm[2]; if (!o.tr) return [cx, cy];
    const sc = o.tr.s ?? 1, an = ((o.tr.r ?? 0) * Math.PI) / 180;
    return [o.tr.x + (cx * Math.cos(an) - cy * Math.sin(an)) * sc, o.tr.y + (cx * Math.sin(an) + cy * Math.cos(an)) * sc];
  };
  const icinde = (p, k) => p && Math.abs(p[0] - k.x) < 1000 / k.z && Math.abs(p[1] - k.y) < 560 / k.z;
  const yeni = [pan[0].v, pan[0].h];
  for (let j = 1; j < pan.length; j++) {
    const o0 = pan[j - 1], n = pan[j], t0 = o0.h.t;
    const yen = ops.filter((o) => o.k !== 'isik' && o.a >= t0 - 3 && icinde(capaK(o), n.v) && !icinde(capaK(o), o0.v)).sort((p, q) => p.a - q.a);
    if (!yen.length) { yeni.push(n.v, n.h); continue; }
    const f = yen[0].a;
    let wsum = 0, g = f + 3;
    for (const o of yen) { wsum += o.k === 'boya' ? 2 : o.k === 'yazi' ? 0.6 : 1; if (wsum >= 2.5) { g = Math.min(g, o.a + o.s * 0.9); break; } }
    const dx = Math.abs(n.v.x - o0.h.x), dy = Math.abs(n.v.y - o0.h.y);
    const zm = Math.min(0.9, 960 / (dx / 2 + 1000), 540 / (dy / 2 + 540));
    let tA = Math.max(t0, f - 1.2), tM1 = tA + 1.1, tM2 = Math.max(tM1 + 0.3, g), tV = tM2 + 1.1;
    const tSon = n.h.t - 0.3;
    if (tV > tSon) { tV = tSon; tM2 = Math.min(tM2, tV - 1.0); tM1 = Math.min(tM1, tM2 - 0.2); tA = Math.min(tA, tM1 - 1.0); }
    tA = Math.max(tA, yeni.at(-1).t + 0.05);
    if (tA > t0 + 0.01) yeni.push({ ...o0.h, t: tA });
    const orta = { x: (o0.h.x + n.v.x) / 2, y: (o0.h.y + n.v.y) / 2, z: zm };
    yeni.push({ ...orta, t: Math.max(tM1, tA + 0.8) }, { ...orta, t: Math.max(tM2, tA + 1.0) }, { ...n.v, t: Math.max(tV, tA + 2.0) }, n.h);
  }
  yeni.push(sonAnahtar);
  kamera.splice(0, kamera.length, ...yeni);
  kamera.sort((p, q) => p.t - q.t);


  const BOL = lines.map((l, i) => [i, l]).filter(([i]) => [7, 18, 28, 35, 45, 56, 66, 75].includes(i));
  const AD = { 7: 'PUTLARIN ŞEHRİ', 18: 'YILDIZ', 28: 'AY', 35: 'GÜNEŞ', 45: 'BALTA VE BÜYÜK PUT', 56: 'HÜKÜMDARLA TARTIŞMA', 66: 'KALBİN HUZURU', 75: 'CEVAP' };
  const sesler = [];
  for (const [i] of BOL) sesler.push({ t: Math.max(0, ls(i) - 1.3), type: 'whoosh', gain: 0.45 });
  sesler.push({ t: tt(22, 'ben') - 0.2, type: 'nur', dur: 2.4 }, { t: tt(43, 'yaratan') - 0.2, type: 'nur', dur: 2.4 }, { t: tt(80, 'cevap:'), type: 'nur', dur: 2.2 });
  const bolumler = [{ t: 0, metin: 'SORU' }, ...BOL.map(([i]) => ({ t: ls(i), metin: AD[i] }))];
  return { ops, kamera, sesler, bolumler };
}
