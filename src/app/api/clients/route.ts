import { NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { clientPublicSelect, toPublicClient } from '@/lib/clientPublic'

export async function GET() {
  try {
    const session = await getSession()
    const isAuthorized = session.isLoggedIn && session.isCompta

    if (!isAuthorized) {
      return NextResponse.json({ error: 'Accès refusé' }, { status: 403 })
    }
    const clients = await prisma.fiche_Client.findMany({
      select: clientPublicSelect,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      clients: clients.map(toPublicClient),
    })
  } catch (error) {
    console.error('List clients error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
