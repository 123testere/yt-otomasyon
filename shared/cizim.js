// Lamba Altında çizim kiti: sahne çizimleri bu yardımcılarla yazılır (Claude Youtube/projeler/guncel-shorts/bagimsiz.js'ten).
// Her sahne çizimi 1000x700'lük bir alanda çizilir; Remotion bu alanı Shorts kartına ya da uzun videonun sağ sayfasına yerleştirir.
// Hem Remotion (tarayıcı) hem doğrulayıcı (Node) kullanır; bağımlılık yok.

export const ALAN = { w: 1000, h: 700 };
export const KAPAK_ALAN = { w: 300, h: 420 }; // uzun video kapağında yazının solundaki çizim

export const PALET = {
  kagit: '#F3EAD7', kg: '#E6DBC4', m: '#2B2A33', s: '#6B6252', gece: '#1E1C24', lamba: '#E8A33D', ak: '#9A5B12',
  bordo: '#7A2E24', pirinc: '#B8893B', mavi: '#1F2B57', yesil: '#5E7A4A',
};

// Gece zemininde mürekkep okunmaz: aynı çizim kâğıt renginde çizilir (kanca, kapak).
const GECE = { ...PALET, m: PALET.kagit, s: 'rgba(243,234,215,.7)', mavi: '#C9D3EA', ak: PALET.lamba };

export const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const eo = (x) => 1 - Math.pow(1 - cl(x), 3);
export const pr = (u, a, b) => cl((u - a) / (b - a));
export const h = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

const KIT_ADLARI = ['K', 'ctx', 'T', 'u', 'W', 'H', 'MX', 'MY', 'h', 'cl', 'eo', 'pr', 'ink', 'ell', 'ln', 'kutu', 'txt', 'etk', 'ok', 'cizgiEtiket',
  'isik', 'golge', 'tabanGolge', 'dolgu', 'metal', 'parilti', 'kart', 'damga', 'bayrak', 'sayac', 'parcacik', 'kamera', 'zemin', 'grad'];

// ctx: 2B çizim bağlamı (alanın sol üstü 0,0). T: videonun saniyesi (titreme için), font: yazı tipi ailesi.
export function kit(ctx, T, { font = 'Lora, serif', gece = false, alan = ALAN } = {}) {
  const K = gece ? GECE : PALET;
  const wob = (i, a = 1.3) => (h(i * 13.7 + Math.floor(T * 6) * 7.3) - 0.5) * 2 * a;
  function ink(p, { close = false, fill = null, w = 4, c = K.m, seed = 0, pp = 1, amp = 1.3, dash = null } = {}) {
    if (!Array.isArray(p) || p.length < 2 || pp <= 0) return;
    const n = Math.max(2, Math.ceil(p.length * cl(pp)));
    ctx.beginPath();
    for (let i = 0; i < n && i < p.length; i++) {
      const x = p[i][0] + wob(i + seed, amp), y = p[i][1] + wob(i + seed + 77, amp);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    if (close && pp >= 1) ctx.closePath();
    if (fill && pp >= 1) { ctx.fillStyle = fill; ctx.fill(); }
    if (w > 0) {
      ctx.setLineDash(dash || []); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.stroke(); ctx.setLineDash([]);
    }
  }
  const ell = (cx, cy, rx, ry, n = 40, a0 = 0, a1 = Math.PI * 2) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; q.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    return q;
  };
  const ln = (a, b, n = 10) => {
    const q = [];
    for (let i = 0; i <= n; i++) q.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
    return q;
  };
  const kutu = (x, y, w, hh) => [[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]];
  function txt(s, x, y, size, { c = K.m, a = 1, al = 'center', w = 700, it = false } = {}) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = c;
    ctx.font = `${it ? 'italic ' : ''}${w} ${size}px ${font}`; ctx.textAlign = al; ctx.textBaseline = 'alphabetic';
    ctx.fillText(String(s), x, y); ctx.restore();
  }
  const etk = (s, x, y, a = 1, o = {}) => txt(s, x, y, o.size || 38, { c: o.c || K.mavi, a, al: o.al || 'center', w: 500, it: true });
  // Ok: a'dan b'ye mürekkep çizgisi ve uç.
  function ok(a, b, { c = K.m, w = 4, pp = 1, seed = 0 } = {}) {
    ink(ln(a, b, 12), { c, w, pp, seed });
    if (pp < 1) return;
    const an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 18;
    ink([[b[0] - L * Math.cos(an - 0.45), b[1] - L * Math.sin(an - 0.45)], b, [b[0] - L * Math.cos(an + 0.45), b[1] - L * Math.sin(an + 0.45)]], { c, w, seed: seed + 5, amp: 0.5 });
  }
  // Nesneye kısa çizgiyle bağlanan italik etiket (eski videolardaki "açık ağız: soğutur" gibi).
  function cizgiEtiket(s, nokta, yazi, a = 1, o = {}) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ink(ln(nokta, [yazi[0] - (o.al === 'right' ? -10 : 10), yazi[1] - 12], 6), { w: 2.4, c: o.c || K.mavi, seed: o.seed || 0 });
    ctx.restore();
    etk(s, yazi[0], yazi[1], a, { al: o.al || 'left', ...o });
  }
  // ---------- Detay kiti (2026-12-02): dolu, ışıklı, dokulu, hareketli sahneler ----------
  const AW = alan.w, AH = alan.h;
  const yol = (p) => { ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  const grad = (x0, y0, x1, y1, renkler) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); renkler.forEach((r, i) => g.addColorStop(i / Math.max(1, renkler.length - 1), r)); return g; };
  // Işık halesi: lamba, güneş, ekran ışığı
  function isik(x, y, r, { c = '255,214,140', a = 0.5 } = {}) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
  }
  // Gölgeli çizim: golge(() => { ... }, {x, y, blur})
  function golge(cb, { x = 6, y = 10, blur = 14, c = 'rgba(0,0,0,.35)' } = {}) {
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = blur; ctx.shadowOffsetX = x; ctx.shadowOffsetY = y; try { cb(); } finally { ctx.restore(); }
  }
  // Nesnenin yere düşen gölgesi
  const tabanGolge = (x, y, rx, ry = rx * 0.22, a = 0.3) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
  // Degrade dolgulu şekil (hacim): dolgu(noktalar, ['#açık', '#koyu'], {aci, c, w, a})
  function dolgu(p, renkler, { aci = 0.8, c = 'rgba(0,0,0,.55)', w = 3, a = 1 } = {}) {
    if (!p?.length || a <= 0) return;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const [x, y] of p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, L = Math.max(x1 - x0, y1 - y0) / 2;
    ctx.save(); ctx.globalAlpha *= a; yol(p); ctx.closePath();
    ctx.fillStyle = grad(cx - Math.cos(aci) * L, cy - Math.sin(aci) * L, cx + Math.cos(aci) * L, cy + Math.sin(aci) * L, renkler); ctx.fill();
    if (w > 0) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore();
  }
  // Metal tel/çubuk: çelik degrade + parlak çizgi + gölge (ataş, tel, iğne, anahtar)
  function metal(p, { w = 12, pp = 1, renk = ['#f2f4f7', '#9aa3ad', '#e6eaee', '#6d7680'] } = {}) {
    if (!p?.length || pp <= 0) return;
    const n = Math.max(2, Math.ceil(p.length * cl(pp))), q = p.slice(0, n);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.translate(5, 7); yol(q); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = w; ctx.stroke(); ctx.translate(-5, -7);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const [x, y] of q) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    yol(q); ctx.strokeStyle = grad(x0, y0, x1 + 1, y1 + 1, renk); ctx.lineWidth = w; ctx.stroke();
    ctx.translate(-w * 0.15, -w * 0.15); yol(q); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = w * 0.28; ctx.stroke(); ctx.restore();
  }
  // Yol boyunca kayan parıltı (metal, cam, altın)
  function parilti(p, { w = 8, hiz = 0.45, boy = 4 } = {}) {
    if (!p?.length) return; const k = Math.floor(((T * hiz) % 1.3) * p.length);
    if (k >= p.length - 1) return; const q = p.slice(Math.max(0, k - boy), Math.min(p.length, k + boy));
    ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 12; yol(q); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
  }
  // Yuvarlak köşeli kart/levha
  function kart(x, y, w, hh, { fill = 'rgba(20,14,8,.85)', c = K.lamba, lw = 4, r = 18, a = 1 } = {}) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(x, y, w, hh, r);
    ctx.fillStyle = fill; ctx.fill(); if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.stroke(); } ctx.restore();
  }
  // Damga: çerçeveli eğik yazı, belirirken hafifçe büyükten oturur. a: 0→1 (genelde eo(pr(u, w('kelime'), w('kelime')+.4)))
  function damga(s, x, y, a, { c = '#c0302a', aci = -0.12, size = 54 } = {}) {
    if (a <= 0) return; const z = 1.6 - 0.6 * cl(a);
    ctx.save(); ctx.globalAlpha *= cl(a * 1.5); ctx.translate(x, y); ctx.rotate(aci); ctx.scale(z, z);
    ctx.font = `900 ${size}px ${font}`; const tw = ctx.measureText(String(s)).width;
    ctx.lineWidth = size * 0.12; ctx.strokeStyle = c; ctx.beginPath(); ctx.roundRect(-tw / 2 - size * 0.4, -size * 0.85, tw + size * 0.8, size * 1.2, 10); ctx.stroke();
    ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.fillText(String(s), 0, size * 0.2); ctx.restore();
  }
  // Bayrak (basitleştirilmiş): tr uk us de fr it no se jp ch nl es ru cn
  function bayrak(kod, x, y, s = 1, { dalga = true } = {}) {
    const w = 110, hh = 76; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (dalga) ctx.transform(1, Math.sin(T * 4) * 0.04, 0, 1, 0, 0);
    const r = (cx, cy, cw, ch, renk) => { ctx.fillStyle = renk; ctx.fillRect(cx, cy, cw, ch); };
    const yatay = (renkler) => renkler.forEach((rk, i) => r(0, (hh / renkler.length) * i, w, hh / renkler.length + 0.5, rk));
    const dikey = (renkler) => renkler.forEach((rk, i) => r((w / renkler.length) * i, 0, w / renkler.length + 0.5, hh, rk));
    const iskandinav = (zemin, dis, ic) => { r(0, 0, w, hh, zemin); r(30, 0, 20, hh, dis); r(0, 28, w, 20, dis); if (ic) { r(35, 0, 10, hh, ic); r(0, 33, w, 10, ic); } };
    if (kod === 'tr') { r(0, 0, w, hh, '#E30A17'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(42, 38, 20, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#E30A17'; ctx.beginPath(); ctx.arc(48, 38, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 3.6 : 9; ctx.lineTo(72 + Math.cos(a) * rr, 38 + Math.sin(a) * rr); } ctx.fill(); }
    else if (kod === 'uk') { r(0, 0, w, hh, '#012169'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, hh); ctx.moveTo(w, 0); ctx.lineTo(0, hh); ctx.stroke();
      ctx.strokeStyle = '#C8102E'; ctx.lineWidth = 5; ctx.stroke(); r(45, 0, 20, hh, '#fff'); r(0, 28, w, 20, '#fff'); r(49, 0, 12, hh, '#C8102E'); r(0, 32, w, 12, '#C8102E'); }
    else if (kod === 'us') { for (let i = 0; i < 13; i++) r(0, (hh / 13) * i, w, hh / 13 + 0.5, i % 2 ? '#fff' : '#B22234'); r(0, 0, 46, 41, '#3C3B6E'); ctx.fillStyle = '#fff'; for (let i = 0; i < 20; i++) ctx.fillRect(4 + (i % 5) * 9, 4 + Math.floor(i / 5) * 9, 3, 3); }
    else if (kod === 'de') yatay(['#000', '#DD0000', '#FFCE00']);
    else if (kod === 'fr') dikey(['#002395', '#fff', '#ED2939']);
    else if (kod === 'it') dikey(['#009246', '#fff', '#CE2B37']);
    else if (kod === 'nl') yatay(['#AE1C28', '#fff', '#21468B']);
    else if (kod === 'ru') yatay(['#fff', '#0039A6', '#D52B1E']);
    else if (kod === 'es') { yatay(['#AA151B', '#F1BF00', '#F1BF00', '#AA151B']); }
    else if (kod === 'no') iskandinav('#BA0C2F', '#fff', '#00205B');
    else if (kod === 'se') iskandinav('#006AA7', '#FECC00');
    else if (kod === 'ch') { r(0, 0, w, hh, '#D52B1E'); r(48, 18, 14, 40, '#fff'); r(35, 31, 40, 14, '#fff'); }
    else if (kod === 'jp') { r(0, 0, w, hh, '#fff'); ctx.fillStyle = '#BC002D'; ctx.beginPath(); ctx.arc(55, 38, 22, 0, Math.PI * 2); ctx.fill(); }
    else if (kod === 'cn') { r(0, 0, w, hh, '#DE2910'); ctx.fillStyle = '#FFDE00'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 5 : 12; ctx.lineTo(24 + Math.cos(a) * rr, 22 + Math.sin(a) * rr); } ctx.fill(); }
    else r(0, 0, w, hh, '#888');
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2; ctx.strokeRect(0, 0, w, hh); ctx.restore();
  }
  // Sayaç: o kelimede saymaya başlayan rakam. sayac(1899, x, y, 90, w('1899'), w('1899')+1, {onek, ek, c, ondalik})
  function sayac(son, x, y, boy, t0, t1, { onek = '', ek = '', c = K.ak, ondalik = 0, al = 'center', a = 1 } = {}) {
    const v = son * eo(pr(u_, t0, t1)); const yil = Number.isInteger(son) && son >= 1000 && son <= 2100; // yıllar noktasız: 1899
    const s = ondalik ? v.toFixed(ondalik).replace('.', ',') : yil ? String(Math.round(v)) : Math.round(v).toLocaleString('tr-TR');
    txt(`${onek}${s}${ek}`, x, y, boy, { c, a: a * cl(pr(u_, t0 - 0.2, t0 + 0.2) * 2 + (u_ > t0 ? 1 : 0)), al, w: 900 });
  }
  let u_ = 0; const _u = (v) => { u_ = v; };
  // Parçacıklar: kar, yagmur, toz, kivilcim, kabarcik, yaprak (bütün alana ya da kutuya)
  function parcacik(tur, { adet = 60, a = 1, x = 0, y = 0, w = AW, hh = AH, c } = {}) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    for (let i = 0; i < adet; i++) {
      const px = x + h(i) * w, hz = 0.3 + h(i * 3) * 0.7;
      if (tur === 'yagmur') { const py = y + ((h(i * 7) * hh + T * 900 * hz) % hh); ctx.strokeStyle = c || 'rgba(200,215,240,.55)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 5, py + 24); ctx.stroke(); }
      else if (tur === 'kabarcik') { const py = y + hh - ((h(i * 7) * hh + T * 70 * hz) % hh); ctx.strokeStyle = c || 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px + Math.sin(T * 2 + i) * 6, py, 3 + h(i * 5) * 7, 0, Math.PI * 2); ctx.stroke(); }
      else if (tur === 'kivilcim') { const py = y + hh - ((h(i * 7) * hh + T * 220 * hz) % hh); ctx.fillStyle = c || `rgba(255,${150 + Math.floor(h(i) * 80)},60,${0.9 - (hh - (py - y)) / hh * 0.8})`; ctx.fillRect(px + Math.sin(T * 3 + i) * 10, py, 3, 3); }
      else if (tur === 'yaprak') { const py = y + ((h(i * 7) * hh + T * 60 * hz) % hh); ctx.save(); ctx.translate(px + Math.sin(T + i) * 30, py); ctx.rotate(T * hz * 3 + i); ctx.fillStyle = c || ['#c0702a', '#d9a03a', '#8a4a22'][i % 3]; ctx.beginPath(); ctx.ellipse(0, 0, 9, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      else { const py = y + ((h(i * 7) * hh + T * (tur === 'kar' ? 70 : 12) * hz) % hh); ctx.fillStyle = c || (tur === 'kar' ? 'rgba(255,255,255,.85)' : 'rgba(255,240,210,.35)'); ctx.beginPath(); ctx.arc(px + Math.sin(T + i) * (tur === 'kar' ? 14 : 6), py, tur === 'kar' ? 2 + h(i * 9) * 3 : 1.5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  // Kamera: sahnenin ortasına doğru yavaş yaklaşma (çizimin başında çağır): kamera(1 + .06 * eo(pr(u, 0, 6)))
  function kamera(z = 1, cx = AW / 2, cy = AH / 2) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
  // Hazır zeminler (bütün alanı doldurur, ayrıntılı ve hafif hareketli): zemin('masa'|'kagit'|'belge'|'tugla'|'gece'|'gok'|'deniz'|'atolye'|'kar'|'sokak')
  function zemin(ad, { a = 1 } = {}) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const doldur = (renkler, yon = 'v') => { ctx.fillStyle = yon === 'v' ? grad(0, 0, 0, AH, renkler) : grad(0, 0, AW, 0, renkler); ctx.fillRect(0, 0, AW, AH); };
    if (ad === 'masa') {
      doldur(['#7a4e2c', '#4a2e18']);
      for (let i = 0; i < 26; i++) { ctx.strokeStyle = `rgba(30,15,5,${0.12 + h(i) * 0.15})`; ctx.lineWidth = 1 + h(i * 3) * 2; ctx.beginPath(); const y0 = i * 28 + h(i) * 10; ctx.moveTo(0, y0); for (let x = 0; x <= AW; x += 50) ctx.lineTo(x, y0 + Math.sin(x * 0.01 + i) * 6); ctx.stroke(); }
      for (let k = 1; k < 4; k++) { ctx.fillStyle = 'rgba(20,10,4,.35)'; ctx.fillRect(0, (AH / 4) * k, AW, 3); }
      isik(AW * 0.25, AH * 0.05, AW * 0.75, { a: 0.45 });
    } else if (ad === 'kagit' || ad === 'belge') {
      doldur(ad === 'belge' ? ['#ead9b2', '#d9c38f'] : ['#f6efdc', '#e8dcc0']);
      for (let i = 0; i < 400; i++) { ctx.fillStyle = `rgba(120,90,40,${0.04 + h(i) * 0.06})`; ctx.fillRect(h(i * 3) * AW, h(i * 7) * AH, 1 + h(i * 5) * 3, 1); }
      const vg = ctx.createRadialGradient(AW / 2, AH / 2, AH * 0.3, AW / 2, AH / 2, AW * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(90,60,20,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, AW, AH);
      if (ad === 'belge') { ctx.strokeStyle = 'rgba(90,60,25,.7)'; ctx.lineWidth = 3; ctx.strokeRect(24, 24, AW - 48, AH - 48); ctx.lineWidth = 1; ctx.strokeRect(34, 34, AW - 68, AH - 68); }
    } else if (ad === 'tugla') {
      doldur(['#8a4a30', '#5a2e1c']);
      for (let r = 0; r < AH / 34 + 1; r++) for (let c = -1; c < AW / 90 + 1; c++) { const x = c * 90 + (r % 2) * 45, y = r * 34; ctx.fillStyle = `rgba(${110 + h(r * 31 + c) * 40},${50 + h(c * 7 + r) * 20},${30},.55)`; ctx.fillRect(x + 3, y + 3, 84, 28); }
      isik(AW * 0.5, 0, AW * 0.7, { a: 0.25 });
    } else if (ad === 'gece') {
      doldur(['#0b1026', '#1d2346']);
      for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,255,230,${0.3 + 0.6 * Math.abs(Math.sin(T * 1.5 + i))})`; ctx.fillRect(h(i) * AW, h(i * 3) * AH * 0.7, 2, 2); }
      ctx.fillStyle = '#f2ebd0'; ctx.beginPath(); ctx.arc(AW * 0.82, AH * 0.18, 34, 0, Math.PI * 2); ctx.fill(); isik(AW * 0.82, AH * 0.18, 160, { c: '230,230,255', a: 0.25 });
    } else if (ad === 'gok') {
      doldur(['#6ab0e8', '#cfe8f7']);
      for (let i = 0; i < 4; i++) { const cx = ((i * 290 + T * 12) % (AW + 300)) - 150, cy = 90 + (i % 2) * 70; ctx.fillStyle = 'rgba(255,255,255,.9)'; for (const [dx, dy, r] of [[0, 0, 34], [36, -14, 40], [76, 0, 32], [40, 12, 30]]) { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill(); } }
    } else if (ad === 'deniz') {
      doldur(['#8fc7e8', '#2a6f9e']);
      ctx.fillStyle = '#1f5a85'; ctx.fillRect(0, AH * 0.45, AW, AH * 0.55);
      for (let k = 0; k < 9; k++) { ctx.strokeStyle = 'rgba(220,240,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); const y0 = AH * 0.5 + k * 36; for (let x = 0; x <= AW; x += 20) ctx.lineTo(x, y0 + Math.sin(x * 0.03 + T * 2 + k) * 6); ctx.stroke(); }
    } else if (ad === 'atolye') {
      doldur(['#5a4330', '#3a2a1c']);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = `rgba(0,0,0,${0.08 + h(i) * 0.1})`; ctx.fillRect(i * (AW / 12), 0, 4, AH * 0.72); }
      ctx.fillStyle = '#6b4a2f'; ctx.fillRect(40, AH * 0.22, AW - 80, 14); ctx.fillRect(40, AH * 0.45, AW - 80, 14);
      for (let i = 0; i < 14; i++) { const x = 60 + i * 66; ctx.fillStyle = ['#8a8f96', '#a0603a', '#c9a24a', '#5a6a7a'][i % 4]; ctx.fillRect(x, AH * 0.22 - 20 - h(i) * 30, 30 + h(i * 3) * 20, 20 + h(i) * 30); }
      ctx.fillStyle = '#4a3220'; ctx.fillRect(0, AH * 0.72, AW, AH * 0.28); isik(AW * 0.5, AH * 0.08, AW * 0.6, { a: 0.35 });
    } else if (ad === 'kar') {
      doldur(['#5d6e8a', '#c9d4e3']); ctx.fillStyle = '#eef3f8'; ctx.fillRect(0, AH * 0.75, AW, AH * 0.25); parcacik('kar', { adet: 70 });
    } else if (ad === 'sokak') {
      doldur(['#1b1a2e', '#40304a']);
      for (let i = 0; i < 9; i++) { const bw = 120, bx = i * 115 - 20, bh = 220 + h(i) * 200; ctx.fillStyle = i % 2 ? '#15141f' : '#1c1a28'; ctx.fillRect(bx, AH * 0.8 - bh, bw, bh);
        for (let p = 0; p < 14; p++) if (h(i * 31 + p) > 0.5) { ctx.fillStyle = 'rgba(255,210,130,.75)'; ctx.fillRect(bx + 14 + (p % 3) * 34, AH * 0.8 - bh + 20 + Math.floor(p / 3) * 40, 18, 22); } }
      ctx.fillStyle = '#0e0d16'; ctx.fillRect(0, AH * 0.8, AW, AH * 0.2);
    } else doldur(['#f3ead7', '#e6dbc4']);
    ctx.restore();
  }
  return { K, ctx, T, W: alan.w, H: alan.h, MX: alan.w / 2, MY: alan.h / 2, h, cl, eo, pr, ink, ell, ln, kutu, txt, etk, ok, cizgiEtiket,
    isik, golge, tabanGolge, dolgu, metal, parilti, kart, damga, bayrak, sayac, parcacik, kamera, zemin, grad, _u };
}

// Sahne çizim kodunu fonksiyona çevirir: (kit, u) => void. u: sahnenin başından beri geçen saniye.
// w('kelime'): o kelimenin söylendiği an (sahne saniyesi, u ile aynı saat); çizim sözle eşzamanlı olsun diye
// (kullanıcı kararı 2026-11-27). sozler: [{ text, u }]; bulunamayan kelime 0 döner (çizim hemen başlar).
const sadeK = (x) => String(x).toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu, '');
export function kelimeSaati(sozler = [], ek = 0) {
  return (kelime) => { const k = sadeK(kelime); const x = sozler.find((s) => sadeK(s.text).startsWith(k)); return x ? x.u + ek : 0; };
}
export function derle(kod, w = () => 0) {
  // eslint-disable-next-line no-new-func
  const f = new Function(...KIT_ADLARI, 'w', `"use strict";\n${kod}`);
  return (k, u) => { k._u?.(u); return f(...KIT_ADLARI.map((ad) => (ad === 'u' ? u : k[ad])), w); };
}

// Doğrulayıcı için sahte çizim bağlamı: her metodu kabul eder, hiçbir şey çizmez.
export function sahteCtx() {
  const gradient = { addColorStop() {} };
  const target = {
    measureText: (s) => ({ width: String(s).length * 20 }),
    createRadialGradient: () => gradient, createLinearGradient: () => gradient,
    getImageData: () => ({ data: [] }),
  };
  return new Proxy(target, {
    get: (t, p) => (p in t ? t[p] : () => {}),
    set: (t, p, v) => { t[p] = v; return true; },
  });
}

// Çizim kodunu birkaç anda çalıştırıp hatayı döner (yoksa null).
export function cizimHatasi(kod, sure = 6, secenek = {}) {
  if (typeof kod !== 'string' || !kod.trim()) return 'cizim boş';
  if (kod.length > 12000) return 'cizim 12000 karakteri geçmemeli';
  if (/\b(fetch|XMLHttpRequest|import|require|document|window|globalThis|eval|Function|setTimeout|setInterval|while)\b/.test(kod)) {
    return 'cizim içinde fetch/import/document/window/eval/while gibi ifadeler kullanılamaz';
  }
  if (/Math\.random|Date\.now|new Date/.test(kod)) return 'Math.random/Date kullanma; rastgelelik için h(n) kullan (kareler aynı kalmalı)';
  let f;
  try { f = derle(kod); } catch (e) { return `sözdizimi hatası: ${e.message}`; }
  try {
    for (const u of [0, 0.4, 1.2, sure / 2, sure]) f(kit(sahteCtx(), 3 + u, secenek), u);
  } catch (e) {
    return `çalışma hatası: ${e.message}`;
  }
  return null;
}


// Detay standardı (Lamba Altında, kullanıcı kararı 2026-12-02): basit mürekkep karalamasını reddeder.
// Sahne bütün alanı doldurur (zemin() ya da kendi arka planı), dolu/ışıklı nesneler, sözle eşzamanlı belirme ve sürekli hareket.
export function detayHatalari(kod, metin = '') {
  if (typeof kod !== 'string') return [];
  const e = [], kelime = String(metin).trim().split(/\s+/).filter(Boolean).length;
  const say = (re) => (kod.match(re) ?? []).length;
  if (kod.length < 900) e.push(`çizim çok basit (${kod.length} karakter): detaylı sahne en az 900 karakter (arka plan + en az 4 dolu nesne + ışık/gölge + hareket)`);
  if (!/\bzemin\(|fillRect\(\s*0\s*,\s*0\s*,\s*W/.test(kod)) e.push('arka plan yok: zemin("masa"|"kagit"|"belge"|"tugla"|"gece"|"gok"|"deniz"|"atolye"|"kar"|"sokak") ya da bütün alanı dolduran kendi arka planını çiz');
  const dolu = say(/\bfill\s*:|\bdolgu\(|\bmetal\(|\bfill\(\)|\bfillRect\(|\bkart\(|\bbayrak\(/g);
  if (dolu < 4) e.push(`nesneler boş çizgi: en az 4 dolu/hacimli nesne (dolgu, metal, fill, kart, bayrak); şu an ${dolu}`);
  if (!/\bisik\(|\bgolge\(|\btabanGolge\(|shadowBlur/.test(kod)) e.push('ışık/gölge yok: isik(), golge() ya da tabanGolge() kullan');
  if (!/\bT\b|parcacik\(|parilti\(/.test(kod)) e.push('sürekli hareket yok: T ile salınım, parilti() ya da parcacik() ekle');
  if (kelime >= 8 && say(/\bw\(/g) < 2) e.push('sözle eşzamanlama zayıf: her somut ad/fiil için w("kelime") (en az 2)');
  return e;
}
