import CustomLink from '@/components/ui/Link'
import FadeInSection from '../animations/FadeInSection'
import { ProjectsGrid } from './ProjectsGrid'

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="relative z-10 scroll-mt-16 bg-primary-950/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
            Portfolio
          </p>
          <h2
            id="portfolio-title"
            className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl"
          >
            Projets &amp; réalisations
          </h2>
          <p className="mt-4 text-lg text-secondary-200/75">
            Découvrez mes projets récents dans le développement web, l&apos;IoT, l&apos;informatique
            et le montage PC.
          </p>
        </FadeInSection>

        <ProjectsGrid />

        <div className="mt-12">
          <CustomLink href="/projets" variant="primary">
            Voir tous les projets
          </CustomLink>
        </div>
      </div>
    </section>
  )
}
