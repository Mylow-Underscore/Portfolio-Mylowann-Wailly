import { getIronSession, SessionOptions } from 'iron-session'
import { cookies } from 'next/headers'

export const SESSION_VERSION = 1

export interface SessionData {
  authVersion?: number
  clientId?: number
  code?: string
  nomPrenom?: string
  isLoggedIn: boolean
  isAdmin?: boolean
  isCompta?: boolean
}

function getSessionOptions(): SessionOptions {
  const password = process.env.SESSION_SECRET
  if (!password || password.length < 32) {
    throw new Error('SESSION_SECRET manquant ou trop court (32 caractères minimum)')
  }

  const isProduction = process.env.NODE_ENV === 'production'

  return {
    password,
    cookieName: isProduction ? '__Host-wlzb_session' : 'wlzb_session',
    cookieOptions: {
      secure: isProduction,
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    },
  }
}

export async function getSessionForLogin() {
  const cookieStore = await cookies()
  return getIronSession<SessionData>(cookieStore, getSessionOptions())
}

export async function getSession() {
  const session = await getSessionForLogin()

  if (session.isLoggedIn && session.authVersion !== SESSION_VERSION) {
    session.destroy()
  }

  return session
}
