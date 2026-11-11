import type { EventItem } from '@/types'
import { istDate } from '@/lib/contactSchema'
import { IST_TIMEZONE } from '@/lib/time'

/** Events from today onward (IST), soonest first. */
export function upcomingEvents(events: EventItem[], now: Date): EventItem[] {
  const today = istDate(now)
  return events
    .filter((e) => e.date >= today)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
}

/** "2026-11-20" to "Friday, 20 November", in IST. */
export function formatEventDate(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(`${iso}T12:00:00+05:30`))
}
