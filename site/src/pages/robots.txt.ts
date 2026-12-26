import type { APIRoute } from 'astro';
import { PUBLIC_SITE_ENV } from 'astro:env/client';

/** En preview, l'exploration reste permise : Google doit pouvoir lire la balise `noindex`. */
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (PUBLIC_SITE_ENV === 'production') lines.push('', `Sitemap: ${new URL('/sitemap.xml', site).href}`);
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
