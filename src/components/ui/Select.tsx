'use client'

import React from 'react'
import { cn } from '@/utils/cn'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: Array<{ value: string; label: string }>
}

export function Select({ label, error, options, className = '', id, ...props }: SelectProps) {
  const generatedId = React.useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="mb-2 block text-sm font-medium text-secondary-100">
          {label}
          {props.required && (
            <span className="ml-1 text-accent-400" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full rounded-lg border border-secondary-400/15 bg-primary-950/60 px-4 py-2.5',
          'text-secondary-50 transition-colors focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 focus:outline-none',
          error && 'border-red-400 focus:border-red-400',
          className
        )}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        <option value="">Sélectionner une option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
