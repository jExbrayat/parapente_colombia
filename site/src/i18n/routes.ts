import { DEFAULT_LOCALE, type Locale, type Localized } from './locales';

/** Registre des pages. La clé est stable (c'est aussi l'ID d'offre envoyé à l'API), les slugs sont traduits. */
export const routes = {
  home: { es: '', en: '' },
  tandem: { es: 'parapente-bucaramanga', en: 'paragliding-bucaramanga' },
  'flight-classic': { es: 'parapente-bucaramanga/vuelo-clasico', en: 'paragliding-bucaramanga/classic-flight' },
  'flight-panoramic': { es: 'parapente-bucaramanga/vuelo-panoramico', en: 'paragliding-bucaramanga/panoramic-flight' },
  'flight-extreme': { es: 'parapente-bucaramanga/vuelo-extremo', en: 'paragliding-bucaramanga/extreme-flight' },
  sites: { es: 'sitios-de-vuelo', en: 'flying-sites' },
  'site-chicamocha': { es: 'sitios-de-vuelo/canon-del-chicamocha', en: 'flying-sites/chicamocha-canyon' },
  'site-san-gil': { es: 'sitios-de-vuelo/san-gil-curiti', en: 'flying-sites/san-gil-curiti' },
  'site-paramotor': { es: 'sitios-de-vuelo/paramotor', en: 'flying-sites/paramotor' },
  school: { es: 'escuela-de-parapente', en: 'paragliding-school' },
  'course-day': { es: 'escuela-de-parapente/un-dia-como-piloto', en: 'paragliding-school/pilot-for-a-day' },
  'course-novice': { es: 'escuela-de-parapente/licencia-piloto-novato', en: 'paragliding-school/novice-pilot-license' },
  'course-advanced': { es: 'escuela-de-parapente/cursos-avanzados', en: 'paragliding-school/advanced-courses' },
  gift: { es: 'tarjetas-de-regalo', en: 'gift-cards' },
  book: { es: 'reservar', en: 'book' },
  faq: { es: 'preguntas-frecuentes', en: 'faq' },
  about: { es: 'quienes-somos', en: 'about' },
  contact: { es: 'contacto', en: 'contact' },
  workshop: { es: 'taller', en: 'workshop' },
} as const satisfies Record<string, Localized<string>>;

export type RouteId = keyof typeof routes;
export const routeIds = Object.keys(routes) as RouteId[];

/** `/preguntas-frecuentes/`, `/en/faq/` : toujours avec un slash final. */
export function localizedPath(id: RouteId, locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : locale;
  const path = [prefix, routes[id][locale]].filter(Boolean).join('/');
  return path ? `/${path}/` : '/';
}

/** Lien de réservation avec une offre présélectionnée. */
export function bookingPath(locale: Locale, offer?: RouteId): string {
  return localizedPath('book', locale) + (offer ? `?offer=${offer}` : '');
}
