# BizimBütçe · günlük Reels videosu

Kullanıcı kararı (2027-01-02): kaydırmalı gönderilere **ek olarak** her gün otomatik bir video; paylaşmak için ayrıca sorma.
Saat: her gün **18:00** (+03:00). Her çalışmada **yarının** videosunu hazırla; o saatte video zaten zamanlanmışsa atla.

## 1. Senaryo
`slayt/bizimbutce/videolar/<YYYY-AA-GG>-<kisa-ad>.json` yaz (ad: küçük harf, Türkçe harfsiz). Şema örneği: `videolar/_ornek.json`. Örneği kopyalama.
- 12–30 sn, 5–7 sahne. İlk sahne `kanca`, son sahne `cagri`, arada en az bir `ekran`.
- Sahne türleri: `kanca` (baslik, alt, emoji) · `sohbet` (baslik, mesajlar [["A"|"B", yazı]], en çok 6) · `liste` (baslik, maddeler [[emoji, ad, tutar]], toplam) · `sayi` (ust, deger, alt) · `ekran` (baslik, bildirimler [[emoji, ad, tutar]], en çok 3; gider eksi) · `kumbara` (baslik, ad, emoji, biriken, hedef) · `cagri` (baslik, alt).
- `*kelime*` renkli kutu olur, `\n` satır böler. Kanca satırı ≤17, diğer başlık satırı ≤24 harf.
- Kanca ilk saniyede anlaşılır bir soru ya da şaşırtan iddia; cevabı ikinci yarıda. Son sahne yoruma davet eden bir soru.
- Hesaplar tutmalı (aylık toplam × 12 = yıllık). Yalnız `uygulama.md`'deki özellikler. Gerçek kullanıcı yorumu gibi sunma.
- Son 14 videonun konusunu tekrarlama; o günün kaydırmalı gönderileriyle aynı konu olmasın. Sahne sırasını da günden güne değiştir.
- Denetle: `node slayt/bizimbutce/video/reel.mjs <dosya.json> x.mp4 --sina`

## 2. Çizdir
`bash slayt/bizimbutce/video-gonder.sh <ad>` (komut süre sınırını 10 dk yap). GitHub'da çizilir, sonunda mp4 adresi yazılır.
"HAZIR DEĞİL" derse en çok iki kez `bash slayt/bizimbutce/video-gonder.sh <ad> bekle` çalıştır. Yine olmazsa videoyu atla, özette yaz.

## 3. Zamanla
- `vidiq_video_upload` (`url`: mp4 adresi) → uploadId. Hazır değilse aynı uploadId ile yeniden sor.
- `vidiq_social_post_draft_create`: INSTAGRAM, platformAccountId `29634623592872541`, media tek video (`id`: uploadId, Reel), publishAt yarın 18:00. Açıklama kuralları `GOREV.md` 3. bölümdeki gibi.
- Taslak `ready: true` ise `vidiq_social_post_publish`.
