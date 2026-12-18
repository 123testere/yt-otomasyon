"""Uzun video kapakları (3840x2160): videodaki 4K karelerden, sol üstte 3 satır yazı, sağ alt boş.
Kullanım: python kapak.py <proje klasörü> <job.json>
Kareler önceden çizilmiş olmalı: out/kk-A.png, out/kk-B.png, out/kk-C.png (remotion still --scale=2).
job.kapaklar = [{"sn": 12.5, "satirlar": ["BÜYÜK YAZI", "ikinci satır", "üçüncü satır"]}, ...] (A, B, C sırası)."""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

P, J = sys.argv[1], sys.argv[2]
job = json.load(open(J, encoding='utf8'))
ADAY = ['C:/Windows/Fonts/palab.ttf', '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-bold.otf',
        '/usr/share/fonts/opentype/urw-base35/P052-Bold.otf', '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf']
F = next(f for f in ADAY if os.path.exists(f))


def yap(src, out, satirlar):
    im = Image.open(src).convert('RGB').resize((3840, 2160), Image.LANCZOS)
    sol = im.crop((0, 0, 1900, 1100)).convert('L')
    koyu = sum(sol.getdata()) / (1900 * 1100) < 110  # gece sahnesi mi?
    g = Image.new('L', im.size, 0)
    ImageDraw.Draw(g).ellipse((-1400, -1100, 2600, 1500), fill=170)
    g = g.filter(ImageFilter.GaussianBlur(220))
    im = Image.composite(Image.new('RGB', im.size, (8, 10, 18) if koyu else (250, 242, 225)), im, g)
    d = ImageDraw.Draw(im)
    renk = [(240, 200, 100), (245, 235, 215), (245, 235, 215)] if koyu else [(170, 40, 30), (60, 40, 25), (60, 40, 25)]
    kenar = (12, 8, 4) if koyu else (250, 242, 225)
    y = 150
    for s, r, boy in zip(satirlar, renk, [330, 260, 200]):
        f = ImageFont.truetype(F, boy)
        while d.textlength(s, font=f) > 2300 and boy > 120:  # sağ yarı boş kalsın
            boy -= 10
            f = ImageFont.truetype(F, boy)
        d.text((170, y), s, font=f, fill=r, stroke_width=14, stroke_fill=kenar)
        y += int(boy * 1.12)
    kanit = (job.get('kapak') or {}).get('kanit')
    if kanit:  # Kapak analizi 2026-12-18: rakam/çelişki rozeti (sağ üst, kırmızı)
        f = ImageFont.truetype(F, 170); t = str(kanit).upper()
        w = d.textlength(t, font=f); x0 = 3840 - 170 - w - 90
        d.rounded_rectangle((x0, 130, 3840 - 170, 130 + 260), radius=40, fill=(205, 38, 46))
        d.text((x0 + 45, 160), t, font=f, fill=(255, 255, 255))
    im.save(out, quality=92)


for x, k in zip('ABC', job['kapaklar']):
    yap(f'{P}/out/kk-{x}.png', f'{P}/out/kapak-{x}.jpg', k['satirlar'])
print('kapak tamam')
