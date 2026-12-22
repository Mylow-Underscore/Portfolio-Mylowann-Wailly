'use client'

import Link from 'next/link'
import { cn } from '@/utils/cn'
import { actionVariants, type ActionVariant } from '@/components/ui/buttonStyles'

interface CustomLinkProps {
  href: string
  subject?: string
  cc?: string
  body?: string
  children: React.ReactNode
  variant?: ActionVariant
  className?: string
  ariaLabel?: string
}

/** Lien interne, externe, e-mail ou téléphone avec des variantes visuelles communes. */
export default function CustomLink({
  href,
  subject,
  cc,
  body,
  children,
  variant = 'default',
  className,
  ariaLabel,
}: CustomLinkProps) {
  const isExternal = href.startsWith('https://') || href.startsWith('http://')
  const isInternal = href.startsWith('/')
  const isMailto = href.startsWith('mailto:')

  const mailtoHref = isMailto ? new URL(href) : undefined
  if (mailtoHref) {
    if (subject !== undefined) mailtoHref.searchParams.set('subject', subject)
    if (cc !== undefined) mailtoHref.searchParams.set('cc', cc)
    if (body !== undefined) mailtoHref.searchParams.set('body', body)
  }

  const content = <span className={cn(actionVariants[variant], className)}>{children}</span>

  if (isExternal) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  if (isInternal) {
    return (
      <Link href={href} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <Link href={isMailto ? mailtoHref!.toString() : href} aria-label={ariaLabel}>
      {content}
    </Link>
  )
}
