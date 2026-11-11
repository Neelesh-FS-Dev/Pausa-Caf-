import { describe, expect, it } from 'vitest'
import { buildContactSchema, contactSchema, istDate } from './contactSchema'

const base = {
  name: 'Asha Rao',
  email: 'asha@example.com',
  phone: '',
  enquiryType: 'general',
  message: 'A table for four on Friday?',
  reservationDate: '',
  reservationTime: '',
  partySize: '',
}

// Wednesday 11 Nov 2026, 10:00 IST: before opening, so "today" is still bookable
const schema = buildContactSchema({
  now: new Date('2026-11-11T10:00:00+05:30'),
  opens: '11:00',
  closes: '23:00',
})
const reservation = (over: Partial<typeof base>) => ({
  ...base,
  enquiryType: 'reservation',
  reservationDate: '2026-11-12',
  reservationTime: '19:30',
  partySize: '4',
  ...over,
})

describe('phone rule: 10 digits, +91 optional', () => {
  it.each(['+91 98765 43210', '9876543210', '+91-98765-43210'])('accepts %s', (phone) => {
    expect(contactSchema.safeParse({ ...base, phone }).success).toBe(true)
  })

  it.each(['call me', '12345', '+1 555 123 4567', '98765432100'])('rejects %s', (phone) => {
    expect(contactSchema.safeParse({ ...base, phone }).success).toBe(false)
  })

  it('allows an empty phone, since it is optional', () => {
    expect(contactSchema.safeParse(base).success).toBe(true)
  })
})

describe('reservation rules (only for reservation enquiries)', () => {
  it('accepts a valid booking', () => {
    expect(schema.safeParse(reservation({})).success).toBe(true)
  })

  it('rejects a date before today in IST', () => {
    expect(schema.safeParse(reservation({ reservationDate: '2026-11-10' })).success).toBe(false)
  })

  it('accepts today', () => {
    expect(schema.safeParse(reservation({ reservationDate: '2026-11-11' })).success).toBe(true)
  })

  it.each([
    ['10:45', false], // before opening
    ['11:00', true], // opening time is inclusive
    ['22:45', true],
    ['23:00', false], // closing time is exclusive
  ])('time %s accepted: %s', (time, ok) => {
    expect(schema.safeParse(reservation({ reservationTime: time })).success).toBe(ok)
  })

  it.each([
    ['0', false],
    ['1', true],
    ['12', true],
    ['13', false], // more than 12 is a phone call
    ['2.5', false],
    ['', false],
  ])('party %s accepted: %s', (party, ok) => {
    expect(schema.safeParse(reservation({ partySize: party })).success).toBe(ok)
  })

  it('ignores reservation fields for other enquiries', () => {
    expect(schema.safeParse({ ...base, enquiryType: 'general', partySize: '99' }).success).toBe(
      true,
    )
  })
})

describe('istDate', () => {
  it('reads the calendar day in IST, not UTC', () => {
    // 23:30 UTC on 10 Nov is already 5:00 on 11 Nov in IST
    expect(istDate(new Date('2026-11-10T23:30:00Z'))).toBe('2026-11-11')
  })
})
