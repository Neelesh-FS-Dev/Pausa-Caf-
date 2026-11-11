import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { MasonryGrid } from '@/components/gallery/MasonryGrid'
import { Button } from '@/components/ui/button'
import { galleryCategories, galleryItems } from '@/lib/data/gallery'
import { site } from '@/lib/data/site'
import { siteVideos } from '@/lib/data/videos'
import { visibleGalleryItems } from '@/lib/gallery'
import type { GalleryCategory } from '@/types'
import { cn } from '@/lib/utils'

// The lightbox is code-split: its chunk downloads on first open, not on page load.
const Lightbox = lazy(() => import('@/components/gallery/Lightbox'))

type Filter = 'All' | GalleryCategory

/** The category lives in the URL (?category=Coffee), so a filtered view can be shared and kept on reload. */
function categoryFrom(param: string | null): Filter {
  return (galleryCategories as string[]).includes(param ?? '') ? (param as Filter) : 'All'
}

export default function Gallery() {
  const [params, setParams] = useSearchParams()
  const category = categoryFrom(params.get('category'))
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  // The photo that opened the viewer. Focus returns there when it closes.
  const openerRef = useRef<HTMLElement | null>(null)
  const openAt = (index: number) => {
    openerRef.current = document.activeElement as HTMLElement | null
    setOpenIndex(index)
  }

  const setCategory = (next: Filter) => {
    setParams(next === 'All' ? {} : { category: next }, { replace: true })
  }

  // Restricted photos (for example the barista photo) appear only once their consent is recorded
  const available = useMemo(() => visibleGalleryItems(galleryItems, site.consent), [])
  const items = useMemo(
    () => (category === 'All' ? available : available.filter((i) => i.category === category)),
    [category, available],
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

        <div
          role="group"
          aria-label="Filter photos by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {(['All', ...galleryCategories.filter((c) => c !== 'All')] as Filter[]).map((c) => (
            <Button
              key={c}
              variant="outline"
              size="sm"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'h-11',
                category === c && 'border-ink bg-ink text-paper hover:bg-ink/85',
              )}
            >
              {c}
            </Button>
          ))}
        </div>

        <div className="mt-10">
          <MasonryGrid items={items} onOpen={openAt} />
          {items.length === 0 && <p className="text-ink-muted">No photos in this category yet.</p>}
        </div>

        {clips.length > 0 && (
          <section aria-labelledby="in-motion" className="mt-24">
            <h2 id="in-motion" className="font-display text-3xl">
              In motion
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {clips.map((clip) => (
                <BrandVideo
                  key={clip.id}
                  video={clip}
                  mode="click"
                  className="aspect-[9/16] w-full rounded-card"
                />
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
            onCloseFocus={() => openerRef.current?.focus()}
          />
        </Suspense>
      )}
    </>
  )
}
