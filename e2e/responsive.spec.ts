import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ROUTES } from '../src/lib/routes'

// Every route at every width, in the current launch mode. Screenshots land in tests/screenshots/.
const mode = process.env.VITE_LAUNCH_MODE === 'open' ? 'open' : 'pre-launch'
const WIDTHS = [
  { label: '320', width: 320, height: 568 },
  { label: '360-portrait', width: 360, height: 740 },
  { label: '360-landscape', width: 740, height: 360 },
  { label: '390', width: 390, height: 844 },
  { label: '768', width: 768, height: 1024 },
  { label: '1024', width: 1024, height: 768 },
  { label: '1280', width: 1280, height: 800 },
  { label: '1440', width: 1440, height: 900 },
]

test.use({ reducedMotion: 'reduce' })

for (const w of WIDTHS) {
  for (const route of ROUTES) {
    test(`${w.label} ${route.path}: no horizontal scroll, screenshot saved`, async ({
      page,
      isMobile,
    }) => {
      // The width matrix does not depend on the device, so it runs once, in the desktop project
      test.skip(isMobile, 'runs in the desktop project only')
      await page.setViewportSize({ width: w.width, height: w.height })
      await page.goto(route.path)
      await expect(page.locator('main h1').first()).toBeVisible()
      await page.waitForLoadState('networkidle')

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow, `horizontal overflow at ${w.width}px`).toBeLessThanOrEqual(0)

      const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
      const dir = path.join(ROOT, 'tests', 'screenshots', mode, w.label)
      mkdirSync(dir, { recursive: true })
      const name = route.path === '/' ? 'home' : route.path.slice(1).replace(/\//g, '-')
      await page.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true })
    })
  }
}
