import { describe, expect, it } from 'vitest'
import { confirmed, isPlaceholder } from './placeholder'

describe('placeholder detection', () => {
  it('treats TODO text, empty values and missing values as placeholders', () => {
    expect(isPlaceholder('TODO: street address')).toBe(true)
    expect(isPlaceholder('https://TODO-your-domain.example')).toBe(true)
    expect(isPlaceholder('')).toBe(true)
    expect(isPlaceholder(null)).toBe(true)
  })

  it('passes confirmed values through, and drops placeholders', () => {
    expect(confirmed('+919876543210')).toBe('+919876543210')
    expect(confirmed('TODO: phone')).toBeUndefined()
  })
})
