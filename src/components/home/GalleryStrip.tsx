import { Link } from 'react-router'
import { Parallax } from '@/components/animations/Parallax'
import { ArchImage } from '@/components/shared/ArchImage'
import { Button } from '@/components/ui/button'

const frames = [
  {
    photo: 'gallery/space-niches.jpg',
    alt: 'Arched wall niches in a pink-plastered room, lit from below, with a black vase and a lamp in the foreground',
  },
  {
    photo: 'gallery/latte-art.jpg',
    alt: 'A cappuccino in a cream cup with a white leaf pattern in the foam, held in a black-gloved hand',
  },
  {
    photo: 'gallery/dessert.jpg',
    alt: 'A pastry dessert with cream and a pale garnish on a wooden board, beside a croissant',
  },
]

export function GalleryStrip() {
  return (
    <section
      aria-labelledby="gallery-strip-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="flex flex-wrap items-end justify-center gap-6 text-center md:justify-between md:text-left">
        <h2 id="gallery-strip-title" className="text-4xl sm:text-5xl">
          Inside the corners
        </h2>
        <Button asChild variant="link">
          <Link to="/gallery">See the gallery</Link>
        </Button>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {frames.map((frame) => (
          <Parallax key={frame.photo} className="arch aspect-[4/5]" strength={8}>
            <ArchImage
              photo={frame.photo}
              alt={frame.alt}
              arch={false}
              aspect="h-full w-full"
              className="size-full"
              sizes="(min-width: 768px) 30vw, 90vw"
            />
          </Parallax>
        ))}
      </div>
    </section>
  )
}
