// src/components/ui/Typography.tsx
'use client'

import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body-lg'
  | 'body-base'
  | 'body-sm'
  | 'caption'
  | 'quote'

type HTMLElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'blockquote'

interface TypographyProps {
  children: ReactNode
  variant?: TypographyVariant
  as?: HTMLElement
  id?: string
  color?: 'primary' | 'secondary' | 'accent' | 'muted' | 'danger' | 'success' | 'warning'
  align?: 'left' | 'center' | 'right' | 'justify'
  className?: string
  truncate?: number
  uppercase?: boolean
  lowercase?: boolean
  capitalize?: boolean
  italic?: boolean
  bold?: boolean
  underline?: boolean
  mt?: number
  mb?: number
  mx?: number
  px?: number
}

const variantStyles: Record<TypographyVariant, string> = {
  h1: 'font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl',
  h2: 'font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl',
  h3: 'font-display text-2xl font-semibold leading-snug md:text-3xl',
  h4: 'font-display text-xl font-semibold leading-normal md:text-2xl',
  h5: 'font-display text-lg font-semibold leading-snug md:text-xl',
  h6: 'font-display text-base font-semibold md:text-lg',
  'body-lg': 'text-lg leading-relaxed',
  'body-base': 'text-base leading-relaxed',
  'body-sm': 'text-sm leading-normal',
  caption: 'text-xs leading-normal md:text-sm',
  quote: 'border-accent-500 border-l-4 pl-4 text-lg italic leading-relaxed md:text-xl',
}

const variantToElement: Record<TypographyVariant, HTMLElement> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  'body-lg': 'p',
  'body-base': 'p',
  'body-sm': 'p',
  caption: 'span',
  quote: 'blockquote',
}

const colorStyles: Record<NonNullable<TypographyProps['color']>, string> = {
  primary: 'text-primary-500',
  secondary: 'text-secondary-100',
  accent: 'text-accent-400',
  muted: 'text-secondary-200/75',
  danger: 'text-red-400',
  success: 'text-accent-300',
  warning: 'text-amber-300',
}

const alignStyles: Record<NonNullable<TypographyProps['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
}

export function Typography({
  children,
  variant = 'body-base',
  as,
  id,
  color,
  align = 'left',
  className,
  truncate,
  uppercase,
  lowercase,
  capitalize,
  italic,
  bold,
  underline,
  mt,
  mb,
  mx,
  px,
}: TypographyProps) {
  const Component = as || variantToElement[variant]

  const classes = cn(
    variantStyles[variant],
    color && colorStyles[color],
    alignStyles[align],
    uppercase && 'uppercase',
    lowercase && 'lowercase',
    capitalize && 'capitalize',
    italic && 'italic',
    bold && 'font-bold',
    underline && 'underline',
    mt !== undefined && `mt-${mt}`,
    mb !== undefined && `mb-${mb}`,
    mx !== undefined && `mx-${mx}`,
    px !== undefined && `px-${px}`,
    className
  )

  const style = truncate
    ? ({ WebkitLineClamp: truncate, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' } as const)
    : undefined

  return (
    <Component id={id} className={classes} style={style}>
      {children}
    </Component>
  )
}

export default Typography
