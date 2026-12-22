import { describe, expect, it } from 'vitest'
import { toPublicClient } from './clientPublic'

describe('toPublicClient', () => {
  it('never exposes a stored password or hash', () => {
    const result = toPublicClient({
      id: 1,
      code_Reference: 'CL001',
      raison_Sociale: 'Entreprise',
      siret: '12345678900012',
      tel: null,
      email: 'client@example.com',
      nom_Prenom: 'Client Test',
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
      mot_de_passe: 'valeur-sensible',
    } as Parameters<typeof toPublicClient>[0])

    expect(result).not.toHaveProperty('mot_de_passe')
    expect(JSON.stringify(result)).not.toContain('valeur-sensible')
    expect(result).toMatchObject({ id: 1, code: 'CL001', nomPrenom: 'Client Test' })
  })
})
