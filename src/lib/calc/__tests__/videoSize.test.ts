import { describe, expect, it } from 'vitest';
import { mediaFileBytes, targetBitrate } from '../videoSize';

describe('mediaFileBytes', () => {
  it('10 Mb/sn video, 2 saat = 9.000.000.000 bayt', () => {
    expect(mediaFileBytes({ videoBps: 10e6, seconds: 7200 })).toEqual({ ok: true, value: 9e9 });
  });
  it('384 kb/sn ses, 2 saat = 345.600.000 bayt', () => {
    expect(mediaFileBytes({ videoBps: 0, audioBps: 384e3, seconds: 7200 })).toEqual({ ok: true, value: 345.6e6 });
  });
  it('10 Mb/sn video + iki ses akışı (2 × 384 kb/sn), 2 saat = 9.691.200.000 bayt', () => {
    const r = mediaFileBytes({ videoBps: 10e6, audioBps: 2 * 384e3, seconds: 7200 });
    expect(r.ok && Math.round(r.value)).toBe(9691200000);
  });
  it('8 Mb/sn + 192 kb/sn, 90 dk = 5.529.600.000 bayt ≈ 5,150 GiB', () => {
    const r = mediaFileBytes({ videoBps: 8e6, audioBps: 192e3, seconds: 5400 });
    expect(r.ok && Math.round(r.value)).toBe(5529600000);
    expect(r.ok && (r.value / 1024 ** 3).toFixed(3)).toBe('5.150');
  });
  it('süre 0 → zero', () => expect(mediaFileBytes({ videoBps: 1, seconds: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif → negative', () => {
    expect(mediaFileBytes({ videoBps: -1, seconds: 1 })).toEqual({ ok: false, error: 'negative' });
    expect(mediaFileBytes({ videoBps: 1, audioBps: -1, seconds: 1 })).toEqual({ ok: false, error: 'negative' });
    expect(mediaFileBytes({ videoBps: 1, seconds: -1 })).toEqual({ ok: false, error: 'negative' });
  });
  it('NaN → invalid', () => expect(mediaFileBytes({ videoBps: NaN, seconds: 1 })).toEqual({ ok: false, error: 'invalid' }));
  it('sıfır bit hızı → 0 bayt', () => expect(mediaFileBytes({ videoBps: 0, seconds: 10 })).toEqual({ ok: true, value: 0 }));
});

describe('targetBitrate', () => {
  it('9,8 GB, 2 saat ≈ 10,889 Mb/sn', () => {
    const r = targetBitrate({ size: 9.8, sizeUnit: 'GB', seconds: 7200 });
    expect(r.ok && (r.value.totalBps / 1e6).toFixed(3)).toBe('10.889');
  });
  it('4 GB, 90 dk, 192 kb/sn ses: toplam ≈ 5,926 Mb/sn, video ≈ 5,734 Mb/sn', () => {
    const r = targetBitrate({ size: 4, sizeUnit: 'GB', seconds: 5400, audioBps: 192e3 });
    expect(r.ok && (r.value.totalBps / 1e6).toFixed(3)).toBe('5.926');
    expect(r.ok && (r.value.videoBps / 1e6).toFixed(3)).toBe('5.734');
  });
  it('ikili birim: 1 GiB, 1 saat', () => {
    const r = targetBitrate({ size: 1, sizeUnit: 'GiB', seconds: 3600 });
    expect(r.ok && Math.round(r.value.totalBps)).toBe(Math.round((1024 ** 3 * 8) / 3600));
  });
  it('ses toplamdan büyükse → range', () => {
    expect(targetBitrate({ size: 1, sizeUnit: 'MB', seconds: 1000, audioBps: 1e6 })).toEqual({ ok: false, error: 'range' });
  });
  it('süre 0 → zero', () => expect(targetBitrate({ size: 1, sizeUnit: 'MB', seconds: 0 })).toEqual({ ok: false, error: 'zero' }));
  it('negatif boyut → negative', () => expect(targetBitrate({ size: -1, sizeUnit: 'MB', seconds: 10 })).toEqual({ ok: false, error: 'negative' }));
  it('boyut 0 → range (görüntüye bit kalmaz)', () => expect(targetBitrate({ size: 0, sizeUnit: 'MB', seconds: 10 })).toEqual({ ok: false, error: 'range' }));
});
