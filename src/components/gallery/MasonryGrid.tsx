import { ArchImage } from '@/components/shared/ArchImage'
import type { GalleryItem } from '@/types'

/** CSS columns for the masonry layout. Each tile is a button that opens the lightbox. */
export function MasonryGrid({
  items,
  onOpen,
}: {
  items: GalleryItem[]
  onOpen: (index: number) => void
}) {
  return (
    <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-5">
      {items.map((item, i) => (
        <li key={item.id} className="break-inside-avoid">
          <button
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`Open photo: ${item.alt}`}
            className="group block w-full overflow-hidden rounded-card focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink"
          >
            <ArchImage
              photo={item.photo}
              alt=""
              arch={false}
              aspect={i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/5]'}
              className="transition-opacity duration-200 group-hover:opacity-90 group-focus-visible:opacity-90"
              sizes="(min-width: 1024px) 30vw, 45vw"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
