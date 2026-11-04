import { taglines } from '@/lib/data/content'

/** Slow horizontal marquee. Pure CSS: paused on hover, still under reduced motion. */
export function TaglineMarquee() {
  const items = [...taglines, ...taglines] // two equal halves, so the -50% loop joins up with no jump
  return (
    <section aria-label="Brand lines" className="marquee overflow-hidden bg-rose/30 py-6">
      <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap">
        {items.map((line, i) => (
          <span
            key={i}
            aria-hidden={i >= taglines.length ? true : undefined}
            className="font-display text-3xl italic sm:text-4xl"
          >
            {line}
          </span>
        ))}
      </div>
    </section>
  )
}
