import { HOURS } from '@/lib/hours'
import { resolveLaunchMode } from '@/lib/launch'

// Every value marked TODO is unconfirmed. Replace it before launch. The closing list in README.md
// tracks them all.
export const site = {
  name: 'PAUSA',
  tagline: 'A moment to slow down',
  // TODO: switch the default to 'open' on launch day. 'pre-launch' hides prices and reservations.
  // VITE_LAUNCH_MODE=open overrides it for one build (the open-mode e2e run uses this).
  launchMode: resolveLaunchMode(import.meta.env.VITE_LAUNCH_MODE as string | undefined),
  // TODO: confirm the opening hours with the owner. Until then, structured data omits them.
  hoursConfirmed: false,
  // Consent, mirrored in docs/permissions.md. scripts/check-launch.ts fails a launch build if they disagree.
  consent: {
    // TODO: barista photo. Stays out of the gallery until the team member's consent is recorded.
    baristaPhoto: false,
  },
  // TODO: set VITE_SITE_URL in .env.local (see .env.example)
  url: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://TODO-your-domain.example',
  address: {
    line: 'Samrudhi 6, Ram Indu Park Rd, near Balewadi High Street', // from the Google Business listing; owner to confirm
    locality: 'Baner–Balewadi',
    city: 'Pune',
    region: 'Maharashtra',
    postalCode: '411045', // from the Google Business listing
    country: 'IN',
  },
  // TODO: geo coordinates. JSON-LD omits geo until these are numbers.
  geo: { lat: null as number | null, lng: null as number | null },
  // Daily, IST. Confirm the hours before launch. Defined in src/lib/hours.ts.
  hours: HOURS,
  priceRange: '₹400–600', // per person, from the Google Business listing
  phone: { display: '097303 18798', tel: '+919730318798' }, // from the Google Business listing; owner to confirm
  email: 'TODO: hello@example.com', // TODO
  whatsapp: {
    number: 'TODO', // digits only, country code included
    message: 'Hi PAUSA, I would like to know more.',
  },
  // From the brief's business information (the official Instagram profile)
  instagram: {
    handle: 'pausapune',
    url: 'https://www.instagram.com/pausapune/',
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
