import { parseNumberInput } from '../lib/parseNumber';
import type { Lang } from '../i18n/utils';
import { decodeState, encodeState, isSafeValue, type FieldKind } from './shareState';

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

type Field = HTMLInputElement | HTMLSelectElement;

/**
 * Araç girdilerini bağlantının `#` kısmıyla eşler (bkz. shareState.ts).
 * - Açılışta `#` içindeki geçerli değerler alanlara yazılır; geçersiz olanlar yok sayılır.
 * - Kullanıcı bir şey değiştirince `#` güncellenir (açılışta dokunulmaz, adres temiz kalır).
 */
function bindState(root: HTMLElement) {
  const fields = [...root.querySelectorAll<Field>('input[id], select[id]')].filter((f) => !(f instanceof HTMLInputElement && f.type === 'hidden'));
  const defaults = new Map(fields.map((f) => [f.id, f instanceof HTMLSelectElement ? [...f.options].find((o) => o.defaultSelected)?.value ?? f.options[0]?.value ?? '' : f.defaultValue]));

  const kindOf = (f: Field): FieldKind => (f instanceof HTMLSelectElement ? 'select' : f.type === 'time' ? 'time' : f.type === 'date' ? 'date' : 'number');

  const apply = () => {
    const state = decodeState(location.hash);
    for (const f of fields) {
      if (!(f.id in state)) continue;
      const v = state[f.id];
      const allowed = f instanceof HTMLSelectElement ? [...f.options].map((o) => o.value) : undefined;
      if (isSafeValue(kindOf(f), v, allowed)) f.value = v;
    }
  };
  const write = () => {
    const hash = encodeState(Object.fromEntries(fields.map((f) => [f.id, f.value])));
    history.replaceState(null, '', `${location.pathname}${location.search}#${hash}`);
  };
  const reset = () => {
    for (const f of fields) f.value = defaults.get(f.id) ?? '';
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  };
  return { apply, write, reset };
}

/**
 * Girdi değiştikçe `run` çalıştırılır; ilk açılışta da bir kez çalışır.
 * Ayrıca girdileri bağlantıyla paylaşılabilir yapar ve "nexora:write" / "nexora:reset" olaylarını dinler.
 */
export function bindInputs(root: HTMLElement, run: () => void): void {
  const state = bindState(root);
  state.apply();
  const onUserChange = () => {
    run();
    state.write();
  };
  root.addEventListener('input', onUserChange);
  root.addEventListener('change', onUserChange);
  root.addEventListener('nexora:write', () => state.write());
  root.addEventListener('nexora:reset', () => {
    state.reset();
    run();
  });
  run();
}
