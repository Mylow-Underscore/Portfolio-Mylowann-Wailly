import { ServiceCard } from '@/components/ui/ServiceCard'
import { services } from '@/data/services'
import CustomLink from '@/components/ui/Link'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildMetadata, SITE_URL } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Services',
  description:
    'Services de développement web, applications métier, IoT, support informatique et montage PC sur mesure par Wyloz Buisness.',
  path: '/services',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: service.name,
      description: service.description,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Occitanie',
    },
  })),
}

export default function ServicesPage() {
  return (
    <section
      aria-labelledby="services-page-title"
      className="relative z-10 bg-primary-950 pt-28 pb-24 lg:pb-32"
    >
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
            Services
          </p>
          <h1
            id="services-page-title"
            className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl md:text-5xl"
          >
            Mes services
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-secondary-200/75">
            Je propose une gamme complète de services pour tous vos besoins en informatique.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} id={`service-${service.id}`} className="scroll-mt-24">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.04] p-8 text-center">
          <h2 className="font-display mb-3 text-2xl font-semibold text-secondary-50">
            Un besoin précis ?
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-secondary-200/75">
            Décrivez-moi votre projet : je vous réponds avec une proposition adaptée à votre budget
            et à vos délais.
          </p>
          <CustomLink href="/#contact" variant="primary">
            Demander un devis
          </CustomLink>
        </div>
      </div>
    </section>
  )
}
