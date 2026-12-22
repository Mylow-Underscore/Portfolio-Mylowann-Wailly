'use client'

import Image from 'next/image'
import { ArrowRight, ExternalLink } from 'lucide-react'
import CustomLink from '@/components/ui/Link'
import { Project } from '@/types/index'
import { PROJECT_CATEGORY_LABELS } from '@/data/projects'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface ProjectCardProps {
  project: Project
}

const statusStyles: Record<Project['status'], string> = {
  'en-cours': 'bg-amber-400/10 text-amber-300',
  terminé: 'bg-emerald-400/10 text-emerald-300',
  livré: 'bg-accent-500/15 text-accent-300',
}

const statusLabels: Record<Project['status'], string> = {
  'en-cours': 'En cours',
  terminé: 'Terminé',
  livré: 'Livré',
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-2xl hover:shadow-black/40">
      {project.featured && (
        <span className="absolute top-4 left-4 z-10 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-primary-950">
          En vedette
        </span>
      )}

      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fill
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold tracking-wider text-accent-400 uppercase">
            {PROJECT_CATEGORY_LABELS[project.category]}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[project.status]}`}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        <h3 className="font-display mb-2 text-xl font-semibold text-secondary-50 transition-colors group-hover:text-accent-300">
          {project.title}
        </h3>

        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-secondary-200/70">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-secondary-400/10 bg-primary-950/50 px-2.5 py-1 text-xs text-secondary-200/75"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="rounded-full border border-secondary-400/10 bg-primary-950/50 px-2.5 py-1 text-xs text-secondary-300/70">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-secondary-400/10 pt-4">
          <span className="text-xs text-secondary-300/60">
            {format(project.createdAt, 'MMM yyyy', { locale: fr })}
          </span>

          <div className="flex items-center gap-4">
            {project.link && (
              <CustomLink
                href={project.link}
                className="relative z-10 inline-flex items-center gap-1 text-xs font-medium text-secondary-200 hover:text-accent-300"
              >
                Site en ligne
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </CustomLink>
            )}
            {project.slug && (
              <CustomLink
                href={`/portfolio/${project.slug}`}
                ariaLabel={`Voir le détail du projet ${project.title}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-400 after:absolute after:inset-0 after:content-[''] hover:text-accent-300"
              >
                Voir le projet
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </CustomLink>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
