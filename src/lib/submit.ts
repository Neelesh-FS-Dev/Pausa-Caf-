import { site } from '@/lib/data/site'

export class NotConfiguredError extends Error {
  constructor() {
    super('Contact endpoint is not configured')
    this.name = 'NotConfiguredError'
  }
}

/** POSTs JSON to the configured endpoint. Throws when it is unset (TODO) or the server refuses. */
export async function submitJson(payload: Record<string, unknown>): Promise<void> {
  const endpoint = site.contactEndpoint
  if (endpoint.startsWith('TODO')) throw new NotConfiguredError()
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    signal: AbortSignal.timeout(15_000),
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Submit failed: ${res.status}`)
}
