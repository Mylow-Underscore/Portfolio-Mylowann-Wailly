export const clientPublicSelect = {
  id: true,
  code_Reference: true,
  raison_Sociale: true,
  siret: true,
  tel: true,
  email: true,
  nom_Prenom: true,
  createdAt: true,
} as const

interface ClientPublicData {
  id: number
  code_Reference: string
  raison_Sociale: string | null
  siret: string | null
  tel: string | null
  email: string | null
  nom_Prenom: string
  createdAt: Date
}

export function toPublicClient(client: ClientPublicData) {
  return {
    id: client.id,
    code: client.code_Reference,
    raison_Sociale: client.raison_Sociale,
    siret: client.siret,
    tel: client.tel,
    email: client.email,
    nomPrenom: client.nom_Prenom,
    createdAt: client.createdAt,
  }
}
