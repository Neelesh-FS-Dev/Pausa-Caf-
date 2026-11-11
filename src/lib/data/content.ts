// Editable copy and imagery for the home, story and visit pages.
// Photo keys are paths under src/assets/photos/.

export const taglines = [
  'Whisk. Pour. Unwind.',
  'Perfectly crafted.',
  'Made to be savoured.',
  'A flaky little reason to pause.',
  'Make room for a little indulgence.',
]

export const philosophyNote = 'A good book, a good plate, nowhere else.'

export const signatureSips = [
  {
    id: 'latte-leaf',
    name: 'Latte with leaf art',
    description: '',
    photo: 'sips/coffee-leaf.jpg',
    alt: 'A cappuccino with a white leaf pattern in the foam, in a cream cup',
  },
  {
    id: 'matcha',
    name: 'Matcha latte',
    description: '',
    photo: 'sips/matcha.jpg',
    alt: 'A matcha latte in a glass, held in a hand, with a green layer above cream',
  },
  {
    id: 'layered-iced',
    name: 'Layered house iced drink',
    description: 'With edible flowers',
    photo: 'sips/iced-layered.jpg',
    alt: 'A layered iced drink in a clear glass, garnished with a small pink flower',
  },
]

export const plates = [
  {
    id: 'pizza',
    name: 'Neapolitan pizza',
    description: '',
    photo: 'plates/pizza.jpg',
    alt: 'A wood-fired Neapolitan pizza with blistered edges, served on paper on a wooden table',
    // The clip plays on hover (desktop) or tap (touch). See BrandVideo.
    video: 'plates-pizza-dough',
  },
  {
    id: 'prawn',
    name: 'Prawn plate',
    description: 'With dill, lime and green sauce',
    photo: 'plates/prawn.jpg',
    alt: 'Prawns on a plate with lime wedges, dill and a green sauce',
  },
  {
    id: 'flatbread',
    name: 'Folded flatbread',
    description: 'With orange chili dip',
    photo: 'plates/flatbread.jpg',
    alt: 'A folded flatbread with herbs beside a bowl of orange chili dip',
  },
  {
    id: 'dumplings',
    name: 'Dumplings in spicy red sauce',
    description: '',
    // TODO: this reuses the comfort-plate still. Replace with a dedicated dumplings photo.
    photo: 'plates/dumplings.jpg',
    alt: 'A comforting plate served in a red sauce, with a notebook and a lamp nearby',
  },
]

export const instagramPosts = [
  { id: 'ig-1', photo: 'gallery/latte-art.jpg', alt: 'Cappuccino with a white leaf in the foam' },
  { id: 'ig-2', photo: 'gallery/mushroom-pizza.jpg', alt: 'Wood-fired pizza with mushrooms and cheese' },
  { id: 'ig-3', photo: 'sips/iced-layered.jpg', alt: 'Layered iced drink with a pink flower' },
  { id: 'ig-4', photo: 'gallery/matcha-croissant.jpg', alt: 'Croissant beside a matcha latte' },
  { id: 'ig-5', photo: 'gallery/coffee-pour.jpg', alt: 'Cold coffee poured over ice' },
  { id: 'ig-6', photo: 'gallery/martini-cocoa.jpg', alt: 'Coffee in a martini glass dusted with cocoa' },
]

// TODO: replace with real reviews. Every quote is a placeholder.
export const testimonials = [
  { id: 't1', quote: 'TODO: real guest quote', name: 'TODO: guest name', rating: 5 },
  { id: 't2', quote: 'TODO: real guest quote', name: 'TODO: guest name', rating: 5 },
  { id: 't3', quote: 'TODO: real guest quote', name: 'TODO: guest name', rating: 4 },
]

export const storyValues = [
  { title: 'Slow coffee', body: 'TODO: copy. Each cup is made to order, without rushing it.' },
  { title: 'Good food', body: 'TODO: copy. Wood-fired pizza, plates made with care, all-day.' },
  { title: 'A space to pause', body: 'TODO: copy. Cosy corners, a good book, nowhere else to be.' },
  { title: 'Community', body: 'TODO: copy. A place for regulars, friends and first visits.' },
]

export const storyTimeline = [
  { label: 'Almost ready', title: 'Pre-launch', body: 'TODO: copy. The space is being readied.' },
  { label: 'Opening', title: 'Doors open', body: 'TODO: date of opening' },
  { label: 'Milestone', title: 'TODO: first milestone', body: 'TODO: copy' },
]

export const spaceCards = [
  {
    title: 'The seating corners',
    body: 'TODO: copy. Wooden tables, cork coasters and zebra-print chairs in warm daylight.',
    photo: 'gallery/space-niches.jpg',
    alt: 'Arched niches in a pink wall, lit warmly, beside a lamp on a white table',
  },
  {
    title: 'The plant wall',
    body: 'TODO: copy. Green plants that frame the window seats and the pizza oven.',
    photo: 'gallery/space-console.jpg',
    alt: 'A pink console with a mirror and green plants in the corner',
  },
  {
    title: 'The outdoor-feel windows',
    body: 'TODO: copy. Tall windows that bring the light and the garden feel indoors.',
    photo: 'visit/exterior.jpg',
    alt: 'The PAUSA entrance with a green awning, a white gate and a pink façade',
  },
]

// TODO: confirm each landmark with the client, with a walking or driving time from the café.
export const landmarks = [
  'TODO: landmark in Baner',
  'TODO: landmark in Balewadi',
  'TODO: nearest bus stop or metro',
]

export const transportNotes = [
  { mode: 'Cab', note: 'TODO: pickup point and drop-off guidance' },
  { mode: 'Auto', note: 'TODO: nearest auto stand' },
  { mode: 'Two-wheeler', note: 'TODO: two-wheeler parking' },
]

export const accessibilityNote =
  'TODO: step-free entry, accessible toilet and seating details. Confirm before publishing.'

// TODO: owner to confirm the privacy notice: what the enquiry form collects, why, and how long it is kept.
export const privacyNotice =
  'TODO: privacy notice. Owner to confirm what this form collects, why, and how long it is kept.'
