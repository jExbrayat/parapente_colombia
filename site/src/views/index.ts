import type { RouteId } from '@/i18n/routes';
import AboutView from './AboutView.astro';
import BookingView from './BookingView.astro';
import ContactView from './ContactView.astro';
import FaqView from './FaqView.astro';
import GiftCardView from './GiftCardView.astro';
import HomeView from './HomeView.astro';
import OfferView from './OfferView.astro';
import SchoolView from './SchoolView.astro';
import SitesView from './SitesView.astro';
import TandemView from './TandemView.astro';
import WorkshopView from './WorkshopView.astro';

/** Une route sans vue ne compile pas. */
export const views = {
  home: HomeView,
  tandem: TandemView,
  'flight-classic': OfferView,
  'flight-panoramic': OfferView,
  'flight-extreme': OfferView,
  sites: SitesView,
  'site-chicamocha': OfferView,
  'site-san-gil': OfferView,
  'site-paramotor': OfferView,
  school: SchoolView,
  'course-day': OfferView,
  'course-novice': OfferView,
  'course-advanced': OfferView,
  gift: GiftCardView,
  book: BookingView,
  faq: FaqView,
  about: AboutView,
  contact: ContactView,
  workshop: WorkshopView,
} satisfies Record<RouteId, unknown>;
