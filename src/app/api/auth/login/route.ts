import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSessionForLogin, SESSION_VERSION } from '@/lib/session'
import { toPublicClient } from '@/lib/clientPublic'
import { hashPassword, isBcryptHash, verifyPassword } from '@/lib/password'

// Hash non secret utilisé pour rendre les réponses moins dépendantes de l’existence du compte.
const DUMMY_PASSWORD_HASH = '$2b$12$uyn.0P08cF4AmeY9S86caO15OPw883GuEZrrchsKb9zRGy.yIYE0C'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const identifiant = body?.identifiant
    const mot_de_passe = body?.mot_de_passe

    if (!identifiant || typeof identifiant !== 'string' || identifiant.trim() === '') {
      return NextResponse.json({ error: 'Identifiant manquant' }, { status: 400 })
    }

    if (!mot_de_passe || typeof mot_de_passe !== 'string' || mot_de_passe.trim() === '') {
      return NextResponse.json({ error: 'Mot de passe manquant' }, { status: 400 })
    }

    const normalizedIdentifiant = identifiant.trim().toUpperCase()

    let client
    try {
      client = await prisma.fiche_Client.findUnique({
        where: { code_Reference: normalizedIdentifiant },
      })
    } catch (dbError) {
      console.error('DB error:', dbError)
      return NextResponse.json(
        { error: 'Impossible de contacter la base de données. Réessaie dans un instant.' },
        { status: 503 }
      )
    }

    const passwordIsValid = await verifyPassword(
      mot_de_passe,
      client?.mot_de_passe ?? DUMMY_PASSWORD_HASH
    )

    if (!client || !passwordIsValid) {
      return NextResponse.json(
        { error: "Identifiant invalide. Contacte-nous si tu penses que c'est une erreur." },
        { status: 401 }
      )
    }

    if (!isBcryptHash(client.mot_de_passe)) {
      try {
        const passwordHash = await hashPassword(mot_de_passe)
        await prisma.fiche_Client.update({
          where: { id: client.id },
          data: { mot_de_passe: passwordHash },
          select: { id: true },
        })
      } catch (dbError) {
        console.error('Password migration error:', dbError)
        return NextResponse.json(
          { error: 'Impossible de sécuriser le compte. Réessaie dans un instant.' },
          { status: 503 }
        )
      }
    }

    const session = await getSessionForLogin()
    session.authVersion = SESSION_VERSION
    session.clientId = client.id
    session.code = client.code_Reference
    session.nomPrenom = client.nom_Prenom
    session.isLoggedIn = true
    session.isCompta =
      client.code_Reference === process.env.COMPTA_CODE ||
      client.code_Reference === process.env.ADMIN_CODE
    session.isAdmin = client.code_Reference === process.env.ADMIN_CODE
    await session.save()

    return NextResponse.json({
      success: true,
      client: toPublicClient(client),
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Erreur serveur inattendue.' }, { status: 500 })
  }
}
