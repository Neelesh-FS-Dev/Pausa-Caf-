import { Navigation } from 'lucide-react'
import type { ReactNode } from 'react'
import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { HoursTable } from '@/components/shared/HoursTable'
import { InstagramIcon } from '@/components/shared/Icons'
import { MapEmbed } from '@/components/shared/MapEmbed'
import { ArchImage } from '@/components/shared/ArchImage'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { Button } from '@/components/ui/button'
import { neighbourhood } from '@/lib/data/content'
import { site, telUrl } from '@/lib/data/site'
import { confirmed } from '@/lib/placeholder'
import { cafeJsonLd } from '@/lib/seo'

/** A small glass card with one label above whatever the card holds. */
function InfoCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="glass flex flex-col gap-4 p-6 md:p-8">
      <p className="eyebrow text-[0.7rem]">{label}</p>
      {children}
    </div>
  )
}

export default function Visit() {
  const street = confirmed(site.address.line)
  const phone = confirmed(site.phone.display)

  return (
    <>
      <Seo path="/visit" jsonLd={cafeJsonLd()} />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading as="h1" title="Find your way to PAUSA" script="Baner–Balewadi, Pune" />

        {/* The night façade at its own proportions (landscape), framed */}
        <RevealOnScroll className="mt-14">
          <ArchImage
            photo="pausa/exterior-night.jpg"
            alt="The PAUSA sign glowing on a pink façade at night, with palms and lit planters beside the gate"
            frame
            sizes="(min-width: 1024px) 1152px, 100vw"
            priority
          />
        </RevealOnScroll>

        {/* Practical details, each in its own card so no card is left looking empty */}
        <RevealOnScroll className="mt-10 grid gap-6 md:grid-cols-3">
          <InfoCard label="Address">
            <address className="text-lg not-italic leading-relaxed">
              {street && (
                <>
                  {site.address.line}
                  <br />
                </>
              )}
              {site.address.locality}, {site.address.city}
              <br />
              {site.address.region}
              {confirmed(site.address.postalCode) && <> {site.address.postalCode}</>}
            </address>
            <Button asChild variant="outline" className="self-start">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" />
                Get directions
              </a>
            </Button>
          </InfoCard>

          <InfoCard label="Hours">
            <HoursTable />
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4"
            >
              <InstagramIcon className="size-4" />
              Follow @{site.instagram.handle} for the latest
            </a>
          </InfoCard>

          <InfoCard label="Get in touch">
            <p className="text-ink-muted">
              {phone
                ? 'Call or message us before you come, or follow us for news.'
                : 'Follow us on Instagram for news and updates.'}
            </p>
            <div className="flex flex-col gap-3 self-start">
              {phone && (
                <Button asChild variant="outline">
                  <a href={telUrl()}>Call {site.phone.display}</a>
                </Button>
              )}
              <Button asChild variant="ghost">
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  Message on Instagram
                </a>
              </Button>
            </div>
          </InfoCard>
        </RevealOnScroll>

        {/* Neighbourhood and map, side by side */}
        <RevealOnScroll className="mt-24 grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-6">Our corner of Balewadi</p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">
              A little pause, in the green
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">{neighbourhood}</p>
          </div>
          <div className="glass overflow-hidden p-3">
            <MapEmbed title="Map of PAUSA, Balewadi, Pune" />
          </div>
        </RevealOnScroll>

        {/* The interior at its own proportions, framed */}
        <RevealOnScroll className="mt-24">
          <p className="eyebrow mb-8">Inside</p>
          <div className="grid items-stretch gap-6 md:grid-cols-3">
            <ArchImage
              photo="pausa/interior-terrace.jpg"
              alt="A pink-walled terrace under a shell-patterned ceiling, with potted plants and wooden tables"
              sizes="(min-width: 768px) 30vw, 90vw"
              aspect="aspect-[4/5]"
              frame
            />
            <ArchImage
              photo="pausa/interior-chairs.jpg"
              alt="A café table with zebra-print and wooden chairs beside a pink wall and a shell-patterned ceiling"
              sizes="(min-width: 768px) 30vw, 90vw"
              aspect="aspect-[4/5]"
              frame
            />
            <ArchImage
              photo="gallery/space-niches.jpg"
              alt="Arched wall niches in a pink-plastered room, lit from below, with a black vase and a lamp in the foreground"
              sizes="(min-width: 768px) 30vw, 90vw"
              aspect="aspect-[4/5]"
              frame
            />
          </div>
        </RevealOnScroll>
      </div>
    </>
  )
}
