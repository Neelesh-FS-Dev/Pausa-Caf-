import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { events } from '@/lib/data/events'
import { formatEventDate, upcomingEvents } from '@/lib/events'

/** The next event, or the quiet state. Booking links live on the events page. */
export function EventsTeaser() {
  const next = upcomingEvents(events, new Date())[0]
  return (
    <section
      aria-labelledby="events-teaser-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <h2 id="events-teaser-title" className="text-4xl sm:text-5xl">
        {next ? 'Coming up at PAUSA' : 'Workshops & pop-ups'}
      </h2>
      {next ? (
        <p className="mt-4 text-lg text-ink-muted">
          {next.title}, {formatEventDate(next.date)} at {next.time} IST.
        </p>
      ) : (
        <p className="mt-4 text-lg text-ink-muted">Quiet for now, but not for long.</p>
      )}
      <Button asChild variant="outline" className="mt-8">
        <Link to="/events">See events</Link>
      </Button>
    </section>
  )
}
