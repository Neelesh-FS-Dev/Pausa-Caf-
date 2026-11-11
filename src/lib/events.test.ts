import { describe, expect, it } from 'vitest'
import { upcomingEvents } from './events'
import type { EventItem } from '@/types'

const ev = (id: string, date: string): EventItem => ({
  id,
  title: id,
  date,
  time: '18:30',
  description: '',
  bookingUrl: null,
})

describe('upcomingEvents', () => {
  // Wednesday 11 Nov 2026, 15:00 IST
  const now = new Date('2026-11-11T15:00:00+05:30')

  it('keeps today and later, soonest first, and drops past events', () => {
    const list = upcomingEvents(
      [
        ev('late', '2026-12-01'),
        ev('past', '2026-11-10'),
        ev('today', '2026-11-11'),
        ev('soon', '2026-11-20'),
      ],
      now,
    )
    expect(list.map((e) => e.id)).toEqual(['today', 'soon', 'late'])
  })
})

describe('formatEventDate', () => {
  it('reads the date in IST', async () => {
    const { formatEventDate } = await import('./events')
    expect(formatEventDate('2026-11-20')).toBe('Friday, 20 November')
  })
})
