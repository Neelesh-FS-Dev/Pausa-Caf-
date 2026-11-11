import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { HoursTable } from '@/components/shared/HoursTable'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ContactForm } from '@/components/contact/ContactForm'
import { Button } from '@/components/ui/button'
import { site, telUrl, whatsappUrl } from '@/lib/data/site'
import { videoById } from '@/lib/data/videos'
import { MessageCircle, Phone } from 'lucide-react'

export default function Contact() {
  const clip = videoById('gallery-espresso-pour')
  return (
    <>
      <Seo path="/contact" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <RevealOnScroll className="md:text-left">
            <SectionHeading as="h1" title="Say hello" script="we read every note" />
            <p className="mx-auto mt-6 max-w-md text-lg text-ink-muted md:mx-0">
              For enquiries, large groups and events. Tell us what you have in mind and we will get
              back to you.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3 md:justify-start">
              <Button asChild variant="secondary">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  WhatsApp us
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={telUrl()}>
                  <Phone aria-hidden="true" />
                  Call {site.phone.display}
                </a>
              </Button>
            </div>

            <div className="mx-auto mt-12 max-w-sm md:mx-0">
              <HoursTable />
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="rounded-card bg-surface p-6 sm:p-10">
              <ContactForm />
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll className="mt-24 grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-6">
          <ArchImage
            photo="visit/exterior.jpg"
            alt="The PAUSA entrance: a green awning over the sign, a white gate and a pink façade with lit lanterns"
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 22vw, 45vw"
          />
          <ArchImage
            photo="gallery/space-niches.jpg"
            alt="Arched wall niches in a pink-plastered room, lit from below, with a black vase and a lamp in the foreground"
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 22vw, 45vw"
          />
          <ArchImage
            photo="gallery/space-console.jpg"
            alt="A pink console table beneath an arched white-framed mirror, with green glass candlesticks and plants beside it"
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 22vw, 45vw"
          />
          <ArchImage
            photo="gallery/dessert.jpg"
            alt="A pastry dessert with cream and a pale garnish on a wooden board, beside a croissant"
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 22vw, 45vw"
          />
          {clip && (
            <BrandVideo
              video={clip}
              mode="loop"
              className="arch aspect-[3/4] w-full"
              sizes="(min-width: 768px) 18vw, 45vw"
            />
          )}
        </RevealOnScroll>
      </div>
    </>
  )
}
