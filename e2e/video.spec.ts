import { expect, test } from '@playwright/test'

// Brand video rules: muted decorative loops, no audio autoplay, lazy sources, poster-only fallbacks.

test('decorative loops are muted and no audio plays on load', async ({ page }) => {
  await page.goto('/')
  const videos = page.locator('video')
  await expect(videos.first()).toBeAttached()
  const count = await videos.count()
  for (let i = 0; i < count; i++) {
    const v = videos.nth(i)
    expect(await v.evaluate((el: HTMLVideoElement) => el.muted)).toBe(true)
  }
})

test('gallery videos never play on their own and load only when pressed', async ({ page }) => {
  const requested: string[] = []
  page.on('request', (req) => {
    // Video files only. Posters under /video/posters/ are allowed to load up front.
    if (/\/video\/[^/]+\.(mp4|webm)$/.test(req.url())) requested.push(req.url())
  })

  await page.goto('/gallery')
  await expect(page.locator('main h1')).toBeVisible()
  const clip = page.locator('video[aria-label="Espresso pouring into a measuring glass"]')
  await expect(clip).toBeAttached()

  // The "In motion" clips sit below the masonry grid, well outside the first viewport
  const top = await clip.evaluate((el) => el.getBoundingClientRect().top)
  const viewport = await page.evaluate(() => window.innerHeight)
  expect(top).toBeGreaterThan(viewport + 200)

  // Scrolling into view must not start the clip, and must not fetch it
  await clip.scrollIntoViewIfNeeded()
  await page.waitForLoadState('networkidle')
  expect(requested.some((u) => u.includes('gallery-espresso-pour'))).toBe(false)
  expect(await clip.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true)

  // Pressing play loads and starts it
  await page
    .getByRole('button', { name: 'Play clip: Espresso pouring into a measuring glass' })
    .click()
  await expect.poll(() => requested.some((u) => u.includes('gallery-espresso-pour'))).toBe(true)
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('shows posters and no video elements on the home page', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('video')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /background video/ })).toHaveCount(0)
    // The hero's bowls are still images, so they render in place of any video
    await expect(page.locator('.hero-coupe').first()).toBeAttached()
  })
})
