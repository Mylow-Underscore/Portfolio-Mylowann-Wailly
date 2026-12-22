import { describe, expect, it } from 'vitest'
import { nextClientCode } from './clientCode'

describe('nextClientCode', () => {
  it('starts at 001 when no code exists', () => {
    expect(nextClientCode('JD', [])).toBe('JD001')
  })

  it('increments after the highest existing number', () => {
    expect(nextClientCode('JD', ['JD001', 'JD002'])).toBe('JD003')
  })

  it('sorts numerically beyond 999 and ignores non-numeric codes', () => {
    expect(nextClientCode('JD', ['JD999', 'JD1000', 'JD-OLD'])).toBe('JD1001')
  })
})
