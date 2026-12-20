export type ParseResult = { ok: true; value: number } | { ok: false; reason: 'empty' | 'invalid' };

/**
 * Kullanıcının yazdığı sayıyı çözer. Hem "1,5" hem "1.5" kabul edilir.
 * Kurallar:
 * - Boşluklar yok sayılır.
 * - Hem nokta hem virgül varsa, SON görünen ayırıcı ondalık ayırıcıdır, diğeri binlik ayırıcıdır.
 * - Tek tür ayırıcı birden fazla kez geçiyorsa binlik ayırıcıdır ("1.234.567").
 * - Tek bir ayırıcı varsa ondalık ayırıcıdır ("1.500" → 1,5; "1,500" → 1,5).
 */
export function parseNumberInput(raw: string): ParseResult {
  const s = raw.replace(/[\s\u00a0\u202f]/g, '');
  if (s === '') return { ok: false, reason: 'empty' };
  if (!/^[+-]?(\d[\d.,]*|[.,]\d+)(e[+-]?\d+)?$/i.test(s)) return { ok: false, reason: 'invalid' };

  const [mantissa, exp = ''] = s.split(/e/i);
  const lastDot = mantissa.lastIndexOf('.');
  const lastComma = mantissa.lastIndexOf(',');
  const dots = (mantissa.match(/\./g) ?? []).length;
  const commas = (mantissa.match(/,/g) ?? []).length;

  let normalized: string;
  if (lastDot !== -1 && lastComma !== -1) {
    const decimal = lastDot > lastComma ? '.' : ',';
    const thousands = decimal === '.' ? ',' : '.';
    normalized = mantissa.split(thousands).join('').replace(decimal, '.');
  } else if (dots > 1) {
    normalized = mantissa.split('.').join('');
  } else if (commas > 1) {
    normalized = mantissa.split(',').join('');
  } else {
    normalized = mantissa.replace(',', '.');
  }
  const n = Number(exp ? `${normalized}e${exp}` : normalized);
  return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, reason: 'invalid' };
}
