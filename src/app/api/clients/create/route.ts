import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { generateClientCode } from '@/lib/generateCode'
import { generateMDP } from '@/lib/generateMDP'
import { hashPassword } from '@/lib/password'
import { toPublicClient } from '@/lib/clientPublic'

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session.isLoggedIn || !session.isAdmin) {
      return NextResponse.json({ error: 'Accès refusé' }, { status: 403 })
    }

    const body = await req.json()
    const nom = typeof body.nom === 'string' ? body.nom.trim() : ''
    const prenom = typeof body.prenom === 'string' ? body.prenom.trim() : ''
    const raison_Sociale = typeof body.raison_Sociale === 'string' ? body.raison_Sociale.trim() : ''
    const siret = typeof body.siret === 'string' ? body.siret.trim() : ''
    const { tel, email } = body

    if (!nom || !prenom || !siret || !raison_Sociale) {
      return NextResponse.json({ error: 'Champs requis' }, { status: 400 })
    }

    const code = await generateClientCode(nom, prenom)

    const existing = await prisma.fiche_Client.findUnique({
      where: { code_Reference: code },
    })

    if (existing) {
      return NextResponse.json({ error: 'Code déjà existant, réessaie' }, { status: 409 })
    }

    const temporaryPassword = generateMDP()
    const passwordHash = await hashPassword(temporaryPassword)

    const client = await prisma.fiche_Client.create({
      data: {
        nom_Prenom: `${nom} ${prenom}`,
        code_Reference: code,
        raison_Sociale: raison_Sociale,
        siret: siret,
        tel: tel ?? null,
        email: email ?? null,
        mot_de_passe: passwordHash,
      },
    })

    return NextResponse.json({
      success: true,
      client: toPublicClient(client),
      code,
      temporaryPassword,
    })
  } catch (error) {
    console.error('Create client error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
