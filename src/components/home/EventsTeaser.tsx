import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { PlannedFormats } from '@/components/events/PlannedFormats'
import { events } from '@/lib/data/events'
import { formatEventDate, upcomingEvents } from '@/lib/events'

/** The next event, or the planned formats while no dates are set. Booking links live on the events page. */
export function EventsTeaser() {
  const next = upcomingEvents(events, new Date())[0]
  return (
    <section
      aria-labelledby="events-teaser-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-6">Workshops &amp; pop-ups</p>
          <h2 id="events-teaser-title" className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02]">
            {next ? 'Coming up at PAUSA' : 'Pull up a chair'}
          </h2>
          {next && (
            <p className="mt-4 text-lg text-ink-muted">
              {next.title}, {formatEventDate(next.date)} at {next.time} IST.
            </p>
          )}
        </div>
        <Button asChild variant="outline">
          <Link to="/events">See events</Link>
        </Button>
      </div>
      {!next && <div className="mt-12"><PlannedFormats /></div>}
    </section>
  )
}
