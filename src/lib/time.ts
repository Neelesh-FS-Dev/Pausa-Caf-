// Café hours are in IST whatever the visitor's timezone, so every check goes through Asia/Kolkata.
export const IST_TIMEZONE = 'Asia/Kolkata'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

const clockFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: IST_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  weekday: 'short',
  hourCycle: 'h23',
})

export interface ISTClock {
  minutes: number // minutes since midnight IST
  weekday: number // 0 = Sunday
}

export function istClock(date: Date): ISTClock {
  const parts = clockFormat.formatToParts(date)
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const minutes = Number(pick('hour')) * 60 + Number(pick('minute'))
  const weekday = WEEKDAYS.indexOf(pick('weekday') as (typeof WEEKDAYS)[number])
  return { minutes, weekday: weekday < 0 ? 0 : weekday }
}

/** "HH:MM" to minutes since midnight. */
export function parseTime(hhmm: string): number {
  const [h = '0', m = '0'] = hhmm.split(':')
  return Number(h) * 60 + Number(m)
}

/** Handles ranges that cross midnight (e.g. 22:00 to 02:00). */
export function isOpenAt(minutes: number, opens: string, closes: string): boolean {
  const o = parseTime(opens)
  const c = parseTime(closes)
  if (o === c) return true
  return o < c ? minutes >= o && minutes < c : minutes >= o || minutes < c
}

/** "11:00" to "11 AM", "23:30" to "11:30 PM". */
export function formatClock(hhmm: string): string {
  const total = parseTime(hhmm)
  const h24 = Math.floor(total / 60) % 24
  const m = total % 60
  const suffix = h24 < 12 ? 'AM' : 'PM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

export function statusLabel(
  minutes: number,
  hours: { opens: string; closes: string },
): string {
  const o = parseTime(hours.opens)
  const c = parseTime(hours.closes)
  if (isOpenAt(minutes, hours.opens, hours.closes)) return `Open until ${formatClock(hours.closes)}`
  const opensTomorrow = o < c && minutes >= c
  return opensTomorrow
    ? `Opens tomorrow at ${formatClock(hours.opens)}`
    : `Opens at ${formatClock(hours.opens)}`
}
