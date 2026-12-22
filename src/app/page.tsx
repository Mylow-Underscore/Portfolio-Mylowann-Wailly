import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import ApplicationMetier from '@/components/sections/ApplicationMetier'
import PortfolioSection from '@/components/sections/PortfolioSection'
import Contact from '@/components/sections/Contact'
import HeroVideo from '@/components/sections/HeroVideo'
import { JsonLd } from '@/components/seo/JsonLd'
import { companyInfo } from '@/data/infos'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: companyInfo.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-wlzb-icone.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description: companyInfo.description,
      email: companyInfo.email,
      telephone: companyInfo.phoneHref,
      foundingDate: String(companyInfo.founded),
      address: {
        '@type': 'PostalAddress',
        addressLocality: companyInfo.locality,
        addressRegion: companyInfo.region,
        addressCountry: companyInfo.country,
      },
      areaServed: { '@type': 'AdministrativeArea', name: 'Occitanie' },
      founder: { '@type': 'Person', name: companyInfo.founder },
      sameAs: Object.values(companyInfo.socials),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: companyInfo.name,
      inLanguage: 'fr-FR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function Home() {
  return (
    <div>
      <JsonLd data={jsonLd} />
      <HeroVideo />
      <div>
        <Hero />
        <Services />
        <ApplicationMetier />
        <PortfolioSection />
        <Contact />
      </div>
    </div>
  )
}
