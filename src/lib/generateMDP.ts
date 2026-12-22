import { randomBytes } from 'node:crypto'

const TEMPORARY_PASSWORD_BYTES = 24

/** Génère 192 bits d’aléatoire, encodés en 32 caractères compatibles avec une URL. */
export function generateMDP(): string {
  return randomBytes(TEMPORARY_PASSWORD_BYTES).toString('base64url')
}
