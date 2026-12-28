/**
 * Araç girdilerinin bağlantının `#` (parça) kısmına yazılması ve oradan okunması.
 * Parça tarayıcıdan sunucuya gönderilmez; bu yüzden girdiler Nexora'ya iletilmez.
 * Burada yalnızca saf (DOM'suz) mantık var; DOM bağlama `ui.ts` içindedir.
 */

export type FieldKind = 'number' | 'time' | 'date' | 'select';

const KEY_RE = /^[A-Za-z0-9_-]{1,40}$/;
const NUMBER_RE = /^[0-9+\-.,eE\s]{0,30}$/;
const TIME_RE = /^\d{2}:\d{2}(:\d{2})?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Adresten gelen bir değerin alana yazılmasının güvenli olup olmadığı. */
export function isSafeValue(kind: FieldKind, value: string, allowed?: readonly string[]): boolean {
  if (kind === 'select') return !!allowed && allowed.includes(value);
  if (kind === 'time') return TIME_RE.test(value);
  if (kind === 'date') return DATE_RE.test(value);
  return NUMBER_RE.test(value);
}

/** { a: '1', b: '' } → "a=1&b=". Geçersiz anahtarlar atlanır. */
export function encodeState(fields: Record<string, string>): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(fields)) if (KEY_RE.test(k)) params.set(k, v);
  return params.toString();
}

/** "#a=1&b=" veya "a=1&b=" → { a: '1', b: '' }. Bozuk girdide boş nesne döner, hata fırlatmaz. */
export function decodeState(hash: string): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const params = new URLSearchParams(hash.replace(/^#/, ''));
    for (const [k, v] of params) if (KEY_RE.test(k) && v.length <= 64) out[k] = v;
  } catch {
    /* bozuk kodlama: yok say */
  }
  return out;
}

/** "Sonucu kopyala" metni: başlık, sonuç blokları, bağlantı. */
export function buildResultText(p: { title: string; url: string; blocks: readonly string[] }): string {
  const body = p.blocks.map((b) => b.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()).filter(Boolean);
  return [`Nexora – ${p.title}`, '', ...body.flatMap((b) => [b, '']), p.url].join('\n').trim();
}
