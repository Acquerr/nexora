import type { Lang } from '../i18n/utils';

const LOCALES: Record<Lang, string> = { tr: 'tr-TR', en: 'en-US' };

/** Okunaklı sayı biçimi: en çok 7 anlamlı basamak; çok büyük/küçük değerlerde bilimsel gösterim. */
export function formatNumber(n: number, lang: Lang, maxSignificant = 7): string {
  if (!Number.isFinite(n)) return '–';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e15 || abs < 1e-4) {
    const [m, e] = n.toExponential(maxSignificant - 1).split('e');
    const mant = new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: maxSignificant - 1 }).format(Number(m));
    return `${mant} × 10${toSuperscript(String(Number(e)))}`;
  }
  return new Intl.NumberFormat(LOCALES[lang], { maximumSignificantDigits: maxSignificant }).format(n);
}

/** Para/tutar biçimi: her zaman 2 ondalık basamak. */
export function formatMoney(n: number, lang: Lang): string {
  if (!Number.isFinite(n)) return '–';
  return new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
function toSuperscript(s: string): string {
  return [...s].map((c) => SUP[c] ?? c).join('');
}

/** Tam sayı sayacı (örn. sığan dosya sayısı): 2^53'e kadar tam gösterilir, üstü bilimsel gösterim. */
export function formatInteger(n: number, lang: Lang): string {
  if (!Number.isFinite(n)) return '–';
  if (Math.abs(n) > Number.MAX_SAFE_INTEGER) return formatNumber(n, lang);
  return new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: 0 }).format(n);
}
