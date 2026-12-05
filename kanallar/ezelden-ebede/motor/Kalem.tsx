// "Kalem çiziyor" motoru: tek sonsuz tuval, kamera kayar; her şeyi ekrandaki dolma kalem çizer.
// Sıra: mürekkep çizgisi (cizgi) → gölge tarama (tara) → suluboya (boya). Yazılar kalemin ucuyla açılır.
import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
// @ts-ignore
import { sahneKur, ARKA } from './tevhid60.mjs';

type Wd = { w: string; line: number; s: number; e: number };
type Ln = { i: number; text: string; start: number; end: number };
const W = 1920, H = 1080;
const kis = (x: number) => Math.min(1, Math.max(0, x));
const yum = (x: number) => { const k = kis(x); return k * k * (3 - 2 * k); };
const eo = (x: number) => 1 - Math.pow(1 - kis(x), 3);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- geometri yardımcıları (tarayıcıda) ----------
const NS = 'http://www.w3.org/2000/svg';
let host: SVGSVGElement | null = null;
const gcache = new Map<string, { el: SVGPathElement; L: number; bb: { x: number; y: number; w: number; h: number } }>();
function geo(d: string) {
  if (!host) { host = document.createElementNS(NS, 'svg') as SVGSVGElement; host.setAttribute('width', '10'); host.setAttribute('height', '10'); host.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden'; document.body.appendChild(host); }
  let g = gcache.get(d);
  if (!g) { const el = document.createElementNS(NS, 'path') as SVGPathElement; el.setAttribute('d', d); host.appendChild(el); const b = el.getBBox(); g = { el, L: el.getTotalLength(), bb: { x: b.x, y: b.y, w: b.width, h: b.height } }; gcache.set(d, g); }
  return g;
}
let cv: CanvasRenderingContext2D | null = null; const mcache = new Map<string, number>();
function olc(metin: string, font: string, harf = 0) {
  const k = font + '|' + metin + '|' + harf; let v = mcache.get(k);
  if (v === undefined) { if (!cv) cv = document.createElement('canvas').getContext('2d'); cv!.font = font; v = cv!.measureText(metin).width + harf * Math.max(0, [...metin].length - 1); mcache.set(k, v); }
  return v;
}
const hcache = new Map<string, string>();
function taramaYolu(bb: { x: number; y: number; w: number; h: number }, aci: number, ara: number) {
  const k = `${bb.x}|${bb.y}|${bb.w}|${bb.h}|${aci}|${ara}`; let d = hcache.get(k); if (d) return d;
  const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2, R = Math.hypot(bb.w, bb.h) / 2 + 4, a = (aci * Math.PI) / 180;
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx; d = '';
  for (let o = -R; o <= R; o += ara) { const px = cx + nx * o, py = cy + ny * o; d += `M ${(px - dx * R).toFixed(1)} ${(py - dy * R).toFixed(1)} L ${(px + dx * R).toFixed(1)} ${(py + dy * R).toFixed(1)} `; }
  hcache.set(k, d); return d;
}
type Tr = { x: number; y: number; s?: number; r?: number };
const trStr = (tr?: Tr) => (tr ? `translate(${tr.x} ${tr.y}) rotate(${tr.r ?? 0}) scale(${tr.s ?? 1})` : undefined);
const uygula = (tr: Tr | undefined, x: number, y: number) => {
  if (!tr) return [x, y]; const s = tr.s ?? 1, a = ((tr.r ?? 0) * Math.PI) / 180;
  return [tr.x + (x * Math.cos(a) - y * Math.sin(a)) * s, tr.y + (x * Math.sin(a) + y * Math.cos(a)) * s];
};
const fontStr = (o: any) => `${o.italik ? 'italic ' : ''}${o.kalin ?? 400} ${o.boy}px ${o.font}`;

// bir kalem işleminin p ilerlemesindeki dünya noktası
function kalemNoktasi(o: any, p: number): [number, number] {
  if (o.k === 'cizgi') { const g = geo(o.d); const q = g.el.getPointAtLength(kis(p) * g.L); return uygula(o.tr, q.x, q.y) as any; }
  if (o.k === 'tara') { const g = geo(o.d); const x = g.bb.x + g.bb.w * p, y = g.bb.y + g.bb.h * (0.5 + 0.42 * Math.sin(p * Math.PI * 2 * 9)); return uygula(o.tr, x, y) as any; }
  const gen = olc(o.metin, fontStr(o), o.harf ?? 0); const x0 = o.x - gen / 2; const x = o.rtl ? x0 + gen * (1 - p) : x0 + gen * p;
  return [x, o.y - o.boy * 0.28 + Math.sin(p * 70) * o.boy * 0.16];
}
const sure = (o: any) => o.a + o.s;

function kameraAl(keys: any[], t: number) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (t < b.t) { if (b.t - a.t < 1e-6) return b; const k = yum((t - a.t) / (b.t - a.t)); const z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)); return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z }; }
  }
  return keys[keys.length - 1];
}
function arkaRenk(x: number) {
  for (let i = 1; i < ARKA.length; i++) { const [xa, ca] = ARKA[i - 1], [xb, cb] = ARKA[i]; if (x <= xb) { const k = yum((x - xa) / (xb - xa)); return ca.map((c: number, j: number) => Math.round(lerp(c, cb[j], k))); } }
  return ARKA[ARKA.length - 1][1];
}

const Dolmakalem = ({ x, y, aci, kalk }: { x: number; y: number; aci: number; kalk: number }) => {
  const g = <><path d="M 0 0 C -6 -20 -22 -50 -24 -78 L 24 -78 C 22 -50 6 -20 0 0 Z" /><path d="M -24 -78 L 24 -78 L 30 -150 L -30 -150 Z" /><rect x={-34} y={-470} width={68} height={325} rx={30} /></>;
  const go = 10 + kalk * 34;
  return <g>
    <g transform={`translate(${x + go} ${y + go * 0.7}) rotate(${aci}) scale(0.78)`} fill="rgba(0,0,0,0.28)" style={{ filter: 'blur(6px)' }}>{g}</g>
    <g transform={`translate(${x} ${y}) rotate(${aci}) scale(${0.78 + kalk * 0.03})`}>
      <path d="M 0 0 C -6 -20 -22 -50 -24 -78 L 24 -78 C 22 -50 6 -20 0 0 Z" fill="url(#uc)" stroke="#6b4a12" strokeWidth={1.6} />
      <path d="M -14 -60 C -6 -52 6 -52 14 -60 M -18 -70 C -6 -62 6 -62 18 -70" stroke="#7a5614" strokeWidth={1.4} fill="none" />
      <path d="M 0 -3 L 0 -46" stroke="#3a2606" strokeWidth={2.2} /><circle cx={0} cy={-48} r={4.5} fill="#3a2606" />
      <path d="M -24 -78 L 24 -78 L 30 -150 L -30 -150 Z" fill="url(#tutma)" />
      <rect x={-35} y={-166} width={70} height={18} rx={4} fill="url(#uc)" />
      <rect x={-34} y={-470} width={68} height={310} rx={30} fill="url(#govde)" />
      <rect x={-22} y={-455} width={9} height={280} rx={4} fill="rgba(255,255,255,0.22)" />
      <path d="M 34 -420 L 44 -420 L 44 -250 C 44 -238 36 -236 34 -246 Z" fill="url(#uc)" />
      <rect x={-35} y={-430} width={70} height={10} fill="url(#uc)" />
    </g>
  </g>;
};

export const Kalem = ({ lines, words }: { lines: Ln[]; words: Wd[] }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  const { ops, kamera, bolumler } = useMemo(() => sahneKur(words, lines), [words, lines]);
  const sirali = useMemo(() => ops.map((o: any, i: number) => ({ ...o, i, z: o.z ?? ({ boya: 0, isik: -0.2, tara: 1, cizgi: 2, nokta: 2, yazi: 3 } as any)[o.k] })).sort((a: any, b: any) => a.z - b.z || a.i - b.i), [ops]);
  const kalemOps = useMemo(() => ops.filter((o: any) => ['cizgi', 'tara', 'yazi'].includes(o.k) && !o.kalemsiz).sort((a: any, b: any) => a.a - b.a), [ops]);
  const cam = kameraAl(kamera, t);
  const ek = (wx: number, wy: number) => [W / 2 + (wx - cam.x) * cam.z, H / 2 + (wy - cam.y) * cam.z];
  const gorX = W / 2 / cam.z + 700, gorY = H / 2 / cam.z + 700;
  const [br, bg, bb] = arkaRenk(cam.x); const gece = (br + bg + bb) / 3 < 120;

  // ---------- kalem konumu ----------
  let kx = 1700, ky = 950, kalk = 1;
  const aktif = [...kalemOps].reverse().find((o: any) => t >= o.a && t <= sure(o));
  if (aktif) { const [wx, wy] = kalemNoktasi(aktif, yum((t - aktif.a) / aktif.s)); [kx, ky] = ek(wx, wy); kalk = 0; }
  else {
    const once = [...kalemOps].reverse().find((o: any) => sure(o) < t), sonra = kalemOps.find((o: any) => o.a > t);
    const dinlen: [number, number] = [W - 130, H - 170];
    const A = once ? (ek(...kalemNoktasi(once, 1)) as [number, number]) : dinlen;
    const Bn = sonra ? (ek(...kalemNoktasi(sonra, 0)) as [number, number]) : dinlen;
    const bosluk = once && sonra ? sonra.a - sure(once) : 99;
    if (bosluk < 1.6) { const k = yum((t - sure(once)) / bosluk); kx = lerp(A[0], Bn[0], k); ky = lerp(A[1], Bn[1], k) - Math.sin(k * Math.PI) * 40; kalk = Math.sin(k * Math.PI); }
    else {
      const s0 = once ? t - sure(once) : 99, s1 = sonra ? sonra.a - t : 99;
      if (s1 < 0.6) { const k = yum(1 - s1 / 0.6); kx = lerp(dinlen[0], Bn[0], k); ky = lerp(dinlen[1], Bn[1], k); }
      else { const k = yum(s0 / 0.6); kx = lerp(A[0], dinlen[0], k); ky = lerp(A[1], dinlen[1], k); }
      kx += Math.sin(t * 1.3) * 6; ky += Math.cos(t * 1.1) * 5;
    }
  }
  const kaci = 28 + Math.sin(t * 2.1) * 2.5;

  // ---------- altyazı ----------
  const sahne = Math.max(0, lines.findIndex((l, i) => t >= l.start - 0.1 && (i === lines.length - 1 || t < lines[i + 1].start - 0.1)));
  const aw = words.filter((x) => x.line === sahne); const kk = aw.findIndex((x) => x.s > t + 0.01); const cur = kk === -1 ? aw.length - 1 : Math.max(0, kk - 1);
  const grup = aw.slice(Math.floor(cur / 6) * 6, Math.floor(cur / 6) * 6 + 6);
  const yaziGor = t < (lines.at(-1)?.end ?? 0) + 0.3;
  const bolum = [...bolumler].reverse().find((b: any) => t >= b.t);

  const ciz = (o: any) => {
    if (t < o.a) return null;
    const p = yum((t - o.a) / o.s);
    const ox = o.tr?.x ?? o.x ?? o.pts?.[0]?.[0] ?? cam.x, oy = o.tr?.y ?? o.y ?? o.pts?.[0]?.[1] ?? cam.y;
    if (o.k !== 'boya' && o.k !== 'tara' && o.k !== 'cizgi' && (Math.abs(ox - cam.x) > gorX + 900 || Math.abs(oy - cam.y) > gorY + 900)) return null;
    if ((o.k === 'boya' || o.k === 'tara' || o.k === 'cizgi')) { const g = geo(o.d), s = o.tr?.s ?? 1; const [cx, cy] = uygula(o.tr, g.bb.x + g.bb.w / 2, g.bb.y + g.bb.h / 2); if (Math.abs(cx - cam.x) > gorX + (g.bb.w * s) / 2 || Math.abs(cy - cam.y) > gorY + (g.bb.h * s) / 2) return null; }
    const key = 'o' + o.i;
    if (o.k === 'cizgi') {
      if (p <= 0.002) return null;
      const yolu = <path d={o.d} transform={trStr(o.tr)} pathLength={1} fill="none" stroke={o.renk} strokeWidth={o.w / (o.tr?.s ?? 1)} strokeLinecap="round" strokeLinejoin="round" opacity={o.op ?? 1} strokeDasharray={p >= 1 ? undefined : `${p} 2`} style={o.bulanik ? { filter: `blur(${o.bulanik}px)` } : undefined} />;
      if (!o.kirp) return <g key={key}>{yolu}</g>;
      return <g key={key}><clipPath id={'k' + key}><path d={o.kirp} clipRule="evenodd" /></clipPath><g clipPath={`url(#k${key})`}>{yolu}</g></g>;
    }
    if (o.k === 'tara') {
      const g = geo(o.d);
      return <g key={key} transform={trStr(o.tr)} opacity={o.op}>
        <clipPath id={'s' + key}><path d={o.d} clipRule={o.kural ?? 'nonzero'} /></clipPath>
        <clipPath id={'r' + key}><rect x={g.bb.x - 2} y={g.bb.y - 2} width={(g.bb.w + 4) * p} height={g.bb.h + 4} /></clipPath>
        <g clipPath={`url(#r${key})`}><path d={taramaYolu(g.bb, o.aci, o.ara)} clipPath={`url(#s${key})`} stroke={o.renk} strokeWidth={o.w} fill="none" /></g>
      </g>;
    }
    if (o.k === 'boya') {
      const g = geo(o.d); const ux = o.ux !== undefined ? o.ux : g.bb.x + g.bb.w * 0.45, uy = o.uy !== undefined ? o.uy : g.bb.y + g.bb.h * 0.5;
      const [lx, ly] = o.ux !== undefined && o.tr ? [o.ux, o.uy] : [ux, uy];
      const R = Math.hypot(g.bb.w, g.bb.h) * 1.15 * eo(p);
      return <g key={key} transform={trStr(o.tr)}>
        <mask id={'m' + key} maskUnits="userSpaceOnUse" x={g.bb.x - 50} y={g.bb.y - 50} width={g.bb.w + 100} height={g.bb.h + 100}><circle cx={lx} cy={ly} r={Math.max(1, R)} fill="url(#yumusak)" /></mask>
        <path d={o.d} fillRule={o.kural ?? 'nonzero'} fill={o.renk} opacity={o.op * (0.55 + 0.45 * p)} mask={`url(#m${key})`} filter={o.doku === 'kaya' ? 'url(#kaya)' : 'url(#sulu)'} />
      </g>;
    }
    if (o.k === 'yazi') {
      const font = fontStr(o); const gen = olc(o.metin, font, o.harf ?? 0); const x0 = o.x - gen / 2;
      const ac = gen * p + 6;
      return <g key={key}>
        <clipPath id={'y' + key}><rect x={o.rtl ? x0 + gen - ac : x0 - 8} y={o.y - o.boy * 1.4} width={ac + 8} height={o.boy * 2.2} /></clipPath>
        {o.parla && <text x={o.x} y={o.y} textAnchor="middle" direction={o.rtl ? 'rtl' : undefined} fontFamily={o.font} fontSize={o.boy} fontWeight={o.kalin ?? 400} fill={o.renk} opacity={0.6} style={{ filter: 'blur(14px)' }} clipPath={`url(#y${key})`}>{o.metin}</text>}
        <text x={o.x} y={o.y} textAnchor="middle" direction={o.rtl ? 'rtl' : undefined} fontFamily={o.font} fontSize={o.boy} fontWeight={o.kalin ?? 400} fontStyle={o.italik ? 'italic' : undefined} letterSpacing={o.harf ?? 0} fill={o.renk} clipPath={`url(#y${key})`}>{o.metin}</text>
      </g>;
    }
    if (o.k === 'nokta') {
      const n = o.pts.length;
      return <g key={key}>{o.pts.map(([x, y, r]: number[], j: number) => { const a = o.a + (o.s * j) / n, q = eo((t - a) / 0.25); if (q <= 0) return null; const tw = 0.65 + 0.35 * Math.sin(t * 2.3 + j * 1.7);
        return <g key={j}>{o.parla ? <circle cx={x} cy={y} r={r * 4} fill={o.renk} opacity={0.18 * q * tw} /> : null}<circle cx={x} cy={y} r={r * (0.6 + 0.4 * q) * (o.parla ? 1 : 0.8 + 0.3 * tw)} fill={o.renk} opacity={q * tw} /></g>; })}</g>;
    }
    if (o.k === 'isik') {
      const q = eo(p), nab = 1 + 0.04 * Math.sin(t * 1.6);
      return <circle key={key} cx={o.x} cy={o.y} r={o.r * (0.4 + 0.6 * q) * nab} fill={`url(#isik-${o.renk})`} opacity={o.op * q} />;
    }
    return null;
  };

  return <AbsoluteFill style={{ background: `rgb(${br},${bg},${bb})`, overflow: 'hidden' }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="yumusak"><stop offset="0.72" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
        <radialGradient id="isik-altin"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.9" /><stop offset="0.35" stopColor="#e8b14f" stopOpacity="0.35" /><stop offset="1" stopColor="#e8b14f" stopOpacity="0" /></radialGradient>
        <radialGradient id="isik-karanlik"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.42" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.8" /></radialGradient>
        <radialGradient id="isik-krem"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.9" /><stop offset="0.4" stopColor="#f3e2b0" stopOpacity="0.25" /><stop offset="1" stopColor="#f3e2b0" stopOpacity="0" /></radialGradient>
        <filter id="sulu" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="5" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d" /><feGaussianBlur in="d" stdDeviation="1.2" /></filter>
        <filter id="kaya" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.028" numOctaves="5" seed="9" result="n" /><feDiffuseLighting in="n" surfaceScale="7" lightingColor="#ffffff" result="l"><feDistantLight azimuth="300" elevation="42" /></feDiffuseLighting><feComposite in="l" in2="SourceGraphic" operator="in" result="lc" /><feBlend in="SourceGraphic" in2="lc" mode="multiply" result="b" /><feDisplacementMap in="b" in2="n" scale="10" xChannelSelector="R" yChannelSelector="G" /></filter>
        <linearGradient id="uc" x1="0" x2="1"><stop offset="0" stopColor="#8a6414" /><stop offset="0.45" stopColor="#f3d27a" /><stop offset="0.6" stopColor="#c99a2e" /><stop offset="1" stopColor="#6e4d0e" /></linearGradient>
        <linearGradient id="tutma" x1="0" x2="1"><stop offset="0" stopColor="#0c0c10" /><stop offset="0.35" stopColor="#3a3a44" /><stop offset="1" stopColor="#0c0c10" /></linearGradient>
        <linearGradient id="govde" x1="0" x2="1"><stop offset="0" stopColor="#2a0b0b" /><stop offset="0.3" stopColor="#7a1f1f" /><stop offset="0.55" stopColor="#4a1010" /><stop offset="1" stopColor="#1a0606" /></linearGradient>
        <linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={gece ? 0.35 : 0} /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gok)" />
      <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
        {sirali.map(ciz)}
      </g>
    </svg>
    <Img src={staticFile('kagit.png')} style={{ position: 'absolute', width: W, height: H, mixBlendMode: gece ? 'screen' : 'multiply', opacity: gece ? 0.1 : 0.55 }} />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)' }} />
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}>
      <Dolmakalem x={kx} y={ky} aci={kaci} kalk={kalk} />
    </svg>
    {bolum && <div style={{ position: 'absolute', left: 48, top: 36, fontFamily: "'Palatino Linotype', 'TeX Gyre Pagella', P052, serif", fontWeight: 700, letterSpacing: 4, fontSize: 24, color: gece ? '#e6c46c' : '#8b2a1e', opacity: eo((t - bolum.t) / 0.6) }}>{bolum.metin}</div>}
    <div style={{ position: 'absolute', right: 48, top: 36, fontFamily: "'Palatino Linotype', 'TeX Gyre Pagella', P052, serif", fontWeight: 700, letterSpacing: 6, fontSize: 22, color: gece ? 'rgba(239,227,196,.7)' : 'rgba(43,31,22,.6)' }}>EZELDEN EBEDE</div>
    {yaziGor && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: 'rgba(16,12,9,0.72)', borderRadius: 14, padding: '8px 22px', fontFamily: "'Segoe UI', sans-serif", fontWeight: 600, fontSize: 38, color: '#f4ead2' }}>
        {grup.map((x, j) => <span key={j} style={{ color: x === aw[cur] ? '#f0c96a' : undefined, marginRight: 10 }}>{x.w}</span>)}
      </div>
    </div>}
    <Audio src={staticFile('data/mix.wav')} />
  </AbsoluteFill>;
};
