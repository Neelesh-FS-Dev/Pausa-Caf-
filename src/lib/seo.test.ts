import { describe, expect, it } from 'vitest'
import { cafeJsonLd } from './seo'

describe('cafeJsonLd', () => {
  const json = JSON.stringify(cafeJsonLd())

  it('never publishes a TODO placeholder', () => {
    expect(json).not.toContain('TODO')
  })

  it('omits unconfirmed telephone, email, price range and social links', () => {
    const data = cafeJsonLd()
    // undefined is dropped when serialised, so these fields never reach the page
    expect(JSON.parse(JSON.stringify(data))).not.toHaveProperty('telephone')
    expect(JSON.parse(JSON.stringify(data))).not.toHaveProperty('email')
    expect(JSON.parse(JSON.stringify(data))).not.toHaveProperty('priceRange')
    expect(JSON.parse(JSON.stringify(data))).not.toHaveProperty('sameAs')
  })

  it('leaves out opening hours until they are confirmed', () => {
    expect(json).not.toContain('openingHoursSpecification')
  })
})
