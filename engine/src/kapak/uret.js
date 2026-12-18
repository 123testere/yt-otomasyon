// Ayrı kapak üreticisi: uzun videoda videodan ÖNCE çalışır. Kurallara uymayan kapakta video üretilmez (produce.js).
// Kapağı mevcut çizicilerle (dizi sahnesi / Thumb) çizer, üstüne kanıt rozetini (rakam/çelişki) ekler.
import fs from 'node:fs';
import path from 'node:path';
import { uzunKapak } from '../pipeline/cover.js';
import { run } from '../lib/util.js';
import { kapakHatalari } from './kurallar.js';

const FONTLAR = [
  '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
  'C:/Windows/Fonts/arialbd.ttf',
  '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
];
const fontYolu = () => FONTLAR.find((f) => fs.existsSync(f)) ?? null;
const ffKacir = (s) => String(s).replace(/\\/g, '\\\\').replace(/:/g, '\\:').replace(/'/g, '\u2019').replace(/%/g, '\\%');

// Sağ üst köşeye kırmızı zemin üstünde beyaz kanıt rozeti.
export async function rozetEkle(jpg, kanit) {
  const font = fontYolu();
  if (!font || !kanit) return jpg;
  const out = jpg.replace(/\.jpg$/, '-rozet.jpg');
  const f = font.replace(/^([A-Za-z]):/, '$1\\:');
  const text = ffKacir(String(kanit).toLocaleUpperCase('tr'));
  const vf = `drawtext=fontfile='${f}':text='${text}':fontcolor=white:fontsize=h*0.085:box=1:boxcolor=0xD7262E@0.96:boxborderw=h*0.022:x=w-tw-w*0.045:y=h*0.06`;
  await run('ffmpeg', ['-y', '-v', 'error', '-i', jpg, '-vf', vf, '-q:v', '3', out]);
  if (fs.statSync(out).size > 1.95 * 1024 * 1024) await run('ffmpeg', ['-y', '-v', 'error', '-i', jpg, '-vf', `scale=1920:-2,${vf}`, '-q:v', '4', out]);
  return out;
}

export class KapakHatasi extends Error {}

export async function kapakUret({ job, settings, dir, kontrol = true }) {
  if (kontrol) {
    const e = kapakHatalari(job);
    if (e.length) throw new KapakHatasi(`kapak kuralları: ${e.join('; ')}`);
  }
  fs.mkdirSync(dir, { recursive: true });
  // Kapak konusunu çiziciye ilet: yapay görselli formatlarda istem, dizide sahne + ifade
  const j = { ...job, thumbnailPrompt: [job.kapak?.konu, job.thumbnailPrompt].filter(Boolean).join(', ') };
  if (job.format === 'dizi' && job.kapak?.ifade) {
    j.kapak = { ...job.kapak, kadraj: job.kapak.kadraj ?? undefined };
  }
  const jpg = await uzunKapak({ job: j, settings, dir: path.join(dir, 'ham'), text: job.thumbnailText });
  if (!jpg) throw new KapakHatasi('kapak çizilemedi');
  // Dizi kapağı rozeti kendisi çizer (Dizi.jsx kapakRozet); diğerlerinde ffmpeg drawtext
  return job.format === 'dizi' ? jpg : rozetEkle(jpg, job.kapak?.kanit);
}
