/** Seul fichier qui connaît les URL du backend. Contrats : src/lib/api/contracts.ts */
import { PUBLIC_API_BASE_URL, PUBLIC_API_MODE } from 'astro:env/client';

export const API_MODE = PUBLIC_API_MODE;
export const API_TIMEOUT_MS = 10_000;

const base = PUBLIC_API_BASE_URL.replace(/\/$/, '');

export const endpoints = {
  /** GET ?offer=<RouteId>&month=YYYY-MM */
  availability: `${base}/availability`,
  /** POST */
  bookings: `${base}/bookings`,
  /** POST */
  giftCards: `${base}/gift-cards`,
} as const;

/** Seul hôte vers lequel le site accepte d'envoyer un client pour payer. */
export const CHECKOUT_HOST = 'checkout.wompi.co';

/** Version du texte d'autorisation de données, envoyée avec chaque réservation. */
export const CONSENT_VERSION = '2026-12-draft';
