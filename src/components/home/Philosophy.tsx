import { useRef } from 'react'
import { ArchImage } from '@/components/shared/ArchImage'
import { Script } from '@/components/shared/Script'
import { philosophyNote } from '@/lib/data/content'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { RISE_PX, STAGGER } from '@/lib/motion'

export function Philosophy() {
  const scope = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      // immediateRender: false keeps the lines visible until the trigger fires, so they can't stay hidden
      gsap.from('[data-phil-line]', {
        y: RISE_PX,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: STAGGER,
        immediateRender: false,
        scrollTrigger: { trigger: scope.current, start: 'top 75%', once: true },
      })
      // Desktop only: the photo stays pinned while the text scrolls past it
      ScrollTrigger.matchMedia({
        '(min-width: 1024px)': () => {
          ScrollTrigger.create({
            trigger: '[data-phil-text]',
            start: 'top 18%',
            end: 'bottom bottom',
            pin: '[data-phil-photo]',
            pinSpacing: false,
          })
        },
      })
      // The page transition moves the layout briefly after mount: re-measure once it settles
      const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 700)
      return () => {
        cancelAnimationFrame(frame)
        window.clearTimeout(timer)
      }
    },
    { scope, dependencies: [reduced] },
  )

  return (
    <section
      ref={scope}
      aria-labelledby="philosophy-title"
      className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10"
    >
      <div data-phil-photo className="lg:self-start">
        {/* philosophy.jpg is a four-up collage with its own text; this is the clean bottom-right photo */}
        <ArchImage
          photo="philosophy.jpg"
          frame
          alt="A lamp and a stack of books beside a bowl of dumplings, with a hand lifting one on a fork"
          frameClassName="[&_img]:origin-bottom-right [&_img]:scale-[2]"
          sizes="(min-width: 1024px) 45vw, 90vw"
        />
      </div>
      <div
        data-phil-text
        className="flex flex-col items-center justify-center text-center md:items-start md:text-left"
      >
        <h2 id="philosophy-title" data-phil-line className="mt-6 text-4xl sm:text-5xl lg:text-5xl">
          {philosophyNote}
        </h2>
        <p data-phil-line className="mt-6 max-w-md text-lg text-ink-muted">
          Come for a coffee, stay for the pastries, and take as long as the afternoon needs.
        </p>
        <div data-phil-line className="mt-6">
          <Script className="block text-3xl">take your time</Script>
        </div>
      </div>
    </section>
  )
}
