import { Link } from 'react-router'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { accessibilityNote, spaceCards } from '@/lib/data/content'
import { videoById } from '@/lib/data/videos'

export default function Space() {
  const film = videoById('gallery-space-covered')
  return (
    <>
      <Seo path="/space" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="The space" />

        <RevealOnScroll className="mt-14 grid gap-10 md:grid-cols-3">
          {spaceCards.map((card) => (
            <article key={card.title}>
              <ArchImage
                photo={card.photo}
                alt={card.alt}
                aspect="aspect-[4/5]"
                sizes="(min-width: 768px) 30vw, 90vw"
              />
              <h2 className="mt-6 text-2xl">{card.title}</h2>
              <p className="mt-2 text-ink-muted">{card.body}</p>
            </article>
          ))}
        </RevealOnScroll>

        {film && (
          <section
            aria-labelledby="space-film"
            className="mt-24 grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <h2 id="space-film" className="text-3xl">
                Before the doors opened
              </h2>
              <BrandVideo
                video={film}
                mode="loop"
                className="arch mt-6 aspect-[9/16] w-full max-w-sm"
                sizes="(min-width: 768px) 30vw, 90vw"
              />
            </div>
          </section>
        )}

        <section aria-labelledby="space-access" className="mt-24 max-w-xl">
          <h2 id="space-access" className="text-3xl">
            Getting around inside
          </h2>
          <p className="mt-4 text-lg text-ink-muted">{accessibilityNote}</p>
          <Button asChild variant="outline" className="mt-8">
            <Link to="/visit">Visit and accessibility</Link>
          </Button>
        </section>
      </div>
    </>
  )
}
