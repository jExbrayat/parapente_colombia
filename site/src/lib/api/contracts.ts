/** Contrats entre le site et le futur backend. Le site n'envoie jamais de prix : le serveur le relit en base. */
import type { Locale } from '@/i18n/locales';
import type { RouteId } from '@/i18n/routes';

export interface AvailabilityQuery {
  offer: RouteId;
  /** `YYYY-MM`, à l'heure de Bogotá. */
  month: string;
}
export interface Slot {
  id: string;
  /** ISO 8601, UTC. */
  startsAt: string;
  remaining: number;
}
export interface AvailabilityResponse {
  offer: RouteId;
  month: string;
  slots: Slot[];
}

export type Attribution = Partial<
  Record<'utm_source' | 'utm_medium' | 'utm_campaign' | 'utm_content' | 'utm_term', string>
>;
export interface Customer {
  name: string;
  email: string;
  /** E.164, par exemple +573001234567. */
  phone: string;
}
interface Consent {
  accepted: true;
  version: string;
}

export interface CreateBookingRequest {
  offer: RouteId;
  slotId: string;
  seats: number;
  customer: Customer;
  locale: Locale;
  /** Déclaration d'aptitude (poids, santé), sans détail médical. */
  meetsRequirements: true;
  consent: Consent;
  attribution: Attribution;
}
export interface CreateBookingResponse {
  publicToken: string;
  status: 'pending_confirmation' | 'pending_payment' | 'confirmed';
  totalCents: number;
  /** Étape 2 : page de paiement Wompi. */
  checkoutUrl?: string;
}

export interface CreateGiftCardRequest {
  offer: RouteId;
  seats: number;
  recipientName: string;
  message?: string;
  buyer: Customer;
  locale: Locale;
  consent: Consent;
  attribution: Attribution;
}
export interface CreateGiftCardResponse {
  publicToken: string;
  status: 'pending_payment' | 'issued';
  totalCents: number;
  checkoutUrl?: string;
}

export type ApiErrorCode =
  | 'slot_unavailable'
  | 'validation'
  | 'rate_limited'
  | 'network'
  | 'timeout'
  | 'invalid_response'
  | 'server';
export interface ApiErrorBody {
  error: { code: ApiErrorCode; fields?: Record<string, string> };
}
