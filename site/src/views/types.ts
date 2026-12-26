import type { Locale } from '@/i18n/locales';
import type { RouteId } from '@/i18n/routes';

export interface ViewProps {
  locale: Locale;
  routeId: RouteId;
}
