// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Alan adı kesinleşince SITE_URL ortam değişkeni (veya bu satır) güncellenir.
const site = process.env.SITE_URL ?? 'https://nexora.example.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
      // Kök adres yalnızca yönlendirme yapar; 404 sayfası da haritaya girmez.
      filter: (page) =>
        page !== `${site}/` &&
        !page.endsWith('/404/') &&
        // Arama sayfası noindex olduğu için haritaya girmez.
        page !== `${site}/tr/ara/` &&
        page !== `${site}/en/search/`,
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
