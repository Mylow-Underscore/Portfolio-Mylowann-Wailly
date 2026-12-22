import { describe, expect, it } from 'vitest'
import { hashPassword, isBcryptHash, verifyPassword } from './password'

describe('password security', () => {
  it('hashes a password and verifies only the original password', async () => {
    const password = 'un-mot-de-passe-solide'
    const hash = await hashPassword(password)

    expect(hash).not.toBe(password)
    expect(isBcryptHash(hash)).toBe(true)
    await expect(verifyPassword(password, hash)).resolves.toBe(true)
    await expect(verifyPassword('mot-de-passe-incorrect', hash)).resolves.toBe(false)
  })

  it('supports legacy passwords only for their migration', async () => {
    await expect(verifyPassword('ancien-secret', 'ancien-secret')).resolves.toBe(true)
    await expect(verifyPassword('secret-different', 'ancien-secret')).resolves.toBe(false)
  })

  it('rejects an empty password when creating a hash', async () => {
    await expect(hashPassword('')).rejects.toThrow('Le mot de passe ne peut pas être vide')
  })
})
