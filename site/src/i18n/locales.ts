/** Ajouter une langue ici, puis corriger les erreurs de `npm run check`. */
export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T> = Record<Locale, T>;

export const DEFAULT_LOCALE: Locale = 'es';

export const localeMeta: Record<Locale, { name: string; short: string; intl: string; og: string }> = {
  es: { name: 'Español', short: 'ES', intl: 'es-CO', og: 'es_CO' },
  en: { name: 'English', short: 'EN', intl: 'en-US', og: 'en_US' },
};
