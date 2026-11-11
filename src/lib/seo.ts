import { site } from '@/lib/data/site'
import { showOpeningHoursJsonLd } from '@/lib/launch'
import { confirmed } from '@/lib/placeholder'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/**
 * CafeOrCoffeeShop JSON-LD. A field the owner has not confirmed is left out entirely, never published as
 * a placeholder. Geo and opening hours follow the same rule.
 */
export function cafeJsonLd(): Record<string, unknown> {
  const { lat, lng } = site.geo
  const url = confirmed(site.url)
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    ...(url ? { '@id': `${url}/#cafe`, url } : {}),
    name: site.name,
    description:
      'Calm café and all-day diner in Baner–Balewadi, Pune: slow coffee, matcha, wood-fired pizza and plates.',
    telephone: confirmed(site.phone.tel),
    email: confirmed(site.email),
    priceRange: confirmed(site.priceRange),
    address: {
      '@type': 'PostalAddress',
      streetAddress: confirmed(site.address.line),
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: confirmed(site.address.postalCode),
      addressCountry: site.address.country,
    },
    ...(lat !== null && lng !== null
      ? { geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } }
      : {}),
    ...(showOpeningHoursJsonLd(site.hoursConfirmed)
      ? {
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: DAYS,
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        }
      : {}),
    sameAs: confirmed(site.instagram.url) ? [site.instagram.url] : undefined,
    keywords:
      'café in Baner, café in Balewadi, cafe Baner Pune, all-day diner Pune, wood-fired pizza Baner, matcha Pune',
  }
}
