import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { videoById } from '@/lib/data/videos'

/** The little rituals: a clip with sound on request, and two close photographs. Creative copy, not a factual quote. */
export function CoffeeRitual() {
  const clip = videoById('glass-logo')
  return (
    <section
      aria-labelledby="ritual-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow mb-6">Specialty coffee</p>
          <h2 id="ritual-title" className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02]">
            The little rituals
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
            Good coffee has a way of making time feel a little different. Hover the clip to watch
            it, and press Sound to hear it.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6">
            <ArchImage
              photo="pausa/iced-coffee-pour.jpg"
              alt="Cold coffee pouring from a steel jug into a clear glass over ice"
              aspect="aspect-[4/5]"
              sizes="(min-width: 768px) 20vw, 45vw"
              frame
            />
            <ArchImage
              photo="pausa/matcha-glass.jpg"
              alt="A glass of matcha latte with a green layer above cream, on a coaster"
              aspect="aspect-[4/5]"
              sizes="(min-width: 768px) 20vw, 45vw"
              frame
            />
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          {clip && (
            <BrandVideo
              video={clip}
              mode="hover"
              className="w-full"
              sizes="(min-width: 1024px) 24rem, 80vw"
            />
          )}
        </div>
      </div>
    </section>
  )
}
