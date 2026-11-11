import { describe, expect, it } from 'vitest'
import { visibleGalleryItems } from './gallery'
import type { GalleryItem } from '@/types'

const items: GalleryItem[] = [
  { id: 'space-niches', photo: 'a.jpg', alt: 'a', category: 'Space' },
  { id: 'barista', photo: 'b.jpg', alt: 'b', category: 'Team' },
]

describe('visibleGalleryItems', () => {
  it('hides the barista photo until consent is recorded', () => {
    expect(visibleGalleryItems(items, { baristaPhoto: false }).map((i) => i.id)).toEqual([
      'space-niches',
    ])
    expect(visibleGalleryItems(items, { baristaPhoto: true }).map((i) => i.id)).toEqual([
      'space-niches',
      'barista',
    ])
  })
})
