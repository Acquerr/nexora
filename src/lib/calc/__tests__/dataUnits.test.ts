import { describe, expect, it } from 'vitest';
import { convertData, convertToAll, toBits } from '../dataUnits';

const val = (r: ReturnType<typeof convertData>) => (r.ok ? r.value : NaN);

describe('dataUnits', () => {
  it('onluk: 1 GB = 1000 MB', () => expect(val(convertData(1, 'GB', 'MB'))).toBe(1000));
  it('ikili: 1 GiB = 1024 MiB', () => expect(val(convertData(1, 'GiB', 'MiB'))).toBe(1024));
  it('1 bayt = 8 bit', () => expect(val(convertData(1, 'B', 'bit'))).toBe(8));
  it('1 GB, GiB cinsinden yaklaşık 0,931', () => expect(val(convertData(1, 'GB', 'GiB'))).toBeCloseTo(0.9313225746, 9));
  it('1 TB = 1000 GB ve 1 TiB = 1024 GiB', () => {
    expect(val(convertData(1, 'TB', 'GB'))).toBe(1000);
    expect(val(convertData(1, 'TiB', 'GiB'))).toBe(1024);
  });
  it('1 MB = 8 Mbit', () => expect(val(convertData(1, 'MB', 'Mbit'))).toBe(8));
  it('sıfır geçerlidir', () => expect(val(convertData(0, 'GB', 'MB'))).toBe(0));
  it('aynı birime çevirme değeri korur', () => expect(val(convertData(123.5, 'MiB', 'MiB'))).toBeCloseTo(123.5, 10));
  it('negatif değeri reddeder', () => expect(convertData(-1, 'GB', 'MB')).toEqual({ ok: false, error: 'negative' }));
  it('NaN ve sonsuzu reddeder', () => {
    expect(convertData(NaN, 'GB', 'MB')).toEqual({ ok: false, error: 'invalid' });
    expect(convertData(Infinity, 'GB', 'MB')).toEqual({ ok: false, error: 'invalid' });
  });
  it('bilinmeyen birimi reddeder', () => {
    // @ts-expect-error bilerek geçersiz birim
    expect(convertData(1, 'XB', 'MB')).toEqual({ ok: false, error: 'invalid' });
  });
  it('taşan değeri range olarak bildirir', () => expect(toBits(Number.MAX_VALUE, 'PB')).toEqual({ ok: false, error: 'range' }));
  it('convertToAll tüm birimleri verir', () => {
    const r = convertToAll(1, 'GB');
    expect(r.ok && r.value.MB).toBe(1000);
    expect(r.ok && r.value.GiB).toBeCloseTo(0.9313225746, 9);
  });
});
