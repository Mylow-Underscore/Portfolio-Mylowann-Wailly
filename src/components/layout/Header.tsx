'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projets', href: '/projets' },
  { label: 'Contact', href: '/#contact' },
]

const LOGIN_ITEM = { label: 'Espace client', href: '/login' }

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/#contact') return false
  if (href === '/projets') return pathname === '/projets' || pathname.startsWith('/portfolio/')
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null)
  const [adminPath, setAdminPath] = useState<string | null>(null)
  const [loggingOut, setLoggingOut] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const isComptePage = pathname === '/compte'
  const isAdmin = isComptePage && adminPath === pathname
  const isMobileMenuOpen = mobileMenuPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isComptePage) return

    let active = true
    fetch('/api/auth/me')
      .then(async (response) => {
        if (!active) return
        if (!response.ok) {
          setAdminPath(null)
          return
        }

        const data = await response.json()
        if (active) setAdminPath(data.isAdmin ? pathname : null)
      })
      .catch(() => {
        if (active) setAdminPath(null)
      })

    return () => {
      active = false
    }
  }, [isComptePage, pathname])

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' })
      if (response.ok) router.push('/login')
    } catch {
      setLoggingOut(false)
      return
    }
    setLoggingOut(false)
  }

  const accountLinks = isComptePage && (
    <div className="flex items-center gap-1">
      {isAdmin && (
        <Link
          href="/admin"
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-accent-400 transition-colors hover:text-accent-300"
        >
          Admin
        </Link>
      )}
      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="rounded-lg px-3 py-1.5 text-sm font-medium text-secondary-200 transition-colors hover:bg-secondary-400/10 hover:text-secondary-50 disabled:opacity-50"
      >
        {loggingOut ? '…' : 'Déconnexion'}
      </button>
    </div>
  )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || isMobileMenuOpen
          ? 'border-b border-secondary-400/10 bg-primary-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Wyloz Buisness — Accueil"
        >
          <Image
            src="/logo-wlzb-icone.svg"
            alt=""
            width={540}
            height={684}
            priority
            className="h-9 w-auto"
          />
          <span className="font-display text-lg font-bold text-secondary-50">Wyloz Buisness</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Pages du site" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-secondary-50',
                    active
                      ? 'text-accent-400 after:absolute after:right-3 after:bottom-0.5 after:left-3 after:h-0.5 after:rounded-full after:bg-accent-500'
                      : 'text-secondary-200'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <Link
            href={LOGIN_ITEM.href}
            className="ml-2 rounded-lg border border-secondary-400/25 px-4 py-2 text-sm font-semibold text-secondary-100 transition-colors hover:border-accent-400 hover:text-accent-300"
          >
            {LOGIN_ITEM.label}
          </Link>
          {accountLinks}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={LOGIN_ITEM.href}
            className="rounded-lg border border-secondary-400/25 px-3 py-1.5 text-sm font-semibold text-secondary-100 transition-colors hover:border-accent-400 hover:text-accent-300"
          >
            {LOGIN_ITEM.label}
          </Link>
          {accountLinks}
          <button
            type="button"
            onClick={() => setMobileMenuPath(isMobileMenuOpen ? null : pathname)}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-secondary-100 transition-colors hover:bg-secondary-400/10"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-2xl border border-secondary-400/10 bg-primary-950/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-md md:hidden"
            onClick={() => setMobileMenuPath(null)}
          >
            <nav aria-label="Pages du site (mobile)" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(pathname, item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-accent-500/10 text-accent-300'
                        : 'text-secondary-200 hover:bg-secondary-400/5 hover:text-secondary-50'
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <Link
                href={LOGIN_ITEM.href}
                className="mt-1 rounded-lg border-t border-secondary-400/10 px-3 pt-3 pb-1 text-sm font-medium text-secondary-200 hover:text-secondary-50"
              >
                {LOGIN_ITEM.label}
              </Link>
            </nav>
          </div>
        )}
      </nav>
    </header>
  )
}
