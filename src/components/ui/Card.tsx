'use client'

import React from 'react'
import { cn } from '@/utils/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined'
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const baseStyles = 'rounded-2xl p-6 transition-all duration-300'

    const variantStyles = {
      default: 'border border-secondary-400/10 bg-primary-950/70 shadow-2xl shadow-black/30',
      elevated: 'bg-secondary-400/[0.06] shadow-2xl shadow-black/40',
      outlined: 'border border-secondary-400/20 bg-transparent',
    }

    return (
      <div ref={ref} className={cn(baseStyles, variantStyles[variant], className)} {...props} />
    )
  }
)

Card.displayName = 'Card'

export default Card
