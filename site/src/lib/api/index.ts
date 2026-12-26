/** Point d'entrée de l'API. Les formulaires n'appellent jamais `fetch` directement. */
import { API_MODE, endpoints } from '@/config/api';
import { getJson, isRecord, postJson } from './client';
import type {
  AvailabilityQuery,
  AvailabilityResponse,
  CreateBookingRequest,
  CreateBookingResponse,
  CreateGiftCardRequest,
  CreateGiftCardResponse,
} from './contracts';

export { ApiError } from './client';

export interface Api {
  getAvailability(query: AvailabilityQuery): Promise<AvailabilityResponse>;
  createBooking(body: CreateBookingRequest, idempotencyKey: string): Promise<CreateBookingResponse>;
  createGiftCard(body: CreateGiftCardRequest, idempotencyKey: string): Promise<CreateGiftCardResponse>;
}

const isAvailability = (value: unknown): value is AvailabilityResponse =>
  isRecord(value) &&
  Array.isArray(value.slots) &&
  value.slots.every(
    (slot) =>
      isRecord(slot) &&
      typeof slot.id === 'string' &&
      typeof slot.startsAt === 'string' &&
      !Number.isNaN(Date.parse(slot.startsAt)) &&
      typeof slot.remaining === 'number',
  );

const isOrder =
  <T extends { status: string }>(statuses: readonly T['status'][]) =>
  (value: unknown): value is T =>
    isRecord(value) &&
    typeof value.publicToken === 'string' &&
    typeof value.totalCents === 'number' &&
    statuses.some((status) => status === value.status);

const isBooking = isOrder<CreateBookingResponse>(['pending_confirmation', 'pending_payment', 'confirmed']);
const isGiftCard = isOrder<CreateGiftCardResponse>(['pending_payment', 'issued']);

const liveApi: Api = {
  getAvailability: ({ offer, month }) => getJson(endpoints.availability, { offer, month }, isAvailability),
  createBooking: (body, key) => postJson(endpoints.bookings, body, key, isBooking),
  createGiftCard: (body, key) => postJson(endpoints.giftCards, body, key, isGiftCard),
};

/** `null` en mode `off` : pas de backend, le formulaire prépare une demande WhatsApp. */
export async function loadApi(): Promise<Api | null> {
  if (import.meta.env.DEV && API_MODE === 'mock') return (await import('./mock')).mockApi;
  return API_MODE === 'live' ? liveApi : null;
}
