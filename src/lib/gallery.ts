import type { GalleryItem } from '@/types'

export interface GalleryConsent {
  baristaPhoto: boolean
}

/**
 * Photos that need written consent appear only once it is recorded. Everything else always shows.
 * The consent key is the photo's id, so a new restricted photo needs one line here.
 */
export function visibleGalleryItems(items: GalleryItem[], consent: GalleryConsent): GalleryItem[] {
  return items.filter((item) => {
    if (item.id === 'barista') return consent.baristaPhoto
    return true
  })
}
