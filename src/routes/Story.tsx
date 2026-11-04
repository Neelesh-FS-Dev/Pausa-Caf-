import { useRef } from 'react'
import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { Parallax } from '@/components/animations/Parallax'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Seo } from '@/components/shared/Seo'
import { Button } from '@/components/ui/button'
import { spaceCards, storyTimeline, storyValues } from '@/lib/data/content'
import { videoById } from '@/lib/data/videos'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function Story() {
  const clip = videoById('story-space-build')
  const clipFrame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  // The arch mask opens upward as the clip's section enters view. The hidden start state is only
  // applied when the trigger fires (immediateRender: false), so the clip can never stay hidden.
  useGSAP(
    () => {
      const node = clipFrame.current
      if (reduced || !node) return
      gsap.from(node, {
        clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)',
        duration: 1,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: node, start: 'top 85%', once: true },
      })
      // The page transition moves the layout for a moment after mount: re-measure once it settles
      const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 700)
      return () => {
        cancelAnimationFrame(frame)
        window.clearTimeout(timer)
      }
    },
    { scope: clipFrame, dependencies: [reduced] },
  )

  return (
    <>
      <Seo path="/story" />
      <Helmet>
        <meta name="robots" content="index,follow" />
      </Helmet>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="A café built for slowing down" script="founder's note, coming soon" />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 text-lg text-ink-muted">
            <p>TODO: founder-led story. Why PAUSA exists, in the founder&rsquo;s own words.</p>
            <p>TODO: a second paragraph about the space and the neighbourhood of Baner–Balewadi.</p>
          </div>
          <div className="flex items-end">
            <Button asChild variant="outline">
              <Link to="/visit">Come and see the space</Link>
            </Button>
          </div>
        </div>
      </div>

      {clip && (
        <section aria-label="Behind the build" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <div ref={clipFrame} className="[clip-path:inset(0%_0%_0%_0%_round_999px_999px_0_0)]">
              <Parallax className="arch aspect-[9/16] w-full max-w-sm">
                <BrandVideo video={clip} mode="loop" className="arch size-full" sizes="(min-width: 768px) 40vw, 90vw" />
              </Parallax>
            </div>
          </div>
          <RevealOnScroll className="space-y-6 md:text-left">
            <h2 className="text-4xl lg:text-5xl">From an empty room to a table for two</h2>
            <p className="text-sm text-ink-muted">Behind the build, one corner at a time</p>
            <p className="text-lg text-ink-muted">
              TODO: copy about the build. What the team did, and what the room is becoming.
            </p>
          </RevealOnScroll>
        </section>
      )}

      <section aria-labelledby="values-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10">
        <h2 id="values-title" className="font-display text-3xl">
          What we value
        </h2>
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {storyValues.map((v) => (
            <li key={v.title} className="pt-6 md:text-left">
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-3 text-ink-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10">
        <h2 id="timeline-title" className="font-display text-3xl">
          Timeline
        </h2>
        <ol className="mt-10 grid gap-10 text-center md:grid-cols-3 md:gap-8 md:text-left">
          {storyTimeline.map((t) => (
            <li key={t.label} className="relative pt-8">
              <span
                aria-hidden="true"
                className="absolute -top-[0.4375rem] left-1/2 size-3 -translate-x-1/2 rounded-full bg-ember md:left-0 md:translate-x-0"
              />
              <p className="text-sm text-ember-deep">{t.label}</p>
              <h3 className="mt-2 text-2xl">{t.title}</h3>
              <p className="mt-1 text-ink-muted">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="space-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10">
        <h2 id="space-title" className="text-4xl sm:text-5xl">
          The space
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {spaceCards.map((card) => (
            <article key={card.title} className="md:text-left">
              <ArchImage photo={card.photo} alt={card.alt} aspect="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 90vw" />
              <h3 className="mt-6 text-2xl">{card.title}</h3>
              <p className="mt-2 text-ink-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
