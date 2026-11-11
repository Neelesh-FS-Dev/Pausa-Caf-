import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { ROUTES } from '../src/lib/routes'

// axe runs on every route in both launch modes. Serious and critical violations fail.
test.use({ reducedMotion: 'reduce' })

for (const route of ROUTES) {
  test(`axe: ${route.path} has no serious or critical violations`, async ({ page }) => {
    await page.goto(route.path)
    await expect(page.locator('main h1').first()).toBeVisible()
    await page.waitForLoadState('networkidle')
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    const blocking = results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map(
        (v) =>
          `${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0]?.target.join(' ')}`,
      )
    expect(blocking).toEqual([])
  })
}

// Touch targets: every link and button on a phone is at least 44 by 44px
for (const route of ROUTES) {
  test(`touch targets: ${route.path} links and buttons are at least 44px`, async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout only')
    await page.goto(route.path)
    await expect(page.locator('main h1').first()).toBeVisible()
    const small = await page.$$eval('a[href], button', (els) =>
      els
        .filter((e) => {
          const r = e.getBoundingClientRect()
          return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44)
        })
        .map((e) =>
          (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 40),
        ),
    )
    expect(small).toEqual([])
  })
}
