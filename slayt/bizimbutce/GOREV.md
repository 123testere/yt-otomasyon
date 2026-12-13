# BizimBütçe · günlük Instagram kaydırmalı gönderi görevi

Kullanıcı kararı (2026-12-13): @bizimbutce.app Instagram hesabında **her gün otomatik** bir kaydırmalı gönderi. Onaylı şablon `uret.py`. Kullanıcı ekran görüntülerinin olduğu gibi kalmasını onayladı. İndirme çağrısı her zaman **bio'daki link**.

## Saat
- Hafta içi (Pzt–Cum): 20:30 TR
- Hafta sonu (Cmt–Paz): 10:00 TR

Bu görev **bulutta** (Claude bulut görevi, her gün) çalışır; bilgisayar kapalı olabilir. Her çalışmada **yarının** gönderisini hazırlayıp zamanla.
Geçmiş kaynağı **vidIQ**: `vidiq_social_post_list` ile @bizimbutce.app (29634623592872541) gönderilerini oku (zamanlanmış dahil). Yarının tarihinde zaten zamanlanmış/yayınlanmış gönderi varsa bitir. `gecmis.json` yalnız ilk 3 gönderinin kaydıdır.
Kurulum: `pip install -q pillow` (yoksa). Komutlarda `py` yerine `python3`.

## 1. Konu
vidIQ'daki son 14 gönderinin açıklamalarını oku; konu ve tür tekrarlama. Türleri dönüşümlü kullan:
- **sorun → çözüm** (duygusal: ev içi para tartışması, ay sonu stresi, fatura unutma, abonelik tuzağı…)
- **özellik** (fiş okutma, banka bildirimi, ortak cüzdan, market listesi, kumbara, AI koç, kasko/MTV hatırlatma, raporlar)
- **kaydedilmelik bilgi** (bütçe kuralları, zarf metodu, 30 gün tasarruf meydan okuması, market tasarruf taktikleri, acil durum fonu hesabı…)
- **liste / hata** ("Bütçe tutarken yapılan 5 hata", "Evde para kaçıran 7 küçük alışkanlık")
Uygulamada olmayan özellik ya da yanlış finans bilgisi yazma (özellikler: `uygulama.md`). Rakam örnekleri gerçekçi TL.

## 2. Slaytlar
`gonderiler/<YYYY-MM-DD>-<kisa-ad>.json` yaz (`gonderiler/_ornek.json` şeması). 6–8 slayt: ilk `kanca`, son `cagri`, en az 1–2 `ekran`.
- Yazılar kısa: başlık ≤ 8 kelime, alt ≤ 20 kelime.
- `ekran` numaraları: 1 = alınacaklar listesi, 2 = işlemler (banka bildirimi, BİM fişi), 3 = ortak özet / çift harcama dengesi / kumbara, 4 = Plus özellikleri (AI asistan, rapor, kumbara, fiş okut).
- `zemin: "KOYU"` vurgu slaytı için.
Çalıştır: `python3 uret.py gonderiler/<dosya>.json` → `cikti/<ad>/NN.jpg`. Üretilen slaytlardan en az ilki ve bir ekran slaytını Read ile gözle kontrol et (taşan yazı olmasın).

## 3. Yükle ve zamanla (vidIQ)
- Her JPEG için: `vidiq_upload_image` (image yok, fileName) → uploadUrl'e `curl -X PUT -H "Content-Type: image/jpeg" --data-binary @NN.jpg` → aynı aracı transferId ile çağır → imageId. Aynı anda en fazla 5 açık bağlantı.
- `vidiq_social_post_draft_create`: platform INSTAGRAM, platformAccountId `29634623592872541`, media sıralı, publishAt yarının saati (+03:00).
- Açıklama: kanca cümlesi + 3–4 emojili madde + "📲 Ücretsiz indirmek için bio'daki linke tıkla 👉 @bizimbutce.app" + etiketleme çağrısı + 10–12 Türkçe hashtag (#bizimbütçe her zaman).
- Kullanıcı her günkü gönderiyi otomatik paylaşmayı onayladı: taslak `ready: true` ise `vidiq_social_post_publish` ile zamanla.

## 4. Bitir
Depoya hiçbir şey commit etme / push etme (geçmiş vidIQ'da tutulur). Tek satır özet ver: tarih, konu, slayt sayısı, postId.
