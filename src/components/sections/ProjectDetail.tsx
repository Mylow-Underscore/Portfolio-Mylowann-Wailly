import Image from 'next/image'
import { Project } from '@/types'
import { Container } from '@/components/ui/Container'
import CustomLink from '@/components/ui/Link'
import { ProjectCard } from '@/components/ui/ProjectCard'
import Typography from '@/components/ui/Typography'
import { JsonLd } from '@/components/seo/JsonLd'
import { projects, PROJECT_CATEGORY_LABELS } from '@/data/projects'
import { SITE_URL } from '@/lib/seo'

interface ProjectDetailProps {
  project: Project
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const url = `${SITE_URL}/portfolio/${project.slug}`
  const relatedProjects = projects.filter((item) => item.id !== project.id).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: project.title,
        description: project.description,
        url,
        image: `${SITE_URL}${project.image}`,
        keywords: project.technologies.join(', '),
        creator: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projets', item: `${SITE_URL}/projets` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  }

  return (
    <section
      aria-labelledby="project-title"
      className="relative z-10 bg-primary-950 pt-28 pb-12"
    >
      <JsonLd data={jsonLd} />
      <Container>
        <nav aria-label="Fil d'Ariane" className="mb-8 flex flex-wrap items-center gap-2 text-sm">
          <CustomLink href="/">Accueil</CustomLink>
          <span aria-hidden="true">/</span>
          <CustomLink href="/projets">Projets</CustomLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-secondary-300/70">
            {project.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-secondary-400/10 md:min-h-[440px]">
            <Image
              src={project.image}
              alt={`Illustration du projet ${project.title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <Typography variant="caption" color="accent" className="tracking-wider uppercase">
              {PROJECT_CATEGORY_LABELS[project.category]}
            </Typography>
            <Typography variant="h1" id="project-title">
              {project.title}
            </Typography>
            <Typography variant="body-lg" color="muted">
              {project.description}
            </Typography>

            <div>
              <Typography variant="h2" className="mb-4 text-2xl">
                Technologies et compétences
              </Typography>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies utilisées">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-secondary-400/15 bg-secondary-400/[0.06] px-3 py-1.5 text-sm text-secondary-200"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <CustomLink href="/#contact" variant="primary">
                Demander un projet similaire
              </CustomLink>
              {project.link && (
                <CustomLink href={project.link} variant="outline">
                  Voir le projet en ligne
                </CustomLink>
              )}
              <CustomLink href="/projets" variant="accent">
                ← Tous les projets
              </CustomLink>
            </div>
          </div>
        </div>

        {project.details && (
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <Typography variant="h2" className="mb-3 text-2xl">
                  Contexte
                </Typography>
                <Typography variant="body-base" color="muted">
                  {project.details.context}
                </Typography>
              </div>
              <div>
                <Typography variant="h2" className="mb-3 text-2xl">
                  Résultat
                </Typography>
                <Typography variant="body-base" color="muted">
                  {project.details.result}
                </Typography>
              </div>
            </div>

            <div>
              <Typography variant="h2" className="mb-4 text-2xl">
                Mise en œuvre
              </Typography>
              <ol className="list-inside list-decimal space-y-3">
                {project.details.steps.map((step) => (
                  <li key={step} className="text-secondary-200/80">
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.04] p-6">
                <Typography variant="h3" className="mb-2 text-xl">
                  Un projet similaire ?
                </Typography>
                <Typography variant="body-base" color="muted" className="mb-4">
                  Décrivez-moi votre besoin : je vous réponds avec une proposition adaptée à votre
                  budget et à vos délais.
                </Typography>
                <CustomLink href="/#contact" variant="primary">
                  Discuter de mon projet
                </CustomLink>
              </div>
            </div>
          </div>
        )}

        {relatedProjects.length > 0 && (
          <div className="mt-20">
            <Typography variant="h2" className="mb-8 text-2xl">
              Autres projets
            </Typography>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}
