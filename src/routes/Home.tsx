import { Seo } from '@/components/shared/Seo'
import { Hero } from '@/components/home/Hero'
import { TaglineMarquee } from '@/components/home/TaglineMarquee'
import { Philosophy } from '@/components/home/Philosophy'
import { SignatureSips } from '@/components/home/SignatureSips'
import { Plates } from '@/components/home/Plates'
import { GalleryStrip } from '@/components/home/GalleryStrip'
import { InstagramGrid } from '@/components/home/InstagramGrid'
import { TestimonialCarousel } from '@/components/home/TestimonialCarousel'
import { VisitCTA } from '@/components/home/VisitCTA'
import { EventsTeaser } from '@/components/home/EventsTeaser'
import { cafeJsonLd } from '@/lib/seo'
import { videoById } from '@/lib/data/videos'
import { posterAvifPath } from '@/lib/video'

export default function Home() {
  const heroPoster = videoById('hero-cosy-corner')?.poster
  return (
    <>
      <Seo
        path="/"
        jsonLd={cafeJsonLd()}
        preloadImage={heroPoster ? posterAvifPath(heroPoster) : undefined}
      />
      <Hero />
      <TaglineMarquee />
      <Philosophy />
      <SignatureSips />
      <Plates />
      <GalleryStrip />
      <InstagramGrid />
      <TestimonialCarousel />
      <EventsTeaser />
      <VisitCTA />
    </>
  )
}
