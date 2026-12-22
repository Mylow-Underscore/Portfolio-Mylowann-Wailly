import { prisma } from '../src/lib/prisma'
import { hashPassword, isBcryptHash } from '../src/lib/password'

const applyChanges = process.argv.includes('--apply')

async function main() {
  const clients = await prisma.fiche_Client.findMany({
    select: { id: true, mot_de_passe: true },
  })

  const legacyClients = clients.filter(
    (client) => client.mot_de_passe.length > 0 && !isBcryptHash(client.mot_de_passe)
  )
  const emptyPasswordCount = clients.filter((client) => client.mot_de_passe.length === 0).length

  console.log(`${legacyClients.length} mot(s) de passe en clair à convertir.`)
  if (emptyPasswordCount > 0) {
    console.warn(
      `${emptyPasswordCount} compte(s) ont un mot de passe vide et doivent être réinitialisés manuellement.`
    )
  }

  if (!applyChanges) {
    console.log('Simulation terminée. Ajoute --apply pour modifier la base de données.')
    return
  }

  let migratedCount = 0
  for (const client of legacyClients) {
    const passwordHash = await hashPassword(client.mot_de_passe)
    await prisma.fiche_Client.update({
      where: { id: client.id },
      data: { mot_de_passe: passwordHash },
      select: { id: true },
    })
    migratedCount += 1
    console.log(`Progression : ${migratedCount}/${legacyClients.length}`)
  }

  console.log(`${migratedCount} mot(s) de passe converti(s).`)
}

main()
  .catch((error) => {
    console.error('Échec de la migration des mots de passe :', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
