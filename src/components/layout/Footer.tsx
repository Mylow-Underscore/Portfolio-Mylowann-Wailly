import Link from 'next/link'
import CustomLink from '@/components/ui/Link'
import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react'
import { companyInfo } from '@/data/infos'

const FOOTER_SERVICES = [
  { label: 'Développement web', href: '/services#service-1' },
  { label: 'Applications web sur mesure', href: '/services#service-2' },
  { label: 'Refonte & optimisation', href: '/services#service-3' },
  { label: 'IoT & automatisation', href: '/services#service-4' },
  { label: 'Support informatique', href: '/services#service-5' },
  { label: 'Montage PC sur mesure', href: '/services#service-6' },
]

const FOOTER_LINK_CLASS = 'text-sm text-secondary-200 transition-colors hover:text-accent-300'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-secondary-400/10 bg-primary-950 pt-16 pb-8 text-secondary-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-display mb-4 text-sm font-semibold tracking-widest text-secondary-50 uppercase">
              Wyloz Buisness
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-secondary-200/75">
              {companyInfo.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/projets" className={FOOTER_LINK_CLASS}>
                Projets
              </Link>
              <Link href="/services" className={FOOTER_LINK_CLASS}>
                Services
              </Link>
              <Link href="/carte-de-visite" className={FOOTER_LINK_CLASS}>
                Carte de visite
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold tracking-widest text-secondary-50 uppercase">
              Services
            </h3>
            <ul className="list-none space-y-2">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className={FOOTER_LINK_CLASS}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold tracking-widest text-secondary-50 uppercase">
              Contact
            </h3>
            <ul className="list-none space-y-3">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent-400" aria-hidden="true" />
                <CustomLink href={`mailto:${companyInfo.email}`} className="text-sm">
                  {companyInfo.email}
                </CustomLink>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent-400" aria-hidden="true" />
                <CustomLink href={`tel:${companyInfo.phoneHref}`} className="text-sm">
                  {companyInfo.phone}
                </CustomLink>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-accent-400" aria-hidden="true" />
                <span className="text-sm">
                  {companyInfo.locality}, France
                  <br />
                  <span className="text-secondary-300/60">SIRET {companyInfo.siret}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="mb-8 border-secondary-400/10" />

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="mb-0 text-center text-sm text-secondary-300/70 md:text-left">
            © {currentYear} {companyInfo.name}, SASU. Tous droits réservés.
          </p>

          <div className="flex items-center gap-5">
            <CustomLink
              href={companyInfo.socials.github}
              ariaLabel="GitHub de Mylowann Wailly"
              className="text-secondary-300 hover:text-accent-300"
            >
              <Github size={20} />
            </CustomLink>
            <CustomLink
              href={companyInfo.socials.linkedin}
              ariaLabel="LinkedIn de Mylowann Wailly"
              className="text-secondary-300 hover:text-accent-300"
            >
              <Linkedin size={20} />
            </CustomLink>
            <CustomLink
              href={companyInfo.socials.instagram}
              ariaLabel="Instagram de Wyloz"
              className="text-secondary-300 hover:text-accent-300"
            >
              <Instagram size={20} />
            </CustomLink>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/Confidentialite" className={FOOTER_LINK_CLASS}>
              Confidentialité
            </Link>
            <span className="text-secondary-300/30" aria-hidden="true">
              |
            </span>
            <Link href="/Conditions" className={FOOTER_LINK_CLASS}>
              Conditions
            </Link>
            <span className="text-secondary-300/30" aria-hidden="true">
              |
            </span>
            <a href="#top" className={FOOTER_LINK_CLASS}>
              Retour en haut ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
