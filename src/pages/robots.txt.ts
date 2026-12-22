import type { APIRoute } from 'astro';

/** robots.txt, Sitemap adresini SITE_URL'den üretir; alan adı değişince elle düzenlemeye gerek kalmaz. */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://nexora.example.com');
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', base).href}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
