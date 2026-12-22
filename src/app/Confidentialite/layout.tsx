import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Politique de confidentialité',
  description:
    'Consultez la politique de confidentialité de Wyloz Buisness concernant la protection de vos données personnelles.',
  path: '/Confidentialite',
})

export default function ConfidentialiteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
