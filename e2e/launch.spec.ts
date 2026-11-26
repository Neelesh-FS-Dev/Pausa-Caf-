import { expect, test } from '@playwright/test'

// Mode-specific checks. Shared checks run in both modes. `npm run test:e2e` runs the pre-launch
// tests, and `npm run test:e2e:open` builds with VITE_LAUNCH_MODE=open and runs the open ones.
const mode = process.env.VITE_LAUNCH_MODE === 'open' ? 'open' : 'pre-launch'

test.describe('pre-launch @pre-launch', () => {
  test.skip(mode !== 'pre-launch', 'pre-launch only')

  test('the menu shows no prices', async ({ page }) => {
    await page.goto('/menu')
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('main')).not.toContainText('TBC')
    await expect(page.locator('main')).not.toContainText('₹')
  })

  test('no open or closed status appears on any page', async ({ page }) => {
    for (const path of ['/', '/visit', '/menu']) {
      await page.goto(path)
      await expect(page.locator('main h1').first()).toBeVisible()
      await page.waitForTimeout(200)
      const text = await page.locator('body').innerText()
      expect(text, path).not.toMatch(/Open now|Closed now|Closed ·/)
    }
  })

  test('the hero offers the almost-ready note and a notify signup', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('Almost ready', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Notify me' })).toBeVisible()
  })

  test('the contact form offers no reservation enquiry', async ({ page }) => {
    await page.goto('/contact')
    const options = await page.getByLabel('Enquiry type').locator('option').allTextContents()
    expect(options.join(' ')).not.toContain('Reservation')
    await expect(page.getByText('Reservation details')).toHaveCount(0)
  })
})

test.describe('open @open', () => {
  test.skip(mode !== 'open', 'open only')

  test('the menu shows prices, with TBC where unconfirmed and an indicative note', async ({
    page,
  }) => {
    await page.goto('/menu')
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.getByText('TBC').first()).toBeVisible()
    await expect(page.getByText('Prices are indicative until the menu is confirmed.')).toBeVisible()
  })

  test('the footer shows the hours status: "to be confirmed" until the owner confirms them', async ({
    page,
  }) => {
    // The app keeps the clock off for automated browsers (so prerendered HTML never bakes in a status).
    // This visitor is a person, so clear the flag before the app loads.
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'webdriver', { get: () => false }),
    )
    await page.goto('/')
    await expect(page.locator('footer').getByText('Hours to be confirmed')).toBeVisible()
  })

  test('the hero has no notify signup', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Notify me' })).toHaveCount(0)
  })

  test('the contact form offers reservations, and rejects a past date', async ({ page }) => {
    await page.goto('/contact')
    await page.getByLabel('Enquiry type').selectOption('reservation')
    await expect(page.getByText('Reservation details')).toBeVisible()
    await page.getByLabel('Name').fill('Asha Rao')
    await page.getByLabel('Email').fill('asha@example.com')
    await page.getByLabel('Message').fill('A table for four, please.')
    await page.getByLabel('Date').fill('2000-01-01')
    await page.getByLabel('Time').fill('19:00')
    await page.getByLabel('Party size').selectOption('4')
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(page.getByText('Choose today or a later date')).toBeVisible()
  })
})
