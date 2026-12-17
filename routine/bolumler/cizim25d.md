## 2.5D Shorts formatı (`needed.json` öğesinde `"format": "cizim25d"` varsa) — Lamba Altında, kullanıcı kararı 2026-12-15

Kanalın Shorts'u artık eski ansiklopedi çizimi DEĞİL: **üstte 2.5D çizgi film dünyası** (boyalı 3B mekânlar, kahverengi mürekkep çizgisi, sürekli hareketli kamera, kelime kelime altyazı), **altta Nur Bey'in gece köşesi** (motor kendisi çizer; Nur Bey 3B dünyaya KONMAZ). Dosyaya `"format": "cizim25d"` yaz.
**Örnek (kullanıcı onaylı, aynı yapıda yaz):** `kanallar/lamba-altinda/ornek-25d.json` (Devrim). Yazmadan önce oku.

Neden (28 gün verisi): izleyicilerin %55'i ilk saniyelerde kaydırıyor, ort. izleme %50, 32–43 sn videolar yarıda bırakılıyor, 24–26 sn olanlar %57–60 izleniyor, paylaşım %0,05.

### Senaryo kuralları (doğrulayıcı reddeder)
1. **20–28 sn, 4–8 sahne**, her sahne bir cümle (en fazla iki kısa cümle) ve yeni bir kadraj.
2. **İlk cümle şaşırtan bir İDDİA**, soru değil: "Türkiye'nin ilk yerli otomobili, ilk gün yolda kaldı." Selam, "bugün", "biliyor muydunuz", kanal adı yok. İlk kare: hareket eden nesne yakın planda + dev pano/tabela yazısı (iddianın rakamı).
3. **Merak sona kadar:** cevap/sürpriz son üçte birde ("Benzini bitmişti."); ortada açılmaz.
4. **Kapanış:** son iki sahnede izleyiciye kişisel tek soru ("Sizin evde o yıllardan kalan bir eşya var mı?") + **TAM BİR çağrı**, videoya göre dönüşümlü: "Bunu bilmeyen bir arkadaşına gönder." ya da "Serinin devamı için abone ol." Videonun ortasında çağrı yok. `"kapanis": {"soru": "≤70", "alt": "Yorumlara yaz"}` köşede görünür.
5. **Döngü:** son sahne ilk cümleye bağlanır ("Çünkü Türkiye'nin ilk yerli otomobili…") ve kamerası `"@0"` (açılış çekimini tekrarlar).
6. `"rozet": "Evindeki Eşyanın Sırrı #N"` (N = bu serideki sıra). Konuların %70'i Türkiye/nostalji: eski eşya, yerli marka, ilkler.
7. Rakam ve yıllar metinde rakamla yazılır (seslendirme okur); her bilgi doğrulanmış olmalı (`kaynaklar`).
8. Shorts'ta `ilgiliVideo` gerekmez (uzun video üretimi durdu); `soru` (A/B) alanı kullanılmaz.

### Alanlar
- `dunya` (zorunlu, ≤24.000 karakter): bütün mekânları kuran three.js kodu. Her mekân ayrı x konumunda (0, 40, 80, 120, 160…). Kullanılabilenler (örnekteki gibi):
  - `L` (makeLook), `THREE`, `scene`, `camera`, `rnd` (tohumlu rastgele; **Math.random yasak**), `tex(w,h,(g,W,H)=>{…},[tekrarX,tekrarY])` boyalı doku, `brush`, `shade`, `line`, `paint({color, map, roughness, metalness})`, `add(geometri, malzeme, [x,y,z])`, `box(w,h,d,malzeme,[x,y,z])`, `INK`, `mix([..],[..],k)` (dizi), `lp(a,b,k)` (sayı), `smooth`, `ease`, `at(t,a,b)`.
  - Hazır yardımcılar: `yaz(w, h, arkaRenk, [[yazı, boy, renk?], …])` tabela/pano dokusu, `duz(renk)` düz malzeme.
  - İnsan: `L.person({seed, top, topShade, hat: false, apron: null, face: 'happy'|'smirk'|'shock', tie, collar, buttons, zip, hair}, [x,0,z], boy?)`. **Her insanda `hat: false, apron: null`** (yoksa aşçı şapkası çıkar).
  - Toz/kıvılcım/buhar: `L.dust(adet, [min], [max], renk, boy, opaklık)`. Işık: `scene.add(new THREE.PointLight(…))`; güneş + gölge örnekteki gibi.
  - Sürekli hareket için `dunyaHareket = (t) => { … }` ata (bayrak dalgalanması, buhar, toz).
  - Tabela/pano yazıları dikey kadraja sığsın: dar ve 2–4 satır (geniş tek satır kesilir).
  - Nesne gerçeğe benzesin: arabayı `THREE.Shape` + `ExtrudeGeometry` ile gövde, cam, far, tekerlek olarak kur (örnekteki `araba()`); kutudan cip yapma.
- `scenes[]`: `narration`, `kamera` (zorunlu), `ifade` (Nur Bey: anlatiyor/merakli/saskin/gulumsuyor/kahkaha/dusunceli/endiseli/gururlu), `poz` (dik/egil/isaret/kutlama), isteğe bağlı `zoom` ({start, creep, punches: [[saniye, güç, süre]]}; saniye sahne başından).
- `kamera`: o sahnenin kamera kodu, her karede çalışır. Değişkenler: `t` (video saniyesi), `k` (sahne içi 0→1), `u` (sahne başından saniye), `w('kelime')` (kelimenin sahnedeki saniyesi). `camera.position.set(...)` + `camera.lookAt(...)` zorunlu; karakter hareketi `L.face(kişi); L.act(kişi, {reach, lean, wave, tilt, face, blink})`. **Söylenen anda olur:** sayaçlar, ibreler, düşen/duran nesneler `w('kelime')` ile o kelimede başlar (örnekte `w('Benzini')` anında ibre E'ye iner). Bir sahne içinde `u` ile 2 kadraj kullanılabilir (yakın → geniş). `"@n"`: n. sahnenin (0'dan) kamerasını tekrarlar.
- Kamera dikey (9:16) kadrajdır ve görüntünün üstten ~%70'i görünür (altı Nur Bey köşesi): ana nesneyi kadrajın üst-orta kısmına koy, altyazı ekranın ~%70 yüksekliğinde.

Motor: `engine/src/pipeline/build-25d.js` (motor `engine/cartoon25d`, gizli Chrome). Ses: kanalın ElevenLabs sesi + müzik yatağı (müziksiz video yok).
