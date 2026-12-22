export type ActionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'

/** Styles partagés par les liens d'action et les boutons de navigation interne. */
export const actionVariants: Record<ActionVariant, string> = {
  default: 'text-secondary-200 transition-colors hover:text-accent-300',
  primary:
    'inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-primary-950 shadow-[0_8px_30px_-12px_rgba(20,184,166,0.7)] transition-colors hover:bg-accent-400',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-lg bg-secondary-50 px-5 py-2.5 text-sm font-semibold text-primary-950 transition-colors hover:bg-white',
  outline:
    'inline-flex items-center justify-center gap-2 rounded-lg border border-secondary-400/25 px-5 py-2.5 text-sm font-semibold text-secondary-100 transition-colors hover:border-accent-400 hover:text-accent-300',
  ghost:
    'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-secondary-200 transition-colors hover:bg-secondary-400/10 hover:text-secondary-50',
  accent: 'inline-flex items-center gap-1 font-semibold text-accent-400 transition-colors hover:text-accent-300',
}
