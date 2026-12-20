export type CalcError = 'invalid' | 'negative' | 'zero' | 'range';
export type CalcResult<T> = { ok: true; value: T } | { ok: false; error: CalcError };

export const ok = <T>(value: T): CalcResult<T> => ({ ok: true, value });
export const fail = (error: CalcError): CalcResult<never> => ({ ok: false, error });

export const isFiniteNumber = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n);
