import FadeInSection from '@/components/animations/FadeInSection'
import CustomLink from '@/components/ui/Link'
import { Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '@/components/forms/ContactForm'
import { companyInfo } from '@/data/infos'

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    href: `mailto:${companyInfo.email}`,
    value: companyInfo.email,
  },
  {
    icon: Phone,
    label: 'Téléphone',
    href: `tel:${companyInfo.phoneHref}`,
    value: companyInfo.phone,
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: `${companyInfo.locality}, France`,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 scroll-mt-16 bg-primary-950/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeInSection>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
                Contact
              </p>
              <h2
                id="contact-title"
                className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl"
              >
                Contactez-moi
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-secondary-200/75">
                Un projet en tête, une demande de devis ou une question sur mes services ? N&apos;hésitez
                pas à me contacter via le formulaire ou directement par mes coordonnées.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.1}>
              <ul className="mt-10 list-none space-y-6">
                {CONTACT_ITEMS.map(({ icon: Icon, label, href, value }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold tracking-wider text-secondary-300 uppercase">
                        {label}
                      </h3>
                      {href ? (
                        <CustomLink
                          href={href}
                          className="mt-1 inline-block break-all text-secondary-100"
                        >
                          {value}
                        </CustomLink>
                      ) : (
                        <p className="mt-1 mb-0 text-secondary-100">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </FadeInSection>
          </div>

          <FadeInSection delay={0.15}>
            <ContactForm />
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
