import { Link } from 'react-router'
import { Seo } from '@/components/shared/Seo'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { NewsletterForm } from '@/components/shared/NewsletterForm'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { Button } from '@/components/ui/button'
import { events as allEvents } from '@/lib/data/events'
import { formatEventDate, upcomingEvents } from '@/lib/events'
import { siteVideos } from '@/lib/data/videos'
import { site } from '@/lib/data/site'
import { showBookingLinks } from '@/lib/launch'
import { Script } from '@/components/shared/Script'
import { PlannedFormats } from '@/components/events/PlannedFormats'

export default function Events() {
  const events = upcomingEvents(allEvents, new Date())
  const teasers = siteVideos.filter((v) => v.placement === 'events')
  const preLaunch = !showBookingLinks(site.launchMode)

  return (
    <>
      <Seo path="/events" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 text-center sm:px-6 lg:px-10">
        <RevealOnScroll className="flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl">Workshops &amp; pop-ups</h1>
          <Script className="mt-3 block text-2xl sm:text-3xl">pull up a chair</Script>
        </RevealOnScroll>

        {events.length === 0 ? (
          <>
            <section aria-labelledby="events-empty" className="mx-auto mt-16 max-w-xl">
              <RevealOnScroll>
                <h2 id="events-empty" className="font-display text-4xl leading-tight sm:text-5xl">
                  Quiet for now, but not for long
                </h2>
                <p className="mx-auto mt-5 max-w-md text-lg text-ink-muted">
                  Coffee workshops, pizza nights and small gatherings are being planned. Be the
                  first to know.
                </p>
                <div className="mx-auto mt-8 max-w-md">
                  <NewsletterForm variant="notify" className="text-center" />
                </div>
              </RevealOnScroll>
            </section>

            <section aria-labelledby="planned-title" className="mt-20">
              <RevealOnScroll>
                <h2 id="planned-title" className="font-display text-3xl">
                  Planned formats
                </h2>
                <p className="mx-auto mt-3 max-w-md text-ink-muted">
                  Dates, prices and bookings will be announced here and on Instagram.
                </p>
              </RevealOnScroll>
              <div className="mt-10 text-left">
                <PlannedFormats />
              </div>
            </section>

            {teasers.length > 0 && (
              <section aria-labelledby="teasers-title" className="mt-20">
                <RevealOnScroll>
                  <h2 id="teasers-title" className="font-display text-3xl">
                    From the teaser
                  </h2>
                </RevealOnScroll>
                <RevealOnScroll className="mx-auto mt-10 grid w-full grid-cols-2 gap-6 sm:gap-10 lg:max-w-2xl">
                  {teasers.map((clip) => (
                    <div key={clip.id} className="w-full">
                      <BrandVideo
                        video={clip}
                        mode="click"
                        className="w-full rounded-card"
                        sizes="(min-width: 640px) 280px, 45vw"
                      />
                    </div>
                  ))}
                </RevealOnScroll>
              </section>
            )}
          </>
        ) : (
          <ul className="mx-auto mt-14 max-w-3xl text-left">
            {events.map((event) => (
              <li
                key={event.id}
                className="grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-center"
              >
                <div>
                  <p className="text-sm text-ink-muted">
                    {formatEventDate(event.date)} · {event.time} IST
                  </p>
                  <h2 className="mt-2 text-3xl">{event.title}</h2>
                  <p className="mt-2 text-ink-muted">{event.description}</p>
                </div>
                {preLaunch || !event.bookingUrl ? (
                  <Button
                    asChild
                    variant="outline"
                    className="justify-self-start md:justify-self-end"
                  >
                    <Link to="/contact">Notify me</Link>
                  </Button>
                ) : (
                  <Button asChild className="justify-self-start md:justify-self-end">
                    <a href={event.bookingUrl} target="_blank" rel="noopener noreferrer">
                      Reserve
                    </a>
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
