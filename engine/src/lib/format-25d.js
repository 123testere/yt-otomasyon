// 2.5D Shorts formatı (Lamba Altında, kullanıcı kararı 2026-12-15; routine/bolumler/cizim25d.md).
// Veri: izlemeye devam eden %45, ort. izleme %50, paylaşım %0,05 → iddia açılışı, 20–28 sn, cevap sonda, döngü, tek çağrı.
const IFADELER = ['anlatiyor', 'merakli', 'saskin', 'gulumsuyor', 'kahkaha', 'dusunceli', 'endiseli', 'gururlu'];
const POZLAR = ['dik', 'egil', 'isaret', 'kutlama'];
const CAGRI = /arkadaşına gönder|arkadaşınla paylaş|birine gönder|paylaş|abone ol/i;
const YASAK = /Math\.random|Date\.now|new Date|\bfetch\s*\(|\bimport\s*\(|document\.cookie|localStorage|XMLHttpRequest|WebSocket|\bwhile\s*\(/;
const metinler = (job) => (job.scenes ?? []).map((s) => String(s.narration ?? ''));

export function format25dHatalari(job) {
  const e = [];
  const sc = Array.isArray(job.scenes) ? job.scenes : [];
  if (sc.length < 4 || sc.length > 8) e.push(`2.5D: 4-8 sahne olmalı (${sc.length} var); her sahne bir cümle, yeni kadraj`);
  if (!(typeof job.dunya === 'string' && job.dunya.trim().length > 200)) e.push('2.5D: "dunya" kodu eksik: mekânları three.js ile kur (routine/bolumler/cizim25d.md)');
  else {
    if (job.dunya.length > 24000) e.push(`2.5D: dunya kodu en fazla 24000 karakter (${job.dunya.length})`);
    if (YASAK.test(job.dunya)) e.push('2.5D: dunya kodunda Math.random/Date/fetch/import/while yasak (L.rnd kullan)');
  }
  sc.forEach((s, i) => {
    const k = String(s.kamera ?? '').trim();
    if (!k) e.push(`sahne ${i + 1}: "kamera" kodu eksik (camera.position.set + camera.lookAt) ya da "@n" (n. sahnenin kamerasını tekrar et)`);
    else if (!/^@\d+$/.test(k)) {
      if (!/camera\.(position|lookAt)/.test(k)) e.push(`sahne ${i + 1}: kamera kodu camera.position / camera.lookAt kullanmalı`);
      if (YASAK.test(k)) e.push(`sahne ${i + 1}: kamera kodunda Math.random/Date/fetch/import/while yasak`);
      if (k.length > 3000) e.push(`sahne ${i + 1}: kamera kodu en fazla 3000 karakter`);
    } else if (Number(k.slice(1)) >= i) e.push(`sahne ${i + 1}: "${k}" yalnız önceki bir sahneyi gösterebilir (0'dan sayılır)`);
    if (s.ifade != null && !IFADELER.includes(s.ifade)) e.push(`sahne ${i + 1}: ifade ${IFADELER.join('/')} olmalı`);
    if (s.poz != null && !POZLAR.includes(s.poz)) e.push(`sahne ${i + 1}: poz ${POZLAR.join('/')} olmalı`);
  });
  const m = metinler(job);
  if (m.length) {
    // 1) İlk cümle iddia: soru değil
    if (/\?/.test(m[0])) e.push('2.5D: ilk cümle soru değil, şaşırtan bir İDDİA olmalı ("Türkiye\'nin ilk otomobili 129 günde yapıldı, bir günde durdu.")');
    if (/^(merhaba|selam|bugün|biliyor muydunuz)/i.test(m[0].trim())) e.push('2.5D: selam/tanıtım/"bugün" ile açılış yok; doğrudan iddia');
    // 3) Tek çağrı, sonda
    const cagrilar = m.map((x, i) => (CAGRI.test(x) ? i : -1)).filter((i) => i >= 0);
    if (cagrilar.length !== 1) e.push(`2.5D: tam bir kapanış çağrısı olmalı ("Bunu bilmeyen bir arkadaşına gönder" ya da "Serinin devamı için abone ol"); ${cagrilar.length} var`);
    else if (cagrilar[0] < m.length - 2) e.push('2.5D: çağrı videonun ortasında olmaz; son iki sahneden birinde');
    // Kişisel soru sonda
    if (!m.slice(-2).some((x) => /\?/.test(x))) e.push('2.5D: son iki sahnede izleyiciye kişisel bir soru sor ("Sizin evde o yıllardan kalan bir eşya var mı?")');
    if (!(job.kapanis && typeof job.kapanis.soru === 'string' && job.kapanis.soru.trim() && job.kapanis.soru.length <= 70)) e.push('2.5D: "kapanis": { "soru": "≤70 karakter", "alt": "Yorumlara yaz" } (köşede görünür)');
    // 4) Döngü: son cümle ilk cümledeki bir kelimeye bağlanır
    const kok = (x) => String(x).toLocaleLowerCase('tr').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 4).map((w) => w.slice(0, 5));
    const ilk = new Set(kok(m[0]));
    if (!kok(m.at(-1)).some((w) => ilk.has(w))) e.push('2.5D: son cümle ilk cümleye bağlanmalı (döngü: "Çünkü Türkiye\'nin ilk otomobili…"); son sahnenin kamerası "@0" olabilir');
  }
  // Seri rozeti
  if (!(typeof job.rozet === 'string' && /#\d+/.test(job.rozet) && job.rozet.length <= 32)) e.push('2.5D: "rozet": "Evindeki Eşyanın Sırrı #N" (≤32)');
  return e;
}
