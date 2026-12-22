import { describe, expect, it } from 'vitest';
import { resolveAds } from './config';

const full = { PUBLIC_ADS_ENABLED: 'true', PUBLIC_ADSENSE_CLIENT: 'ca-pub-1234567890123456', PUBLIC_ADSENSE_SLOT: '1234567890', PUBLIC_ADS_CMP_READY: 'true' };

describe('resolveAds', () => {
  it('varsayılan (boş ortam) kapalı', () => expect(resolveAds({})).toEqual({ active: false, reason: 'disabled' }));
  it('bayrak true değilse kapalı', () => {
    for (const v of ['false', 'TRUE', '1', 'yes', '']) expect(resolveAds({ ...full, PUBLIC_ADS_ENABLED: v })).toEqual({ active: false, reason: 'disabled' });
  });
  it('geçersiz yayıncı kimliği', () => {
    for (const v of [undefined, '', 'ca-pub-123', 'pub-1234567890123456', 'ca-pub-12345678901234567', 'ca-pub-123456789012345a'])
      expect(resolveAds({ ...full, PUBLIC_ADSENSE_CLIENT: v })).toEqual({ active: false, reason: 'invalid-client' });
  });
  it('geçersiz reklam birimi kimliği', () => {
    for (const v of [undefined, '', '12345', 'abc123456', '1234567890123456'])
      expect(resolveAds({ ...full, PUBLIC_ADSENSE_SLOT: v })).toEqual({ active: false, reason: 'invalid-slot' });
  });
  it('CMP hazır değilse kapalı', () => {
    for (const v of [undefined, 'false', 'TRUE'])
      expect(resolveAds({ ...full, PUBLIC_ADS_CMP_READY: v })).toEqual({ active: false, reason: 'no-cmp' });
  });
  it('dört koşul birlikte sağlanınca açık', () => {
    expect(resolveAds(full)).toEqual({ active: true, client: 'ca-pub-1234567890123456', slot: '1234567890' });
  });
});
