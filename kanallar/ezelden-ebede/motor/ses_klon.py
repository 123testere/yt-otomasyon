"""Ezelden Ebede ücretsiz seslendirme: kanal sahibinin ses örneği (Chatterbox) + otomatik dinleme denetimi (Whisper).
  python ses_klon.py <ornek.wav> [proje klasörü]
public/script.json okur; public/data/{narration.wav,lines.json,words.json} ve ses-rapor.json yazar (ses.mjs ile aynı biçim).
Her cümle üretilir → geri yazıya dökülür → metinle karşılaştırılır; benzerlik düşükse başka tohumla yeniden okunur.
Kelime zamanları gerçek sesten alınır (çizimler o kelimede başlar)."""
import difflib, hashlib, json, re, sys, time
from math import gcd
from pathlib import Path
import numpy as np
import torch
from scipy import signal
from scipy.io import wavfile

REF, P = sys.argv[1], Path(sys.argv[2] if len(sys.argv) > 2 else '.')
SR, HEDEF, IYI, TABAN, DENEME = 48000, 15.5, 0.90, 0.72, 3   # HEDEF: harf/sn
S = json.loads((P / 'public/script.json').read_text(encoding='utf8'))
O = P / 'ses'; O.mkdir(parents=True, exist_ok=True); (P / 'public/data').mkdir(parents=True, exist_ok=True)
SOYLE = {"Sâhibü'l-hût": 'Sahibül hut', 'ilm-i ledün': 'ilmi ledün', 'Zünnûn': 'Zünnun', **S.get('soylenis', {})}


def soylenis(t):
    for a, b in SOYLE.items(): t = t.replace(a, b)
    t = t.translate(str.maketrans('âîûÂÎÛ', 'aiuAİU'))
    return re.sub(r"['’‘“”\"]", '', t).replace('…', '.').strip()


def sade(t):
    t = soylenis(t).replace('I', 'ı').replace('İ', 'i').lower()
    return re.sub(r'[^a-zçğıöşü0-9]', '', t)


def parcala(t):
    c = [x for x in re.split(r'(?<=[.?!])\s+', t) if x]; out = []
    for x in c:
        if out and (len(out[-1]) + len(x) < 110 or len(x) < 25): out[-1] += ' ' + x
        else: out.append(x)
    return out


tts = asr = None; RAKAM = []


def uret(metin, tohum, zorla):
    global tts
    if tts is None:
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
        try: tts = C.from_pretrained(device='cpu', t3_model='v3')
        except TypeError: tts = C.from_pretrained(device='cpu')
    torch.manual_seed(tohum); np.random.seed(tohum % 2**31)
    x = tts.generate(soylenis(metin), language_id='tr', audio_prompt_path=REF, exaggeration=0.5, cfg_weight=0.5, temperature=0.7 if zorla else 0.75)
    x = x.squeeze().detach().cpu().numpy().astype(np.float64); g = gcd(SR, tts.sr)
    x = signal.resample_poly(x, SR // g, tts.sr // g)
    return signal.sosfiltfilt(signal.butter(2, 70, 'high', fs=SR, output='sos'), x)


def dinle(x):
    global asr, RAKAM
    if asr is None:
        from faster_whisper import WhisperModel
        asr = WhisperModel('medium', device='cpu', compute_type='int8'); h = asr.hf_tokenizer   # rakamla değil yazıyla döksün (18. → on sekizinci)
        RAKAM = [-1] + [i for i in range(h.token_to_id('<|endoftext|>')) if re.search(r'\d', h.decode([i]))]
    y = signal.resample_poly(x, 1, 3).astype(np.float32)
    seg, _ = asr.transcribe(y, language='tr', word_timestamps=True, beam_size=3, condition_on_previous_text=False, suppress_tokens=RAKAM)
    return [w for s in seg for w in s.words]


def hizala(metin, kel, sure):
    """Beklenen harfleri duyulan harflerle eşleştirip her kelimeye gerçek başlangıç/bitiş verir."""
    duy, zt = '', []
    for w in kel:
        h = sade(w.word)
        for i, c in enumerate(h): duy += c; zt.append((w.start + (w.end - w.start) * i / len(h), w.start + (w.end - w.start) * (i + 1) / len(h)))
    tok = metin.split(); bek = ''.join(sade(k) for k in tok)
    m = difflib.SequenceMatcher(None, bek, duy, autojunk=False); oran = m.ratio()
    xs, ys = [], []
    for a, b, n in m.get_matching_blocks():
        for k in range(n): xs += [a + k, a + k + .999]; ys += [zt[b + k][0], zt[b + k][1]]
    if len(xs) < 4: xs, ys = [0, max(1, len(bek))], [0, sure]
    f = lambda q: float(np.clip(np.interp(q, xs, np.maximum.accumulate(ys)), 0, sure)); out = []; i = 0
    for k in tok: n = len(sade(k)); out.append([k, f(i), f(i + max(n, 1) - .001)]); i += n
    return oran, out, ''.join(w.word for w in kel).strip()


EK_SURE, ek = 2700, 0.0   # kelime şüphesi için toplam yeniden okuma bütçesi (sn); uzun videoda iş süresini aşmasın
YAKIN = str.maketrans('dbgğcvıüöş', 'tpkkçfiuos')   # d/t, b/p gibi sonda karışan sesler hata sayılmaz


def yanlis(metin, duy):
    """Bütün cümle benzese de tek kelime anlamı değiştirebilir (binmedi → bilmedi); farklı duyulan kelime çiftlerini verir."""
    a, b = [sade(k).translate(YAKIN) for k in metin.split()], [sade(k).translate(YAKIN) for k in duy.split()]; out = []
    for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        x, y = ''.join(a[i:j]), ''.join(b[k:l])
        if op != 'equal' and x != y and max(len(x), len(y)) > 2: out.append(f'{x}→{y}')
    return out


def kirp(x):
    e = np.sqrt(signal.fftconvolve(x**2, np.ones(960) / 960, 'same').clip(0)); es = e.max() * 10 ** (-38 / 20); i = np.flatnonzero(e > es)
    a, b = max(0, i[0] - int(.04 * SR)), min(len(x), i[-1] + int(.10 * SR)); y = x[a:b].copy(); n = int(.012 * SR); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); return y


def parca(metin):
    global ek
    an = hashlib.sha1(('v1|' + soylenis(metin)).encode()).hexdigest()[:16]; fw, fj = O / f'v2-{an}.npy', O / f'v2-{an}.json'
    if fw.exists() and fj.exists(): return np.load(fw), json.loads(fj.read_text(encoding='utf8'))
    eniyi = None
    for d in range(DENEME):
        bas = time.time(); x = kirp(uret(metin, int(an[:7], 16) + d * 101, d > 0)); sure = len(x) / SR; oran, kel, duy = hizala(metin, dinle(x), sure)
        if oran >= IYI and sure - kel[-1][2] > .45:   # cümle bittikten sonra kalan soluk/uğultu
            n = int((kel[-1][2] + .25) * SR); x = x[:n].copy(); x[-2400:] *= np.linspace(1, 0, 2400); sure = len(x) / SR
        hiz = len(metin) / sure; fark = yanlis(metin, duy); puan = oran - (0.15 if not 8.5 < hiz < 23 else 0) - 0.02 * len(fark)
        print(f'  [{d}] benzerlik {oran:.2f} hız {hiz:.1f} | {metin[:60]} | farklı duyulan: {fark}', flush=True)
        if eniyi is None or puan > eniyi[0]: eniyi = (puan, x, dict(metin=metin, oran=round(oran, 3), hiz=round(hiz, 1), deneme=d + 1, duyulan=duy, fark=fark, kelimeler=kel))
        if d and eniyi[2]['oran'] >= IYI: ek += time.time() - bas
        if eniyi[0] >= IYI - 0.04 and (not fark or ek > EK_SURE): break
    _, x, b = eniyi; r = np.sqrt(np.mean(x[np.abs(x) > .01 * np.abs(x).max()] ** 2)); x = (x * (0.11 / r)); x = np.tanh(x * 1.05) / 1.05
    np.save(fw, x.astype(np.float32)); fj.write_text(json.dumps(b, ensure_ascii=False), encoding='utf8'); return x, b


if re.search(r'\d', ' '.join(l['text'] for l in S['lines'])): sys.exit('SES DENETİMİ: metinde rakam var; sayıları yazıyla yaz')
par = [[parca(c) for c in parcala(l['text'])] for l in S['lines']]
rapor = [b for l in par for _, b in l]; kotu = [b for b in rapor if b['oran'] < TABAN]
(P / 'public/data/ses-rapor.json').write_text(json.dumps([{k: v for k, v in b.items() if k != 'kelimeler'} for b in rapor], ensure_ascii=False, indent=1), encoding='utf8')
print('ortalama benzerlik', round(float(np.mean([b['oran'] for b in rapor])), 3), 'en düşük', min(b['oran'] for b in rapor), 'yeniden okunan', sum(b['deneme'] > 1 for b in rapor))
for b in rapor:
    if b.get('fark'): print('::notice::dinle:', b['metin'][:70], b['fark'])
if kotu: sys.exit('SES DENETİMİ: anlaşılmayan cümle: ' + ' | '.join(f"{b['metin']} → {b['duyulan']}" for b in kotu[:5]))

dogal = sum(len(b['metin']) for b in rapor) / (sum(len(x) for l in par for x, _ in l) / SR); tempo = float(np.clip(HEDEF / dogal, 1.0, 1.2)); print('doğal hız', round(dogal, 1), 'tempo', round(tempo, 3))


def hizlandir(x):
    if tempo < 1.01: return x
    import subprocess
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={tempo:.4f}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)


t = S.get('lead', .3); ses = [np.zeros(round(t * SR))]; lines, words = [], []
for i, l in enumerate(par):
    bas = t
    for j, (x, b) in enumerate(l):
        if j: ses.append(np.zeros(round(.16 * SR))); t += round(.16 * SR) / SR
        y = hizlandir(x); k = (len(y) / SR) / (len(x) / SR)
        words += [dict(w=w, line=i, s=round(t + s * k, 3), e=round(t + e * k, 3)) for w, s, e in b['kelimeler']]
        ses.append(y); t += len(y) / SR
    lines.append(dict(i=i, text=S['lines'][i]['text'], start=round(bas, 3), end=round(t, 3)))
    g = round(S.get('gap', .18) * SR); ses.append(np.zeros(g)); t += g / SR
n = np.concatenate(ses); n *= .89 / max(.89, np.abs(n).max())
wavfile.write(P / 'public/data/narration.wav', SR, (n * 32767).astype(np.int16))
d = P / 'public/data'; (d / 'lines.json').write_text(json.dumps(dict(duration=round(lines[-1]['end'] + S.get('outro', 3), 3), lines=lines), ensure_ascii=False), encoding='utf8'); (d / 'words.json').write_text(json.dumps(words, ensure_ascii=False), encoding='utf8')
print('süre', round(lines[-1]['end'], 1), 'sn', len(words), 'kelime')
