import { Seo } from '@/components/shared/Seo'
import { Hero } from '@/components/home/Hero'
import { TaglineMarquee } from '@/components/home/TaglineMarquee'
import { Philosophy } from '@/components/home/Philosophy'
import { PausaDay } from '@/components/home/PausaDay'
import { CoffeeRitual } from '@/components/home/CoffeeRitual'
import { SignatureSips } from '@/components/home/SignatureSips'
import { Plates } from '@/components/home/Plates'
import { GalleryStrip } from '@/components/home/GalleryStrip'
import { InstagramGrid } from '@/components/home/InstagramGrid'
import { TestimonialCarousel } from '@/components/home/TestimonialCarousel'
import { VisitCTA } from '@/components/home/VisitCTA'
import { EventsTeaser } from '@/components/home/EventsTeaser'
import { cafeJsonLd } from '@/lib/seo'

export default function Home() {
  return (
    <>
      <Seo path="/" jsonLd={cafeJsonLd()} />
      <Hero />
      <TaglineMarquee />
      <Philosophy />
      <PausaDay />
      <CoffeeRitual />
      <SignatureSips />
      {/* The brief's evening tones: olive for the pizza and plates, burgundy for the closing visit */}
      <div className="tone-olive">
        <Plates />
      </div>
      <GalleryStrip />
      <InstagramGrid />
      <TestimonialCarousel />
      <EventsTeaser />
      <div className="tone-burgundy">
        <VisitCTA />
      </div>
    </>
  )
}
