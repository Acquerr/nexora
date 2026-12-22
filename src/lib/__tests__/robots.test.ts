import { describe, expect, it } from 'vitest';
import { GET } from '../../pages/robots.txt';

const call = async (site?: string) => {
  const res = await (GET as unknown as (c: { site?: URL }) => Response)({ site: site ? new URL(site) : undefined });
  return { res, text: await res.text() };
};

describe('robots.txt', () => {
  it('Sitemap adresi site adresinden üretilir', async () => {
    const { text } = await call('https://ornek.org');
    expect(text).toContain('Sitemap: https://ornek.org/sitemap-index.xml');
  });
  it('alt yolu olan site adresinde de kökten üretir', async () => {
    const { text } = await call('https://ornek.org/alt/');
    expect(text).toContain('Sitemap: https://ornek.org/sitemap-index.xml');
  });
  it('herkese izin verir ve düz metin döner', async () => {
    const { res, text } = await call('https://ornek.org');
    expect(text).toContain('User-agent: *\nAllow: /');
    expect(res.headers.get('content-type')).toContain('text/plain');
  });
  it('site tanımsızsa yer tutucuya düşer, hata vermez', async () => {
    const { text } = await call();
    expect(text).toContain('Sitemap: https://');
  });
});
