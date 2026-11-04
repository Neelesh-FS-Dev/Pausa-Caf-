import { describe, expect, it } from 'vitest'
import { formatClock, isOpenAt, istClock, statusLabel } from './time'

// Build a Date from an IST wall-clock time (UTC+05:30, no DST)
const ist = (iso: string) => new Date(`${iso}+05:30`)

describe('isOpenAt', () => {
  const open = '11:00'
  const close = '23:00'

  it('is closed before opening and open from 11:00 inclusive', () => {
    expect(isOpenAt(10 * 60 + 59, open, close)).toBe(false)
    expect(isOpenAt(11 * 60, open, close)).toBe(true)
  })

  it('is open until 22:59 and closed from 23:00', () => {
    expect(isOpenAt(22 * 60 + 59, open, close)).toBe(true)
    expect(isOpenAt(23 * 60, open, close)).toBe(false)
  })

  it('handles ranges that cross midnight', () => {
    expect(isOpenAt(23 * 60 + 30, '22:00', '02:00')).toBe(true)
    expect(isOpenAt(1 * 60, '22:00', '02:00')).toBe(true)
    expect(isOpenAt(3 * 60, '22:00', '02:00')).toBe(false)
  })
})

describe('istClock', () => {
  it('reads wall-clock time in IST whatever the host timezone is', () => {
    // 2026-11-03 is a Tuesday (weekday 2). 11:30 IST is 06:00 UTC.
    const clock = istClock(new Date('2026-11-03T06:00:00Z'))
    expect(clock.minutes).toBe(11 * 60 + 30)
    expect(clock.weekday).toBe(2)
  })

  it('rolls over at IST midnight, not UTC midnight', () => {
    // 00:30 IST on Wednesday is 19:00 UTC on Tuesday
    const clock = istClock(new Date('2026-11-03T19:00:00Z'))
    expect(clock.minutes).toBe(30)
    expect(clock.weekday).toBe(3)
  })

  it('uses 00 rather than 24 for midnight', () => {
    expect(istClock(ist('2026-11-03T00:00:00')).minutes).toBe(0)
  })
})

describe('formatClock', () => {
  it('formats on-the-hour and half-hour times', () => {
    expect(formatClock('11:00')).toBe('11 AM')
    expect(formatClock('23:00')).toBe('11 PM')
    expect(formatClock('12:00')).toBe('12 PM')
    expect(formatClock('00:15')).toBe('12:15 AM')
    expect(formatClock('23:30')).toBe('11:30 PM')
  })
})

describe('statusLabel', () => {
  const hours = { opens: '11:00', closes: '23:00' }

  it('says when it closes while open', () => {
    expect(statusLabel(12 * 60, hours)).toBe('Open until 11 PM')
  })

  it('says when it opens before opening time today', () => {
    expect(statusLabel(9 * 60, hours)).toBe('Opens at 11 AM')
  })

  it('says tomorrow after closing', () => {
    expect(statusLabel(23 * 60 + 30, hours)).toBe('Opens tomorrow at 11 AM')
  })
})
