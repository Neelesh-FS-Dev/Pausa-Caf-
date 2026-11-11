import { describe, expect, it } from 'vitest'
import { statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { siteVideos } from '../src/lib/data/videos'

// Size budgets from the brief, checked on the encoded files that ship. Missing files fail the test.
const ROOT = path.resolve(import.meta.dirname, '..')
const KB = 1000
const MB = 1000 * KB
const limitFor = (id: string) => {
  if (id === 'hero-cosy-corner') return 2.5 * MB
  if (id === 'menu-welcome-film') return 8 * MB
  return 1.2 * MB
}
const bytes = (rel: string) => {
  const file = path.join(ROOT, 'public', rel)
  expect(existsSync(file), `missing ${rel}`).toBe(true)
  return statSync(file).size
}

describe('video budgets', () => {
  it.each(siteVideos.map((v) => [v.id, v] as const))('%s mp4 is under its limit', (id, v) => {
    expect(bytes(v.sources.mp4.replace(/^\//, '')), id).toBeLessThanOrEqual(limitFor(id))
  })

  it('home first load (hero webm + poster) stays under 4 MB', () => {
    const hero = siteVideos.find((v) => v.id === 'hero-cosy-corner')
    expect(hero).toBeDefined()
    const total =
      bytes(hero!.sources.webm!.replace(/^\//, '')) + bytes(hero!.poster.replace(/^\//, ''))
    expect(total).toBeLessThanOrEqual(4 * MB)
  })
})
