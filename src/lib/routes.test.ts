import { describe, expect, it } from 'vitest'
import { ROUTES, routeFor } from './routes'

describe('route metadata', () => {
  it.each(ROUTES.map((r) => [r.path, r] as const))(
    '%s has a title under 60 and a description under 160',
    (_path, r) => {
      expect(r.title.length).toBeLessThan(60)
      expect(r.description.length).toBeLessThan(160)
      expect(r.description).not.toContain('TODO')
    },
  )

  it('has unique paths and resolves each one', () => {
    const paths = ROUTES.map((r) => r.path)
    expect(new Set(paths).size).toBe(paths.length)
    for (const p of paths) expect(routeFor(p)?.path).toBe(p)
  })

  it('includes the space page', () => {
    expect(routeFor('/space')).toBeDefined()
  })
})
