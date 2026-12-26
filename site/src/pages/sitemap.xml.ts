import type { APIRoute } from 'astro';
import { DEFAULT_LOCALE, LOCALES } from '@/i18n/locales';
import { localizedPath, routeIds } from '@/i18n/routes';

/** Sitemap maison : @astrojs/sitemap ne relie pas les langues quand les slugs sont traduits. */
export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const urls = routeIds.flatMap((id) => {
    const alternates = [
      ...LOCALES.map((locale) => [locale, localizedPath(id, locale)] as const),
      ['x-default', localizedPath(id, DEFAULT_LOCALE)] as const,
    ]
      .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${absolute(path)}"/>`)
      .join('');
    return LOCALES.map((locale) => `<url><loc>${absolute(localizedPath(id, locale))}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
