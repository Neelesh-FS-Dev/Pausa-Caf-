import type { EventItem } from '@/types'

// Real dated events go here. The list is empty until dates are confirmed, so nothing is announced early.
export const events: EventItem[] = []

// Planned formats, shown while no dates are set. Each is an idea with no date, price or booking,
// and the page labels them as "dates to be announced". Photos are Pausa's own.
export const plannedFormats = [
  {
    id: 'coffee-workshop',
    title: 'Coffee workshop',
    body: 'A slow session on pouring and latte art, with a cup at the end.',
    photo: 'pausa/iced-coffee-pour.jpg',
    alt: 'Cold coffee pouring from a steel jug into a clear glass over ice',
  },
  {
    id: 'pizza-night',
    title: 'Pizza night',
    body: 'Neapolitan pizza from the wood-fired oven, shared around one table.',
    photo: 'pausa/pizza-table.jpg',
    alt: 'A Neapolitan pizza with basil on a paper sheet, on a wooden table',
  },
  {
    id: 'pop-up',
    title: 'Pop-up',
    body: 'A small pop-up with a new drink or a guest maker, in the café.',
    photo: 'pausa/matcha-glass.jpg',
    alt: 'A glass of matcha latte with a green layer above cream, on a coaster',
  },
] as const
