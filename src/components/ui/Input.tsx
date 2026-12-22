'use client'

import React from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, icon, type = 'text', id, ...props }, ref) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`
    const helperId = `${inputId}-helper`
    const describedBy = error ? errorId : helperText ? helperId : undefined

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-secondary-100">
            {label}
            {props.required && (
              <span className="ml-1 text-accent-400" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          {icon && (
            <div
              className="absolute top-1/2 left-3 -translate-y-1/2 text-secondary-300"
              aria-hidden="true"
            >
              {icon}
            </div>
          )}

          <input
            id={inputId}
            type={type}
            className={cn(
              'w-full rounded-lg border border-secondary-400/15 bg-primary-950/60 px-4 py-2.5',
              'text-secondary-50 placeholder:text-secondary-300/45',
              'transition-colors focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 focus:outline-none',
              icon && 'pl-10',
              error && 'border-red-400 focus:border-red-400',
              className
            )}
            ref={ref}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            {...props}
          />
        </div>

        {error && (
          <p id={errorId} role="alert" className="mt-2 text-sm text-red-400">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className="mt-2 text-sm text-secondary-300/70">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
