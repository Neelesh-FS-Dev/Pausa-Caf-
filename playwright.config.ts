import { defineConfig, devices } from '@playwright/test'

// E2E_PORT lets the open-mode run use its own server, so it never reuses the pre-launch one.
// A dedicated port: another local server on 4173 must never answer for this app.
const PORT = Number(process.env.E2E_PORT ?? 4183)

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'on-first-retry' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // The contact endpoint is a test address. Requests to it are mocked inside the tests.
    // The open build skips the launch guard (it would block on pending permissions) but keeps the prerender
    command: `VITE_CONTACT_ENDPOINT=https://contact.e2e.test/submit ${process.env.VITE_LAUNCH_MODE === 'open' ? 'npm run build:fast && npx tsx scripts/prerender.ts' : 'npm run build'} && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false, // always test the build this run just made
    timeout: 180_000,
  },
})
