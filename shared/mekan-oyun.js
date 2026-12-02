// Oyun hikâyeleri için mekânlar (ölçüden bağımsız: dikey ve yatay tuvalde çalışır).
// garaj, ofis, oyun-salonu, fuar, grafik, siralama + internet-kafe, oyun-odasi (90'lar odası), piksel-dunya (oyunun içi), neon-sehir, kale (strateji), espor-arena, oyun-magazasi, sokak-gece
import { h } from './dizi.js';

export const OYUN_MEKANLAR = ['garaj', 'ofis', 'oyun-salonu', 'fuar', 'grafik', 'siralama', 'internet-kafe', 'oyun-odasi', 'piksel-dunya', 'neon-sehir', 'kale', 'espor-arena', 'oyun-magazasi', 'sokak-gece'];

const NEON = ['#FF3EA5', '#3EE0FF', '#FFE03E', '#7CFF5A', '#A86BFF'];

function dikdortgen(ctx, x, y, w, hh, renk) { ctx.fillStyle = renk; ctx.fillRect(x, y, w, hh); }

function zemin(ctx, W, H, renk, y, cizgi = 'rgba(0,0,0,.18)') {
  ctx.fillStyle = renk; ctx.fillRect(0, H * y, W, H * (1 - y));
  ctx.strokeStyle = cizgi; ctx.lineWidth = 3;
  for (let k = 1; k < 8; k++) { const yy = H * y + (H * (1 - y)) * (k / 8) ** 1.6; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
}

// Masa ve üstünde ışıldayan monitör; ekranda kayan kod satırları ya da piksel oyun
function masa(ctx, x, y, w, t, seed, { crt = false, ekran = 'kod' } = {}) {
  const mh = w * 0.42;
  dikdortgen(ctx, x, y - w * 0.04, w, w * 0.05, '#5A3E2A');
  dikdortgen(ctx, x + w * 0.06, y, w * 0.05, w * 0.32, '#3E2A1C');
  dikdortgen(ctx, x + w * 0.89, y, w * 0.05, w * 0.32, '#3E2A1C');
  const mx = x + w * 0.22;
  const mw = w * 0.56;
  const my = y - w * 0.04 - mh;
  // Ekran ışığı
  const g = ctx.createRadialGradient(mx + mw / 2, my + mh / 2, 10, mx + mw / 2, my + mh / 2, w * 1.1);
  g.addColorStop(0, 'rgba(120,200,255,.28)'); g.addColorStop(1, 'rgba(120,200,255,0)');
  ctx.fillStyle = g; ctx.fillRect(mx - w, my - w, mw + 2 * w, mh + 2 * w);
  ctx.fillStyle = crt ? '#C8C0A8' : '#1A1A22';
  ctx.beginPath(); ctx.roundRect(mx - 10, my - 10, mw + 20, mh + 20, crt ? 18 : 8); ctx.fill();
  if (crt) dikdortgen(ctx, mx + mw * 0.1, my + mh + 10, mw * 0.8, w * 0.04, '#B0A890');
  else dikdortgen(ctx, mx + mw * 0.45, my + mh + 10, mw * 0.1, w * 0.04, '#2A2A32');
  dikdortgen(ctx, mx, my, mw, mh, crt ? '#0E2A14' : '#0C1428');
  ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
  if (ekran === 'kod') {
    for (let k = 0; k < 9; k++) {
      const yy = my + ((k * mh) / 8 + t * 22 + seed * 7) % (mh + 10);
      ctx.fillStyle = crt ? '#5AFF7A' : NEON[(k + seed) % NEON.length];
      ctx.globalAlpha = 0.75;
      ctx.fillRect(mx + 8 + h(k + seed) * 20, yy, mw * (0.25 + h(k * 3 + seed) * 0.55), mh * 0.05);
    }
  } else {
    // Piksel oyun: zıplayan kare karakter ve platformlar
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#2A6A2A'; ctx.fillRect(mx, my + mh * 0.8, mw, mh * 0.2);
    for (let k = 0; k < 3; k++) { ctx.fillStyle = '#8A5A2A'; ctx.fillRect(mx + ((k * mw) / 3 + mw - ((t * 60) % mw)) % mw, my + mh * 0.5, mw * 0.18, mh * 0.08); }
    const zip = Math.abs(Math.sin(t * 3 + seed)) * mh * 0.3;
    ctx.fillStyle = '#FF4A3A'; ctx.fillRect(mx + mw * 0.3, my + mh * 0.68 - zip, mw * 0.08, mh * 0.12);
  }
  ctx.restore();
  // Klavye
  dikdortgen(ctx, x + w * 0.3, y - w * 0.07, w * 0.4, w * 0.03, crt ? '#B8B098' : '#2A2A34');
}

function arcade(ctx, x, y, w, t, seed) {
  const hh = w * 2.1;
  const renk = NEON[seed % NEON.length];
  ctx.fillStyle = '#16121E';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hh * 0.62); ctx.lineTo(x + w * 0.12, y - hh * 0.72); ctx.lineTo(x + w * 0.12, y - hh);
  ctx.lineTo(x + w * 0.88, y - hh); ctx.lineTo(x + w * 0.88, y - hh * 0.72); ctx.lineTo(x + w, y - hh * 0.62); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = renk; ctx.lineWidth = 4; ctx.stroke();
  // Üst ışıklı tabela
  ctx.fillStyle = renk; ctx.globalAlpha = 0.8 + Math.sin(t * 5 + seed) * 0.2; ctx.fillRect(x + w * 0.16, y - hh * 0.97, w * 0.68, hh * 0.08); ctx.globalAlpha = 1;
  // Ekran
  const ex = x + w * 0.18;
  const ey = y - hh * 0.85;
  const ew = w * 0.64;
  const eh = hh * 0.2;
  ctx.fillStyle = '#081018'; ctx.fillRect(ex, ey, ew, eh);
  for (let k = 0; k < 6; k++) {
    ctx.fillStyle = NEON[(k + seed) % NEON.length];
    const px = ex + ((h(k + seed) * ew + t * (40 + k * 10)) % ew);
    ctx.fillRect(px, ey + h(k * 2 + seed) * eh * 0.8, ew * 0.07, ew * 0.07);
  }
  // Kumanda paneli
  ctx.fillStyle = '#2A2238'; ctx.fillRect(x + w * 0.05, y - hh * 0.6, w * 0.9, hh * 0.08);
  ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.arc(x + w * 0.3, y - hh * 0.57, w * 0.05, 0, Math.PI * 2); ctx.fill();
  for (let k = 0; k < 3; k++) { ctx.fillStyle = NEON[(k + 2) % NEON.length]; ctx.beginPath(); ctx.arc(x + w * (0.55 + k * 0.12), y - hh * 0.56, w * 0.035, 0, Math.PI * 2); ctx.fill(); }
}

function kalabalik(ctx, W, y, t, hey, renkTon = 0.7) {
  for (let sira = 0; sira < 3; sira++) {
    const r = 26 - sira * 4;
    for (let k = 0; k < W / (r * 2.2); k++) {
      const x = k * r * 2.2 + (sira % 2) * r + h(k + sira * 50) * 8;
      const zip = Math.max(0, Math.sin(t * (5 + h(k) * 3) + k)) * 10 * hey;
      const yy = y - sira * r * 1.6 - zip;
      const c = Math.floor(30 + h(k * 7 + sira) * 40 * renkTon);
      ctx.fillStyle = `rgb(${c},${c},${c + 12})`;
      ctx.beginPath(); ctx.arc(x, yy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - r * 1.1, yy + r * 0.8, r * 2.2, r * 2.4);
      if (hey > 0.6 && h(k + sira) > 0.7) { ctx.fillRect(x + r * 0.6, yy - r * 2.4 - zip, r * 0.4, r * 2); }
      if (h(k * 3 + sira) > 0.92) { ctx.fillStyle = `rgba(255,255,255,${0.5 + Math.sin(t * 8 + k) * 0.5})`; ctx.fillRect(x - 6, yy - r * 1.6, 12, 18); }
    }
  }
}

// o: { W, H, t, kamera (0-1), kalabalik (heyecan 0-1), veri: [sayılar] (grafik için) }
export function oyunMekan(ctx, ad, o = {}) {
  const { W = 1920, H = 1080, t = 0, kamera = 0, kalabalik: hey = 0.5 } = o;
  const dikey = H > W;
  const zy = dikey ? 0.7 : 0.72; // zemin çizgisi
  const yer = H * zy;
  ctx.save();
  const z = 1 + Math.min(1, kamera) * 0.05;
  ctx.translate(W / 2, H * 0.55); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.55);
  const mw = dikey ? W * 0.5 : W * 0.24; // masa genişliği

  if (ad === 'garaj') {
    // Oluklu garaj kapısı, tek ampul, karton kutular
    dikdortgen(ctx, 0, 0, W, H, '#2A2622');
    ctx.fillStyle = '#3A342C'; ctx.fillRect(W * 0.08, H * 0.12, W * 0.84, yer - H * 0.12);
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 5;
    for (let y = H * 0.12; y < yer; y += H * 0.035) { ctx.beginPath(); ctx.moveTo(W * 0.08, y); ctx.lineTo(W * 0.92, y); ctx.stroke(); }
    const sall = Math.sin(t * 1.5) * 0.04;
    const ax = W * 0.5 + Math.sin(sall) * H * 0.1;
    ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W * 0.5, 0); ctx.lineTo(ax, H * 0.1); ctx.stroke();
    const g = ctx.createRadialGradient(ax, H * 0.11, 5, ax, H * 0.4, H * 0.7);
    g.addColorStop(0, 'rgba(255,220,150,.45)'); g.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FFE8A8'; ctx.beginPath(); ctx.arc(ax, H * 0.11, H * 0.012, 0, Math.PI * 2); ctx.fill();
    zemin(ctx, W, H, '#4A443C', zy);
    for (let k = 0; k < 3; k++) {
      const bx = W * (dikey ? 0.72 : 0.82) + k * W * 0.02;
      const bs = H * (0.07 - k * 0.012);
      const by = yer - k * H * 0.06;
      ctx.fillStyle = '#A8824E'; ctx.fillRect(bx, by - bs, bs * 1.4, bs);
      ctx.strokeStyle = '#6A5030'; ctx.lineWidth = 3; ctx.strokeRect(bx, by - bs, bs * 1.4, bs);
    }
    masa(ctx, dikey ? W * 0.06 : W * 0.06, yer, mw, t, 1, { crt: true, ekran: 'oyun' });
  } else if (ad === 'ofis') {
    // Gece pencereli oyun stüdyosu; sıra sıra masalar, panoda yapışkan notlar
    dikdortgen(ctx, 0, 0, W, H, '#1C2230');
    const pw = dikey ? W * 0.84 : W * 0.5;
    const px = dikey ? W * 0.08 : W * 0.06;
    ctx.fillStyle = '#0A1020'; ctx.fillRect(px, H * 0.08, pw, H * 0.3);
    for (let k = 0; k < 26; k++) {
      const bx = px + h(k) * pw;
      const bh = H * (0.06 + h(k * 2) * 0.16);
      ctx.fillStyle = '#141C30'; ctx.fillRect(bx, H * 0.38 - bh, pw * 0.06, bh);
      for (let p = 0; p < 4; p++) if (h(k * 9 + p) > 0.5) { ctx.fillStyle = 'rgba(255,220,140,.7)'; ctx.fillRect(bx + 6 + p * 6, H * 0.38 - bh + 10 + p * 14, 4, 6); }
    }
    ctx.strokeStyle = '#3A4458'; ctx.lineWidth = 8; ctx.strokeRect(px, H * 0.08, pw, H * 0.3);
    ctx.beginPath(); ctx.moveTo(px + pw / 2, H * 0.08); ctx.lineTo(px + pw / 2, H * 0.38); ctx.stroke();
    if (!dikey) {
      ctx.fillStyle = '#E8E8E0'; ctx.fillRect(W * 0.62, H * 0.1, W * 0.3, H * 0.26);
      for (let k = 0; k < 9; k++) { ctx.fillStyle = NEON[k % NEON.length]; ctx.save(); ctx.translate(W * (0.64 + (k % 3) * 0.09), H * (0.13 + Math.floor(k / 3) * 0.075)); ctx.rotate((h(k) - 0.5) * 0.2); ctx.fillRect(0, 0, W * 0.06, H * 0.055); ctx.restore(); }
    }
    zemin(ctx, W, H, '#2A3040', zy);
    const n = dikey ? 2 : 3;
    for (let k = 0; k < n; k++) masa(ctx, W * (dikey ? 0.02 + k * 0.48 : 0.04 + k * 0.33), yer - H * 0.03, mw * (dikey ? 0.95 : 1), t, k + 2, { ekran: k % 2 ? 'oyun' : 'kod' });
  } else if (ad === 'oyun-salonu') {
    // Atari salonu: mor karanlık, neon şerit, sıra sıra oyun makineleri
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#120A22'); g.addColorStop(1, '#2A1440');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 2; k++) { ctx.strokeStyle = NEON[k]; ctx.globalAlpha = 0.7 + Math.sin(t * 4 + k) * 0.3; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, H * (0.08 + k * 0.03)); ctx.lineTo(W, H * (0.08 + k * 0.03)); ctx.stroke(); }
    ctx.globalAlpha = 1;
    // Dama zemin
    ctx.fillStyle = '#1A1020'; ctx.fillRect(0, yer, W, H - yer);
    const kare = W / 12;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 13; c++) if ((r + c) % 2) { ctx.fillStyle = '#3A2450'; ctx.fillRect(c * kare, yer + r * kare * 0.5, kare, kare * 0.5); }
    const aw = dikey ? W * 0.22 : W * 0.1;
    const n = Math.floor(W / (aw * 1.25));
    for (let k = 0; k < n; k++) arcade(ctx, k * aw * 1.25 + aw * 0.15, yer, aw, t, k);
  } else if (ad === 'fuar') {
    // Oyun fuarı: dev ekranlı sahne, dönen spot ışıkları, kalabalık
    dikdortgen(ctx, 0, 0, W, H, '#07070E');
    const sw = dikey ? W * 0.86 : W * 0.6;
    const sx = (W - sw) / 2;
    const sh = H * (dikey ? 0.2 : 0.36);
    const sy = H * 0.1;
    const g = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    g.addColorStop(0, '#1A3AFF'); g.addColorStop(0.5 + Math.sin(t) * 0.3, '#A83AFF'); g.addColorStop(1, '#FF3A8A');
    ctx.fillStyle = g; ctx.fillRect(sx, sy, sw, sh);
    ctx.strokeStyle = '#2A2A3A'; ctx.lineWidth = 14; ctx.strokeRect(sx, sy, sw, sh);
    for (let k = 0; k < 14; k++) { ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.15 * Math.sin(t * 3 + k)})`; ctx.fillRect(sx + h(k) * sw * 0.9, sy + h(k * 4) * sh * 0.8, sw * 0.05, sw * 0.05); }
    for (const [fx, f] of [[0.15, 1], [0.85, -1]]) {
      const a = Math.sin(t * 1.2 * f) * 0.35 - 0.1 * f;
      ctx.save(); ctx.translate(W * fx, 0); ctx.rotate(a);
      const sg = ctx.createLinearGradient(0, 0, 0, H * 0.8);
      sg.addColorStop(0, 'rgba(255,255,230,.45)'); sg.addColorStop(1, 'rgba(255,255,230,0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(W * 0.14, H * 0.8); ctx.lineTo(-W * 0.14, H * 0.8); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // Sahne zemini ve önde kalabalık (karakterler sahnede durur)
    ctx.fillStyle = '#1E1E2A'; ctx.fillRect(0, yer, W, H - yer);
    ctx.fillStyle = '#3A3A5A'; ctx.fillRect(0, yer, W, 8);
    kalabalik(ctx, W, H * (dikey ? 0.62 : 0.66), t, hey);
  } else if (ad === 'siralama') {
    // Sıralama sahnesi: dönen ışık huzmeleri, uçuşan piksel konfetiler, alt kısımda kürsü
    const g = ctx.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, Math.max(W, H) * 0.8);
    g.addColorStop(0, '#2A1A4A'); g.addColorStop(1, '#06040E');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H * 0.45); ctx.rotate(t * 0.15);
    for (let k = 0; k < 12; k++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.fillStyle = k % 2 ? 'rgba(168,107,255,.07)' : 'rgba(62,224,255,.06)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-W * 0.12, -Math.max(W, H)); ctx.lineTo(W * 0.12, -Math.max(W, H)); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    for (let k = 0; k < 40; k++) {
      const x = (h(k) * W + Math.sin(t + k) * 20) % W;
      const y = (h(k * 3) * H + t * (40 + h(k * 5) * 60)) % H;
      ctx.fillStyle = NEON[k % NEON.length]; ctx.globalAlpha = 0.5; ctx.fillRect(x, y, 10, 10);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#120C22'; ctx.fillRect(0, yer, W, H - yer);
    ctx.fillStyle = '#3A2A6A'; ctx.fillRect(0, yer, W, 6);
  } else if (ad === 'grafik') {
    // Satış grafiği: ızgara üzerinde yükselen çubuklar ve ok
    dikdortgen(ctx, 0, 0, W, H, '#0A1424');
    ctx.strokeStyle = 'rgba(80,140,220,.18)'; ctx.lineWidth = 2;
    for (let x = 0; x < W; x += W / 16) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += W / 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const veri = o.veri?.length ? o.veri : [1, 1.6, 2.4, 4, 7];
    const max = Math.max(...veri);
    const gx = W * 0.1;
    const gw = W * 0.8;
    const taban = yer - H * 0.02;
    const tepe = H * (dikey ? 0.48 : 0.36);
    const bw = (gw / veri.length) * 0.62;
    const pts = [];
    veri.forEach((v, k) => {
      const ilerle = Math.max(0, Math.min(1, (t * 0.9 - k * 0.25) % 100));
      const bh = (taban - tepe) * (v / max) * (1 - (1 - ilerle) ** 3);
      const x = gx + (k + 0.19) * (gw / veri.length);
      ctx.fillStyle = k === veri.length - 1 ? '#FFC23A' : '#3A8AFF';
      ctx.fillRect(x, taban - bh, bw, bh);
      pts.push([x + bw / 2, taban - bh - 20]);
    });
    ctx.strokeStyle = '#7CFF5A'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
    pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    const [ux, uy] = pts.at(-1);
    ctx.fillStyle = '#7CFF5A'; ctx.beginPath(); ctx.moveTo(ux + 30, uy - 30); ctx.lineTo(ux - 8, uy - 26); ctx.lineTo(ux + 26, uy + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16233A'; ctx.fillRect(0, yer, W, H - yer);
  } else if (ad === 'internet-kafe') {
    // 2000'ler internet kafesi: loş mavi-yeşil ışık, uzun masalarda tüplü monitörler, oyuncu sırtları, neon tabela, duvar saati
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1A22'); g.addColorStop(1, '#16262C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1C2E36'; ctx.fillRect(0, H * 0.1, W, H * 0.04);
    ctx.font = `900 ${Math.round(H * 0.05)}px Arial`; ctx.textAlign = 'center';
    ctx.fillStyle = `rgba(62,224,255,${0.75 + Math.sin(t * 6) * 0.2})`; ctx.shadowColor = '#3EE0FF'; ctx.shadowBlur = 25; ctx.fillText('İNTERNET KAFE', W * (dikey ? 0.5 : 0.3), H * 0.08); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#C8C8C0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.12, H * 0.05, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W * 0.85, H * 0.12); ctx.lineTo(W * 0.85 + Math.cos(t * 0.5) * H * 0.03, H * 0.12 + Math.sin(t * 0.5) * H * 0.03); ctx.stroke();
    zemin(ctx, W, H, '#22343A', zy);
    for (let sira = 0; sira < 2; sira++) {
      const yy = H * (0.42 + sira * 0.2), s = 0.7 + sira * 0.3, n = dikey ? 3 : 6, ar = W / n;
      ctx.fillStyle = '#4A3A2A'; ctx.fillRect(0, yy, W, H * 0.02 * s);
      for (let k = 0; k < n; k++) {
        const x = k * ar + ar * 0.15, mw2 = ar * 0.6, mh2 = mw2 * 0.75;
        ctx.fillStyle = '#C8C0A8'; ctx.beginPath(); ctx.roundRect(x, yy - mh2 - 6, mw2, mh2, 10); ctx.fill();
        ctx.fillStyle = '#0C1A10'; ctx.fillRect(x + mw2 * 0.08, yy - mh2, mw2 * 0.84, mh2 * 0.78);
        // ekranda jenerik nişangâh + mini harita
        const cx = x + mw2 * 0.5 + Math.sin(t * 2 + k) * mw2 * 0.12, cy = yy - mh2 * 0.6;
        ctx.strokeStyle = '#7CFF5A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + 10); ctx.stroke();
        ctx.fillStyle = 'rgba(124,255,90,.35)'; ctx.fillRect(x + mw2 * 0.1, yy - mh2 * 0.98, mw2 * 0.18, mh2 * 0.18);
        const gl = ctx.createRadialGradient(x + mw2 / 2, yy - mh2 / 2, 5, x + mw2 / 2, yy - mh2 / 2, ar * 0.7); gl.addColorStop(0, 'rgba(120,255,160,.12)'); gl.addColorStop(1, 'rgba(120,255,160,0)'); ctx.fillStyle = gl; ctx.fillRect(x - ar, yy - ar, ar * 3, ar * 2);
        if (sira === 1 && h(k + 3) > 0.35) { ctx.fillStyle = '#0A1014'; ctx.beginPath(); ctx.arc(x + mw2 * 0.5, yy + H * 0.06, H * 0.035, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x + mw2 * 0.3, yy + H * 0.085, mw2 * 0.4, H * 0.1); }
      }
    }
  } else if (ad === 'oyun-odasi') {
    // 90'lar çocuk odası: desenli duvar kâğıdı, gece penceresi, posterler, dolap üstünde tüplü TV, halıda konsol ve kol, minder
    dikdortgen(ctx, 0, 0, W, H, '#3A4A6A');
    for (let y = 0; y < yer; y += H * 0.06) for (let x = (y / (H * 0.06)) % 2 ? W * 0.03 : 0; x < W; x += W * 0.06) { ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.arc(x, y, H * 0.008, 0, Math.PI * 2); ctx.fill(); }
    const px = W * (dikey ? 0.55 : 0.68), pw = W * (dikey ? 0.35 : 0.2);
    ctx.fillStyle = '#0A1430'; ctx.fillRect(px, H * 0.1, pw, H * 0.26);
    for (let k = 0; k < 12; k++) { ctx.fillStyle = `rgba(255,255,220,${0.4 + 0.5 * Math.abs(Math.sin(t + k))})`; ctx.fillRect(px + h(k) * pw, H * 0.1 + h(k * 3) * H * 0.2, 3, 3); }
    ctx.fillStyle = '#F2EBD0'; ctx.beginPath(); ctx.arc(px + pw * 0.75, H * 0.16, H * 0.03, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#E8E0D0'; ctx.lineWidth = 10; ctx.strokeRect(px, H * 0.1, pw, H * 0.26); ctx.beginPath(); ctx.moveTo(px + pw / 2, H * 0.1); ctx.lineTo(px + pw / 2, H * 0.36); ctx.stroke();
    if (!dikey) [[0.06, '#E8492E'], [0.2, '#2E9CE8'], [0.5, '#F2C12E']].forEach(([x, r], k) => { ctx.save(); ctx.translate(W * x, H * 0.12); ctx.rotate((h(k) - 0.5) * 0.12); ctx.fillStyle = r; ctx.fillRect(0, 0, W * 0.1, H * 0.2); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(W * 0.01, H * 0.13, W * 0.08, H * 0.05); ctx.fillStyle = '#fff'; ctx.fillRect(W * 0.02, H * 0.02, W * 0.06, H * 0.09); ctx.restore(); });
    zemin(ctx, W, H, '#6A4A3A', zy, 'rgba(0,0,0,.12)');
    ctx.fillStyle = '#B04A4A'; ctx.beginPath(); ctx.ellipse(W * 0.5, yer + (H - yer) * 0.5, W * 0.35, (H - yer) * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    const tx = W * (dikey ? 0.2 : 0.38), tw = W * (dikey ? 0.6 : 0.24);
    ctx.fillStyle = '#5A3A22'; ctx.fillRect(tx - tw * 0.1, yer - H * 0.14, tw * 1.2, H * 0.14);
    ctx.fillStyle = '#2A2A2E'; ctx.beginPath(); ctx.roundRect(tx, yer - H * 0.14 - tw * 0.72, tw, tw * 0.72, 18); ctx.fill();
    const ex = tx + tw * 0.08, ey = yer - H * 0.14 - tw * 0.66, ew = tw * 0.72, eh = tw * 0.56;
    ctx.fillStyle = '#5AB0FF'; ctx.fillRect(ex, ey, ew, eh); ctx.fillStyle = '#3A9A3A'; ctx.fillRect(ex, ey + eh * 0.75, ew, eh * 0.25);
    for (let k = 0; k < 3; k++) { ctx.fillStyle = '#A0602A'; ctx.fillRect(ex + ((k * ew) / 3 + ew - ((t * 50) % ew)) % ew, ey + eh * 0.45, ew * 0.15, eh * 0.07); }
    ctx.fillStyle = '#FF4A3A'; ctx.fillRect(ex + ew * 0.3, ey + eh * 0.62 - Math.abs(Math.sin(t * 3)) * eh * 0.25, ew * 0.07, eh * 0.13);
    ctx.fillStyle = 'rgba(0,0,0,.15)'; for (let y = ey; y < ey + eh; y += 4) ctx.fillRect(ex, y, ew, 2);
    ctx.fillStyle = '#9A9AA0'; ctx.fillRect(tx + tw * 0.2, yer - H * 0.06, tw * 0.6, H * 0.04);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx + tw * 0.5, yer - H * 0.03); ctx.quadraticCurveTo(tx + tw * 0.6, yer + H * 0.12, tx + tw * 0.85, yer + H * 0.16); ctx.stroke();
    ctx.fillStyle = '#3A3A44'; ctx.beginPath(); ctx.roundRect(tx + tw * 0.8, yer + H * 0.14, tw * 0.16, H * 0.05, 12); ctx.fill();
    ctx.fillStyle = '#E8A03A'; ctx.beginPath(); ctx.ellipse(W * 0.12, yer + H * 0.06, W * 0.08, H * 0.07, 0, 0, Math.PI * 2); ctx.fill();
  } else if (ad === 'piksel-dunya') {
    // Oyunun içi: 8-bit gökyüzü, paralaks dağlar, bulutlar, blok zemin, dönen altınlar, sandıklar
    const b = Math.round(W / 64), kay = t * b * 4;
    const g = ctx.createLinearGradient(0, 0, 0, yer); g.addColorStop(0, '#3A6AE8'); g.addColorStop(1, '#8AC8FF'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 6; k++) { const cx = ((k * W * 0.22 - kay * 0.2) % (W * 1.3) + W * 1.3) % (W * 1.3) - W * 0.15, cy = H * (0.1 + (k % 3) * 0.07);
      ctx.fillStyle = '#fff'; ctx.fillRect(cx, cy, b * 8, b * 2); ctx.fillRect(cx + b * 2, cy - b, b * 4, b); }
    for (let x = 0; x < W; x += b) { const w = x + kay * 0.4, hh = Math.round((Math.abs(Math.sin(w * 0.004)) * 0.16 + 0.06) * H / b) * b; ctx.fillStyle = '#4A8A5A'; ctx.fillRect(x, yer - hh, b, hh); }
    for (let x = 0; x < W; x += b) { const w = x + kay * 0.7, hh = Math.round((Math.abs(Math.sin(w * 0.009 + 1)) * 0.07 + 0.02) * H / b) * b; ctx.fillStyle = '#2E6A3A'; ctx.fillRect(x, yer - hh, b, hh); }
    for (let x = -b; x < W + b; x += b) { const sx = x - (kay % b); ctx.fillStyle = '#5AC84A'; ctx.fillRect(sx, yer, b, b); ctx.fillStyle = (Math.floor((x + kay) / b)) % 2 ? '#A0602A' : '#8A5022'; ctx.fillRect(sx, yer + b, b, H - yer); }
    for (let k = 0; k < 6; k++) { const ax = ((k * W * 0.18 - kay) % (W * 1.1) + W * 1.1) % (W * 1.1), ay = yer - b * (3 + (k % 2) * 3), gw = Math.abs(Math.cos(t * 5 + k)) * b * 0.5 + b * 0.15;
      ctx.fillStyle = '#FFD23E'; ctx.fillRect(ax - gw, ay, gw * 2, b * 1.2); }
    for (let k = 0; k < 3; k++) { const cx = ((k * W * 0.4 + W * 0.25 - kay) % (W * 1.2) + W * 1.2) % (W * 1.2); ctx.fillStyle = '#B07A3A'; ctx.fillRect(cx, yer - b * 2, b * 2, b * 2); ctx.strokeStyle = '#6A4020'; ctx.lineWidth = b * 0.2; ctx.strokeRect(cx, yer - b * 2, b * 2, b * 2); }
  } else if (ad === 'neon-sehir') {
    // Retro neon şehir: çizgili gün batımı, siluet gökdelenler (neon pencereler), akan perspektif ızgara
    const g = ctx.createLinearGradient(0, 0, 0, yer); g.addColorStop(0, '#0B0221'); g.addColorStop(0.6, '#3A0B55'); g.addColorStop(1, '#FF3F8E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, yer);
    const gr = Math.min(W, H) * 0.25; ctx.save(); ctx.beginPath(); for (let k = 0; k < 10; k++) ctx.rect(0, yer - gr * 2 + k * gr * 0.2, W, gr * 0.2 - k * gr * 0.012); ctx.clip();
    const sg = ctx.createLinearGradient(0, yer - gr * 2, 0, yer); sg.addColorStop(0, '#FFE45C'); sg.addColorStop(1, '#FF2D7A'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(W / 2, yer - gr * 0.3, gr * 1.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    for (let k = 0; k < 18; k++) { const bw = W * 0.06, bx = k * W / 17 - bw / 2, bh = H * (0.12 + h(k) * 0.28); ctx.fillStyle = '#100422'; ctx.fillRect(bx, yer - bh, bw, bh);
      for (let p = 0; p < 10; p++) if (h(k * 13 + p) > 0.55) { ctx.fillStyle = NEON[(k + p) % NEON.length]; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2 + k + p); ctx.fillRect(bx + bw * (0.15 + (p % 3) * 0.28), yer - bh + H * 0.02 + Math.floor(p / 3) * H * 0.04, bw * 0.15, H * 0.015); } ctx.globalAlpha = 1; }
    ctx.fillStyle = '#0A0118'; ctx.fillRect(0, yer, W, H - yer); ctx.strokeStyle = '#FF2BD6'; ctx.lineWidth = 2;
    for (let k = -20; k <= 20; k++) { ctx.beginPath(); ctx.moveTo(W / 2 + k * W * 0.01, yer); ctx.lineTo(W / 2 + k * W * 0.12, H); ctx.stroke(); }
    for (let k = 0; k < 10; k++) { const z = (k + (t * 1.2) % 1) / 10, y = yer + z ** 2.4 * (H - yer); ctx.globalAlpha = 0.3 + z * 0.7; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.globalAlpha = 1;
  } else if (ad === 'kale') {
    // Strateji oyunu havası: tepeler, taş kale (kuleler, mazgallar, sancaklar), çadırlar, mancınık siluetı, çimen meydan
    const g = ctx.createLinearGradient(0, 0, 0, yer); g.addColorStop(0, '#6AA8E0'); g.addColorStop(1, '#F2D9A8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#7A9A6A'; ctx.beginPath(); ctx.moveTo(0, yer); for (let x = 0; x <= W; x += W / 20) ctx.lineTo(x, yer - H * (0.12 + Math.sin(x / W * 6) * 0.05)); ctx.lineTo(W, yer); ctx.fill();
    const kx = W * (dikey ? 0.15 : 0.45), kw = W * (dikey ? 0.7 : 0.42), ky = yer - H * 0.3;
    ctx.fillStyle = '#9A8E7A'; ctx.fillRect(kx, ky, kw, H * 0.3);
    for (let x = kx; x < kx + kw; x += W * 0.03) ctx.fillRect(x, ky - H * 0.03, W * 0.018, H * 0.03);
    for (const tx of [kx - W * 0.03, kx + kw / 2 - W * 0.035, kx + kw - W * 0.03]) { const th = H * 0.42; ctx.fillStyle = '#8A7E6A'; ctx.fillRect(tx, yer - th, W * 0.07, th);
      ctx.fillStyle = '#6A3A2A'; ctx.beginPath(); ctx.moveTo(tx - W * 0.01, yer - th); ctx.lineTo(tx + W * 0.035, yer - th - H * 0.1); ctx.lineTo(tx + W * 0.08, yer - th); ctx.fill();
      ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx + W * 0.035, yer - th - H * 0.1); ctx.lineTo(tx + W * 0.035, yer - th - H * 0.17); ctx.stroke();
      ctx.fillStyle = '#C0302A'; ctx.beginPath(); ctx.moveTo(tx + W * 0.035, yer - th - H * 0.17); ctx.quadraticCurveTo(tx + W * 0.06, yer - th - H * (0.16 + Math.sin(t * 4 + tx) * 0.01), tx + W * 0.085, yer - th - H * 0.15); ctx.lineTo(tx + W * 0.035, yer - th - H * 0.13); ctx.fill();
      ctx.fillStyle = '#2A2018'; ctx.fillRect(tx + W * 0.025, yer - th * 0.7, W * 0.02, H * 0.05); }
    ctx.fillStyle = '#3A2A1A'; ctx.beginPath(); ctx.arc(kx + kw / 2, yer, W * 0.04, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#5A8A3A'; ctx.fillRect(0, yer, W, H - yer);
    for (let k = 0; k < (dikey ? 2 : 3); k++) { const cx = W * (0.05 + k * 0.12); ctx.fillStyle = k % 2 ? '#E8D8B0' : '#C0302A'; ctx.beginPath(); ctx.moveTo(cx, yer); ctx.lineTo(cx + W * 0.045, yer - H * 0.11); ctx.lineTo(cx + W * 0.09, yer); ctx.fill(); }
  } else if (ad === 'espor-arena') {
    // E-spor arenası: dev orta ekran, iki takım kabini (parlayan masalar), LED şeritler, spot ışıklar, kalabalık
    dikdortgen(ctx, 0, 0, W, H, '#05060E');
    const sw = W * (dikey ? 0.8 : 0.46), sx = (W - sw) / 2, sh = H * (dikey ? 0.18 : 0.3), sy = H * 0.06;
    const gg = ctx.createLinearGradient(sx, 0, sx + sw, 0); gg.addColorStop(0, '#1A3AFF'); gg.addColorStop(1, '#FF3A4A'); ctx.fillStyle = gg; ctx.fillRect(sx, sy, sw, sh);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(sx + sw * 0.42, sy, sw * 0.16, sh);
    ctx.font = `900 ${Math.round(sh * 0.3)}px Arial`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('VS', W / 2, sy + sh * 0.6);
    ctx.fillText(String(Math.min(2, Math.floor(t / 4))), sx + sw * 0.25, sy + sh * 0.6); ctx.fillText('1', sx + sw * 0.75, sy + sh * 0.6);
    for (let k = 0; k < 2; k++) { ctx.strokeStyle = k ? '#FF3A4A' : '#3A6AFF'; ctx.lineWidth = 6; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5 + k); ctx.beginPath(); ctx.moveTo(0, H * (0.42 + k * 0.02)); ctx.lineTo(W, H * (0.42 + k * 0.02)); ctx.stroke(); } ctx.globalAlpha = 1;
    if (!dikey) for (const [bx, renk] of [[0.04, '#3A6AFF'], [0.7, '#FF3A4A']]) { ctx.fillStyle = 'rgba(40,40,60,.9)'; ctx.fillRect(W * bx, H * 0.44, W * 0.26, H * 0.2); ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.strokeRect(W * bx, H * 0.44, W * 0.26, H * 0.2);
      for (let k = 0; k < 5; k++) { ctx.fillStyle = renk; ctx.globalAlpha = 0.5; ctx.fillRect(W * (bx + 0.01 + k * 0.05), H * 0.52, W * 0.035, H * 0.05); ctx.globalAlpha = 1; } }
    ctx.fillStyle = '#121428'; ctx.fillRect(0, yer, W, H - yer);
    kalabalik(ctx, W, H * (dikey ? 0.64 : 0.7), t, Math.max(hey, 0.6));
  } else if (ad === 'oyun-magazasi') {
    // Oyun mağazası: renkli kutularla dolu raflar, "YENİ ÇIKANLAR" bandı, tezgâh, vitrin konsolu
    dikdortgen(ctx, 0, 0, W, H, '#E8E2D4');
    ctx.fillStyle = '#C0302A'; ctx.fillRect(0, H * 0.04, W, H * 0.07); ctx.font = `900 ${Math.round(H * 0.045)}px Arial`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('YENİ ÇIKANLAR', W / 2, H * 0.093);
    const rafN = dikey ? 4 : 4;
    for (let r = 0; r < rafN; r++) { const ry = H * (0.2 + r * 0.13); ctx.fillStyle = '#8A6A4A'; ctx.fillRect(W * 0.03, ry + H * 0.1, W * 0.94, H * 0.012);
      for (let k = 0; k < 22; k++) { const bw = W * 0.034, bx = W * 0.04 + k * W * 0.042; if (bx > W * 0.95) break; const hue = Math.floor(h(k + r * 30) * 360);
        ctx.fillStyle = `hsl(${hue},60%,45%)`; ctx.fillRect(bx, ry + H * 0.02, bw, H * 0.08); ctx.fillStyle = `hsl(${hue},70%,70%)`; ctx.fillRect(bx, ry + H * 0.02, bw, H * 0.015); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(bx + bw * 0.2, ry + H * 0.045, bw * 0.6, H * 0.03); } }
    zemin(ctx, W, H, '#B8AE9A', zy);
    ctx.fillStyle = '#5A4A3A'; ctx.fillRect(W * (dikey ? 0.5 : 0.66), yer - H * 0.13, W * (dikey ? 0.48 : 0.3), H * 0.13);
    ctx.fillStyle = '#2A2A2E'; ctx.fillRect(W * (dikey ? 0.6 : 0.72), yer - H * 0.2, W * 0.1, H * 0.07);
    ctx.fillStyle = `rgba(90,176,255,${0.7 + 0.3 * Math.sin(t * 3)})`; ctx.fillRect(W * (dikey ? 0.61 : 0.73), yer - H * 0.195, W * 0.08, H * 0.055);
  } else if (ad === 'sokak-gece') {
    // Yağmurlu gece şehir sokağı: binalar ve pencereler, neon tabelalar, sokak lambaları, geçen araba farları, ıslak zemin yansıması
    const g = ctx.createLinearGradient(0, 0, 0, yer); g.addColorStop(0, '#05070F'); g.addColorStop(1, '#1A1F33'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 9; k++) { const bw = W * 0.12, bx = k * W * 0.115 - W * 0.02, bh = H * (0.35 + h(k + 4) * 0.25); ctx.fillStyle = k % 2 ? '#141826' : '#1A1E2E'; ctx.fillRect(bx, yer - bh, bw, bh);
      for (let p = 0; p < 24; p++) if (h(k * 31 + p) > 0.6) { ctx.fillStyle = 'rgba(255,214,140,.75)'; ctx.fillRect(bx + bw * (0.1 + (p % 4) * 0.22), yer - bh + H * 0.03 + Math.floor(p / 4) * H * 0.05, bw * 0.12, H * 0.025); } }
    [['KAFE', 0.18, '#FF3EA5'], ['24 SAAT', 0.62, '#3EE0FF']].forEach(([s, x, r], k) => { ctx.font = `900 ${Math.round(H * 0.04)}px Arial`; ctx.textAlign = 'center'; ctx.shadowColor = r; ctx.shadowBlur = 20; ctx.fillStyle = r; ctx.globalAlpha = Math.sin(t * 9 + k * 3) > -0.8 ? 1 : 0.3; ctx.fillText(s, W * x, yer - H * 0.3); ctx.shadowBlur = 0; ctx.globalAlpha = 1; });
    ctx.fillStyle = '#0C0F18'; ctx.fillRect(0, yer, W, H - yer);
    for (const lx of [0.1, 0.45, 0.8]) { ctx.fillStyle = '#0A0A0A'; ctx.fillRect(W * lx, yer - H * 0.32, 8, H * 0.32); const lg = ctx.createRadialGradient(W * lx, yer - H * 0.32, 4, W * lx, yer, H * 0.35); lg.addColorStop(0, 'rgba(255,230,180,.16)'); lg.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = lg; ctx.fillRect(W * lx - H * 0.35, yer - H * 0.35, H * 0.7, H * 0.7); }
    const ax = ((t * W * 0.35) % (W * 1.6)) - W * 0.3; ctx.fillStyle = 'rgba(255,250,220,.9)'; ctx.fillRect(ax, yer + H * 0.06, W * 0.02, H * 0.012); ctx.fillStyle = 'rgba(255,250,220,.15)'; ctx.fillRect(ax - W * 0.15, yer + H * 0.04, W * 0.15, H * 0.05);
    ctx.save(); ctx.globalAlpha = 0.18; ctx.translate(0, yer * 2); ctx.scale(1, -1); ctx.fillStyle = '#FF3EA5'; ctx.fillRect(W * 0.12, yer - H * 0.33, W * 0.12, H * 0.04); ctx.fillStyle = '#3EE0FF'; ctx.fillRect(W * 0.55, yer - H * 0.33, W * 0.14, H * 0.04); ctx.restore();
    ctx.strokeStyle = 'rgba(180,200,255,.25)'; ctx.lineWidth = 1.5; for (let k = 0; k < 90; k++) { const x = h(k) * W, y = ((h(k * 7) * H + t * 900) % H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 22); ctx.stroke(); }
  }
  ctx.restore();
}
