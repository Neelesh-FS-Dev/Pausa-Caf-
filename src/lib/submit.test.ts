import { afterEach, describe, expect, it, vi } from 'vitest'

const UNSET = 'TODO: https://formspree.io/f/xxxx'
const cfg = vi.hoisted(() => ({ site: { contactEndpoint: 'TODO: https://formspree.io/f/xxxx' } }))
vi.mock('@/lib/data/site', () => ({ site: cfg.site }))

import { NotConfiguredError, submitJson } from './submit'

describe('submitJson', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    cfg.site.contactEndpoint = UNSET
  })

  it('throws NotConfiguredError while the endpoint is still a TODO', async () => {
    await expect(submitJson({ kind: 'contact' })).rejects.toBeInstanceOf(NotConfiguredError)
  })

  it('throws when the server refuses the enquiry, so the form never says thank you', async () => {
    cfg.site.contactEndpoint = 'https://example.test/submit'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })))
    await expect(submitJson({ kind: 'contact' })).rejects.toThrow('Submit failed: 500')
  })
})
