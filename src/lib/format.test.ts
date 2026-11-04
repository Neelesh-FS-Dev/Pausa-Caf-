import { describe, expect, it } from 'vitest'
import { formatINR } from './format'

describe('formatINR', () => {
  it('formats whole rupees with the Indian rupee sign and grouping', () => {
    expect(formatINR(250)).toBe('₹250')
    expect(formatINR(1250)).toBe('₹1,250')
    expect(formatINR(125000)).toBe('₹1,25,000')
  })

  it('drops paise, since menu prices are whole rupees', () => {
    expect(formatINR(249.5)).not.toContain('.')
  })
})
