import { describe, expect, it } from 'vitest'
import {
  resolveLaunchMode,
  showBookingLinks,
  showNotifySignup,
  showOpenNow,
  showOpeningHoursJsonLd,
  showPrices,
  showReservations,
} from './launch'

// Every gate is checked in both modes, so switching the mode cannot leave one surface out
describe('launch-mode gates', () => {
  it.each([
    [
      'pre-launch',
      { prices: false, reservations: false, bookings: false, openNow: false, notify: true },
    ],
    ['open', { prices: true, reservations: true, bookings: true, openNow: true, notify: false }],
  ] as const)('%s hides or shows each surface as the brief requires', (mode, want) => {
    expect(showNotifySignup(mode)).toBe(want.notify)
    expect(showPrices(mode)).toBe(want.prices)
    expect(showReservations(mode)).toBe(want.reservations)
    expect(showBookingLinks(mode)).toBe(want.bookings)
    expect(showOpenNow(mode)).toBe(want.openNow)
  })

  it('publishes opening hours in structured data only once they are confirmed', () => {
    expect(showOpeningHoursJsonLd(false)).toBe(false)
    expect(showOpeningHoursJsonLd(true)).toBe(true)
  })
})

describe('resolveLaunchMode', () => {
  it('is open only for the exact value "open"', () => {
    expect(resolveLaunchMode('open')).toBe('open')
    expect(resolveLaunchMode('pre-launch')).toBe('pre-launch')
    expect(resolveLaunchMode(undefined)).toBe('pre-launch')
    expect(resolveLaunchMode('OPEN')).toBe('pre-launch') // fails closed
  })
})
