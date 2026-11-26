import { expect, test } from '@playwright/test'

const ENDPOINT = 'https://contact.e2e.test/submit'

test.describe('contact form', () => {
  test('an empty submit shows errors and focuses the first invalid field', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(page.getByText('Please enter your name')).toBeVisible()
    await expect(page.getByLabel('Name')).toBeFocused()
  })

  test('a valid enquiry shows the success state', async ({ page }) => {
    await page.route(ENDPOINT, (route) => {
      if (route.request().method() === 'OPTIONS') {
        return route.fulfill({
          status: 204,
          headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-headers': '*',
            'access-control-allow-methods': 'POST, OPTIONS',
          },
        })
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*' },
        body: '{}',
      })
    })
    await page.goto('/contact')
    await page.getByLabel('Name').fill('Asha Rao')
    await page.getByLabel('Email').fill('asha@example.com')
    await page.getByLabel('Message').fill('Do you host small workshops?')
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(page.getByRole('status').filter({ hasText: 'Thank you' })).toBeVisible()
  })
})

test.describe('dialogs', () => {
  test('the lightbox moves between photos, closes on Escape, and returns focus', async ({
    page,
  }) => {
    await page.goto('/gallery')
    const trigger = page.getByRole('button', { name: /^Open photo/ }).first()
    await trigger.click()
    await expect(page.getByRole('dialog', { name: 'Photo viewer' })).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByText(/^2 \//)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: 'Photo viewer' })).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('the mobile menu keeps focus inside, closes on Escape, and returns focus', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const opener = page.getByRole('button', { name: 'Open menu' })
    await opener.click()
    const dialog = page.getByRole('dialog', { name: 'Site menu' })
    await expect(dialog).toBeVisible()
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab')
      const inside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
      expect(inside, `focus escaped the menu on tab ${i + 1}`).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
  })
})

test.describe('navigation and state', () => {
  test('the gallery filter lives in the URL and survives a reload', async ({ page }) => {
    await page.goto('/gallery')
    await page.getByRole('button', { name: 'Coffee', exact: true }).click()
    await expect(page).toHaveURL(/category=Coffee/)
    await page.reload()
    await expect(page.getByRole('button', { name: 'Coffee', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  test('menu category links jump to their section', async ({ page }) => {
    await page.goto('/menu')
    await page
      .getByRole('navigation', { name: 'Menu categories' })
      .getByRole('link', { name: 'Pastries & Bakes' })
      .click()
    await expect(page).toHaveURL(/#menu-pastries/)
    await expect(page.getByRole('heading', { name: 'Pastries & Bakes', level: 2 })).toBeInViewport()
  })

  test('the space page is reachable from the navigation', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop navigation bar')
    await page.goto('/')
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'The Experience' })
      .click()
    await expect(page).toHaveURL(/\/space$/)
    await expect(page.getByRole('heading', { name: 'The Experience', level: 1 })).toBeVisible()
  })

  test('back and forward return to the previous scroll position', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop navigation bar')
    await page.goto('/')
    await expect(page.locator('main h1').first()).toBeVisible()
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' }))
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeGreaterThan(1000)
    const before = await page.evaluate(() => Math.round(window.scrollY))

    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'The Menu' })
      .click()
    await expect(page).toHaveURL(/\/menu$/)
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeLessThan(20)

    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await expect
      .poll(() => page.evaluate(() => Math.round(window.scrollY)))
      .toBeGreaterThan(before - 40)
    await page.goForward()
    await expect(page).toHaveURL(/\/menu$/)
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeLessThan(20)
  })
})

test('a reload keeps the scroll position', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop scroll position check')
  await page.goto('/menu')
  await expect(page.locator('main h1').first()).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollHeight))
    .toBeGreaterThan(2000)
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }))
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeGreaterThan(1000)
  await page.reload()
  await expect(page.locator('main h1').first()).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 5000 })
    .toBeGreaterThan(1000)
})

test('leaving a page fades it out before the next one enters', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop navigation bar')
  // Hold the menu route's code back, so the old page is still on screen while the next route loads
  await page.route('**/assets/Menu-*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 900))
    await route.continue()
  })
  await page.goto('/')
  await expect(page.locator('main h1').first()).toBeVisible()
  await page
    .getByRole('navigation', { name: 'Primary' })
    .getByRole('link', { name: 'Menu' })
    .click()
  const outgoing = page.locator('main > div').first()
  await expect
    .poll(() => outgoing.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 1500 })
    .toBeLessThan(0.5)
  await expect(page).toHaveURL(/\/menu$/)
  await expect(
    page.getByRole('heading', { name: 'Coffee & plates' }).or(page.locator('main h1').first()),
  ).toBeVisible()
  await expect(outgoing).toHaveCSS('opacity', '1')
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('content is fully visible at once, with no travel', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('[data-hero-fade]').first()).toHaveCSS('opacity', '1')
    await expect(page.locator('.marquee-track')).toHaveCSS('animation-name', 'none')
  })
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  const routes = ['/', '/space', '/menu', '/gallery', '/story', '/visit', '/events', '/contact']

  for (const path of routes) {
    test(`${path} renders its heading and every photo without JS`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
      await page.waitForTimeout(900) // the CSS photo fade is 0.6s
      const hidden = await page.$$eval(
        'img',
        (imgs) => imgs.filter((i) => getComputedStyle(i).opacity === '0').length,
      )
      expect(hidden).toBe(0)
    })
  }
})
