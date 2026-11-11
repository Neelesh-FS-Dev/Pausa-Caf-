import { z } from 'zod'
import { HOURS } from '@/lib/hours'
import { IST_TIMEZONE, parseTime } from '@/lib/time'

export const ENQUIRY_TYPES = [
  { value: 'general', label: 'General enquiry' },
  { value: 'reservation', label: 'Reservation' },
  { value: 'large-group', label: 'Large group' },
  { value: 'events', label: 'Events & workshops' },
] as const

export const PARTY_MAX = 12

export interface SchemaContext {
  now: Date
  opens: string
  closes: string
}

/** Today's date in IST as YYYY-MM-DD. Bookings are judged on the café's clock, not the visitor's. */
export function istDate(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/** 10 digits, with an optional +91 and spaces or dashes. Empty is allowed: the phone is optional. */
export const PHONE_PATTERN = /^(\+91)?\d{10}$/

export function buildContactSchema(ctx: SchemaContext = { now: new Date(), ...HOURS }) {
  const today = istDate(ctx.now)
  const opens = parseTime(ctx.opens)
  const closes = parseTime(ctx.closes)

  return z
    .object({
      name: z.string().trim().min(2, 'Please enter your name'),
      email: z.email('Enter a valid email address'),
      phone: z
        .string()
        .trim()
        .refine(
          (v) => v === '' || PHONE_PATTERN.test(v.replace(/[\s-]/g, '')),
          'Enter a 10-digit phone number, with +91 optional',
        ),
      enquiryType: z.enum(['general', 'reservation', 'large-group', 'events'], {
        error: 'Choose an enquiry type',
      }),
      message: z
        .string()
        .trim()
        .min(10, 'Tell us a little more (at least 10 characters)')
        .max(1000, 'Keep it under 1000 characters'),
      // Reservation fields are only checked when the enquiry is a reservation
      reservationDate: z.string(),
      reservationTime: z.string(),
      partySize: z.string(),
    })
    .superRefine((v, c) => {
      if (v.enquiryType !== 'reservation') return

      if (!/^\d{4}-\d{2}-\d{2}$/.test(v.reservationDate)) {
        c.addIssue({ code: 'custom', path: ['reservationDate'], message: 'Choose a date' })
      } else if (v.reservationDate < today) {
        c.addIssue({
          code: 'custom',
          path: ['reservationDate'],
          message: 'Choose today or a later date',
        })
      }

      const match = /^(\d{2}):(\d{2})$/.exec(v.reservationTime)
      const minutes = match ? parseTime(v.reservationTime) : NaN
      if (!match || minutes < opens || minutes >= closes) {
        c.addIssue({
          code: 'custom',
          path: ['reservationTime'],
          message: `Choose a time between ${ctx.opens} and ${ctx.closes}`,
        })
      }

      const party = Number(v.partySize)
      if (!Number.isInteger(party) || party < 1 || party > PARTY_MAX) {
        c.addIssue({
          code: 'custom',
          path: ['partySize'],
          message: `Choose a party of 1 to ${PARTY_MAX}. For more, call us.`,
        })
      }
    })
}

export const contactSchema = buildContactSchema()

export type ContactInput = z.infer<typeof contactSchema>
