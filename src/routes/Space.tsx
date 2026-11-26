import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { accessibilityNote, latestPosts, spaceCards } from '@/lib/data/content'
import { isPlaceholder } from '@/lib/placeholder'
import { videoById, siteVideos } from '@/lib/data/videos'

// Pausa's own photos, each at its natural proportions, in a loose editorial column layout
const inPictures = [
  {
    photo: 'pausa/exterior-night.jpg',
    alt: 'The PAUSA sign glowing on a pink façade at night, with palms and lit planters',
  },
  {
    photo: 'pausa/interior-terrace.jpg',
    alt: 'A pink-walled terrace under a shell-patterned ceiling, with potted plants and wooden tables',
  },
  {
    photo: 'pausa/pizza-table.jpg',
    alt: 'A Neapolitan pizza with basil on a paper sheet, on a wooden table',
  },
  {
    photo: 'pausa/interior-chairs.jpg',
    alt: 'A café table with zebra-print and wooden chairs beside a pink wall',
  },
  {
    photo: 'pausa/matcha-glass.jpg',
    alt: 'A glass of matcha latte with a green layer above cream, on a coaster',
  },
  {
    photo: 'pausa/platter-table.jpg',
    alt: 'A table of shared plates: fried bites, sauces and a glass of iced tea',
  },
  {
    photo: 'pausa/iced-tea-glass.jpg',
    alt: 'A glass of iced tea with a flower garnish, beside a croissant',
  },
  {
    photo: 'pausa/flatbread-board.jpg',
    alt: 'A flatbread on a wooden board with herbs and a bowl of orange dip',
  },
]

export default function Space() {
  const film = videoById('gallery-space-covered')
  const watch = ['pausa-sign', 'glass-logo']
    .map((id) => siteVideos.find((v) => v.id === id))
    .filter(Boolean)

  return (
    <>
      <Seo path="/space" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="The Experience" script="Stay a little longer" />

        {/* The rooms: three cards with photos and, where confirmed, a line of text */}
        <RevealOnScroll className="mt-14 grid gap-10 md:grid-cols-3">
          {spaceCards.map((card) => (
            <article key={card.title}>
              <ArchImage
                photo={card.photo}
                alt={card.alt}
                sizes="(min-width: 768px) 30vw, 90vw"
                frame
              />
              <div className="glass mt-6 p-6">
                <h2 className="text-2xl">{card.title}</h2>
                {!isPlaceholder(card.body) && <p className="mt-2 text-ink-muted">{card.body}</p>}
              </div>
            </article>
          ))}
        </RevealOnScroll>

        {/* In pictures: the café at its own proportions, in a loose column layout */}
        <RevealOnScroll className="mt-24">
          <p className="eyebrow mb-8">In pictures</p>
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {inPictures.map((p) => (
              <div key={p.photo} className="mb-6 break-inside-avoid">
                <ArchImage
                  photo={p.photo}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                />
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Watch: hover to play, silently; Sound turns it on */}
        {watch.length > 0 && (
          <RevealOnScroll className="mt-24">
            <p className="eyebrow mb-3">Watch</p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              Hover to play, sound on request
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {watch.map((clip) =>
                clip ? (
                  <BrandVideo
                    key={clip.id}
                    video={clip}
                    mode="hover"
                    className="w-full"
                    sizes="(min-width: 768px) 40vw, 90vw"
                  />
                ) : null,
              )}
            </div>
          </RevealOnScroll>
        )}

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
                className="mt-6 w-full max-w-sm"
                sizes="(min-width: 768px) 30vw, 90vw"
              />
            </div>
          </section>
        )}

        {/* Latest posts: the real captions, each linked to its Instagram post */}
        <section aria-labelledby="latest-posts" className="mt-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-4">Latest posts</p>
              <h2 id="latest-posts" className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
                From @pausapune
              </h2>
            </div>
            <Button asChild variant="outline">
              <a
                href="https://www.instagram.com/pausapune/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on Instagram
              </a>
            </Button>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {latestPosts.map((post) => (
              <li key={post.id} className="glass flex flex-col gap-4 p-6">
                <p className="text-sm text-ink-muted">{post.date}</p>
                <p className="flex-1 text-lg leading-relaxed">“{post.text}”</p>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4"
                >
                  Read on Instagram <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="space-access" className="mt-24 max-w-xl">
          <h2 id="space-access" className="text-3xl">
            Getting around inside
          </h2>
          {!isPlaceholder(accessibilityNote) && (
            <p className="mt-4 text-lg text-ink-muted">{accessibilityNote}</p>
          )}
          <Button asChild variant="outline" className="mt-8">
            <Link to="/visit">Visit and accessibility</Link>
          </Button>
        </section>
      </div>
    </>
  )
}
