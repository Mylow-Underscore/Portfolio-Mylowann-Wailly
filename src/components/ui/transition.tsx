'use client'

import CustomLink from './Link'
import { motion } from 'motion/react'
import React from 'react'
import { cn } from '@/utils/cn'
import { actionVariants, type ActionVariant } from '@/components/ui/buttonStyles'

interface CustomTransitionProps {
  href?: string
  targetId?: string
  children: React.ReactNode
  className?: string
  variant?: ActionVariant
}

/**
 * Défile en douceur vers une section si `targetId` est fourni,
 * sinon délègue la navigation à CustomLink.
 */
export default function CustomTransition({
  href,
  targetId,
  children,
  className,
  variant = 'default',
}: CustomTransitionProps) {
  if (targetId) {
    const handleClick = (e: React.MouseEvent) => {
      e.preventDefault()
      const element = document.getElementById(targetId)
      if (element) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    }

    return (
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClick}
        className={cn(actionVariants[variant], className)}
      >
        {children}
      </motion.button>
    )
  }

  if (href) {
    return (
      <CustomLink href={href} variant={variant} className={className}>
        {children}
      </CustomLink>
    )
  }

  return <>{children}</>
}
