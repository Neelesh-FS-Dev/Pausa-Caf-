/**
 * Runs after `vite build`. Writes sitemap.xml and robots.txt from the route list, then prerenders
 * each public route to static HTML with Puppeteer, so crawlers receive real content.
 *
 *   npm run build                  full build with prerender
 *   PRERENDER=false npm run build  skip the browser step (sitemap and robots are still written)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { loadEnv, preview } from 'vite'
import puppeteer from 'puppeteer'
import { ROUTES } from '../src/lib/routes'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')
const PORT = 4179

const env = loadEnv('production', ROOT, 'VITE_')
const siteUrl = (process.env.VITE_SITE_URL ?? env.VITE_SITE_URL ?? '').replace(/\/$/, '')

if (!siteUrl || siteUrl.includes('TODO')) {
  console.warn('[prerender] VITE_SITE_URL is not set. sitemap.xml will use a placeholder domain.')
}
const base = siteUrl || 'https://TODO-your-domain.example'

function writeSitemap() {
  const urls = ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${base}${r.path}</loc>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
  )
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  writeFileSync(path.join(DIST, 'sitemap.xml'), xml)
}

function writeRobots() {
  const rules = readFileSync(path.join(ROOT, 'public', 'robots.txt'), 'utf8').trimEnd()
  writeFileSync(path.join(DIST, 'robots.txt'), `${rules}\n\nSitemap: ${base}/sitemap.xml\n`)
}

async function prerenderRoutes() {
  const server = await preview({
    root: ROOT,
    preview: { port: PORT, strictPort: true, host: '127.0.0.1' },
    logLevel: 'warn',
  })
  // Some hosts (Vercel's build image) lack the libraries Chrome needs. Skip the prerender then, so the
  // site still deploys as the SPA shell. The warning stays in the build log.
  let browser
  try {
    browser = await puppeteer.launch({ headless: true })
  } catch (err) {
    console.warn(
      `[prerender] Chrome could not start, so pages are not prerendered: ${String(err).split('\n')[0]}`,
    )
    server.httpServer.close()
    return
  }
  try {
    const page = await browser.newPage()
    // Reduced motion gives a static DOM: no GSAP inline styles are captured in the snapshot
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.setViewport({ width: 1280, height: 900 })

    for (const route of ROUTES) {
      await page.goto(`http://127.0.0.1:${PORT}${route.path}`, { waitUntil: 'networkidle0' })
      await page.waitForSelector('main h1')
      await page.evaluate(() => document.fonts.ready)
      // Vite's preload links carry the preview server's origin. Make them relative, or every
      // visitor's browser requests 127.0.0.1 and logs a console error.
      const captured = await page.evaluate(() => document.documentElement.outerHTML)
      const html = '<!doctype html>\n' + captured.replaceAll(`http://127.0.0.1:${PORT}`, '')
      const out =
        route.path === '/'
          ? path.join(DIST, 'index.html')
          : path.join(DIST, route.path.slice(1), 'index.html')
      mkdirSync(path.dirname(out), { recursive: true })
      writeFileSync(out, html)
      console.log(`[prerender] ${route.path} → ${path.relative(ROOT, out)}`)
    }
  } finally {
    await browser.close()
    server.httpServer.close()
  }
}

async function main() {
  writeSitemap()
  writeRobots()
  if (process.env.PRERENDER === 'false') {
    console.log('[prerender] skipped (PRERENDER=false). Crawlers will receive the SPA shell.')
    return
  }
  await prerenderRoutes()
}

void main().catch((err: unknown) => {
  console.error(err)
  process.exit(1)
})
