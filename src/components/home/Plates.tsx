import { useRef } from 'react'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { plates } from '@/lib/data/content'
import { videoById } from '@/lib/data/videos'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Pinned horizontal strip on desktop, scrubbed to scroll. Off under reduced motion, where
 * the strip becomes a plain swipeable row.
 */
export function Plates() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      if (reduced || !section || !track) return
      ScrollTrigger.matchMedia({
        '(min-width: 768px)': () => {
          const distance = () => Math.max(0, track.scrollWidth - section.clientWidth)
          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top+=90',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
        },
      })
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  const pizzaClip = videoById('plates-pizza-dough')

  return (
    <section ref={sectionRef} aria-labelledby="plates-title" className="overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          as="h2"
          title={<span id="plates-title">Plates to share</span>}
          script="a flaky little reason to pause"
        />
      </div>
      <div className="mt-14 md:mx-6 md:overflow-hidden lg:mx-8">
        <div
          ref={trackRef}
          className="flex flex-col gap-12 px-4 sm:px-6 md:w-max md:flex-row md:gap-6 md:px-10 md:pb-6 lg:px-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))]"
        >
          {plates.map((plate) => (
            <article key={plate.id} className="w-full md:w-[340px] md:shrink-0">
              <div>
                {plate.id === 'pizza' && pizzaClip ? (
                  <BrandVideo
                    video={pizzaClip}
                    mode="hover"
                    className="arch aspect-[4/5] w-full"
                    sizes="(min-width: 768px) 340px, 78vw"
                  />
                ) : (
                  <ArchImage
                    photo={plate.photo}
                    alt={plate.alt}
                    aspect="aspect-[4/5]"
                    sizes="(min-width: 768px) 340px, 78vw"
                  />
                )}
                {import.meta.env.DEV && plate.id === 'dumplings' && (
                  <p className="mt-2 text-xs text-ink-muted">
                    TODO: dedicated dumplings photo. This reuses the comfort-plate still.
                  </p>
                )}
              </div>
              <h3 className="mt-5 text-2xl">{plate.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{plate.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
