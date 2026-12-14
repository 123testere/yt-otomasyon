# BizimBütçe · günlük Instagram kaydırmalı gönderi görevi

Kullanıcı kararı (2026-12-13): @bizimbutce.app Instagram hesabında **her gün otomatik** bir kaydırmalı gönderi. Onaylı şablon `uret.py`. Kullanıcı ekran görüntülerinin olduğu gibi kalmasını onayladı. İndirme çağrısı her zaman **bio'daki link**.

## Saat
- Hafta içi (Pzt–Cum): 20:30 TR
- Hafta sonu (Cmt–Paz): 10:00 TR

Bu görev **bulutta** (Claude bulut görevi, her gün) çalışır; bilgisayar kapalı olabilir. Her çalışmada **yarının** gönderisini hazırlayıp zamanla.
Geçmiş kaynağı **vidIQ**: `vidiq_social_post_list` ile @bizimbutce.app (29634623592872541) gönderilerini oku (zamanlanmış dahil). Yarının tarihinde zaten zamanlanmış/yayınlanmış gönderi varsa bitir. `gecmis.json` yalnız ilk 3 gönderinin kaydıdır.
Kurulum: `pip install -q pillow` (yoksa). Komutlarda `py` yerine `python3`.

## 0. Tutarlılık (her gönderide zorunlu)
- Tek uygulama: **BizimBütçe** (Google Play `com.aistudio.bizimbutce.vqrkfa`). Bio'daki link bu uygulamaya gider. Başka uygulama adı, rakip, başka mağaza linki ya da uygulamada olmayan özellik yazma; özellikler yalnız `uygulama.md`'den.
- Görsel kimlik sabit: `uret.py` şablonu, renkler, logo, alt bilgi. Ekran görüntüleri yalnız `kaynak/ekran1-4.png`.
- Ses tonu: sıcak, samimi, "sen" diliyle; çiftler/aileler. Son slayt ve açıklama her zaman bio'daki linke yönlendirir.

## 0.5 Tutan gönderinin versiyonları
Önce `vidiq_instagram_my_post_analytics` ile son 14 günün gönderilerinin kaydetme, paylaşma, erişim ve beğeni sayılarını oku. Araç kredi isterse ya da hata verirse bu adımı atla, 1. adıma geç.
- Bir gönderi, hesabın ortalama **kaydetme + paylaşma** sayısının **1,5 katını** geçtiyse "tutan" say.
- Tutan gönderi varsa haftada en fazla 3 günü onun **versiyonuna** ayır. Versiyon aynı kalıbı ve kancayı korur ama içerik yenidir: yeni örnek, yeni sayı, yeni senaryo, farklı ekran görüntüsü. Aynı slaytları kopyalama.
- Aynı gönderinin versiyonu art arda 2 günden fazla çıkmasın. Arada farklı türler dönsün.
- Açıklamanın sonuna görünmez not ekleme. Seçimi tek satır özette yaz: "versiyon: <kaynak gönderi>" ya da "yeni".

## 1. Konu
vidIQ'daki son 14 gönderinin açıklamalarını oku; konu ve tür tekrarlama. Türleri dönüşümlü kullan:
- **sorun → çözüm** (duygusal: ev içi para tartışması, ay sonu stresi, fatura unutma, abonelik tuzağı…)
- **özellik** (fiş okutma, banka bildirimi, ortak cüzdan, market listesi, kumbara, AI koç, kasko/MTV hatırlatma, raporlar)
- **kaydedilmelik bilgi** (bütçe kuralları, zarf metodu, 30 gün tasarruf meydan okuması, market tasarruf taktikleri, acil durum fonu hesabı…)
- **hikaye** (haftada en az 2): bir çiftin/ailenin yaşadığı para sorunu → uygulamayla nasıl düzeldiği. Etiket "BİR ÇİFTİN HİKAYESİ"; ilk slayt somut rakamlı şok cümle + merak ("Ta ki 6. slayttaki ekranı görene kadar…"); gerçek kullanıcı yorumu gibi sunma. Örnek: gonderiler/hikaye-340-lira.json
- **liste / hata** ("Bütçe tutarken yapılan 5 hata", "Evde para kaçıran 7 küçük alışkanlık")
Uygulamada olmayan özellik ya da yanlış finans bilgisi yazma (özellikler: `uygulama.md`). Rakam örnekleri gerçekçi TL.

## 2. Slaytlar
`gonderiler/<YYYY-MM-DD>-<kisa-ad>.json` yaz (`gonderiler/_ornek.json` şeması). 6–8 slayt: ilk `kanca`, son `cagri`, en az 1–2 `ekran`.
- Slayt yazılarında emoji kullanma (yazı tipi göstermiyor); emoji yalnız açıklamada.
- Yazılar kısa: başlık ≤ 8 kelime, alt ≤ 20 kelime.
- `ekran` numaraları: 1 = alınacaklar listesi, 2 = işlemler (banka bildirimi, BİM fişi), 3 = ortak özet / çift harcama dengesi / kumbara, 4 = Plus özellikleri (AI asistan, rapor, kumbara, fiş okut).
- `zemin: "KOYU"` vurgu slaytı için.
Çalıştır: `python3 uret.py gonderiler/<dosya>.json` → `cikti/<ad>/NN.jpg`. Üretilen slaytlardan en az ilki ve bir ekran slaytını Read ile gözle kontrol et (taşan yazı olmasın).

## 3. Yükle ve zamanla (vidIQ)
- Her JPEG için: `vidiq_upload_image` (image yok, fileName) → uploadUrl'e `curl -X PUT -H "Content-Type: image/jpeg" --data-binary @NN.jpg` → aynı aracı transferId ile çağır → imageId. Aynı anda en fazla 5 açık bağlantı.
- `vidiq_social_post_draft_create`: platform INSTAGRAM, platformAccountId `29634623592872541`, media sıralı, publishAt yarının saati (+03:00).
- Açıklama: kanca cümlesi + 3–4 emojili madde + "📲 Ücretsiz indirmek için bio'daki linke tıkla 👉 @bizimbutce.app" + etiketleme çağrısı + 10–12 Türkçe hashtag (#bizimbütçe her zaman).
- Kullanıcı her günkü gönderiyi otomatik paylaşmayı onayladı: taslak `ready: true` ise `vidiq_social_post_publish` ile zamanla.

## 3.5 X (Twitter) — vidIQ DEĞİL, kendi ücretsiz X anahtarlarımız
Kullanıcı kararı (2026-12-14): aynı gönderi X'te kişisel hesaptan da paylaşılır; kredi harcanmaz. vidIQ'ya X hedefi EKLEME.
Gönderimi GitHub Actions (`.github/workflows/bizimbutce-x.yml`) yapar; görev yalnız kuyruğa yazar:
1. `git fetch origin bizimbutce-x && git checkout -B bizimbutce-x origin/bizimbutce-x` (dal yoksa main'den oluştur).
2. Bu gönderinin `gonderiler/<dosya>.json`'unu aynı yola kopyala.
3. `slayt/bizimbutce/x-kuyruk/<YYYY-MM-DD>.json` yaz: `{"tarih","saat","metin","gonderi":"gonderiler/<dosya>.json"}`. Saat Instagram ile aynı.
   metin ≤ 280 karakter: kanca cümlesi + 1-2 satır + "📲 Google Play'de: BizimBütçe" + 2-3 hashtag. Link koyma.
4. Commit edip **yalnız** `bizimbutce-x` dalına push et. main'e dokunma. İlk 4 slayt X'e gider.

## 4. Bitir
main'e commit/push etme (geçmiş vidIQ'da). Tek istisna 3.5'teki bizimbutce-x dalı. Tek satır özet ver: tarih, konu, slayt sayısı, postId.
