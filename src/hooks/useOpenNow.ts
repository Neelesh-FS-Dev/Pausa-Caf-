import { useEffect, useState } from 'react'
import { site } from '@/lib/data/site'
import { istClock, isOpenAt, statusLabel } from '@/lib/time'

export type OpenState = 'unknown' | 'open' | 'closed'

export interface OpenNow {
  state: OpenState // 'unknown' until mounted, so prerendered HTML never shows a stale status
  label: string
  weekday: number | null // 0 = Sunday, in IST
}

/**
 * Open or closed from the current IST time. Mounting sets the clock, so the prerendered
 * HTML shows neutral hours rather than the build-time status.
 */
export function useOpenNow(): OpenNow {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    // Headless browsers (the prerender step) keep the neutral label, so no build-time status is saved
    if (navigator.webdriver) return
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  if (!now) return { state: 'unknown', label: `Daily ${site.hours.opens}–${site.hours.closes}`, weekday: null }

  const clock = istClock(now)
  const open = isOpenAt(clock.minutes, site.hours.opens, site.hours.closes)
  return {
    state: open ? 'open' : 'closed',
    label: statusLabel(clock.minutes, site.hours),
    weekday: clock.weekday,
  }
}
