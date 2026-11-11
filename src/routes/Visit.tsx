import { Navigation } from 'lucide-react'
import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { HoursTable } from '@/components/shared/HoursTable'
import { MapEmbed } from '@/components/shared/MapEmbed'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { Button } from '@/components/ui/button'
import { accessibilityNote, landmarks, transportNotes } from '@/lib/data/content'
import { site, telUrl } from '@/lib/data/site'
import { videoById } from '@/lib/data/videos'
import { cafeJsonLd } from '@/lib/seo'

export default function Visit() {
  const clip = videoById('story-space-build')
  return (
    <>
      <Seo path="/visit" jsonLd={cafeJsonLd()} />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="Find your way to PAUSA" script="we will save you a corner" />

        <RevealOnScroll className="mt-14 grid gap-14 lg:grid-cols-2">
          <div className="md:text-left">
            <address className="text-xl not-italic leading-relaxed">
              {site.address.line}
              <br />
              {site.address.locality}, {site.address.city}, {site.address.region}{' '}
              {site.address.postalCode}
            </address>
            <p className="mt-4">
              <a
                href={telUrl()}
                className="inline-block py-3 -my-3 underline underline-offset-4 hover:text-ember-deep"
              >
                {site.phone.display}
              </a>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Button asChild>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden="true" />
                  Open in Google Maps
                </a>
              </Button>
            </div>
            <div className="mx-auto mt-12 max-w-sm md:mx-0">
              <HoursTable />
            </div>
          </div>

          <div className="space-y-10">
            <ArchImage
              photo="visit/exterior.jpg"
              alt="The PAUSA entrance: a green awning over the sign, a white gate and a pink façade with lit lanterns"
              aspect="aspect-[4/3]"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <MapEmbed />
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="mt-24 grid gap-6 md:grid-cols-3">
          <ArchImage
            photo="gallery/space-niches.jpg"
            alt="Arched wall niches in a pink-plastered room, lit from below, with a black vase and a lamp in the foreground"
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 45vw, 90vw"
          />
          <ArchImage
            photo="gallery/space-console.jpg"
            alt="A pink console table beneath an arched white-framed mirror, with green glass candlesticks and plants beside it"
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 30vw, 90vw"
          />
          {clip && (
            <BrandVideo
              video={clip}
              mode="loop"
              className="arch aspect-[4/5] w-full"
              sizes="(min-width: 768px) 30vw, 90vw"
            />
          )}
        </RevealOnScroll>

        <section aria-labelledby="getting-there" className="mt-24">
          <RevealOnScroll className="grid gap-12 md:grid-cols-2">
            <div className="md:text-left">
              <h2 id="getting-there" className="text-3xl">
                Getting here
              </h2>
              <ul className="mt-6 space-y-4">
                {transportNotes.map((t) => (
                  <li key={t.mode} className="pb-4">
                    <p className="font-medium">{t.mode}</p>
                    <p className="text-ink-muted">{t.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:text-left">
              <h2 className="text-3xl">Nearby</h2>
              <ul className="mt-6 space-y-3 text-ink-muted">
                {landmarks.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="mt-8 text-ink-muted">{accessibilityNote}</p>
            </div>
          </RevealOnScroll>
        </section>
      </div>
    </>
  )
}
