import { describe, expect, it } from 'vitest';
import { parseNumberInput } from '../parseNumber';

const v = (s: string) => parseNumberInput(s);

describe('parseNumberInput', () => {
  it('tam sayı', () => expect(v('42')).toEqual({ ok: true, value: 42 }));
  it('ondalık nokta', () => expect(v('1.5')).toEqual({ ok: true, value: 1.5 }));
  it('ondalık virgül', () => expect(v('1,5')).toEqual({ ok: true, value: 1.5 }));
  it('binlik nokta + ondalık virgül (TR)', () => expect(v('1.234,56')).toEqual({ ok: true, value: 1234.56 }));
  it('binlik virgül + ondalık nokta (EN)', () => expect(v('1,234.56')).toEqual({ ok: true, value: 1234.56 }));
  it('tekrarlı nokta binliktir', () => expect(v('1.234.567')).toEqual({ ok: true, value: 1234567 }));
  it('tekrarlı virgül binliktir', () => expect(v('1,234,567')).toEqual({ ok: true, value: 1234567 }));
  it('tek ayırıcı ondalıktır', () => expect(v('1.500')).toEqual({ ok: true, value: 1.5 }));
  it('boşluklar yok sayılır', () => expect(v(' 1 000 ')).toEqual({ ok: true, value: 1000 }));
  it('negatif', () => expect(v('-3,5')).toEqual({ ok: true, value: -3.5 }));
  it('üstel gösterim', () => expect(v('1e3')).toEqual({ ok: true, value: 1000 }));
  it('baştaki ondalık ayırıcı', () => expect(v(',5')).toEqual({ ok: true, value: 0.5 }));
  it('boş', () => expect(v('  ')).toEqual({ ok: false, reason: 'empty' }));
  it('harf geçersiz', () => expect(v('abc')).toEqual({ ok: false, reason: 'invalid' }));
  it('karışık metin geçersiz', () => expect(v('12abc')).toEqual({ ok: false, reason: 'invalid' }));
  it('yalnızca ayırıcı geçersiz', () => expect(v('.')).toEqual({ ok: false, reason: 'invalid' }));
  it('taşan üs geçersiz', () => expect(v('1e999')).toEqual({ ok: false, reason: 'invalid' }));
});
