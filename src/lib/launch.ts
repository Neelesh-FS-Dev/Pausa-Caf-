// Every launch-mode decision lives here, so components and tests read the same rule.
// The mode itself is set in src/lib/data/site.ts.
import type { LaunchMode } from '@/types'

/** Anything other than 'open' is pre-launch. Failing closed keeps prices and bookings hidden. */
export function resolveLaunchMode(raw: string | undefined): LaunchMode {
  return raw === 'open' ? 'open' : 'pre-launch'
}

export const showPrices = (mode: LaunchMode): boolean => mode === 'open'
export const showReservations = (mode: LaunchMode): boolean => mode === 'open'
export const showBookingLinks = (mode: LaunchMode): boolean => mode === 'open'
export const showOpenNow = (mode: LaunchMode): boolean => mode === 'open'
/** The hero's "almost ready" note and notify signup show only before launch. */
export const showNotifySignup = (mode: LaunchMode): boolean => mode === 'pre-launch'

/** Structured data publishes opening hours only once the owner has confirmed them. */
export const showOpeningHoursJsonLd = (hoursConfirmed: boolean): boolean => hoursConfirmed
