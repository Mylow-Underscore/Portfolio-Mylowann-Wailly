import FadeInSection from '@/components/animations/FadeInSection'
import CustomLink from '@/components/ui/Link'
import LazySatellite3D from '@/components/three/LazySatellite3D'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { services } from '@/data/services'

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative z-10 scroll-mt-16 overflow-hidden bg-primary-950/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
            Services
          </p>
          <h2
            id="services-title"
            className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl"
          >
            Un accompagnement complet, de l&apos;idée à la mise en ligne
          </h2>
          <p className="mt-4 text-lg text-secondary-200/75">
            Du site vitrine à l&apos;application métier sur mesure, en passant par l&apos;IoT et le
            support informatique.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <FadeInSection className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.id}
                className="flex gap-4 rounded-xl border border-secondary-400/10 bg-secondary-400/[0.03] p-4 transition-colors hover:border-accent-500/30 hover:bg-secondary-400/[0.06]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-400">
                  <ServiceIcon id={service.id} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display mb-1 text-base font-semibold text-secondary-50">
                    {service.name}
                  </h3>
                  <p className="mb-0 text-sm leading-relaxed text-secondary-200/70">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </FadeInSection>

          <FadeInSection className="space-y-6 lg:sticky lg:top-24">
            <div className="relative h-80 overflow-hidden rounded-2xl border border-accent-500/20 bg-gradient-to-br from-primary-900 via-primary-950 to-black sm:h-96">
              <LazySatellite3D />
            </div>
            <div className="rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.03] p-6">
              <h3 className="font-display mb-2 text-lg font-semibold text-secondary-50">
                Un besoin précis ?
              </h3>
              <p className="mb-4 text-sm text-secondary-200/70">
                Découvrez le détail des prestations et demandez une proposition adaptée à votre
                projet.
              </p>
              <CustomLink href="/services" variant="primary">
                Voir tous les services
              </CustomLink>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
