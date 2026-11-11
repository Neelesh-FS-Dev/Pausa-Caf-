import { useRef } from 'react'
import { Link } from 'react-router'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { MagneticButton } from '@/components/animations/MagneticButton'
import { ArchFrame } from '@/components/layout/ArchFrame'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { Button } from '@/components/ui/button'
import { Script } from '@/components/shared/Script'
import { site } from '@/lib/data/site'
import { videoById } from '@/lib/data/videos'
import { gsap, useGSAP } from '@/lib/gsap'
import { formatClock } from '@/lib/time'
import { NewsletterForm } from '@/components/shared/NewsletterForm'
import { showNotifySignup } from '@/lib/launch'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { STAGGER } from '@/lib/motion'

export function Hero() {
  const scope = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const video = videoById('hero-cosy-corner')

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('[data-hero-fade]', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: STAGGER,
        delay: 0.2,
      })
    },
    { scope, dependencies: [reduced] },
  )

  return (
    <section ref={scope} aria-labelledby="hero-title" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-28 sm:px-6 md:grid-cols-[1.25fr_0.75fr] md:gap-10 lg:gap-16 lg:px-10 lg:pt-36">
        <div className="md:text-left">
          <h1 id="hero-title" className="mt-6 text-[clamp(3rem,6vw,6rem)]">
            <SplitReveal lines={['A moment to', 'slow down']} />
          </h1>
          <div data-hero-fade className="mt-5">
            <Script className="text-2xl sm:text-3xl">Your cozy European corner.</Script>
          </div>
          <p data-hero-fade className="mt-6 max-w-md text-lg text-ink-muted">
            Slow coffee, matcha, wood-fired pizza and unhurried plates, from morning to late.
          </p>
          <p data-hero-fade className="mt-6 text-ink-muted">
            Daily {formatClock(site.hours.opens)} – {formatClock(site.hours.closes)} ·
            Baner–Balewadi
          </p>
          {showNotifySignup(site.launchMode) && (
            <div data-hero-fade className="mt-8 max-w-md md:text-left">
              <p className="font-display text-2xl text-ember-deep">Almost ready</p>
              <NewsletterForm variant="notify" className="mt-3" />
            </div>
          )}
          <div
            data-hero-fade
            className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <MagneticButton>
              <Button asChild size="lg">
                <Link to="/menu">View the menu</Link>
              </Button>
            </MagneticButton>
            <Button asChild variant="outline" size="lg">
              <Link to="/visit">Plan your visit</Link>
            </Button>
          </div>
        </div>

        {/* Two arches: the moving cosy corner is the main frame, a still sits across its corner */}
        {/* Not part of the hero fade: the poster is the LCP image and must paint with the HTML */}
        <div className="relative mx-auto w-full max-w-sm md:max-w-md lg:max-w-lg">
          <ArchFrame className="relative z-10">
            <div className="relative">
              {video && (
                <BrandVideo
                  video={video}
                  mode="loop"
                  priority
                  className="arch aspect-[4/5] md:aspect-[9/16] w-full"
                  sizes="(min-width: 1024px) 32rem, (min-width: 768px) 28rem, 90vw"
                />
              )}
            </div>
          </ArchFrame>

          <div className="absolute -bottom-10 -left-4 z-20 arch w-36 bg-paper p-1.5 sm:-left-10 sm:w-44 lg:w-52">
            <ArchImage
              photo="sips/coffee-leaf.jpg"
              alt="A cappuccino with a white leaf pattern in the foam, in a cream cup"
              aspect="aspect-[3/4]"
              sizes="(min-width: 1024px) 13rem, 11rem"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
