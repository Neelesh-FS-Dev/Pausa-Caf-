export type LaunchMode = 'pre-launch' | 'open'

export type DietaryTag = 'veg' | 'vegan' | 'gluten-free' | 'jain'

export type MenuCategoryId =
  | 'coffee'
  | 'matcha-teas'
  | 'signature-sips'
  | 'pastries'
  | 'pizza'
  | 'plates'
  | 'desserts'

export interface MenuCategory {
  id: MenuCategoryId
  label: string
}

export interface MenuItem {
  id: string
  category: MenuCategoryId
  name: string
  description: string
  price: number | null // null = TODO: price not confirmed
  tags: DietaryTag[]
  featured: boolean // shows the "House favourite" badge
  photo?: string // key under src/assets/photos/, optional
}

export type GalleryCategory = 'Space' | 'Coffee' | 'Food' | 'Drinks' | 'Team'

export interface GalleryItem {
  id: string
  photo: string // key under src/assets/photos/
  alt: string
  category: GalleryCategory
  caption?: string
}

export interface EventItem {
  id: string
  title: string
  date: string // YYYY-MM-DD, IST
  time: string // e.g. "18:30"
  description: string
  bookingUrl: string | null
}
