import { useRef } from 'react'
import { ArchImage } from '@/components/shared/ArchImage'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

// The Pausa Day: five creative moments, not service hours. Each has its own tone and one of
// Pausa's photographs. The page keeps its normal scroll; nothing is pinned.
const chapters = [
  {
    n: '01',
    title: 'The arrival',
    line: 'Come in from the street, past the lit sign and the plants.',
    photo: 'pausa/exterior-night.jpg',
    alt: 'The PAUSA sign glowing on a pink façade at night, with palms and lit planters',
    tone: '',
  },
  {
    n: '02',
    title: 'The morning ritual',
    line: 'A pour, slowly, over ice. The first cup of the day.',
    photo: 'pausa/iced-coffee-pour.jpg',
    alt: 'Cold coffee pouring from a steel jug into a clear glass over ice',
    tone: '',
  },
  {
    n: '03',
    title: 'Around the table',
    line: 'Plates set in the middle, and nobody in a hurry to clear them.',
    photo: 'pausa/platter-table.jpg',
    alt: 'A table of shared plates: fried bites, sauces and a glass of iced tea',
    tone: 'tone-olive',
  },
  {
    n: '04',
    title: 'Something sweet',
    line: 'Something cold and bright, to slow the afternoon down a little more.',
    photo: 'pausa/matcha-glass.jpg',
    alt: 'A glass of matcha latte with a green layer above cream, on a coaster',
    tone: '',
  },
  {
    n: '05',
    title: 'Stay a little longer',
    line: 'The window seats, the plants, and no reason to leave yet.',
    photo: 'pausa/interior-terrace.jpg',
    alt: 'A pink-walled terrace under a shell-patterned ceiling, with potted plants and wooden tables',
    tone: 'tone-burgundy',
  },
]

export function PausaDay() {
  const scope = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      // The progress rule fills as the section scrolls past. It is scrubbed to scroll, not pinned.
      gsap.fromTo(
        '[data-day-bar]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.4,
          },
        },
      )
      const chaptersEls = gsap.utils.toArray<HTMLElement>('[data-day-chapter]')
      chaptersEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
      const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(frame)
    },
    { scope, dependencies: [reduced] },
  )

  return (
    <section
      ref={scope}
      aria-labelledby="pausa-day-title"
      className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-10"
    >
      <p className="eyebrow mb-4">The Pausa Day</p>
      <h2 id="pausa-day-title" className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02]">
        Five moments, one unhurried afternoon
      </h2>
      <div className="mt-8 h-px w-full bg-line" aria-hidden="true">
        <div
          data-day-bar
          className="h-px w-full origin-left bg-ink"
          style={{ transform: reduced ? 'none' : 'scaleX(0)' }}
        />
      </div>

      <ol className="mt-4">
        {chapters.map((c, i) => (
          <li key={c.n} className={cn(c.tone, 'px-0')}>
            <article
              data-day-chapter
              className={cn(
                'grid items-center gap-10 py-20 md:grid-cols-2',
                i % 2 === 1 && 'md:[&>div:first-child]:order-2',
                c.tone && 'px-6 sm:px-10',
              )}
            >
              <div>
                <ArchImage
                  photo={c.photo}
                  alt={c.alt}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  frame
                />
              </div>
              <div className={cn(i % 2 === 1 && 'md:text-right')}>
                <p className="eyebrow mb-5">Chapter {c.n}</p>
                <h3 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">{c.title}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">{c.line}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
