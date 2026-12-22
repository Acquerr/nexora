/**
 * Reklam durumu. Varsayılan olarak KAPALIDIR ve ancak dört koşul birlikte sağlandığında açılır:
 * açık bayrak, geçerli yayıncı kimliği, geçerli reklam birimi kimliği ve onay yönetimi (CMP) hazır bayrağı.
 * Hiçbir değer gizli değildir; hepsi herkese açık (PUBLIC_) ortam değişkenleridir.
 */
export interface AdsEnv {
  PUBLIC_ADS_ENABLED?: string;
  PUBLIC_ADSENSE_CLIENT?: string;
  PUBLIC_ADSENSE_SLOT?: string;
  PUBLIC_ADS_CMP_READY?: string;
}

export type AdsOffReason = 'disabled' | 'invalid-client' | 'invalid-slot' | 'no-cmp';
export type AdsState = { active: false; reason: AdsOffReason } | { active: true; client: string; slot: string };

export const CLIENT_PATTERN = /^ca-pub-\d{16}$/;
export const SLOT_PATTERN = /^\d{6,15}$/;

export function resolveAds(env: AdsEnv): AdsState {
  if (env.PUBLIC_ADS_ENABLED !== 'true') return { active: false, reason: 'disabled' };
  const client = env.PUBLIC_ADSENSE_CLIENT ?? '';
  if (!CLIENT_PATTERN.test(client)) return { active: false, reason: 'invalid-client' };
  const slot = env.PUBLIC_ADSENSE_SLOT ?? '';
  if (!SLOT_PATTERN.test(slot)) return { active: false, reason: 'invalid-slot' };
  // Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre için sertifikalı bir CMP kurulmadan reklam açılmaz.
  if (env.PUBLIC_ADS_CMP_READY !== 'true') return { active: false, reason: 'no-cmp' };
  return { active: true, client, slot };
}

export const ADS_UI = {
  tr: { label: 'Reklam' },
  en: { label: 'Advertisement' },
} as const;
