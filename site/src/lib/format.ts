import { localeMeta, type Locale } from '@/i18n/locales';

export const TIME_ZONE = 'America/Bogota';

/** Montants en centimes, comme dans l'API : 13_000_000 → « $130.000 ». */
export function formatAmount(cents: number, locale: Locale): string {
  return `$${new Intl.NumberFormat(localeMeta[locale].intl, { maximumFractionDigits: 0 }).format(cents / 100)}`;
}

/** Date civile `YYYY-MM-DD`. Midi à Bogotá évite le décalage d'un jour. */
export function formatDay(day: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: TIME_ZONE,
  }).format(new Date(`${day}T12:00:00-05:00`));
}

export function formatTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

/** Instant ISO → date civile `YYYY-MM-DD` à Bogotá. */
export function bogotaDay(instant: string | Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: TIME_ZONE,
  }).format(new Date(instant));
}
