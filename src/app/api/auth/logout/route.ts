import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { isSameOrigin } from '@/lib/sameOrigin'

export async function POST(request: NextRequest) {
  if (
    !isSameOrigin({
      origin: request.headers.get('origin'),
      host: request.nextUrl.host,
      secFetchSite: request.headers.get('sec-fetch-site'),
    })
  ) {
    return NextResponse.json({ error: 'Origine non autorisée' }, { status: 403 })
  }

  const session = await getSession()
  session.destroy()
  return NextResponse.json({ success: true })
}
