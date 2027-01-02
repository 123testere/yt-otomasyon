// Kapak karesinin numarası: node kapak-an.mjs <proje> <job.json> <sıra 0-2>
// kapaklar[].satir = satır numarası (önerilen): kare, o satırın çizimi bitip kamera ayrılmadan hemen önce alınır; ses süresi değişse de kaymaz.
// kapaklar[].sn = eski biçim (sabit saniye).
import fs from 'fs';
const [, , P, J, i] = process.argv;
const k = JSON.parse(fs.readFileSync(J, 'utf8')).kapaklar[+i];
const { lines, duration } = JSON.parse(fs.readFileSync(P + '/public/data/lines.json', 'utf8'));
const sn = k.satir !== undefined ? lines[k.satir].end - 0.42 : k.sn;
if (!(sn > 0 && sn < duration)) throw new Error('kapak anı video dışında: ' + sn);
console.log(Math.round(sn * 30));
