import { z } from 'zod'

export const ENQUIRY_TYPES = [
  { value: 'general', label: 'General enquiry' },
  { value: 'reservation', label: 'Reservation' },
  { value: 'large-group', label: 'Large group' },
  { value: 'events', label: 'Events & workshops' },
] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.email('Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .refine((v) => v === '' || /^\+?[\d\s()-]{7,20}$/.test(v), 'Enter a valid phone number'),
  enquiryType: z.enum(['general', 'reservation', 'large-group', 'events'], {
    error: 'Choose an enquiry type',
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little more (at least 10 characters)')
    .max(1000, 'Keep it under 1000 characters'),
})

export type ContactInput = z.infer<typeof contactSchema>
