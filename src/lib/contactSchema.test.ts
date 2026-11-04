import { describe, expect, it } from 'vitest'
import { contactSchema } from './contactSchema'

const base = {
  name: 'Asha Rao',
  email: 'asha@example.com',
  phone: '',
  enquiryType: 'general',
  message: 'A table for four on Friday?',
}

describe('contactSchema phone rule', () => {
  it('accepts a number with spaces and a country code', () => {
    expect(contactSchema.safeParse({ ...base, phone: '+91 98765 43210' }).success).toBe(true)
  })

  it('rejects words in the phone field', () => {
    expect(contactSchema.safeParse({ ...base, phone: 'call me' }).success).toBe(false)
  })

  it('allows an empty phone, since it is optional', () => {
    expect(contactSchema.safeParse(base).success).toBe(true)
  })
})
