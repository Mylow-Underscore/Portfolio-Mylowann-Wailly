import { prisma } from '@/lib/prisma'
import { nextClientCode } from '@/lib/clientCode'

export async function generateClientCode(nom: string, prenom: string): Promise<string> {
  const letterNom = nom.trim()[0]?.toUpperCase()
  const letterPrenom = prenom.trim()[0]?.toUpperCase()
  if (!letterNom || !letterPrenom) {
    throw new Error('Nom et prénom requis pour générer un code client')
  }

  const prefix = `${letterNom}${letterPrenom}`
  const rows = await prisma.fiche_Client.findMany({
    where: { code_Reference: { startsWith: prefix } },
    select: { code_Reference: true },
  })

  return nextClientCode(
    prefix,
    rows.map((row) => row.code_Reference)
  )
}
