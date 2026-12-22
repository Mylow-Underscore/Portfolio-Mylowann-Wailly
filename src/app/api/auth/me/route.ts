import { NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { clientPublicSelect, toPublicClient } from '@/lib/clientPublic'

export async function GET() {
  try {
    const session = await getSession()

    if (!session.isLoggedIn || !session.clientId) {
      return NextResponse.json({ error: 'Non connecté' }, { status: 401 })
    }

    const client = await prisma.fiche_Client.findUnique({
      where: { id: session.clientId },
      select: clientPublicSelect,
    })

    if (!client) {
      session.destroy()
      return NextResponse.json({ error: 'Client introuvable' }, { status: 404 })
    }

    return NextResponse.json({
      client: toPublicClient(client),
      isAdmin: session.isAdmin ?? false,
      isCompta: session.isCompta ?? false,
    })
  } catch (error) {
    console.error('Me error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
