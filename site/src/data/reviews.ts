import type { Locale } from '@/i18n/locales';

/** Avis réels uniquement, copiés avec l'accord de leur auteur. Vide : le site renvoie vers la fiche Google. */
export interface Review {
  author: string;
  text: string;
  lang: Locale;
  source: string;
}

export const reviews: readonly Review[] = [];
