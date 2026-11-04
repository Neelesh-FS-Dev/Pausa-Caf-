import { site } from '@/lib/data/site'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** CafeOrCoffeeShop JSON-LD. Geo is omitted until the coordinates are confirmed. */
export function cafeJsonLd(): Record<string, unknown> {
  const { lat, lng } = site.geo
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    '@id': `${site.url}/#cafe`,
    name: site.name,
    description:
      'Calm café and all-day diner in Baner–Balewadi, Pune: slow coffee, matcha, wood-fired pizza and plates.',
    url: site.url,
    telephone: site.phone.tel,
    email: site.email,
    priceRange: site.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.line,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    ...(lat !== null && lng !== null
      ? { geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } }
      : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAYS,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    sameAs: [site.instagram.url],
    keywords:
      'café in Baner, café in Balewadi, cafe Baner Pune, all-day diner Pune, wood-fired pizza Baner, matcha Pune',
  }
}
