import { expect, test } from '@playwright/test'
import { ROUTES } from '../src/lib/routes'

// One smoke test per route: renders an h1, sets the right title, and logs no console errors.
for (const route of ROUTES) {
  test(`route ${route.path} renders with no console errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto(route.path)
    await expect(page.locator('main h1').first()).toBeVisible()
    await expect(page).toHaveTitle(route.title)
    expect(errors, errors.join('\n')).toEqual([])
  })
}

test('unknown routes show the branded 404', async ({ page }) => {
  await page.goto('/this-corner-does-not-exist')
  await expect(page.getByRole('heading', { name: 'This corner is quiet.' })).toBeVisible()
})

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main h1').first()).toBeVisible() // app mounted before keyboard input
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})
