import { timingSafeEqual } from 'node:crypto'
import bcrypt from 'bcryptjs'

const BCRYPT_COST = 12
const BCRYPT_HASH_PATTERN = /^\$2[aby]\$(0[4-9]|[12]\d|3[01])\$[./A-Za-z0-9]{53}$/

export function isBcryptHash(value: string): boolean {
  return BCRYPT_HASH_PATTERN.test(value)
}

export async function hashPassword(password: string): Promise<string> {
  if (!password) throw new Error('Le mot de passe ne peut pas être vide')

  return bcrypt.hash(password, BCRYPT_COST)
}

/**
 * Vérifie un hash bcrypt. Les anciennes valeurs en clair sont acceptées
 * temporairement afin de pouvoir les convertir après une connexion réussie.
 */
export async function verifyPassword(password: string, storedPassword: string): Promise<boolean> {
  if (isBcryptHash(storedPassword)) {
    return bcrypt.compare(password, storedPassword)
  }

  const passwordBuffer = Buffer.from(password, 'utf8')
  const storedPasswordBuffer = Buffer.from(storedPassword, 'utf8')

  return (
    passwordBuffer.length === storedPasswordBuffer.length &&
    timingSafeEqual(passwordBuffer, storedPasswordBuffer)
  )
}
