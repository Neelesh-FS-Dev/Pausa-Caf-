import { lazy, Suspense, useMemo, useState } from 'react'
import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { MasonryGrid } from '@/components/gallery/MasonryGrid'
import { Button } from '@/components/ui/button'
import { galleryCategories, galleryItems } from '@/lib/data/gallery'
import { siteVideos } from '@/lib/data/videos'
import type { GalleryCategory } from '@/types'
import { cn } from '@/lib/utils'

// The lightbox is code-split: its chunk downloads on first open, not on page load.
const Lightbox = lazy(() => import('@/components/gallery/Lightbox'))

export default function Gallery() {
  const [category, setCategory] = useState<'All' | GalleryCategory>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = useMemo(
    () => (category === 'All' ? galleryItems : galleryItems.filter((i) => i.category === category)),
    [category],
  )
  // Every uploaded video. Nothing plays on its own here: each waits for a press.
  const clips = siteVideos

  return (
    <>
      <Seo path="/gallery" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading
          as="h1"
          title="The space, the sips, the plates"
          script="warm light, slow mornings"
        />

        <div role="group" aria-label="Filter photos by category" className="mt-10 flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <Button
              key={c}
              variant="outline"
              size="sm"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(category === c && 'border-ink bg-ink text-paper hover:bg-ink/85')}
            >
              {c}
            </Button>
          ))}
        </div>

        <div className="mt-10">
          <MasonryGrid items={items} onOpen={setOpenIndex} />
          {items.length === 0 && <p className="text-ink-muted">No photos in this category yet.</p>}
        </div>

        {clips.length > 0 && (
          <section aria-labelledby="in-motion" className="mt-24">
            <h2 id="in-motion" className="font-display text-3xl">
              In motion
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {clips.map((clip) => (
                <BrandVideo key={clip.id} video={clip} mode="click" className="aspect-[9/16] w-full rounded-[1.5rem]" />
              ))}
            </div>
          </section>
        )}
      </div>

      {openIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox
            items={items}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        </Suspense>
      )}
    </>
  )
}
