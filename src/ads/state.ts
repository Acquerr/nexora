import { resolveAds } from './config';

/** Derleme zamanında bir kez çözülür. Ortam değişkeni yoksa reklam kapalıdır. */
export const ADS = resolveAds({
  PUBLIC_ADS_ENABLED: import.meta.env.PUBLIC_ADS_ENABLED,
  PUBLIC_ADSENSE_CLIENT: import.meta.env.PUBLIC_ADSENSE_CLIENT,
  PUBLIC_ADSENSE_SLOT: import.meta.env.PUBLIC_ADSENSE_SLOT,
  PUBLIC_ADS_CMP_READY: import.meta.env.PUBLIC_ADS_CMP_READY,
});
