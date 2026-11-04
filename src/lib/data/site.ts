import type { LaunchMode } from '@/types'
import { HOURS } from '@/lib/hours'

// Every value marked TODO is unconfirmed. Replace it before launch. The closing list in README.md
// tracks them all.
export const site = {
  name: 'PAUSA',
  tagline: 'A moment to slow down',
  // TODO: switch to 'open' on launch day. 'pre-launch' hides prices and reservation options.
  launchMode: 'pre-launch' as LaunchMode,
  // TODO: set VITE_SITE_URL in .env.local (see .env.example)
  url: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://TODO-your-domain.example',
  address: {
    line: 'TODO: street address, Baner–Balewadi', // TODO
    locality: 'Baner–Balewadi',
    city: 'Pune',
    region: 'Maharashtra',
    postalCode: 'TODO: PIN code', // TODO
    country: 'IN',
  },
  // TODO: geo coordinates. JSON-LD omits geo until these are numbers.
  geo: { lat: null as number | null, lng: null as number | null },
  // Daily, IST. Confirm the hours before launch. Defined in src/lib/hours.ts.
  hours: HOURS,
  priceRange: 'TODO: ₹ price range', // TODO
  phone: { display: 'TODO: +91 00000 00000', tel: 'TODO' }, // TODO
  email: 'TODO: hello@example.com', // TODO
  whatsapp: {
    number: 'TODO', // digits only, country code included
    message: 'Hi PAUSA, I would like to know more.',
  },
  instagram: {
    handle: 'TODO', // TODO: confirm the handle
    url: 'https://www.instagram.com/TODO/',
  },
  // TODO: confirm the place name the map should show
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=PAUSA%20cafe%20Baner%20Pune',
  mapsEmbed: 'https://www.google.com/maps?q=PAUSA%20cafe%20Baner%20Pune&output=embed',
  // TODO: add public/menu/PAUSA-menu.pdf and set this to '/menu/PAUSA-menu.pdf'
  menuPdfUrl: null as string | null,
  // Formspree URL, or a /api/contact function that accepts JSON POST. TODO: set VITE_CONTACT_ENDPOINT.
  contactEndpoint:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
    'TODO: https://formspree.io/f/xxxx',
} as const

export function whatsappUrl(message: string = site.whatsapp.message): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export const telUrl = (): string => `tel:${site.phone.tel}`
export const mailUrl = (): string => `mailto:${site.email}`
