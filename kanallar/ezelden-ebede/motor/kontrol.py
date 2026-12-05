"""Boş kare denetimi: videodan her N saniyede bir kare alır, kâğıt/gece zemininden ayrışan "mürekkep" oranını ölçer.
Kullanım: python kontrol.py video.mp4 [aralik_sn=3] [ffmpeg=ffmpeg]
Çıkış kodu 1: ilk 1,5 sn sonrası bir karede çizim yok (kamera boşluğa kaymış ya da sahne eksik)."""
import subprocess, sys, json, tempfile, glob, os
import numpy as np
from PIL import Image

video = sys.argv[1]
ara = float(sys.argv[2]) if len(sys.argv) > 2 else 3.0
ff = sys.argv[3] if len(sys.argv) > 3 else 'ffmpeg'
h, m, s = subprocess.run([ff, '-i', video], capture_output=True, text=True, errors='replace').stderr.split('Duration: ')[1].split(',')[0].split(':')
dur = int(h) * 3600 + int(m) * 60 + float(s)
d = tempfile.mkdtemp()
subprocess.run([ff, '-v', 'error', '-i', video, '-r', str(1 / ara), '-s', '320x180', os.path.join(d, 'k%05d.png')], check=True)
bos, sonuc = [], []
for i, f in enumerate(sorted(glob.glob(os.path.join(d, 'k*.png')))):
    t = i * ara + ara / 2
    k = np.asarray(Image.open(f).convert('RGB')).astype(int)
    H = k.shape[0]
    orta = k[int(H * 0.12): int(H * 0.86)]  # üst şerit (bölüm/kanal adı) ve alt şerit (altyazı) hariç
    zemin = np.median(orta.reshape(-1, 3), axis=0)
    oran = float((np.abs(orta - zemin).sum(axis=2) > 60).mean())
    sonuc.append((round(t, 1), round(oran * 100, 2)))
    if 1.5 <= t <= dur - 1 and oran < 0.004:
        bos.append(round(t, 1))
print(json.dumps({'sure': round(dur, 1), 'murekkep_yuzde': sonuc, 'bos': bos}, ensure_ascii=False))
sys.exit(1 if bos else 0)
