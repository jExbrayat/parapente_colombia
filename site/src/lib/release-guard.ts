import { PUBLIC_API_MODE, PUBLIC_SITE_ENV } from 'astro:env/client';
import { offers } from '@/data/offers';

/** Empêche de publier des données fictives ou des prix que la cliente n'a pas validés. */
export function assertReleasable(): void {
  if (import.meta.env.DEV) return;

  if (PUBLIC_API_MODE === 'mock') {
    throw new Error('PUBLIC_API_MODE=mock est réservé à `npm run dev`.');
  }
  if (PUBLIC_SITE_ENV === 'production') {
    const pending = offers.filter((offer) => !offer.confirmed).map((offer) => offer.route);
    if (pending.length) {
      throw new Error(
        `Offres à faire valider par la cliente avant la mise en ligne (src/data/offers.ts) : ${pending.join(', ')}`,
      );
    }
  }
}
