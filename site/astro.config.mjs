import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  site: 'https://parapentecolombia.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // La CSP (public/_headers) interdit les scripts en ligne : Astro ne doit pas en insérer.
  vite: { build: { assetsInlineLimit: 0 } },
  env: {
    schema: {
      PUBLIC_SITE_ENV: envField.enum({
        context: 'client',
        access: 'public',
        values: ['preview', 'production'],
        default: 'preview',
      }),
      PUBLIC_API_MODE: envField.enum({
        context: 'client',
        access: 'public',
        values: ['off', 'mock', 'live'],
        default: 'off',
      }),
      PUBLIC_API_BASE_URL: envField.string({ context: 'client', access: 'public', default: '/api' }),
    },
  },
});
