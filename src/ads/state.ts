import { resolveAds } from './config';

/** Derleme zamanında bir kez çözülür. Ortam değişkeni yoksa reklam kapalıdır. */
export const ADS = resolveAds(import.meta.env);
