// BizimBütçe Reels motoru: video JSON'undan (slayt/bizimbutce/videolar/<ad>.json) dikey 1080x1920 video.
// Sahne türleri: kanca, sohbet, liste, sayi, ekran, kumbara, cagri. Alanlar: slayt/bizimbutce/VIDEO.md
import React from 'react';
import { AbsoluteFill, Audio, Composition, Img, Sequence, continueRender, delayRender, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
const bekle = delayRender('font'); new FontFace('Inter', `url(${staticFile('Inter.ttf')})`, { weight: '100 900' }).load().then((f) => { document.fonts.add(f); continueRender(bekle); });
const Y = '#00664B', Y2 = '#2A8062', KOYU = '#0C4A37', M = '#FF8A6E', MK = '#D9480F', N = '#EAF5EF', INK = '#10251E';
const TL = (n) => '₺' + Math.round(n).toLocaleString('tr-TR');
const yay = (f, fps, t, d = 13, s = 180) => spring({ frame: f - t * fps, fps, config: { damping: d, stiffness: s } });
const ara = (t, a, b, x, y) => interpolate(t, [a, b], [x, y], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (k) => 1 - (1 - k) ** 3 });
const sure = (s) => s.sure ?? ({ kanca: 2.8, sohbet: 1 + (s.mesajlar?.length ?? 0) * 0.95, liste: 1.4 + (s.maddeler?.length ?? 0) * 0.6 + (s.toplam ? 1.5 : 0.8), sayi: 3, ekran: 1.6 + (s.bildirimler?.length ?? 0) * 1.25, kumbara: 3.4, cagri: 3.6 })[s.tur];

// *kelime* → renkli kutu
const Baslik = ({ metin, boy = 92, renk = INK, kutu = Y, t0 = 0, hizli }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(); let k = 0;
  return <div style={{ textAlign: 'center', fontWeight: 850, fontSize: boy, lineHeight: 1.2, letterSpacing: -boy / 34, color: renk, padding: '0 64px' }}>
    {metin.split('\n').map((sat, i) => <div key={i}>{sat.split('*').map((p, j) => (j % 2 ? [p] : p.split(/(?<= )/)).filter(Boolean).map((q, l) => {
      const s = hizli && k === 0 ? 1 : yay(f, fps, t0 + k * 0.07); k++;
      return <span key={j + '-' + l} style={{ display: 'inline-block', whiteSpace: 'pre', transform: `translateY(${(1 - s) * 50}px) scale(${0.8 + s * 0.2})`, opacity: hizli ? Math.max(0.0, Math.min(1, s * 2)) : Math.min(1, s * 2), ...(j % 2 ? { color: '#fff', background: kutu, borderRadius: boy * 0.26, padding: `0 ${boy * 0.26}px ${boy * 0.07}px`, margin: '6px 4px' } : {}) }}>{q}</span>;
    }))}</div>)}
  </div>;
};
const Halka = ({ s = 90 }) => <svg width={s * 1.33} height={s} viewBox="0 0 120 90"><circle cx="42" cy="45" r="31" fill="none" stroke={Y2} strokeWidth="11" /><circle cx="76" cy="45" r="31" fill="none" stroke={M} strokeWidth="11" /></svg>;
// Yumuşak hareketli zemin: renk lekeleri + uçuşan liralar
const Zemin = ({ koyu }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  return <AbsoluteFill style={{ background: koyu ? `linear-gradient(165deg,${KOYU},#06281E)` : `linear-gradient(165deg,#F6FBF8,${N} 55%,#DDF0E6)`, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: 900, left: -320 + Math.sin(t * 0.5) * 60, top: 1050 + Math.cos(t * 0.4) * 50, background: koyu ? '#2A806255' : '#FF8A6E26', filter: 'blur(90px)' }} />
    <div style={{ position: 'absolute', width: 800, height: 800, borderRadius: 800, left: 560, top: -180 + Math.sin(t * 0.6) * 60, background: koyu ? '#FF8A6E22' : '#2A806233', filter: 'blur(90px)' }} />
    {[...Array(9)].map((_, i) => { const y = 2000 - ((t * (70 + i * 13) + i * 331) % 2200), x = 60 + ((i * 397) % 960); return <div key={i} style={{ position: 'absolute', left: x + Math.sin(t + i) * 20, top: y, fontSize: 46 + (i % 3) * 22, fontWeight: 800, color: koyu ? '#ffffff14' : '#00664B14', transform: `rotate(${Math.sin(t * 0.8 + i * 2) * 25}deg)` }}>₺</div>; })}
  </AbsoluteFill>;
};
const Kart = ({ children, style }) => <div style={{ background: '#fff', borderRadius: 48, boxShadow: '0 18px 50px #0c4a3722', ...style }}>{children}</div>;

const Kanca = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  return <><div style={{ position: 'absolute', top: 430, width: '100%' }}><Baslik metin={s.baslik} boy={s.boy ?? 108} renk="#fff" kutu={MK} hizli /></div>
    {s.alt && <div style={{ position: 'absolute', top: 1090, width: '100%', textAlign: 'center', padding: '0 110px', boxSizing: 'border-box', fontSize: 52, fontWeight: 600, lineHeight: 1.3, color: '#BFE3D2', opacity: ara(t, 0.6, 1, 0, 1) }}>{s.alt}</div>}
    {s.emoji && <div style={{ position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontSize: 180, transform: `rotate(${Math.sin(t * 9) * 7 * Math.max(0, 1 - t / 2)}deg)` }}>{s.emoji}</div>}</>;
};
const Sohbet = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, son = s.mesajlar.length; const kay = Math.max(0, son - 5);
  return <><div style={{ position: 'absolute', top: 210, width: '100%' }}><Baslik metin={s.baslik} boy={74} hizli /></div>
    <div style={{ position: 'absolute', left: 64, right: 64, top: 480 - kay * (t > 5 ? ara(t, 5, 5.5, 0, 150) : 0), display: 'flex', flexDirection: 'column', gap: 30 }}>
      {s.mesajlar.map(([kim, m], i) => { const a = 0.45 + i * 0.95, p = yay(f, fps, a, 15, 210), yaz = t >= a - 0.5 && t < a; const sol = kim === 'A';
        if (t < a - 0.5) return null;
        return <div key={i} style={{ display: 'flex', justifyContent: sol ? 'flex-start' : 'flex-end', alignItems: 'flex-end', gap: 20, flexDirection: sol ? 'row' : 'row-reverse' }}>
          <div style={{ width: 84, height: 84, borderRadius: 84, background: sol ? Y2 : M, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 42, fontWeight: 800, flexShrink: 0 }}>{sol ? 'A' : 'M'}</div>
          {yaz ? <div style={{ background: '#fff', borderRadius: 44, padding: '30px 40px', display: 'flex', gap: 12 }}>{[0, 1, 2].map((q) => <div key={q} style={{ width: 18, height: 18, borderRadius: 18, background: '#94A3B8', transform: `translateY(${Math.sin(t * 14 - q) * 7}px)` }} />)}</div>
            : <div style={{ maxWidth: 690, background: sol ? '#fff' : Y, color: sol ? INK : '#fff', borderRadius: 48, [sol ? 'borderBottomLeftRadius' : 'borderBottomRightRadius']: 12, padding: '30px 40px', fontSize: 50, fontWeight: 600, lineHeight: 1.25, boxShadow: '0 12px 34px #0c4a371f', transform: `scale(${0.6 + p * 0.4})`, transformOrigin: sol ? '0 100%' : '100% 100%' }}>{m}</div>}
        </div>; })}
    </div></>;
};
const Liste = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps; const n = s.maddeler.length, h = Math.min(150, 880 / n); let top = 0;
  s.maddeler.forEach(([, , v], i) => { top += (v ?? 0) * ara(t, 0.55 + i * 0.6, 0.95 + i * 0.6, 0, 1); });
  const ts = yay(f, fps, 0.5 + n * 0.6);
  return <><div style={{ position: 'absolute', top: 210, width: '100%' }}><Baslik metin={s.baslik} boy={78} hizli /></div>
    <div style={{ position: 'absolute', left: 70, right: 70, top: 450 }}>{s.maddeler.map(([e, ad, v], i) => { const p = yay(f, fps, 0.5 + i * 0.6, 14, 170);
      return <Kart key={i} style={{ height: h, marginBottom: 22, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', transform: `translateX(${(1 - p) * (i % 2 ? 900 : -900)}px)` }}><span style={{ fontSize: h * 0.42 }}>{e}</span><b style={{ fontSize: Math.min(50, h * 0.36), color: INK, fontWeight: 700, flex: 1, lineHeight: 1.12 }}>{ad}</b>{v != null && <span style={{ fontSize: 50, fontWeight: 850, color: MK }}>{TL(v)}</span>}</Kart>; })}
      {s.toplam && <div style={{ marginTop: 34, background: KOYU, color: '#fff', borderRadius: 48, padding: '34px 44px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `scale(${0.9 + ts * 0.1})`, boxShadow: '0 20px 50px #0c4a3755' }}><span style={{ fontSize: 46, fontWeight: 600, opacity: 0.85 }}>{s.toplam}</span><span style={{ fontSize: 82, fontWeight: 850, letterSpacing: -3, color: M }}>{TL(top)}</span></div>}
    </div></>;
};
const Sayi = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, p = yay(f, fps, 1.35, 9, 200);
  return <div style={{ position: 'absolute', top: 520, width: '100%', textAlign: 'center' }}><div style={{ fontSize: 60, fontWeight: 650, color: '#BFE3D2', padding: '0 80px' }}>{s.ust}</div>
    <div style={{ fontSize: s.deger > 99999 ? 190 : 230, fontWeight: 850, letterSpacing: -9, color: M, margin: '30px 0', transform: `scale(${1 + 0.12 * Math.max(0, p) * Math.max(0, 1 - (t - 1.35) * 2.2) * (t > 1.35 ? 1 : 0)})` }}>{s.birim === '' ? Math.round(s.deger * ara(t, 0.15, 1.35, 0, 1)).toLocaleString('tr-TR') : TL(s.deger * ara(t, 0.15, 1.35, 0, 1))}</div>
    <div style={{ opacity: ara(t, 1.3, 1.6, 0, 1) }}><Baslik metin={s.alt} boy={70} renk="#fff" kutu={MK} t0={1.35} /></div></div>;
};
// Telefon: örnek isim/tutarlı temsilî ekran; bildirim düşer → satır olur → bakiye güncellenir
const Ekran = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, g = yay(f, fps, 0, 15, 90); const b = s.bildirimler; let bak = s.bakiye ?? 24850; const an = (i) => 0.9 + i * 1.25;
  b.forEach(([, , v], i) => { bak += v * ara(t, an(i) + 0.45, an(i) + 0.85, 0, 1); });
  return <><div style={{ position: 'absolute', top: 190, width: '100%', zIndex: 3 }}><Baslik metin={s.baslik} boy={76} hizli /></div>
    <div style={{ position: 'absolute', left: 170, top: 450, width: 740, height: 1340, perspective: 2200 }}><div style={{ width: '100%', height: '100%', background: '#14211C', borderRadius: 104, padding: 20, boxSizing: 'border-box', boxShadow: '0 60px 120px #0c4a3766', transform: `translateY(${(1 - g) * 900}px) rotateY(${Math.sin(t * 0.9) * 7 - 4}deg) rotateX(4deg)` }}>
      <div style={{ width: '100%', height: '100%', background: '#F6F8FA', borderRadius: 86, overflow: 'hidden', padding: '62px 34px', boxSizing: 'border-box', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 30 }}><Halka s={62} /><div><div style={{ fontSize: 40, fontWeight: 850, color: Y, lineHeight: 1 }}>BizimBütçe</div><div style={{ fontSize: 24, color: '#475569', marginTop: 6 }}>{s.sekme ?? 'Ortak Özet'}</div></div><div style={{ marginLeft: 'auto', background: N, borderRadius: 40, padding: '16px 24px', fontSize: 25, fontWeight: 700 }}>Ayşe ❤️ Mehmet</div></div>
        <div style={{ background: `linear-gradient(135deg,${Y},${Y2})`, color: '#fff', borderRadius: 44, padding: '36px 38px 42px', marginBottom: 26 }}><div style={{ fontSize: 30, opacity: 0.85 }}>Ortak Net Bakiye</div><div style={{ fontSize: 104, fontWeight: 850, letterSpacing: -4, marginTop: 8 }}>{TL(bak)}</div></div>
        {[...b].map((x, i) => [x, i]).reverse().map(([[e, ad, v, alt], i]) => { const p = ara(t, an(i) + 0.35, an(i) + 0.75, 0, 1); return <div key={i} style={{ height: 134 * p, opacity: p, marginBottom: 20 * p, overflow: 'hidden' }}><div style={{ background: '#fff', border: t < an(i) + 1.3 ? `4px solid ${Y2}` : '4px solid #fff', borderRadius: 36, height: 126, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px' }}><span style={{ width: 76, height: 76, borderRadius: 24, background: '#E6F7F1', display: 'grid', placeItems: 'center', fontSize: 40 }}>{e}</span><div><div style={{ fontSize: 35, fontWeight: 750 }}>{ad}</div><div style={{ fontSize: 24, color: '#64748B' }}>{alt ?? 'Banka bildiriminden'}</div></div><b style={{ marginLeft: 'auto', fontSize: 37, color: v < 0 ? MK : Y }}>{v < 0 ? '−' : '+'}{TL(Math.abs(v))}</b></div></div>; })}
        {[['💡', 'Elektrik', 780], ['⛽', 'Akaryakıt', 1200], ['🏠', 'Kira', 18000]].map(([e, a, v]) => <div key={a} style={{ background: '#fff', borderRadius: 36, height: 126, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', marginBottom: 20 }}><span style={{ width: 76, height: 76, borderRadius: 24, background: '#F1F5F9', display: 'grid', placeItems: 'center', fontSize: 40 }}>{e}</span><div style={{ fontSize: 35, fontWeight: 750 }}>{a}</div><b style={{ marginLeft: 'auto', fontSize: 37, color: '#64748B' }}>−{TL(v)}</b></div>)}
      </div></div></div>
    {b.map(([e, ad, v, alt], i) => { const a = an(i) - 0.35, p = yay(f, fps, a, 15, 170), c = ara(t, a + 0.65, a + 0.9, 0, 1); if (t < a || c >= 1) return null; return <div key={i} style={{ position: 'absolute', left: 90, right: 90, top: 520, zIndex: 4, background: '#0F172AF2', color: '#fff', borderRadius: 50, padding: '30px 38px', display: 'flex', alignItems: 'center', gap: 28, boxShadow: '0 30px 70px #0007', transform: `translateY(${(1 - p) * -330 + c * 260}px) scale(${1 - c * 0.35})`, opacity: 1 - c }}><span style={{ fontSize: 66 }}>{s.ikon ?? '🔔'}</span><div><div style={{ fontSize: 42, fontWeight: 800 }}>{s.bildirimAdi ?? 'Banka bildirimi'}</div><div style={{ fontSize: 35, color: '#CBD5E1' }}>{ad}: {Math.abs(v).toLocaleString('tr-TR')} TL</div></div></div>; })}
    <div style={{ position: 'absolute', bottom: 24, width: '100%', textAlign: 'center', fontSize: 25, fontWeight: 600, color: '#10251E88' }}>Temsilî ekran, örnek tutarlar</div></>;
};
const Kumbara = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, k = ara(t, 0.5, 2.3, s.bas ?? 0, s.biriken / s.hedef);
  return <><div style={{ position: 'absolute', top: 250, width: '100%' }}><Baslik metin={s.baslik} boy={80} hizli /></div>
    <Kart style={{ position: 'absolute', left: 80, right: 80, top: 640, padding: 60 }}><div style={{ textAlign: 'center', fontSize: 210, transform: `translateY(${-Math.abs(Math.sin(t * 5)) * 22 * (t < 2.3 ? 1 : 0)}px)` }}>{s.emoji ?? '🏖️'}</div><div style={{ textAlign: 'center', fontSize: 54, fontWeight: 800, color: INK, margin: '16px 0 40px' }}>{s.ad}</div>
      <div style={{ height: 76, borderRadius: 76, background: '#DCE9E2', overflow: 'hidden' }}><div style={{ width: `${Math.min(1, k) * 100}%`, height: '100%', borderRadius: 76, background: `linear-gradient(90deg,${Y},${Y2})` }} /></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 34, fontSize: 44, fontWeight: 750 }}><span style={{ color: Y }}>{TL(k * s.hedef)}</span><span style={{ color: '#64748B' }}>Hedef {TL(s.hedef)}</span></div></Kart>
    {[...Array(7)].map((_, i) => { const a = 0.4 + i * 0.25, q = ara(t, a, a + 0.55, 0, 1); return t > a && q < 1 ? <div key={i} style={{ position: 'absolute', left: 300 + ((i * 137) % 480), top: 470 + q * 330, width: 92, height: 92, borderRadius: 92, background: 'linear-gradient(135deg,#FFD56B,#F2A900)', border: '6px solid #D98E00', boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: 48, fontWeight: 900, color: '#8A5A00', opacity: 1 - q ** 6, transform: `rotateY(${q * 540}deg)` }}>₺</div> : null; })}</>;
};
const Cagri = ({ s }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, p = yay(f, fps, 0.15, 12, 130);
  return <><div style={{ position: 'absolute', top: 330, width: '100%' }}><Baslik metin={s.baslik} boy={86} renk="#fff" kutu={MK} hizli /></div>
    <Kart style={{ position: 'absolute', left: 90, right: 90, top: 830, padding: '56px 50px', transform: `translateY(${(1 - p) * 900}px)` }}><div style={{ display: 'flex', alignItems: 'center', gap: 36 }}><Img src={staticFile('ikon.png')} style={{ width: 170, borderRadius: 42 }} /><div><div style={{ fontSize: 86, fontWeight: 850, color: Y, letterSpacing: -3, lineHeight: 1.05 }}>BizimBütçe</div><div style={{ fontSize: 38, fontWeight: 600, color: '#475569', marginTop: 8 }}>Çiftler için ortak bütçe</div></div></div>
      <div style={{ marginTop: 44, background: MK, color: '#fff', borderRadius: 44, textAlign: 'center', padding: '32px 0 36px', fontSize: 50, fontWeight: 800, transform: `scale(${t > 1 ? 1 + 0.03 * Math.sin((t - 1) * 7) : 1})` }}>Ücretsiz indir · link bio’da</div></Kart>
    {s.alt && <div style={{ position: 'absolute', top: 1370, width: '100%', boxSizing: 'border-box', padding: '0 100px', textAlign: 'center', fontSize: 50, fontWeight: 650, color: '#BFE3D2', opacity: ara(t, 0.9, 1.3, 0, 1) }}>{s.alt}</div>}</>;
};
const TUR = { kanca: [Kanca, 1], sohbet: [Sohbet, 0], liste: [Liste, 0], sayi: [Sayi, 1], ekran: [Ekran, 0], kumbara: [Kumbara, 0], cagri: [Cagri, 1] };
// Geçiş: yeni sahne mercan şeritle aşağıdan gelir
const Sahne = ({ s, ilk }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), [C, koyu] = TUR[s.tur]; const g = ilk ? 1 : ara(f / fps, 0, 0.38, 0, 1);
  return <AbsoluteFill style={{ transform: `translateY(${(1 - g) * 1920}px)`, boxShadow: `0 -${26}px 0 ${M}`, fontFamily: 'Inter' }}><Zemin koyu={koyu} /><C s={s} /></AbsoluteFill>;
};
const Reel = ({ sahneler, sesler }) => {
  const { fps } = useVideoConfig(); let t = 0;
  return <AbsoluteFill style={{ background: KOYU }}>{sahneler.map((s, i) => { const a = Math.round(t * fps); t += sure(s); return <Sequence key={i} from={a} durationInFrames={Math.round((sure(s) + (i < sahneler.length - 1 ? 0.45 : 0)) * fps)}><Sahne s={s} ilk={i === 0} /></Sequence>; })}
    {sesler && <Audio src={staticFile('muzik.wav')} />}</AbsoluteFill>;
};
registerRoot(() => <Composition id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={600} defaultProps={{ sahneler: [], sesler: true }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(30, Math.round(props.sahneler.reduce((a, s) => a + sure(s), 0) * 30)) })} />);
