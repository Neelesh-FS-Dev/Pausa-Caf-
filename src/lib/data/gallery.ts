import type { GalleryCategory, GalleryItem } from '@/types'

// Alt text describes what each photo shows. Check it against the final prints when they are set.
export const galleryCategories: Array<'All' | GalleryCategory> = [
  'All',
  'Space',
  'Coffee',
  'Food',
  'Drinks',
  'Team',
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'space-niches',
    photo: 'gallery/space-niches.jpg',
    alt: 'Arched wall niches in a pink-plastered room, lit from below, with a black vase and a lamp in the foreground',
    category: 'Space',
  },
  {
    id: 'space-console',
    photo: 'gallery/space-console.jpg',
    alt: 'A pink console table beneath an arched white-framed mirror, with green glass candlesticks and plants beside it',
    category: 'Space',
  },
  {
    id: 'coffee-pour',
    photo: 'gallery/coffee-pour.jpg',
    alt: 'Dark cold coffee pouring from a steel jug into a clear glass over ice',
    category: 'Coffee',
  },
  {
    id: 'latte-art',
    photo: 'gallery/latte-art.jpg',
    alt: 'A cappuccino in a cream cup with a white leaf pattern in the foam, held in a black-gloved hand',
    category: 'Coffee',
  },
  {
    id: 'mushroom-pizza',
    photo: 'gallery/mushroom-pizza.jpg',
    alt: 'A wood-fired pizza with blistered crust, mushrooms and melted cheese on a white plate',
    category: 'Food',
  },
  {
    id: 'dessert',
    photo: 'gallery/dessert.jpg',
    alt: 'A pastry dessert with cream and a pale garnish on a wooden board, beside a croissant',
    category: 'Food',
  },
  {
    id: 'martini-cocoa',
    photo: 'gallery/martini-cocoa.jpg',
    alt: 'A coffee drink in a martini glass, dusted with cocoa, on a zebra-print coaster',
    category: 'Drinks',
  },
  {
    id: 'matcha-croissant',
    photo: 'gallery/matcha-croissant.jpg',
    alt: 'Two hands holding a croissant on a yellow tray next to a green matcha latte',
    category: 'Drinks',
  },
  {
    id: 'barista',
    photo: 'gallery/barista.jpg',
    alt: 'A barista in an apron pouring milk for a coffee at the bar',
    category: 'Team',
    // TODO: confirm photo permission from the team member before publishing
  },
]
