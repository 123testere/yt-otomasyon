# YouTube Denetçisi · Kural Kitabı

Denetçi her gün yüklenen videoları ve kanalları inceler, YouTube'un resmi kurallarına ve kendi ölçümlerimize göre **aksiyon önerir**, kullanıcı onaylamadan hiçbir şeyi silmez, kapatmaz, yayından kaldırmaz. Veri: `node engine/src/denetci.js` → `denetim/AAAA-AA-GG.json` (git'e girmez) + Firestore `denetim/<tarih>`.

Bu kurallar Master Prompt v4'ün üstünde değil, yanında çalışır: v4 üretimden önce, denetçi yayından sonra bakar. İkisi çelişirse YouTube politikası (Bölüm A) kazanır.

## A. YouTube politikası (kaynaklı, kesin; ihlal = "KIRMIZI")

| Kod | Kural | Kaynak |
|---|---|---|
| A1 | Her video kendine ait bir hikâye, odak ya da fikir taşır. Aynı şablonda sadece konu kelimesi değişen seri ("Duell 22/30: Wer erntet die meisten X?") **inauthentic content** sayılır, para kazanamaz. | support.google.com/youtube/answer/1311392 (15 Tem 2025 güncellemesi) |
| A2 | Aynı arka plan müziği + tekrarlayan YZ görseli + YZ metniyle seri üretim spam'dir; "birkaç varyasyon" serbest. | answer/2801973 |
| A3 | Kaynak metni (haber, web sitesi) okumak "reused content"tir; özgün yorum, eğitim değeri ya da özgün kurgu şart. Haber Shorts'u = haberi anlatmak değil, ona bizim bakışımızı eklemek. | answer/1311392 |
| A4 | Başlık, kapak ve açıklama videonun içeriğiyle birebir uyuşur; her açıklama özgündür. Kapaktaki/başlıktaki şey videoda yoksa = yanıltıcı meta veri. | answer/2801973, answer/12948449 |
| A5 | Kanallar tek bir ağ olarak değerlendirilir ("coordinated networks of channels"). Aynı yorumu/öz tanıtımı kanallar arasında tekrarlama; para kazanmadan çıkarılan bir kanalın yerine yeni kanal açma. | answer/2801973, answer/1311392 |
| A6 | Sağlık, hukuk, finans, siyaset konusunda YZ karakterini uzman gibi sunma. | answer/1311392 |
| A7 | Çocuk kanalı: "deceptively educational", takip edilmesi zor, anahtar kelime doldurulmuş ya da otomatik üretilmiş izlenimi veren içerik YPP'den çıkarılma sebebidir. Kitle ayarı kasıtlı yapılır (COPPA). | answer/1311392, answer/9528076 |
| A8 | YZ beyanı ("AI use") yalnız gerçekçi içerik için zorunlu: gerçek kişiyi söylemediğini söylüyormuş gibi gösterme, gerçek olay/yerin değiştirilmiş görüntüsü, olmamış gerçekçi sahne, ana unsuru YZ müziği olan video. Tamamen animasyon ve **kendi sesini klonlayarak seslendirme** için gerekmez. Beyan izleyici kitlesini daraltmaz. | answer/14328491 |
| A9 | Sahte izlenme/abone/izlenme süresi yok; 90 gün içinde 3 uyarı = kanal kapanabilir. | answer/2801973, answer/1311392 |
| A10 | Beğen/yorum/abone istemek serbest; aynı "kanalıma bak" yorumunu çoğaltmak yasak. | answer/2801973 |

YouTube'un öneri sistemi resmi olarak şunlara bakar: izleme davranışı, beğeni/beğenmeme, abonelik, geri bildirim, **memnuniyet anketleri**, **kanal itibarı ve kalitesi** (youtube.com/howyoutubeworks/product-features/recommendations). Ağırlık ya da eşik açıklanmaz; bu yüzden Bölüm B'deki eşikler bizim verimizden çıkarılmış iç eşiklerdir.

## B. Performans eşikleri (iç ölçü; ihlal = "SARI", üst üste 3 kez = "KIRMIZI")

Shorts (yayından ≥48 saat sonra):
- **B1 kalma**: engagedViews / views < %55 → ilk 1-2 saniye zayıf (izleyici kaydırıp geçiyor).
- **B2 dağıtım**: izlenme < 300 → YouTube test grubundan sonra durdurmuş.
- **B3 etkileşim**: beğeni / 1.000 izlenme < 15.
Uzun video (≥7 gün):
- **B4 tıklanma**: kapak tıklama oranı < %3.
- **B5 tutma**: ortalama izleme yüzdesi < %30 ya da ortalama süre < 90 sn.
- **B6 dağıtım**: izlenme < 100.
Kanal (son 30 gün):
- **B7 şablon**: son 10 başlığın ortalama benzerliği ≥ 0,45 ya da "N/30" gibi numaralı tekrar kalıbı → A1 riski.
- **B8 düşüş**: son 7 günün izlenmesi önceki 3 haftanın haftalık ortalamasının yarısından az.
- **B9 dönüşüm**: 1.000 Shorts izlenmesi başına net abone < 1.

## C. Kanal kararları (öneri; kullanıcı onaylar)

- **DURDUR** (enabled:false, kanal silinmez; ilk videosu 25 günden yeni kanala önerilmez): 30 günde Shorts medyanı < 200 **ve** net abone < 20 **ve** 500'ü geçen hiçbir uzun video yok **ve** son 2 haftada format değiştirilmiş olmasına rağmen düzelme yok.
- **FORMAT DEĞİŞTİR**: B7 kırmızı ya da B1 üst üste 3 hafta sarı. Öneri somut olmalı: yeni açılış, yeni yapı, yeni başlık kalıbı, örnek 3 başlık.
- **SIKLIK AZALT**: günde 1'den fazla Shorts atan kanalda B1 ya da B2 sarıysa günde 1'e indir (az ve iyi > çok ve aynı).
- **BÜYÜT**: kanal medyanının 3 katından fazla izlenen video → aynı yaklaşımla devam videosu, gerekirse sıklık artır.
- **AÇ**: yeni kanal ancak mevcut ağda en az bir kanal YPP'ye (1.000 abone + 4.000 saat ya da 10 M Shorts izlenmesi/90 gün) yaklaşınca ya da kullanıcı isterse; A5'e dikkat (kapatılan kanalın kopyası açılmaz).
- **İÇERİK DÜZELT**: A4 ihlali (başlık/kapak videoda yok), A8 yanlış beyan, A7 çocuk kalite riski.

## D. Her video için denetim soruları (denetçi kendisi cevaplar)

1. İlk 1 saniyede ekranda ne var? Unvan kartı / logo / sakin giriş varsa → düzelt.
2. Bu video aynı kanalın son 10 videosundan neyle ayrılıyor? Cevap "sadece konu kelimesi" ise → A1.
3. Başlıktaki ve kapaktaki iddia videoda gösteriliyor mu? (A4)
4. İzleyiciye yorum yazdıracak bir soru/ikilem var mı?
5. Bilgi doğru mu, kaynağı açıklamada mı?
6. Çocuk kanalıysa: takip edilebilir mi, gerçekten öğretici mi, anahtar kelime doldurulmuş mu? (A7)
7. YZ beyanı doğru mu? (A8)

## E. Aksiyon akışı

1. Denetçi her sabah raporu üretir, her öneriye numara verir (D-1, D-2…), Firestore `denetim/<tarih>.oneriler[]` içine `durum: "onay-bekliyor"` ile yazar ve telefona bildirim gönderir.
2. Kullanıcı Claude'a "denetim onay D-1 D-3" ya da "denetim ret D-2" yazar.
3. Onaylanan öneri uygulanır (ayar değişikliği, senaryo kuralı, başlık/kapak değişikliği, kanal durdurma) ve `durum: "uygulandı"` yapılır. Reddedilen 30 gün tekrar önerilmez.
4. Geri alınamaz işlemler (video silme, kanal silme) önerilmez; en fazla "gizliye al" ya da "durdur".
