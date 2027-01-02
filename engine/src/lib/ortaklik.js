// ElevenLabs ortaklık (affiliate) bağlantısı — kullanıcı kararı 2026-12-08: bütün kanalların bütün videolarının açıklamasında olacak.
// upload() ve çeviri açıklamaları bunu kendiliğinden ekler; senaryolara yazmaya gerek yok.
export const ELEVENLABS_ORTAKLIK = 'https://try.elevenlabs.io/65kv3z6h7oo7';

const SATIR = {
  tr: `🎙️ Yapay zekâ seslendirme aracı: ElevenLabs → ${ELEVENLABS_ORTAKLIK} (ortaklık bağlantısı)`,
  de: `🎙️ Sprecherstimme: ElevenLabs → ${ELEVENLABS_ORTAKLIK} (Affiliate-Link)`,
  en: `🎙️ Voiceover: ElevenLabs → ${ELEVENLABS_ORTAKLIK} (affiliate link)`,
};

export function ortaklikSatiri(dil) {
  return SATIR[String(dil ?? 'en').slice(0, 2)] ?? SATIR.en;
}

// Açıklamaya bir kez ekler (zaten varsa dokunmaz).
export function ortaklikEkle(aciklama, dil) {
  const metin = String(aciklama ?? '').trim();
  if (metin.includes(ELEVENLABS_ORTAKLIK)) return metin;
  return [metin, ortaklikSatiri(dil)].filter(Boolean).join('\n\n');
}
