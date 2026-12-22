import { describe, expect, it } from 'vitest'
import { generateMDP } from './generateMDP'

describe('generateMDP', () => {
  it('generates a URL-safe password with 192 bits of randomness', () => {
    const password = generateMDP()

    expect(password).toMatch(/^[A-Za-z0-9_-]{32}$/)
  })

  it('generates different passwords', () => {
    expect(generateMDP()).not.toBe(generateMDP())
  })
})
