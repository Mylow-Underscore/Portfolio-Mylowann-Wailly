import { ProjectsGrid } from '@/components/sections/ProjectsGrid'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Projets & réalisations',
  description:
    'Découvrez les réalisations de Wyloz Buisness : développement web, maison connectée IoT, récupération de serveurs et montage PC sur mesure.',
  path: '/projets',
})

export default function ProjectsPage() {
  return (
    <section
      aria-labelledby="projects-page-title"
      className="relative z-10 bg-primary-950 pt-28 pb-24 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
            Portfolio
          </p>
          <h1
            id="projects-page-title"
            className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl md:text-5xl"
          >
            Projets &amp; réalisations
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-secondary-200/75">
            Découvrez mes projets récents dans le développement web, l&apos;IoT, l&apos;informatique
            et le montage PC.
          </p>
        </div>

        <ProjectsGrid />
      </div>
    </section>
  )
}
