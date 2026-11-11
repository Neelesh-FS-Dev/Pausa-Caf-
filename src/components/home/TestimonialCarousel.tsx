import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '@/lib/data/content'
import { Button } from '@/components/ui/button'
import { isPlaceholder } from '@/lib/placeholder'

// Placeholder quotes (TODO) are shown in development only, so they are never published.
// Production shows the section once real reviews replace them.
const realReviews = testimonials.filter((t) => !isPlaceholder(t.quote))
const reviews = import.meta.env.DEV ? testimonials : realReviews
const allPlaceholders = realReviews.length === 0

/** Quiet, manual carousel. No autoplay, so nothing moves without being asked. */
export function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const count = reviews.length
  const current = reviews[index]
  if (!current) return null
  // Hidden from production entirely until real reviews exist
  if (!import.meta.env.DEV && allPlaceholders) return null

  const go = (next: number) => setIndex((next + count) % count)

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6"
    >
      <h2 id="testimonials-title" className="font-display text-3xl">
        Kind words
      </h2>
      <figure className="mt-8" aria-live="polite">
        <div
          className="flex justify-center gap-1"
          role="img"
          aria-label={`${current.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className={
                i < current.rating ? 'size-4 fill-ember text-ember' : 'size-4 text-ink-muted/40'
              }
            />
          ))}
        </div>
        <blockquote className="mt-6 font-display text-3xl italic leading-snug sm:text-4xl">
          “{current.quote}”
        </blockquote>
        <figcaption className="mt-5 text-sm text-ink-muted">{current.name}</figcaption>
      </figure>

      {import.meta.env.DEV && allPlaceholders && (
        <p className="mt-6 text-sm text-ink-muted">
          TODO: placeholder reviews, shown in development only.
        </p>
      )}

      <div className="mt-10 flex items-center justify-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous review"
          onClick={() => go(index - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="flex gap-2">
          {reviews.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Show review ${i + 1} of ${count}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
              className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span
                className={`block size-2 rounded-full ${i === index ? 'bg-ink' : 'bg-ink/30'}`}
              />
            </button>
          ))}
        </div>
        <Button variant="ghost" size="icon" aria-label="Next review" onClick={() => go(index + 1)}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
