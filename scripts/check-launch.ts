/**
 * Runs before every build. Fails the build when a launch would publish something not yet cleared:
 *   - docs/permissions.md disagrees with the consent flags in src/lib/data/site.ts
 *   - launchMode is 'open' while a permission is still open, or the site URL or contact endpoint is unset
 *
 * The site module is loaded through Vite, so the check sees the same launchMode and env values the build does.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const ROOT = path.resolve(import.meta.dirname, '..')
const STATUSES = ['open', 'cleared'] as const

export interface PermissionRow {
  item: string
  consentKey: string | null
  status: string
}

export function parsePermissions(markdown: string): PermissionRow[] {
  return markdown
    .split('\n')
    .filter((line) => line.startsWith('|'))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim()),
    )
    .filter((cells) => cells.length >= 3 && cells[0] !== 'Item' && !/^-+$/.test(cells[0] ?? ''))
    .map((cells) => ({
      item: cells[0] ?? '',
      consentKey: cells[1] && cells[1] !== '—' ? cells[1] : null,
      status: (cells[2] ?? '').toLowerCase(),
    }))
}

interface SiteModule {
  site: {
    launchMode: string
    url: string
    contactEndpoint: string
    consent: Record<string, boolean>
  }
}

async function loadSite(): Promise<SiteModule['site']> {
  const server = await createServer({
    root: ROOT,
    mode: 'production',
    configFile: path.join(ROOT, 'vite.config.ts'),
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
    logLevel: 'error',
  })
  try {
    const mod = (await server.ssrLoadModule('/src/lib/data/site.ts')) as SiteModule
    return mod.site
  } finally {
    await server.close()
  }
}

async function main() {
  const failures: string[] = []
  const rows = parsePermissions(readFileSync(path.join(ROOT, 'docs', 'permissions.md'), 'utf8'))
  if (rows.length === 0) failures.push('docs/permissions.md has no permission rows')

  const site = await loadSite()
  const isTodo = (v: string) => !v || v.includes('TODO')

  for (const row of rows) {
    if (!STATUSES.includes(row.status as (typeof STATUSES)[number])) {
      failures.push(`"${row.item}": status must be open or cleared, found "${row.status}"`)
      continue
    }
    if (row.consentKey) {
      const flag = site.consent[row.consentKey]
      if (flag === undefined) failures.push(`"${row.item}": no site.consent.${row.consentKey} flag`)
      else if (flag !== (row.status === 'cleared')) {
        failures.push(
          `"${row.item}": docs say ${row.status} but site.consent.${row.consentKey} is ${flag}`,
        )
      }
    }
  }

  if (site.launchMode === 'open') {
    for (const row of rows.filter((r) => r.status === 'open')) {
      failures.push(`launch blocked: "${row.item}" is not cleared`)
    }
    if (isTodo(site.url)) failures.push('launch blocked: VITE_SITE_URL is not set')
    if (isTodo(site.contactEndpoint))
      failures.push('launch blocked: VITE_CONTACT_ENDPOINT is not set')
  }

  const mode = site.launchMode
  if (failures.length) {
    console.error(
      `[check-launch] ${mode}: ${failures.length} problem(s)\n  - ${failures.join('\n  - ')}`,
    )
    process.exit(1)
  }
  console.log(
    `[check-launch] ${mode}: ${rows.length} permission row(s) checked, nothing blocks this build`,
  )
}

// Only run when invoked directly, so the parser can be unit-tested
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  void main()
}
