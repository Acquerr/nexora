import { parseNumberInput } from '../lib/parseNumber';
import type { Lang } from '../i18n/utils';

export type ErrorKey = 'empty' | 'invalid' | 'negative' | 'zero' | 'range';
export type ErrorMessages = Record<ErrorKey, string>;

/** Aracın kök öğesindeki data-lang ve data-errors özelliklerini okur. */
export function readContext(root: HTMLElement): { lang: Lang; errors: ErrorMessages } {
  const lang = root.dataset.lang === 'en' ? 'en' : 'tr';
  const errors = JSON.parse(root.dataset.errors ?? '{}') as ErrorMessages;
  return { lang, errors };
}

export function readNumber(input: HTMLInputElement): { ok: true; value: number } | { ok: false; reason: 'empty' | 'invalid' } {
  return parseNumberInput(input.value);
}

/** Bir alanın hata durumunu ayarlar: aria-invalid, hata metni ve canlı bölge. */
export function setFieldError(input: HTMLInputElement, errorEl: HTMLElement, message: string | null): void {
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }
}

/** Girdi değiştikçe `run` çalıştırılır; ilk açılışta da bir kez çalışır. */
export function bindInputs(root: HTMLElement, run: () => void): void {
  root.addEventListener('input', run);
  root.addEventListener('change', run);
  run();
}
