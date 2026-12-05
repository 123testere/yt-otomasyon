from PIL import Image, ImageDraw, ImageFont, ImageFilter
F = 'C:/Windows/Fonts/palab.ttf'
def yap(src, out, satirlar, renkler, konum='ust', kutu=(384, 110, 3456, 1838), kenar=(12, 8, 4)):
    im = Image.open(src).convert('RGB')
    im = im.crop(kutu).resize((3840, 2160), Image.LANCZOS)
    kat = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(kat)
    # okunurluk için sol üstte yumuşak karartma
    g = Image.new('L', im.size, 0)
    if kenar[0] > 200: g = g
    gd = ImageDraw.Draw(g); gd.ellipse((-1400, -1100, 2600, 1500), fill=170); g = g.filter(ImageFilter.GaussianBlur(220))
    im = Image.composite(Image.new('RGB', im.size, (250, 242, 225) if kenar[0] > 200 else (8, 10, 18)), im, g)
    d = ImageDraw.Draw(im)
    y = 150
    for s, renk, boy in zip(satirlar, renkler, [330, 260, 200]):
        f = ImageFont.truetype(F, boy)
        d.text((170, y), s, font=f, fill=renk, stroke_width=14, stroke_fill=kenar)
        y += int(boy * 1.12)
    im.save(out, quality=92)
yap('out/kk1005.png', 'out/kapak-A.jpg', ['TEK CÜMLE', 'Allah insandan', 'ne istiyor?'], [(240, 200, 100), (245, 235, 215), (245, 235, 215)], kutu=(480, 330, 3360, 1950))
yap('out/kk10290.png', 'out/kapak-B.jpg', ['UZUN LİSTE Mİ?', 'yoksa', 'tek bir cümle mi?'], [(170, 40, 30), (60, 40, 25), (60, 40, 25)], kenar=(250, 242, 225))
yap('out/kk5600.png', 'out/kapak-C.jpg', ['HEPSİ AYNI', 'Bütün peygamberler', 'aynı şeyi söyledi'], [(170, 40, 30), (60, 40, 25), (60, 40, 25)], kenar=(250, 242, 225))
print('ok')
