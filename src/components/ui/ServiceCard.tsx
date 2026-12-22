import { Service } from '@/types/service'
import { ServiceIcon } from '@/components/ui/ServiceIcon'

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.04] p-6 transition-colors hover:border-accent-500/40 hover:bg-secondary-400/[0.07]">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-400">
        <ServiceIcon id={service.id} className="h-5 w-5" />
      </div>
      <h2 className="font-display mb-2 text-lg font-semibold text-secondary-50">{service.name}</h2>
      <p className="text-sm leading-relaxed text-secondary-200/75">{service.description}</p>
    </article>
  )
}
