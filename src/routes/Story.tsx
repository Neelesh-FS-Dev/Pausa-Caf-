import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Seo } from '@/components/shared/Seo'
import { neighbourhood, ownWords, taglines } from '@/lib/data/content'
import { videoById } from '@/lib/data/videos'
import { site } from '@/lib/data/site'

// Four values, each a line the café already uses, with one of Pausa's own photos
const values = [
  {
    title: 'Slow coffee',
    line: taglines[0],
    photo: 'pausa/iced-coffee-pour.jpg',
    alt: 'Cold coffee pouring from a steel jug into a clear glass over ice',
  },
  {
    title: 'Good food',
    line: taglines[2],
    photo: 'pausa/pizza-table.jpg',
    alt: 'A Neapolitan pizza with basil on a paper sheet, on a wooden table',
  },
  {
    title: 'A space to pause',
    line: taglines[3],
    photo: 'pausa/interior-chairs.jpg',
    alt: 'A café table with zebra-print and wooden chairs beside a pink wall',
  },
  {
    title: 'Community',
    line: taglines[4],
    photo: 'pausa/platter-table.jpg',
    alt: 'A table of shared plates: fried bites, sauces and a glass of iced tea',
  },
]

// Where to go next, each with a photo
const explore = [
  {
    to: '/menu',
    title: 'The menu',
    text: 'Coffee, matcha, pizza and plates, with a note on each dish.',
    photo: 'pausa/matcha-glass.jpg',
    alt: 'A glass of matcha latte with a green layer above cream, on a coaster',
  },
  {
    to: '/space',
    title: 'The Experience',
    text: 'The rooms, the photographs and the latest posts.',
    photo: 'pausa/interior-terrace.jpg',
    alt: 'A pink-walled terrace under a shell-patterned ceiling, with potted plants',
  },
  {
    to: '/visit',
    title: 'Visit us',
    text: 'Address, hours to be confirmed, and the way to find us.',
    photo: 'pausa/exterior-night.jpg',
    alt: 'The PAUSA sign glowing on a pink façade at night',
  },
]

export default function Story() {
  const clip = videoById('story-space-build')

  return (
    <>
      <Seo path="/story" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="A café built for slowing down" script="Our story" />

        {/* The business's own words, large, beside one of its photos */}
        <RevealOnScroll className="mt-14 grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <blockquote className="font-display text-3xl italic leading-snug md:text-4xl">
            “{ownWords.listing}”
            <footer className="mt-6 font-sans text-sm not-italic text-ink-muted">
              From the Pausa listing on Google
            </footer>
          </blockquote>
          <ArchImage
            photo="pausa/interior-terrace.jpg"
            alt="A pink-walled terrace under a shell-patterned ceiling, with potted plants and wooden tables"
            sizes="(min-width: 768px) 40vw, 90vw"
            frame
          />
        </RevealOnScroll>

        {/* Values: four cards, each with a photo and a line the café already uses */}
        <section aria-labelledby="values-title" className="mt-28">
          <p className="eyebrow mb-4">What we value</p>
          <h2 id="values-title" className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
            Four things we keep at the table
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="glass flex flex-col gap-5 p-5">
                <ArchImage
                  photo={v.photo}
                  alt={v.alt}
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
                <div className="px-1 pb-2">
                  <h3 className="text-2xl">{v.title}</h3>
                  <p className="mt-2 text-ink-muted">{v.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Behind the build: the clip at its own proportions, with its description */}
        {clip && (
          <section
            aria-labelledby="build-title"
            className="mt-28 grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="mx-auto w-full max-w-[22rem] md:mx-0">
              <BrandVideo
                video={clip}
                mode="loop"
                className="w-full"
                sizes="(min-width: 768px) 22rem, 80vw"
              />
            </div>
            <div>
              <p className="eyebrow mb-4">Behind the build</p>
              <h2 id="build-title" className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
                {clip.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">{clip.description}</p>
            </div>
          </section>
        )}

        {/* Where next: three cards, each with a photo and a link */}
        <section aria-labelledby="next-title" className="mt-28">
          <p className="eyebrow mb-4">Keep exploring</p>
          <h2 id="next-title" className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
            Come and see us
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {explore.map((e) => (
              <li key={e.to}>
                <Link to={e.to} className="glass group flex h-full flex-col gap-5 p-5">
                  <ArchImage
                    photo={e.photo}
                    alt={e.alt}
                    aspect="aspect-[4/3]"
                    sizes="(min-width: 768px) 30vw, 90vw"
                  />
                  <div className="px-1 pb-2">
                    <h3 className="flex items-center gap-2 text-2xl">
                      {e.title}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </h3>
                    <p className="mt-2 text-ink-muted">{e.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-20 max-w-xl text-lg text-ink-muted">{neighbourhood}</p>
        <p className="mt-4 text-sm text-ink-muted">
          Follow {site.instagram.handle ? `@${site.instagram.handle}` : 'us'} on Instagram for the
          latest.
        </p>
      </div>
    </>
  )
}
