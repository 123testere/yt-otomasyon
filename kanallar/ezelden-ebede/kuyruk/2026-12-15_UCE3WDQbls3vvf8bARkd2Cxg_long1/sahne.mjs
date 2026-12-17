// Ezelden Ebede · Uzun video: "Kuyudan Saraya: Talih mi, Sabır mı?" (Yûsuf suresi)
// Saf JS sahne tanımı: Kalem motoru (Remotion) ve cues.mjs (ses efektleri) birlikte kullanır.
// İşlem türleri: cizgi (kalem çizgisi) · tara (gölge tarama) · boya (suluboya) · yazi · nokta · isik
// Kural: peygamber, sahabe, melek ASLA çizilmez. Hz. Yûsuf, Hz. Ya'kûb, kardeşler ve saraydaki kişiler de çizilmez:
// yalnız mekân (kuyu, çöl, zindan, ambar), nesne (gömlek, kova, sikke, başak), hayvan, ışık ve yazı.
// Ayet mealleri özet olarak verilir (Diyanet sitesine bu oturumdan erişilemedi): ekranda "(özet)".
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
const SX = (k) => 960 + 2400 * k;
const GECE = [0, 0, 1, 1, 0, 0, 1, 0, 0, 0];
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

  // ---------- Yûsuf kıssası çizim yardımcıları ----------
  // Kural: Yûsuf, Ya'kûb ve kardeşleri, saraydaki kişiler ÇİZİLMEZ; yalnız mekân, nesne, ışık ve yazı.
  const yildizC = (x, y, s, a, renk = '#f0c45a', cr = GA) => { C(YILDIZ, a, 0.3, { tr: { x, y, s }, renk: cr, w: 3 }); B(YILDIZ, a + 0.15, 0.35, renk, { tr: { x, y, s }, op: 1 }); };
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

  // ================= 0 · SORU (krem) =================
  {
    const X = SX(0);
    P(X, 540, 0, 1); P(X, 1640, 2, 5);
    kuyuC(300, 420, 0.55, w(0, 'kuyunun'));
    ok(560, 540, 0.6, w(0, 'ülkenin'));
    const tH = w(0, 'hazinelerine');
    [[740, 560], [800, 520], [700, 500]].forEach(([x, y], j) => sikkeC(x, y, 0.55, tH + j * 0.15));
    Y('Talih mi,', 1300, 230, w(0, 'sence'), 0.6, { boy: 96, kalin: 700 });
    Y('sabır mı?', 1300, 350, w(0, 'sabır') - 0.3, 0.6, { boy: 96, kalin: 700, renk: K });
    const tA = w(0, 'talih');
    C(ZAR, tA - 0.1, 0.4, { tr: { x: 1080, y: 590, s: 0.9 }, w: 4 }); B(ZAR, tA + 0.1, 0.4, '#f3e6c6', { tr: { x: 1080, y: 590, s: 0.9 }, op: 0.9 });
    Y('A) Talih', 1080, 720, tA + 0.3, 0.4, { boy: 50, font: FONT.E });
    const tB = w(0, 'sabır');
    kumsaati(1560, 590, 0.5, tB - 0.1);
    Y('B) Sabır', 1560, 720, tB + 0.25, 0.4, { boy: 50, font: FONT.E });
    Y('Cevap: videonun ikinci yarısında', 960, 820, tt(1, 'cevap'), 1.0, { boy: 48, font: FONT.E, renk: K });
    const tBg = tt(1, 'beğen');
    C(BAS, tBg - 0.1, 0.5, { tr: { x: 200, y: 800, s: 0.7 }, w: 5 }); B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: 200, y: 800, s: 0.7 } });
    const tAb = tt(1, 'abone');
    C(ZIL, tAb, 0.5, { tr: { x: 1730, y: 800, s: 0.7 }, w: 5 }); B(ZIL, tAb + 0.3, 0.5, '#d4a437', { tr: { x: 1730, y: 800, s: 0.7 } });
    const tG = tt(1, 'gece,');
    ay(560, 200, 0.9, tG); N(yildiz(380, 760, 120, 300, 10, 3), tG + 0.2, 0.6, { renk: A });
    Y('…bir rüyayla başlıyor', 960, 900, tt(1, 'rüyayla'), 0.7, { boy: 40, font: FONT.E, renk: M });
    // pano 2: Yûsuf suresi
    const tK = tt(2, 'yûsuf');
    Y('YÛSUF SURESİ', X, 1250, tK, 0.6, { boy: 72, renk: K, kalin: 700, harf: 10 });
    B(KITAP, tK + 0.3, 0.6, '#f3e6c6', { tr: { x: X - 420, y: 1450, s: 1.1 }, op: 0.95 });
    C(KITAP, tK + 0.25, 0.6, { tr: { x: X - 420, y: 1450, s: 1.1 }, w: 3.5 });
    C(KITAP_S, tK + 0.8, 0.45, { tr: { x: X - 420, y: 1450, s: 1.1 }, w: 2.2, renk: '#6b5536' });
    Y('111 ayet', X + 300, 1400, tt(2, 'yüz'), 0.5, { boy: 60, renk: A, kalin: 700 });
    Y('neredeyse tamamı tek hikâye', X + 300, 1480, tt(2, 'tek'), 0.8, { boy: 42, font: FONT.E, renk: M });
    [['kıskançlık', -720, 1620], ['ayrılık', -360, 1620], ['iftira', 0, 1620], ['hapis', 360, 1620], ['bolluk', 720, 1620], ['kıtlık', -360, 1700], ['bağışlama', 300, 1700]].forEach(([m, dx, y], j) => Y(m, X + dx, y, tt(3, m), 0.4, { boy: m === 'bağışlama' ? 54 : 44, font: FONT.E, renk: m === 'bağışlama' ? K : j % 2 ? K : M, kalin: m === 'bağışlama' ? 700 : 400 }));
    const tKp = tt(4, 'kalbin');
    C(KALP, tKp - 0.1, 0.45, { tr: { x: X - 560, y: 1820, s: 0.8 }, w: 4 }); B(KALP, tKp + 0.2, 0.5, '#c0392b', { tr: { x: X - 560, y: 1820, s: 0.8 } });
    Y("hiç değişmeyen: Allah'a güven", X + 160, 1830, tt(4, 'hiç'), 1.0, { boy: 46, renk: M, kalin: 700 });
    Y('AYET → kaynağıyla', X - 420, 1960, tt(5, 'ayetleri'), 0.6, { boy: 40, renk: M, kalin: 700 });
    Y('RİVAYET / TEFSİR → ayrıca', X + 380, 1960, tt(5, 'rivayet'), 0.7, { boy: 40, renk: K, kalin: 700 });
  }

  // ================= 1 · KISSALARIN EN GÜZELİ (krem) =================
  {
    const X = SX(1);
    P(X, 540, 6, 8); P(X, 1640, 9, 12);
    Y('Kıssaların en güzeli', X, 170, tl(6), 0.8, { boy: 64, renk: K, kalin: 700 });
    ayet(X, 300, 'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ', "Sana bu Kur'an'ı vahyetmekle kıssaların en güzelini anlatıyoruz.", 'Yûsuf 12:3', tt(6, 'üçüncü'), tt(6, 'sana'), 2.8, { max: 50 });
    Y("ahsenü'l-kasas", X - 560, 650, tt(7, 'ahsen'), 0.6, { boy: 54, renk: A, kalin: 700, italik: 1 });
    gunes(X + 60, 640, 0.45, tt(7, 'mutlu'));
    Y('mutlu son?', X + 60, 760, tt(7, 'mutlu', 0.3), 0.4, { boy: 40, font: FONT.E, renk: M });
    C(YOLU, tt(7, 'yol'), 0.6, { tr: { x: X + 600, y: 620, s: 0.7 }, w: 4, renk: K });
    Y('yolda öğrenilen?', X + 600, 760, tt(7, 'öğrettikleri'), 0.5, { boy: 40, font: FONT.E, renk: K });
    const tM = tt(8, 'mekke');
    C(KABE, tM - 0.1, 0.5, { tr: { x: X - 620, y: 840, s: 0.6 }, w: 4 }); B(KABE, tM + 0.15, 0.5, '#2a2420', { tr: { x: X - 620, y: 840, s: 0.6 } }); B(KABE_B, tM + 0.4, 0.3, '#d4a437', { tr: { x: X - 620, y: 840, s: 0.6 }, op: 1 });
    Y('Mekke · zor günler', X - 160, 850, tt(8, 'zor'), 0.6, { boy: 44, renk: M, kalin: 700 });
    Y('(tefsirlerde aktarılır)', X + 450, 850, tt(8, 'aktarılır'), 0.5, { boy: 34, renk: A, italik: 1 });
    // pano 2: teselli, soy zinciri
    kandilC(X - 700, 1320, 1.2, tt(9, 'teselli'));
    Y('Karanlık uzun sürebilir,', X + 150, 1260, tt(9, 'karanlık'), 0.7, { boy: 48, renk: M, kalin: 700 });
    Y('son söz onun değildir.', X + 150, 1330, tt(9, 'son'), 0.7, { boy: 48, renk: K, kalin: 700 });
    const ad = ['Yûsuf', "Ya'kûb", 'İshak', 'İbrâhim'], kel = ['yûsuf,', "ya'kûb,", 'ishak,', 'ibrâhim.'];
    const tZ = tt(10, 'kerim');
    ad.forEach((m, j) => {
      const x = X - 600 + j * 400;
      C(HALKA, tZ + j * 0.45, 0.4, { tr: { x, y: 1560 }, w: 6, renk: A });
      Y('kerim', x, 1490, tZ + j * 0.45 + 0.1, 0.3, { boy: 34, font: FONT.E, renk: K });
      Y(m, x, 1650, j === 0 ? tt(10, 'yûsuf') : tt(11, kel[j]), 0.4, { boy: 44, renk: M, kalin: 700 });
      if (j) C(`M ${x - 320} 1560 L ${x - 80} 1560`, tZ + j * 0.45 - 0.1, 0.2, { w: 6, renk: A });
    });
    Y('Buhârî, Enbiyâ 3382', X, 1420, tt(10, 'buhârî'), 0.6, { boy: 32, renk: A, italik: 1 });
    Y('üç kuşak peygamber', X, 1740, tt(11, 'üç'), 0.6, { boy: 40, font: FONT.E, renk: K });
    Y('soy korumaz →', X - 300, 1900, tt(12, 'soylu'), 0.6, { boy: 46, renk: M });
    Y('en ağır sınavlar', X + 260, 1900, tt(12, 'ağır'), 0.6, { boy: 52, renk: K, kalin: 700 });
  }

  // ================= 2 · BİR RÜYA (gece) =================
  {
    const X = SX(2);
    P(X, 540, 13, 14); P(X, 1640, 15, 17); P(X, 2740, 18, 19);
    N(yildiz(X - 950, X + 950, 40, 560, 50, 71), tl(13, -0.2), 1.4, { renk: GM });
    Y('RÜYA', X - 650, 210, tt(13, 'rüyayla'), 0.5, { boy: 80, renk: GA, kalin: 700, harf: 12, parla: 1 });
    ayet(X + 250, 190, 'إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ', 'Babacığım, rüyamda on bir yıldız, güneşi ve ayı gördüm; bana secde ediyorlardı.', 'Yûsuf 12:4', tt(13, 'dördüncü'), tt(13, 'babacığım'), 3.6, { gece: 1, max: 40, arBoy: 56 });
    const tY = tt(14, 'on');
    for (let j = 0; j < 11; j++) { const x = X - 860 + j * 90, y = 660 + Math.sin(j / 10 * Math.PI) * -60; yildizC(x, y, 0.8, tY + j * 0.12); }
    gunes(X + 330, 640, 0.5, tt(14, 'güneş'), '#f0b13a', GM);
    ay(X + 620, 640, 1.2, tt(14, 'ay.'));
    C('M -500 0 C -250 60 250 60 500 0', tt(14, 'eğiliyor') - 0.3, 0.5, { tr: { x: X - 200, y: 790 }, w: 4, renk: GA });
    Y('saygıyla eğiliyor', X + 400, 820, tt(14, 'saygıyla'), 0.6, { boy: 42, font: FONT.E, renk: GA });
    // pano 2: uyarı, şeytan ayeti, tefsir
    Y('“Bu rüyayı kardeşlerine anlatma”', X, 1240, tt(15, 'bu'), 1.4, { boy: 50, renk: GM, kalin: 700 });
    const tT = tt(15, 'tuzak');
    C(AG, tT - 0.1, 0.7, { tr: { x: X - 640, y: 1450, s: 0.9 }, w: 2.5, renk: GS });
    Y('tuzak', X - 640, 1590, tT + 0.3, 0.4, { boy: 40, font: FONT.E, renk: GA });
    ayet(X + 250, 1390, 'إِنَّ الشَّيْطَانَ لِلْإِنْسَانِ عَدُوٌّ مُبِينٌ', 'Şeytan insana apaçık bir düşmandır.', 'Yûsuf 12:5', tt(16, 'beşinci'), tt(16, 'şeytan'), 1.8, { gece: 1, max: 44, arBoy: 60 });
    Y('Tefsirlerde:', X - 650, 1720, tt(17, 'tefsirlerde'), 0.5, { boy: 38, renk: GA, italik: 1 });
    yildizC(X - 330, 1760, 0.7, tt(17, 'on'));
    Y('11 yıldız → 11 kardeş', X + 100, 1775, tt(17, 'kardeş'), 0.7, { boy: 44, renk: GM });
    gunes(X - 380, 1890, 0.3, tt(17, 'güneş'), '#f0b13a', GM); ay(X - 270, 1890, 0.7, tt(17, 'ay'));
    Y('güneş ve ay → anne ile baba', X + 160, 1905, tt(17, 'anne'), 0.8, { boy: 44, renk: GM });
    // pano 3: kıskançlık ve plan
    ayet(X, 2330, 'لَيُوسُفُ وَأَخُوهُ أَحَبُّ إِلَىٰ أَبِينَا مِنَّا', 'Yûsuf ve kardeşi babamıza bizden daha sevimli.', 'Yûsuf 12:8', tt(18, 'sekizinci'), tt(18, 'yûsuf'), 2.2, { gece: 1, max: 50, arBoy: 62 });
    Y('KISKANÇLIK', X - 600, 2650, tt(18, 'kıskançtır'), 0.6, { boy: 60, renk: '#8fb36a', kalin: 700, harf: 6 });
    const tP = tt(19, 'plana');
    C(BELGE, tP - 0.1, 0.5, { tr: { x: X - 150, y: 2830, s: 0.75 }, w: 3.5, renk: GM });
    Y('plan', X - 150, 2990, tP + 0.3, 0.4, { boy: 40, font: FONT.E, renk: GA });
    Y('öldürmek?', X + 330, 2650, tt(19, 'öldürmeyi'), 0.5, { boy: 46, font: FONT.E, renk: GM });
    cizik(X + 330, 2636, 260, tt(19, 'öldürmeyi', 0.6), K);
    kuyuC(X + 640, 2790, 0.45, tt(19, 'kuyunun'), GM);
    Y('kuyuya atmak', X + 640, 2740, tt(19, 'atmayı'), 0.5, { boy: 38, font: FONT.E, renk: GA });
  }

  // ================= 3 · KUYU (gece) =================
  {
    const X = SX(3);
    P(X, 540, 20, 22); P(X, 1640, 23, 25); P(X, 2740, 26, 30);
    Y('“Yarın onu bizimle gönder”', X - 200, 170, tt(20, 'yarın'), 1.0, { boy: 50, renk: GM, kalin: 700 });
    Y('gezsin oynasın · biz koruruz', X - 200, 250, tt(20, 'gezsin'), 1.0, { boy: 40, font: FONT.E, renk: GA });
    ay(X + 650, 220, 1.1, tt(20, 'izin'));
    ayet(X - 300, 380, 'وَأَخَافُ أَنْ يَأْكُلَهُ الذِّئْبُ', 'Onu bir kurdun yemesinden korkarım.', 'Yûsuf 12:13', tt(21, 'on'), tt(21, 'onu'), 1.8, { gece: 1, max: 44, arBoy: 62 });
    const tKu = tt(21, 'kurdun');
    for (let j = 0; j < 5; j++) C(PATI, tKu + j * 0.15, 0.2, { tr: { x: X + 420 + j * 90, y: 470 + (j % 2 ? 30 : -10), s: 0.9, r: 80 }, w: 3, renk: GS });
    const tYo = tt(22, 'kır');
    C(YOLU, tYo - 0.2, 0.8, { tr: { x: X - 380, y: 760, s: 1.1 }, w: 5, renk: '#c9a86a' });
    kuyuC(X + 560, 700, 0.42, tt(22, 'kuyu'), GM);
    Y('derin · karanlık', X + 560, 650, tt(22, 'derin'), 0.6, { boy: 38, font: FONT.E, renk: GA });
    // pano 2: kuyunun içi
    const tK = tt(23, 'kuyunun');
    kuyuC(X - 480, 1260, 1.0, tK - 0.2, GM);
    ayet(X + 420, 1290, 'لَتُنَبِّئَنَّهُمْ بِأَمْرِهِمْ هَٰذَا', 'Bir gün onlara bu yaptıklarını haber vereceksin.', 'Yûsuf 12:15', tt(23, 'allah'), tt(23, 'bir'), 2.2, { gece: 1, max: 34, arBoy: 62 });
    I(X - 480, 1640, 260, tt(23, 'vahyetti'), 1.4, { op: 0.75 });
    Y('Tefsirlerde: küçük bir çocuk', X + 420, 1600, tt(24, 'tefsirlerde'), 1.0, { boy: 40, renk: GA, italik: 1 });
    Y('yaşı hakkında farklı görüşler', X + 420, 1660, tt(24, 'yaşı'), 0.9, { boy: 36, font: FONT.E, renk: GM });
    Y('yalnız değildi', X + 420, 1780, tt(25, 'yalnız'), 0.6, { boy: 54, renk: GA, kalin: 700 });
    N(yildiz(X - 780, X - 180, 1150, 1230, 14, 81), tt(25, 'gök'), 0.6, { renk: GA, parla: 1 });
    Y('kalbinde bir söz', X + 420, 1870, tt(25, 'kalbinde'), 0.6, { boy: 44, font: FONT.E, renk: GM });
    C(KALP, tt(25, 'kalbinde') + 0.2, 0.4, { tr: { x: X - 480, y: 1580, s: 0.4 }, w: 4, renk: GA });
    // pano 3: ilk gömlek, güzel sabır
    ay(X + 700, 2380, 1.1, tt(26, 'akşam'));
    Y('ağlayarak dönüş', X + 250, 2380, tt(26, 'ağlayarak'), 0.6, { boy: 40, font: FONT.E, renk: GM });
    gomlekC(X - 520, 2600, 0.9, tt(26, 'gömlek'));
    const tKan = tt(26, 'kan.');
    B(yol(puruz(0, 0, 60, 44, 18, 0.35, rastgele(91)), true), tKan, 0.5, '#9b1c1c', { tr: { x: X - 540, y: 2620 }, op: 0.9 });
    Y('yalancı kan', X - 520, 2790, tKan + 0.2, 0.4, { boy: 40, font: FONT.E, renk: '#e07a6a' });
    Y('1. GÖMLEK', X - 520, 2380, tt(27, 'ilk'), 0.5, { boy: 48, renk: GA, kalin: 700, harf: 6 });
    [0, 1, 2].forEach((j) => C(GOMLEK, tt(27, 'üç') + j * 0.25, 0.4, { tr: { x: X + 60 + j * 200, y: 2530, s: 0.4 }, w: 3, renk: GS }));
    Y('üç gömlek', X + 260, 2640, tt(27, 'gömlek'), 0.5, { boy: 38, font: FONT.E, renk: GA });
    ayet(X + 330, 2760, 'فَصَبْرٌ جَمِيلٌ', 'Bana düşen güzel bir sabırdır.', 'Yûsuf 12:18', tt(28, 'on'), tt(28, 'bana'), 1.6, { gece: 1, max: 40, arBoy: 84 });
    cizik(X + 330, 2875, 420, tt(28, 'sabrun'), GA);
    [['şikâyetsiz', -560, 'şikâyet'], ['umutla', 0, 'umudu'], ["Allah'a emanet", 560, 'emanet']].forEach(([m, dx, k]) => Y(m, X + dx, 2990, tt(29, k), 0.5, { boy: 44, renk: GA, kalin: 700 }));
    Y('işaret yok · umut var', X - 520, 2860, tt(30, 'işaret'), 0.8, { boy: 38, font: FONT.E, renk: GM });
    I(X - 520, 2600, 300, tt(30, 'umudunu'), 1.2, { op: 0.5 });
    Y('güzel sabır', X + 330, 3080, tt(30, 'güzel'), 0.6, { boy: 48, renk: GA, kalin: 700, parla: 1 });
  }

  // ================= 4 · KERVAN VE MISIR (krem) =================
  {
    const X = SX(4);
    P(X, 540, 31, 33); P(X, 1640, 34, 36); P(X, 2740, 37, 39);
    const tC = tt(31, 'çölde');
    const kum = 'M -960 0 C -700 -60 -500 30 -250 -20 C 0 -70 250 20 500 -30 C 700 -70 850 -10 960 -30 L 960 200 L -960 200 Z';
    B(kum, tC, 1.0, '#e4c48a', { tr: { x: X, y: 760 }, op: 0.85, z: -1 });
    C('M -960 0 C -700 -60 -500 30 -250 -20 C 0 -70 250 20 500 -30 C 700 -70 850 -10 960 -30', tC - 0.1, 0.7, { tr: { x: X, y: 760 }, w: 3 });
    Y('kervan', X - 420, 300, tt(31, 'kervan'), 0.4, { boy: 50, font: FONT.E, renk: K });
    const tD = tt(31, 'develer');
    [-760, -480, -200].forEach((dx, j) => deveC(X + dx, 650, 0.85, tD + j * 0.35));
    const tYk = tt(31, 'yükler');
    [-760, -480, -200].forEach((dx, j) => yukC(X + dx, 650, 0.85, tYk + j * 0.15));
    kuyuC(X + 560, 560, 0.4, tt(32, 'kuyunun'));
    const tKv = tt(32, 'kova');
    C(`M ${X + 560} 470 L ${X + 560} 640`, tKv - 0.2, 0.3, { w: 3 });
    C(KOVA, tKv, 0.35, { tr: { x: X + 560, y: 680, s: 0.55 }, w: 3.5 }); B(KOVA, tKv + 0.2, 0.3, '#8a5a32', { tr: { x: X + 560, y: 680, s: 0.55 } });
    C(OK_YUKARI, tt(32, 'yukarı'), 0.35, { tr: { x: X + 760, y: 560, s: 0.6 }, w: 5, renk: A });
    Y('bir çocuk!', X + 760, 450, tt(32, 'çocuk'), 0.4, { boy: 40, font: FONT.E, renk: K });
    ayet(X - 150, 150, 'يَا بُشْرَىٰ هَٰذَا غُلَامٌ', 'Müjde! Bu bir oğlan!', 'Yûsuf 12:19', tt(33, 'on'), tt(33, 'müjde'), 1.0, { max: 40, arBoy: 62 });
    cuvalC(X + 450, 230, 0.8, tt(33, 'ticaret'));
    Y('ticaret malı gibi', X + 700, 250, tt(33, 'malı'), 0.5, { boy: 36, font: FONT.E, renk: M });
    // pano 2: birkaç dirhem, Mısır
    const tDi = tt(34, 'dirhem');
    [[-700, 1330], [-560, 1360], [-630, 1450], [-480, 1460]].forEach(([dx, y], j) => sikkeC(X + dx, y, 0.6, tDi - 0.2 + j * 0.15));
    ayet(X + 280, 1270, 'وَشَرَوْهُ بِثَمَنٍ بَخْسٍ دَرَاهِمَ مَعْدُودَةٍ', 'Onu birkaç dirheme, değersiz bir fiyata sattılar.', 'Yûsuf 12:20', tt(34, 'yirminci'), tt(34, 'onu'), 2.2, { max: 34, arBoy: 56 });
    kuyuC(X - 640, 1590, 0.28, tt(35, 'kuyunun'));
    ok(X - 300, 1640, 0.7, tt(35, 'birkaç'));
    sikkeC(X - 60, 1640, 0.45, tt(35, 'gümüş'));
    Y('…burada bitmez', X + 450, 1660, tt(35, 'bitmez'), 0.6, { boy: 46, font: FONT.E, renk: K });
    const tMs = tt(36, 'mısır');
    piramitC(X - 560, 1880, 0.6, tMs);
    C(NIL, tMs + 0.3, 0.6, { tr: { x: X - 560, y: 1880, s: 0.8 }, w: 4, renk: '#3d6f9a' });
    Y('MISIR', X - 560, 1760, tMs + 0.2, 0.4, { boy: 44, renk: K, kalin: 700, harf: 8 });
    C(EV(-90, 60, 180, 110), tt(36, 'eşine'), 0.4, { tr: { x: X + 60, y: 1860 }, w: 3.5 });
    Y('“Ona güzel bak”', X + 450, 1820, tt(36, 'ona'), 0.6, { boy: 44, renk: M, kalin: 700 });
    Y('belki evlat ediniriz', X + 450, 1900, tt(36, 'evlat'), 0.6, { boy: 40, font: FONT.E, renk: K });
    // pano 3: Azîz, galip olan Allah, plan
    tacC(X - 600, 2330, 0.8, tt(37, 'azîz'));
    Y('AZÎZ', X - 600, 2440, tt(37, 'azîz', 0.2), 0.4, { boy: 56, renk: K, kalin: 700, harf: 8 });
    Y('üst düzey yönetici (tefsir)', X - 600, 2510, tt(37, 'üst'), 0.7, { boy: 34, renk: A, italik: 1 });
    ayet(X + 330, 2330, 'وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ', 'Allah işinde galiptir, fakat insanların çoğu bilmez.', 'Yûsuf 12:21', tt(38, 'yirmi'), tt(38, 'allah'), 2.4, { max: 34, arBoy: 62 });
    [['kuyu', -700, 'kuyuya'], ['satılmak', -240, 'satılması'], ['yabancı ülke', 230, 'yabancı'], ['BÜYÜK PLAN', 690, 'büyük']].forEach(([m, dx, k], j) => {
      const a = tt(39, k);
      Y(m, X + dx, 2860, a, 0.4, { boy: j === 3 ? 50 : 42, renk: j === 3 ? K : M, kalin: 700 });
      if (j) ok(X + dx - 235, 2845, 0.35, a - 0.2);
    });
    Y('…ama o an kimse göremez', X, 2990, tt(39, 'kimse'), 0.7, { boy: 42, font: FONT.E, renk: K });
  }

  // ================= 5 · SARAYDAKİ SINAV (krem) =================
  {
    const X = SX(5);
    P(X, 540, 40, 41); P(X, 1640, 42, 44); P(X, 2740, 45, 47);
    const tH = tt(40, 'hikmet');
    B(KITAP, tH + 0.2, 0.5, '#f3e6c6', { tr: { x: X - 560, y: 300, s: 0.9 }, op: 0.95 }); C(KITAP, tH, 0.5, { tr: { x: X - 560, y: 300, s: 0.9 }, w: 3.5 });
    Y('hikmet · ilim', X - 560, 420, tt(40, 'ilim'), 0.5, { boy: 44, font: FONT.E, renk: K });
    const tS = tt(40, 'sarayın');
    C(TAPINAK, tS - 0.1, 0.8, { tr: { x: X + 420, y: 330, s: 0.85 }, w: 3.5 }); B(TAPINAK, tS + 0.3, 0.6, '#e9dcc0', { tr: { x: X + 420, y: 330, s: 0.85 }, op: 0.95, z: -0.5 });
    Y('yeni bir sınav', X + 420, 480, tt(40, 'sınav'), 0.5, { boy: 42, font: FONT.E, renk: K });
    const tKl = tt(41, 'kapıları');
    [-720, -520].forEach((dx, j) => { C(KAPI2, tKl + j * 0.25, 0.4, { tr: { x: X + dx, y: 720, s: 0.75 }, w: 3.5 }); B(KAPI2, tKl + j * 0.25 + 0.2, 0.4, '#8a5a32', { tr: { x: X + dx, y: 720, s: 0.75 } }); });
    const tKi = tt(41, 'kilitler');
    C(KILIT, tKi, 0.4, { tr: { x: X - 320, y: 700, s: 0.9 }, w: 4 }); B(KILIT, tKi + 0.2, 0.3, '#b9862a', { tr: { x: X - 320, y: 700, s: 0.9 } });
    ayet(X + 380, 620, 'مَعَاذَ اللَّهِ', "Allah'a sığınırım.", 'Yûsuf 12:23', tt(41, 'yûsuf'), tt(41, 'allah'), 1.0, { max: 40, arBoy: 84 });
    // pano 2: ikinci gömlek
    const tKp = tt(42, 'kapıya');
    C(KAPI2, tKp - 0.1, 0.5, { tr: { x: X - 600, y: 1620 }, w: 4 }); B(KAPI2, tKp + 0.2, 0.5, '#8a5a32', { tr: { x: X - 600, y: 1620 } });
    ok(X - 300, 1640, 0.6, tt(42, 'koşar'), K, 180);
    Y('2. GÖMLEK', X + 330, 1290, tt(42, 'ikinci'), 0.5, { boy: 48, renk: K, kalin: 700, harf: 6 });
    gomlekC(X + 330, 1540, 0.9, tt(42, 'gömlek'));
    C(YIRTIK, tt(42, 'arkadan'), 0.4, { tr: { x: X + 330, y: 1540, s: 0.9 }, w: 5, renk: K });
    Y('arkadan yırtık', X + 330, 1720, tt(42, 'yırtılmıştır'), 0.5, { boy: 40, font: FONT.E, renk: K });
    Y('DELİL', X - 600, 1840, tt(43, 'delil'), 0.4, { boy: 56, renk: A, kalin: 700, harf: 8 });
    Y('arkadan → kaçan oydu', X + 330, 1810, tt(43, 'arkadan'), 0.8, { boy: 42, renk: M, kalin: 700 });
    Y('Yûsuf 12:25-28 · anlamı (özet)', X + 330, 1880, tt(43, 'kovalayan'), 0.5, { boy: 30, renk: A, italik: 1 });
    const tMa = tt(44, 'masumiyeti');
    C(ONAY, tMa, 0.35, { tr: { x: X - 140, y: 1300, s: 1.1 }, w: 8, renk: '#2e7d6b' });
    Y('masum', X - 140, 1400, tMa + 0.2, 0.4, { boy: 44, font: FONT.E, renk: '#2e7d6b' });
    Y('söylentiler…', X - 130, 1960, tt(44, 'söylentiler'), 0.6, { boy: 40, font: FONT.E, renk: M, italik: 1 });
    // pano 3: zindan seçimi
    ayet(X, 2320, 'رَبِّ السِّجْنُ أَحَبُّ إِلَيَّ', 'Rabbim, zindan bana, beni çağırdıkları şeyden daha sevimlidir.', 'Yûsuf 12:33', tt(45, 'otuz'), tt(45, 'rabbim'), 2.8, { max: 50, arBoy: 66 });
    const tZ = tt(46, 'zindana');
    B(DUVAR_Z, tZ - 0.2, 0.8, '#9c9183', { tr: { x: X - 520, y: 2840, s: 0.6 }, op: 0.9, doku: 'kaya', z: -0.8 });
    C(DUVAR, tZ - 0.2, 0.8, { tr: { x: X - 520, y: 2840, s: 0.6 }, w: 2.5, renk: '#5a4a3a' });
    parmakC(X - 520, 2840, 0.55, tZ + 0.2, M);
    Y('önce kuyu → şimdi zindan', X + 360, 2740, tt(46, 'önce'), 0.8, { boy: 44, renk: M, kalin: 700 });
    Y('kendisi seçer', X + 360, 2850, tt(47, 'kendisi'), 0.5, { boy: 50, renk: K, kalin: 700 });
    Y('günah yerine özgürlüğünden vazgeçer', X + 360, 2930, tt(47, 'günaha'), 1.0, { boy: 38, font: FONT.E, renk: M });
    Y('en güçlü an', X + 360, 3030, tt(47, 'güçlü'), 0.5, { boy: 44, renk: A, kalin: 700 });
  }

  // ================= 6 · ZİNDAN (gece) =================
  {
    const X = SX(6);
    P(X, 540, 48, 49); P(X, 1640, 50, 52); P(X, 2740, 53, 56);
    Y('Hikâyenin ortası', X + 300, 220, tt(48, 'ortasına'), 0.6, { boy: 56, renk: GA, kalin: 700 });
    kumsaati(X + 300, 440, 0.6, tt(48, 'ortasına', 0.4), GM);
    const tBg = tt(48, 'beğeni');
    C(BAS, tBg - 0.1, 0.5, { tr: { x: X - 450, y: 330, s: 1.2 }, w: 6, renk: GM }); B(BAS, tBg + 0.2, 0.5, '#c0392b', { tr: { x: X - 450, y: 330, s: 1.2 } });
    Y('BEĞEN', X - 450, 470, tBg + 0.4, 0.4, { boy: 46, renk: GM, kalin: 700, harf: 6 });
    parmakC(X - 620, 740, 0.5, tt(49, 'zindanda'));
    const tI = tt(49, 'iki');
    kandilC(X - 230, 790, 0.8, tI, GM); kandilC(X + 60, 790, 0.8, tI + 0.3, GM);
    Y('iki rüya', X + 520, 770, tt(49, 'rüya'), 0.5, { boy: 50, font: FONT.E, renk: GA });
    // pano 2: iki rüya ve soru
    const tU = tt(50, 'şarap');
    C(UZUM, tU - 0.1, 0.6, { tr: { x: X - 560, y: 1310, s: 1.0 }, w: 3, renk: GM }); B(UZUM, tU + 0.2, 0.5, '#6a2a5a', { tr: { x: X - 560, y: 1310 }, op: 0.95 });
    Y('1. rüya', X - 560, 1440, tU + 0.3, 0.4, { boy: 38, font: FONT.E, renk: GA });
    const tE = tt(50, 'ekmek');
    C(SEPET, tE - 0.1, 0.4, { tr: { x: X + 420, y: 1350, s: 1.0 }, w: 3, renk: GM }); B(EKMEK, tE + 0.2, 0.4, '#c8955a', { tr: { x: X + 420, y: 1330, s: 0.6 } });
    const tKs = tt(50, 'kuşların');
    [[-80, -60], [20, -100], [110, -50]].forEach(([dx, dy], j) => C(KUS, tKs + j * 0.15, 0.25, { tr: { x: X + 420 + dx, y: 1290 + dy }, w: 3, renk: GM }));
    Y('2. rüya', X + 420, 1440, tE + 0.3, 0.4, { boy: 38, font: FONT.E, renk: GA });
    Y('önce bir soru', X, 1300, tt(51, 'soru'), 0.5, { boy: 46, font: FONT.E, renk: GA });
    ayet(X, 1580, 'ءَأَرْبَابٌ مُتَفَرِّقُونَ خَيْرٌ أَمِ اللَّهُ الْوَاحِدُ الْقَهَّارُ', 'Ey zindan arkadaşlarım! Birbirinden ayrı birçok ilah mı daha iyidir, yoksa tek ve her şeye galip olan Allah mı?', 'Yûsuf 12:39', tt(51, 'otuz'), tt(52, 'ey'), 5.0, { gece: 1, max: 54, arBoy: 56 });
    // pano 3: kalp, unutulmak
    const tKp = tt(53, 'kalbiyle');
    C(KALP, tKp - 0.1, 0.45, { tr: { x: X - 620, y: 2380, s: 0.9 }, w: 4, renk: GM }); B(KALP, tKp + 0.2, 0.5, '#c0392b', { tr: { x: X - 620, y: 2380, s: 0.9 } });
    Y('önce onların kalbi', X - 620, 2510, tKp + 0.3, 0.5, { boy: 36, font: FONT.E, renk: GA });
    Y('biri kurtulacak', X + 300, 2360, tt(53, 'biri'), 0.5, { boy: 44, renk: GM, kalin: 700 });
    Y('diğeri cezalandırılacak', X + 300, 2440, tt(53, 'diğeri'), 0.6, { boy: 44, renk: '#e07a6a', kalin: 700 });
    Y('“Efendinin yanında beni an”', X + 120, 2600, tt(54, 'efendinin'), 1.0, { boy: 46, renk: GM });
    Y('…unutur', X + 620, 2680, tt(54, 'unutur'), 0.4, { boy: 44, font: FONT.E, renk: GS, italik: 1 });
    kumsaati(X - 620, 2860, 0.55, tt(55, 'birkaç'), GM);
    Y('birkaç yıl daha', X + 200, 2800, tt(55, 'daha'), 0.6, { boy: 50, renk: GA, kalin: 700 });
    Y('Yûsuf 12:42', X + 200, 2860, tt(55, 'kırk'), 0.4, { boy: 30, renk: GA, italik: 1 });
    Y('unutulmak da bir sınav', X + 200, 2960, tt(56, 'unutulmak'), 0.7, { boy: 44, font: FONT.E, renk: GM });
    Y('EN ZOR SABIR', X + 200, 3060, tt(56, 'en'), 0.5, { boy: 52, renk: GA, kalin: 700, harf: 6, parla: 1 });
  }

  // ================= 7 · KRALIN RÜYASI (krem) =================
  {
    const X = SX(7);
    P(X, 540, 57, 58); P(X, 1640, 59, 62); P(X, 2740, 63, 66);
    tacC(X - 650, 200, 0.8, tt(57, 'kralı'));
    Y('Kralın rüyası', X + 100, 180, tt(57, 'rüya'), 0.6, { boy: 62, renk: K, kalin: 700 });
    Y('Yûsuf 12:43 · anlamı (özet)', X + 100, 240, tt(57, 'kırk'), 0.5, { boy: 30, renk: A, italik: 1 });
    const tS = tt(58, 'semiz'), tZ = tt(58, 'zayıf');
    for (let j = 0; j < 7; j++) inekC(X - 780 + j * 260, 410, 0.55, 1.3, tS + j * 0.15, '#c89a5a');
    for (let j = 0; j < 7; j++) inekC(X - 780 + j * 260, 580, 0.55, 0.55, tZ + j * 0.15, '#8f8272');
    Y('7 semiz', X - 790, 320, tS, 0.3, { boy: 32, renk: K, kalin: 700 });
    Y('7 zayıf', X - 790, 495, tZ, 0.3, { boy: 32, renk: M, kalin: 700 });
    const tYs = tt(58, 'yeşil'), tKr = tt(58, 'kuru');
    for (let j = 0; j < 7; j++) basakC(X - 860 + j * 110, 790, 0.75, tYs + j * 0.1, '#4e8a4a');
    for (let j = 0; j < 7; j++) basakC(X + 160 + j * 110, 790, 0.75, tKr + j * 0.1, '#a07a3a');
    // pano 2: yorum ve plan
    Y('karışık düşler?', X - 450, 1260, tt(59, 'karışık'), 0.6, { boy: 46, font: FONT.E, renk: M });
    cizik(X - 450, 1246, 340, tt(59, 'geçiştirir'), K);
    Y('…ve o adam hatırlar', X + 400, 1260, tt(59, 'hatırlar'), 0.6, { boy: 44, font: FONT.E, renk: K });
    ayet(X, 1380, 'تَزْرَعُونَ سَبْعَ سِنِينَ دَأَبًا', 'Yedi yıl ekin ekeceksiniz; biçtiğinizi başağında bırakın, yalnız yiyeceğiniz kadarını alın.', 'Yûsuf 12:47', tt(60, 'kırk'), tt(60, 'yedi'), 4.0, { max: 50, arBoy: 62 });
    const blk = (x, renk, et, a) => { const d = 'M -230 -50 L 230 -50 L 230 50 L -230 50 Z'; C(d, a, 0.35, { tr: { x, y: 1760 }, w: 3 }); B(d, a + 0.15, 0.4, renk, { tr: { x, y: 1760 }, op: 0.8 }); Y(et, x, 1775, a + 0.3, 0.4, { boy: 38, renk: M, kalin: 700 }); };
    blk(X - 600, '#9cc48a', '7 yıl bolluk', tl(61, -0.1));
    blk(X, '#d9b48a', '7 yıl kıtlık', tt(61, 'kıtlık'));
    const tYg = tt(61, 'yağmura');
    C(BULUT, tYg - 0.1, 0.4, { tr: { x: X + 600, y: 1700, s: 0.7 }, w: 3.5 }); B(BULUT, tYg + 0.1, 0.4, '#b8c4d4', { tr: { x: X + 600, y: 1700, s: 0.7 } }); C(YAGMUR, tYg + 0.4, 0.4, { tr: { x: X + 600, y: 1700, s: 0.7 }, w: 3, renk: '#3d6f9a' });
    Y('yağmur yılı', X + 600, 1830, tYg + 0.3, 0.4, { boy: 38, renk: M, kalin: 700 });
    Y('felaket değil → PLAN', X - 300, 1940, tt(62, 'plan.'), 0.6, { boy: 48, renk: K, kalin: 700 });
    Y('biriktir · paylaş', X + 480, 1940, tt(62, 'biriktir'), 0.7, { boy: 44, font: FONT.E, renk: M });
    // pano 3: hazineler, ambarlar
    Y('önce adı temize çıksın', X - 300, 2330, tt(63, 'adının'), 0.8, { boy: 44, renk: M, kalin: 700 });
    tacC(X + 600, 2340, 0.6, tt(63, 'kral'));
    Y('gerçek ortaya çıkar', X + 300, 2420, tt(63, 'gerçek'), 0.6, { boy: 38, font: FONT.E, renk: K });
    ayet(X, 2530, 'اجْعَلْنِي عَلَىٰ خَزَائِنِ الْأَرْضِ', 'Beni ülkenin hazinelerine tayin et; çünkü ben iyi korurum ve iyi bilirim.', 'Yûsuf 12:55', tt(64, 'elli'), tt(64, 'beni'), 3.0, { max: 50, arBoy: 62 });
    const tAm = tt(65, 'hazinelerin');
    [-760, -500, -240].forEach((dx, j) => ambarC(X + dx, 2950, 0.6, tAm + j * 0.3));
    Y('taht değil', X + 260, 2870, tt(65, 'tahta'), 0.5, { boy: 42, font: FONT.E, renk: M });
    cizik(X + 260, 2856, 220, tt(65, 'değil'), K);
    Y('halkı korumak', X + 640, 2870, tt(65, 'korumak'), 0.5, { boy: 42, renk: K, kalin: 700 });
    const tEr = tt(66, 'erzak');
    [80, 220, 360].forEach((dx, j) => cuvalC(X + dx, 3010, 0.6, tEr + j * 0.2));
    Y('çevre topraklar da', X + 660, 2990, tt(66, 'çevre'), 0.6, { boy: 38, font: FONT.E, renk: M });
    Y('erzak alır', X + 660, 3050, tEr + 0.2, 0.4, { boy: 38, font: FONT.E, renk: K });
  }

  // ================= 8 · KARDEŞLER GELİYOR (krem) =================
  {
    const X = SX(8);
    P(X, 540, 67, 69); P(X, 1640, 70, 72); P(X, 2740, 73, 76);
    const tKt = tt(67, 'kıtlık');
    basakC(X - 700, 300, 0.8, tKt, '#a07a3a'); basakC(X - 620, 310, 0.8, tKt + 0.15, '#a07a3a');
    Y("Ya'kûb'un ailesi", X - 600, 160, tt(67, "ya'kûb'un"), 0.6, { boy: 42, renk: M, kalin: 700 });
    const tEv = tt(67, 'topraklara');
    C(EV(-110, 60, 100, 70) + ' ' + EV(10, 60, 90, 60), tEv, 0.5, { tr: { x: X - 470, y: 300 }, w: 3 });
    const tMs = tt(67, 'mısır');
    piramitC(X + 620, 340, 0.5, tMs);
    Y('MISIR', X + 620, 160, tMs + 0.1, 0.4, { boy: 44, renk: K, kalin: 700, harf: 8 });
    const tYl = tt(67, 'yola');
    C(`M ${X - 420} 420 C ${X - 150} 470 ${X + 150} 380 ${X + 420} 420`, tYl - 0.2, 0.6, { w: 4, renk: A });
    deveC(X - 40, 400, 0.5, tYl); yukC(X - 40, 400, 0.5, tYl + 0.3);
    ayet(X, 560, 'فَعَرَفَهُمْ وَهُمْ لَهُ مُنْكِرُونَ', 'Yûsuf onları tanıdı, onlar ise onu tanımadılar.', 'Yûsuf 12:58', tt(68, 'elli'), tt(68, 'yûsuf'), 2.2, { max: 50, arBoy: 60 });
    Y('yıllar sonra', X - 520, 870, tt(69, 'yıllar'), 0.5, { boy: 46, font: FONT.E, renk: K });
    Y('ihtiyaç içinde', X + 480, 870, tt(69, 'ihtiyaç'), 0.5, { boy: 46, font: FONT.E, renk: M });
    // pano 2: intikam yok, Bünyamin, Ya'kûb'un hüznü
    Y('intikam?', X - 560, 1270, tt(70, 'intikam'), 0.5, { boy: 54, renk: K, kalin: 700 });
    cizik(X - 560, 1254, 240, tt(70, 'ama'), M);
    const tYk = tt(70, 'yüklerini');
    [60, 220, 380].forEach((dx, j) => cuvalC(X + dx, 1330, 0.75, tYk + j * 0.2));
    Y('yükler dolu', X + 220, 1440, tYk + 0.6, 0.4, { boy: 38, font: FONT.E, renk: M });
    Y('“öz kardeşinizi getirin”', X + 220, 1520, tt(70, 'öz'), 0.8, { boy: 40, renk: M, kalin: 700 });
    Y('Bünyamin (tefsirlerde)', X - 500, 1620, tt(71, 'bünyamin'), 0.6, { boy: 40, renk: A, italik: 1 });
    Y('ikinci ayrılık', X + 400, 1620, tt(71, 'ikinci'), 0.5, { boy: 44, renk: K, kalin: 700 });
    ayet(X, 1740, 'وَابْيَضَّتْ عَيْنَاهُ مِنَ الْحُزْنِ', 'Hüzünden gözlerine ak düştü; acısını içine gömdü.', 'Yûsuf 12:84', tt(72, 'seksen'), tt(72, "ya'kûb'un"), 2.4, { max: 50, arBoy: 58 });
    // pano 3: hüzün Allah'a, ümit
    ayet(X, 2320, 'إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ', "Ben derdimi ve hüznümü yalnız Allah'a arz ediyorum.", 'Yûsuf 12:86', tt(73, 'seksen'), tt(73, 'ben'), 2.4, { max: 50, arBoy: 60 });
    Y('“Gidin, araştırın”', X - 520, 2600, tt(74, 'gidin'), 0.6, { boy: 44, renk: M, kalin: 700 });
    ayet(X + 380, 2560, 'وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ', "Allah'ın rahmetinden ümit kesmeyin.", 'Yûsuf 12:87', tt(74, 'allah'), tt(74, 'ümit'), 1.2, { max: 40, arBoy: 56 });
    Y('ümidi ancak inkâr edenler keser', X, 2850, tt(75, 'ancak'), 1.0, { boy: 42, font: FONT.E, renk: K });
    kandilC(X - 640, 3000, 1.1, tt(76, 'hasret'));
    Y('UMUDUNU KAYBETME', X + 250, 3010, tt(76, 'umudunu'), 0.7, { boy: 60, renk: K, kalin: 700, harf: 6 });
  }

  // ================= 9 · CEVAP (krem) =================
  {
    const X = SX(9);
    P(X, 540, 77, 79); P(X, 1640, 80, 82); P(X, 2740, 83, 84); P(X, 3840, 85, 86); P(X, 4940, 87, 87);
    Y('“Ben Yûsuf’um”', X, 190, tt(77, 'ben'), 0.6, { boy: 72, renk: K, kalin: 700 });
    Y('Yûsuf 12:90 · anlamı (özet)', X, 250, tt(77, 'kardeşim'), 0.5, { boy: 30, renk: A, italik: 1 });
    ayet(X, 360, 'لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ', 'Bugün size kınama yok; Allah sizi bağışlasın.', 'Yûsuf 12:92', tt(78, 'doksan'), tt(78, 'bugün'), 2.2, { max: 50, arBoy: 64 });
    Y('3. GÖMLEK', X - 560, 590, tt(79, 'üçüncü'), 0.5, { boy: 48, renk: A, kalin: 700, harf: 6 });
    gomlekC(X - 560, 760, 0.75, tt(79, 'gömleğimi'), '#f3dca0');
    I(X - 560, 760, 320, tt(79, 'gözleri'), 1.2, { op: 0.7 });
    Y('“babamın yüzüne koyun”', X + 340, 720, tt(79, 'babamın'), 0.8, { boy: 44, renk: M, kalin: 700 });
    Y('Yûsuf 12:93 · anlamı (özet)', X + 340, 790, tt(79, 'gözleri'), 0.5, { boy: 30, renk: A, italik: 1 });
    // pano 2: koku, şifa, üç gömlek
    const tKv = tt(80, 'kervan');
    deveC(X - 700, 1330, 0.6, tKv); deveC(X - 480, 1330, 0.6, tKv + 0.3);
    C(KOKU, tt(80, 'kokusunu'), 0.7, { tr: { x: X - 50, y: 1300, s: 1.1 }, w: 3, renk: A });
    const tGz = tt(80, 'gözleri');
    gunes(X + 560, 1300, 0.55, tGz - 0.2); I(X + 560, 1300, 320, tGz, 1.2, { op: 0.8 });
    Y('yeniden görür', X + 560, 1440, tGz + 0.3, 0.5, { boy: 42, font: FONT.E, renk: K });
    Y('Yûsuf 12:94-96 · anlamı (özet)', X - 50, 1420, tt(80, 'gömlek'), 0.5, { boy: 30, renk: A, italik: 1 });
    [['yalan', 'ilk', '#9b1c1c'], ['masumiyet', 'ikincisi', '#e9dcc0'], ['şifa · kavuşma', 'üçüncüsü', '#f3dca0']].forEach(([m, k, renk], j) => {
      const x = X - 560 + j * 560, a = tt(81, k);
      gomlekC(x, 1640, 0.5, a, renk);
      if (j === 1) C(YIRTIK, a + 0.5, 0.3, { tr: { x, y: 1640, s: 0.5 }, w: 4, renk: K });
      Y(m, x, 1780, tt(81, j === 0 ? 'yalanı' : j === 1 ? 'masumiyeti' : 'şifayı'), 0.5, { boy: 42, renk: j === 0 ? K : M, kalin: 700 });
    });
    Y('gerçeği taşıyan sessiz bir tanık', X, 1920, tt(82, 'gerçeği'), 1.0, { boy: 46, font: FONT.E, renk: K });
    // pano 3: rüya gerçekleşti, cevap
    const tR = tt(83, 'aile');
    for (let j = 0; j < 11; j++) yildizC(X - 700 + j * 90, 2350 + Math.sin(j / 10 * Math.PI) * -30, 0.55, tR + j * 0.08, '#f0c45a', A);
    gunes(X + 420, 2340, 0.35, tR + 1.0); ay(X + 560, 2340, 0.8, tR + 1.2);
    ayet(X, 2480, 'هَٰذَا تَأْوِيلُ رُؤْيَايَ مِنْ قَبْلُ', 'Babacığım, bu daha önce gördüğüm rüyanın yorumudur.', 'Yûsuf 12:100', tt(83, 'yüzüncü'), tt(83, 'babacığım'), 2.4, { max: 50, arBoy: 62 });
    Y('Talih mi, sabır mı?', X, 2800, tt(84, 'talih'), 0.7, { boy: 50, renk: M });
    Y('CEVAP: B · SABIR', X, 2910, tt(84, 'cevap:'), 0.6, { boy: 80, renk: K, kalin: 700, harf: 6 });
    Y('صَبْرٌ جَمِيلٌ', X - 300, 3040, tt(84, 'güzel'), 0.5, { boy: 64, font: FONT.AR, renk: A, rtl: 1 });
    Y('güzel sabır', X + 200, 3040, tt(84, 'güzel', 0.3), 0.5, { boy: 50, font: FONT.E, renk: K });
    // pano 4: aynı kalan kalp, ibret
    kuyuC(X - 700, 3420, 0.3, tt(85, 'kuyuda'));
    parmakC(X - 260, 3520, 0.4, tt(85, 'zindanda'), M);
    tacC(X + 200, 3520, 0.7, tt(85, 'sarayda'));
    const tKp = tt(85, 'kalp.');
    C(KALP, tKp - 0.1, 0.45, { tr: { x: X + 640, y: 3520, s: 1.0 }, w: 4 }); B(KALP, tKp + 0.2, 0.5, '#c0392b', { tr: { x: X + 640, y: 3520, s: 1.0 } });
    Y('aynı kalan bir kalp', X + 640, 3650, tKp + 0.3, 0.5, { boy: 38, font: FONT.E, renk: K });
    Y('Talih değişti; Yûsuf değişmedi.', X - 200, 3720, tt(85, 'talih'), 1.0, { boy: 50, renk: M, kalin: 700 });
    ayet(X, 3860, 'لَقَدْ كَانَ فِي قَصَصِهِمْ عِبْرَةٌ لِأُولِي الْأَلْبَابِ', 'Onların kıssalarında akıl sahipleri için elbette bir ibret vardır.', 'Yûsuf 12:111', tt(86, 'yüz'), tt(86, 'onların'), 2.8, { max: 50, arBoy: 56 });
    // pano 5: belki sen de bir kuyudasın
    kuyuC(X - 520, 4620, 0.75, tt(87, 'kuyunun'));
    I(X - 520, 4900, 300, tt(87, 'son'), 1.4, { op: 0.8 });
    Y('Belki sen de…', X + 360, 4620, tt(87, 'belki'), 0.6, { boy: 50, font: FONT.E, renk: M });
    Y('Karanlık uzun sürebilir,', X + 360, 4780, tt(87, 'karanlık'), 0.8, { boy: 50, renk: M, kalin: 700 });
    Y('ama son söz onun değildir.', X + 360, 4860, tt(87, 'son'), 0.8, { boy: 50, renk: K, kalin: 700 });
    // pano 6: kapanış (sağ yarı boş: bitiş ekranı)
    const LX = X - 480, PY = 6040;
    kamera.push({ t: ls(88) + 0.35, x: X, y: PY, z: 1 }, { t: le(88) - 0.9, x: X, y: PY + 18, z: 1.03 });
    Y('Bu video sana bir şey kattıysa', LX, PY - 320, tl(88, -0.05), 1.2, { boy: 52, renk: M, kalin: 700 });
    const ik = (d, x, a, renk, et) => { C(d, a, 0.42, { tr: { x, y: PY - 100 }, w: 5 }); B(d, a + 0.22, 0.5, renk, { tr: { x, y: PY - 100 } }); Y(et, x, PY + 30, a + 0.42, 0.3, { boy: 36, renk: M, kalin: 700, harf: 4 }); };
    ik(BAS, LX - 300, w(88, 'beğen'), '#c0392b', 'BEĞEN'); ik(ZIL, LX, w(88, 'abone'), '#d4a437', 'ABONE OL'); ik(PAYLAS, LX + 300, w(88, 'sevdiğin'), '#2e7d6b', 'PAYLAŞ');
    Y('belki onun da aradığı cevap budur', LX, PY + 140, w(88, 'belki'), 1.2, { boy: 42, font: FONT.E, renk: K });
    Y('EZELDEN EBEDE', LX, PY + 240, le(88) + 0.3, 0.8, { boy: 44, renk: A, kalin: 700, harf: 12 });
    kamera.push({ t: le(88) + 4, x: X, y: PY + 20, z: 1.03 });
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

  const BOL = lines.map((l, i) => [i, l]).filter(([i]) => [6, 13, 20, 31, 40, 48, 57, 67, 77].includes(i));
  const AD = { 6: 'KISSALARIN EN GÜZELİ', 13: 'BİR RÜYA', 20: 'KUYU', 31: 'KERVAN VE MISIR', 40: 'SARAYDAKİ SINAV', 48: 'ZİNDAN', 57: 'KRALIN RÜYASI', 67: 'KARDEŞLER GELİYOR', 77: 'CEVAP' };
  const sesler = [];
  for (const [i] of BOL) sesler.push({ t: Math.max(0, ls(i) - 1.3), type: 'whoosh', gain: 0.45 });
  sesler.push({ t: tt(23, 'allah') - 0.2, type: 'nur', dur: 2.4 }, { t: tt(79, 'gömleğimi') - 0.2, type: 'nur', dur: 2.4 }, { t: tt(84, 'cevap:'), type: 'nur', dur: 2.2 });
  const bolumler = [{ t: 0, metin: 'SORU' }, ...BOL.map(([i]) => ({ t: ls(i), metin: AD[i] }))];
  return { ops, kamera, sesler, bolumler };
}
