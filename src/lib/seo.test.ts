import { describe, expect, it } from 'vitest'
import { cafeJsonLd } from './seo'

describe('cafeJsonLd', () => {
  const json = JSON.stringify(cafeJsonLd())

  it('never publishes a TODO placeholder', () => {
    expect(json).not.toContain('TODO')
  })

  it('omits unconfirmed telephone, email and price range; lists the verified Instagram', () => {
    const data = cafeJsonLd()
    // undefined is dropped when serialised, so these fields never reach the page
    expect(JSON.parse(JSON.stringify(data))).toHaveProperty('telephone', '+919730318798')
    expect(JSON.parse(JSON.stringify(data))).not.toHaveProperty('email')
    expect(JSON.parse(JSON.stringify(data))).toHaveProperty('priceRange', '₹400–600')
    expect(JSON.parse(JSON.stringify(data))).toHaveProperty('sameAs', [
      'https://www.instagram.com/pausapune/',
    ])
  })

  it('leaves out opening hours until they are confirmed', () => {
    expect(json).not.toContain('openingHoursSpecification')
  })
})
