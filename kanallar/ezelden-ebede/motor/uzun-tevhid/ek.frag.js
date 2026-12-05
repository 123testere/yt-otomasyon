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
