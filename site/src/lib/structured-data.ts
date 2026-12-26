import { site } from '@/config/site';
import type { Offer } from '@/data/offers';
import { faqSections } from '@/data/faq';
import type { Locale } from '@/i18n/locales';

export type JsonLdObject = Record<string, unknown>;

export function businessSchema(siteUrl: URL, image: string): JsonLdObject {
  const { address } = site;
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    '@id': new URL('/#business', siteUrl).href,
    name: site.name,
    url: siteUrl.href,
    image,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    hasMap: site.mapsUrl,
    sameAs: site.social.map(({ url }) => url),
  };
}

export function offerSchema(offer: Offer, locale: Locale, url: URL, image: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offer.name[locale],
    description: offer.summary[locale],
    image,
    url: url.href,
    brand: { '@type': 'Brand', name: site.name },
    // Un prix non validé par la cliente n'est pas communiqué aux moteurs de recherche.
    ...(offer.confirmed && {
      offers: { '@type': 'Offer', price: offer.price.cents / 100, priceCurrency: 'COP', url: url.href },
    }),
  };
}

export function breadcrumbSchema(items: readonly { name: string; url: URL }[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, url }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url.href,
    })),
  };
}

export function faqSchema(locale: Locale): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqSections
      .flatMap((section) => section.items)
      .map(({ question, answer }) => ({
        '@type': 'Question',
        name: question[locale],
        acceptedAnswer: { '@type': 'Answer', text: answer[locale] },
      })),
  };
}
