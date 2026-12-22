import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Ma carte de visite',
  description: 'Retrouvez la carte de visite numérique de Mylowann Wailly, fondateur de Wyloz Buisness.',
  path: '/carte-de-visite',
})

export default function VisitCardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
