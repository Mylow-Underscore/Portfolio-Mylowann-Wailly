import { describe, expect, it } from 'vitest'
import { isSameOrigin } from './sameOrigin'

describe('isSameOrigin', () => {
  it('accepts a matching Origin', () => {
    expect(
      isSameOrigin({ origin: 'https://wailly-mylowann.fr', host: 'wailly-mylowann.fr', secFetchSite: 'cross-site' })
    ).toBe(true)
  })

  it('rejects a foreign or malformed Origin', () => {
    expect(
      isSameOrigin({ origin: 'https://evil.example', host: 'wailly-mylowann.fr', secFetchSite: 'same-origin' })
    ).toBe(false)
    expect(isSameOrigin({ origin: 'not a url', host: 'wailly-mylowann.fr', secFetchSite: null })).toBe(false)
  })

  it('falls back to Sec-Fetch-Site when Origin is absent', () => {
    expect(isSameOrigin({ origin: null, host: 'localhost:3001', secFetchSite: 'cross-site' })).toBe(false)
    expect(isSameOrigin({ origin: null, host: 'localhost:3001', secFetchSite: 'same-origin' })).toBe(true)
    expect(isSameOrigin({ origin: null, host: 'localhost:3001', secFetchSite: null })).toBe(true)
  })
})
