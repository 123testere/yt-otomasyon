# BizimBütçe örnek kaydırmalı gönderiler (1080x1350). Çalıştır: py uret.py
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

K = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1350
YESIL, KOYU, MERCAN, NANE, KREM = (42, 128, 98), (12, 74, 55), (255, 138, 110), (234, 245, 239), (255, 248, 240)
def font(n, b=True):  # Inter (OFL, font/) her yerde aynı görünür: Windows ve bulut
    f = ImageFont.truetype(f'{K}/font/Inter.ttf', n); f.set_variation_by_name('Bold' if b else 'Regular'); return f
IKON = Image.open(f'{K}/kaynak/ikon.png').convert('RGBA')
EKRAN = {i: Image.open(f'{K}/kaynak/ekran{i}.png').convert('RGB') for i in (1, 2, 3, 4)}

def sar(d, metin, f, gen):
    satirlar = []
    for par in metin.split('\n'):
        s = ''
        for k in par.split():
            t = (s + ' ' + k).strip()
            if d.textlength(t, font=f) <= gen: s = t
            else: satirlar.append(s); s = k
        satirlar.append(s)
    return satirlar

def yaz(d, metin, f, y, renk, gen=920, ara=1.18, x=None):
    for s in sar(d, metin, f, gen):
        w = d.textlength(s, font=f)
        d.text(((W - w) / 2 if x is None else x, y), s, font=f, fill=renk)
        y += int(f.size * ara)
    return y

def telefon(i, yuk):
    e = EKRAN[i].crop((0, 95, 1080, 2400 - 40))
    oran = yuk / e.height; e = e.resize((int(e.width * oran), yuk))
    cer = 22
    t = Image.new('RGBA', (e.width + 2 * cer, e.height + 2 * cer), (0, 0, 0, 0))
    m = Image.new('L', t.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *t.size), 70, fill=255)
    t.paste((25, 30, 28), (0, 0), m)
    m2 = Image.new('L', e.size, 0); ImageDraw.Draw(m2).rounded_rectangle((0, 0, *e.size), 50, fill=255)
    t.paste(e, (cer, cer), m2)
    return t

def zemin(renk):
    im = Image.new('RGB', (W, H), renk)
    return im, ImageDraw.Draw(im)

def alt(im, d, no, top, koyu):
    r = (255, 255, 255) if koyu else KOYU
    ik = IKON.resize((64, 64)); im.paste(ik, (60, H - 100), ik)
    d.text((140, H - 90), 'BizimBütçe', font=font(36), fill=r)
    s = f'{no}/{top}'; d.text((W - 60 - d.textlength(s, font=font(32, False)), H - 86), s, font=font(32, False), fill=r)

def golge_yapistir(im, t, x, y):
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((x, y + 10, x + t.width, y + t.height), 70, fill=90)
    m = m.filter(ImageFilter.GaussianBlur(25))
    im.paste((0, 0, 0), (0, 0), m)
    im.paste(t, (x, y), t)

def slayt(tur, no, top, **a):
    if tur == 'kanca':
        im, d = zemin(KOYU)
        d.rounded_rectangle((60, 90, 60 + d.textlength(a['etiket'], font=font(34)) + 50, 160), 35, fill=MERCAN)
        d.text((85, 100), a['etiket'], font=font(34), fill=(255, 255, 255))
        y = yaz(d, a['baslik'], font(92), 260, (255, 255, 255), gen=950, x=60)
        yaz(d, a.get('alt', ''), font(44, False), y + 40, (190, 230, 215), gen=950, x=60)
        d.text((60, H - 200), 'Kaydır  →', font=font(44), fill=MERCAN)
        alt(im, d, no, top, True)
    elif tur == 'metin':
        im, d = zemin(a.get('zemin', NANE))
        koyu = a.get('zemin') == KOYU
        if 'buyuk' in a:
            d.text((60, 220), a['buyuk'], font=font(220), fill=MERCAN)
        y = yaz(d, a['baslik'], font(76), 520 if 'buyuk' in a else 430, (255, 255, 255) if koyu else KOYU, gen=960, x=60)
        yaz(d, a.get('alt', ''), font(46, False), y + 40, (190, 230, 215) if koyu else (60, 90, 80), gen=960, x=60)
        alt(im, d, no, top, koyu)
    elif tur == 'ekran':
        im, d = zemin(NANE)
        y = yaz(d, a['baslik'], font(64), 70, KOYU, gen=960)
        if a.get('alt'): y = yaz(d, a['alt'], font(38, False), y + 10, (60, 90, 80), gen=960)
        t = telefon(a['ekran'], H - y - 230)
        golge_yapistir(im, t, (W - t.width) // 2, y + 40)
        alt(im, d, no, top, False)
    elif tur == 'cagri':
        im, d = zemin(KOYU)
        ik = IKON.resize((260, 260)); m = Image.new('L', ik.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 260, 260), 60, fill=255)
        im.paste(ik, ((W - 260) // 2, 230), m)
        y = yaz(d, a['baslik'], font(80), 560, (255, 255, 255))
        y = yaz(d, a.get('alt', ''), font(44, False), y + 30, (190, 230, 215))
        b = 'İndirmek için bio’daki linke tıkla'; bw = d.textlength(b, font=font(44))
        d.rounded_rectangle(((W - bw) / 2 - 50, y + 70, (W + bw) / 2 + 50, y + 170), 50, fill=MERCAN)
        d.text(((W - bw) / 2, y + 90), b, font=font(44), fill=(255, 255, 255))
        alt(im, d, no, top, True)
    return im

GONDERI = {
    '1-ev-tartismasi': [
        ('kanca', dict(etiket='ÇİFTLER İÇİN', baslik='Ay sonu geldi:\n“Bu ay ne kadar harcadık?”', alt='Bu soru evde tartışma çıkarıyorsa, yalnız değilsiniz.')),
        ('metin', dict(buyuk='1', baslik='Herkes kendi cebinden harcıyor.', alt='Market sende, faturalar onda… Toplamı kimse bilmiyor.')),
        ('metin', dict(buyuk='2', baslik='Fişler cüzdanda kayboluyor.', alt='Ay sonunda “bu para nereye gitti?” sorusu kalıyor.')),
        ('ekran', dict(baslik='Tek cüzdan, iki kişi', alt='6 haneli kod ya da QR ile eşinle saniyeler içinde eşleş.', ekran=3)),
        ('ekran', dict(baslik='Her harcama kendiliğinden düşer', alt='Banka bildirimleri ve fişler otomatik eklenir.', ekran=2)),
        ('metin', dict(zemin=KOYU, baslik='Tartışma yok,\nplan var.', alt='Kim ne harcadı, ne kadar kaldı: ikiniz de aynı anda görürsünüz.')),
        ('cagri', dict(baslik='Bütçenizi birlikte yönetin', alt='Ücretsiz indir, eşini davet et.')),
    ],
    '2-market-zamlari': [
        ('kanca', dict(etiket='MARKET', baslik='Aynı süt geçen ay kaçaydı?', alt='Hatırlamıyorsun. Kimse hatırlamıyor. Ama telefonun hatırlayabilir.')),
        ('metin', dict(buyuk='1', baslik='Fişin fotoğrafını çek.', alt='BİM, A101, ŞOK, Migros, pazar, akaryakıt… hepsi olur.')),
        ('ekran', dict(baslik='Yapay zekâ her ürünü ayırır', alt='Tarih, tutar ve ürünler kendiliğinden gidere eklenir.', ekran=2)),
        ('metin', dict(buyuk='%', baslik='Hangi markette kaç lira?', alt='Ürün bazlı fiyat hafızası zamları ve en ucuz marketi gösterir.')),
        ('ekran', dict(baslik='Alınacaklar listesi de hazır', alt='“süt ekmek 2 kg domates” yaz, eşine anında bildirim gitsin.', ekran=1)),
        ('cagri', dict(baslik='Artık nereden alacağını biliyorsun', alt='Fişini okut, zammı yakala.')),
    ],
    '3-50-30-20': [
        ('kanca', dict(etiket='KAYDET', baslik='Maaşını 3’e böl,\nay sonunu rahat getir.', alt='50/30/20 kuralı: dünyanın en basit bütçe yöntemi.')),
        ('metin', dict(buyuk='%50', baslik='İhtiyaçlar', alt='Kira, faturalar, market, ulaşım, kredi taksiti.')),
        ('metin', dict(buyuk='%30', baslik='İstekler', alt='Dışarıda yemek, hobi, abonelikler, alışveriş.')),
        ('metin', dict(buyuk='%20', baslik='Birikim ve borç', alt='Acil durum fonu, tatil kumbarası, borç kapatma.')),
        ('metin', dict(zemin=KOYU, baslik='Örnek: 30.000 ₺ maaş', alt='15.000 ₺ ihtiyaç\n9.000 ₺ istek\n6.000 ₺ birikim')),
        ('ekran', dict(baslik='BizimBütçe bunu senin için hesaplar', alt='Hedef kumbarası kur, ne kadar kaldığını her gün gör.', ekran=3)),
        ('cagri', dict(baslik='Kaydet, ay başında lazım olacak', alt='Planı uygulamaya geçirmek için:')),
    ],
}

import sys, json
if len(sys.argv) > 1:  # py uret.py gonderiler/<ad>.json  → yalnız o gönderi
    j = json.load(open(sys.argv[1], encoding='utf8'))
    GONDERI = {j['ad']: [(x['tur'], {k: (KOYU if v == 'KOYU' else v) for k, v in x.items() if k != 'tur'}) for x in j['slaytlar']]}
for ad, sl in GONDERI.items():
    os.makedirs(f'{K}/cikti/{ad}', exist_ok=True)
    for i, (tur, a) in enumerate(sl, 1):
        im = slayt(tur, i, len(sl), **a)
        im.save(f'{K}/cikti/{ad}/{i:02d}.png'); im.save(f'{K}/cikti/{ad}/{i:02d}.jpg', quality=92)
    print(ad, len(sl), 'slayt')
