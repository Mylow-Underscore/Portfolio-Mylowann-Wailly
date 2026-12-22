import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: "Conditions générales d'utilisation",
  description: "Consultez les conditions générales d'utilisation du site de Wyloz Buisness.",
  path: '/Conditions',
})

export default function ConditionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
