'use client'

import { useState } from 'react'
import { projects, PROJECT_CATEGORY_LABELS } from '@/data/projects'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { ProjectCategory } from '@/types/index'
import FadeInSection from '../animations/FadeInSection'

const ALL_CATEGORIES = Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[]

export function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all')

  const filteredProjects = projects.filter(
    (project) => selectedCategory === 'all' || project.category === selectedCategory
  )

  const categories = ALL_CATEGORIES.filter((category) =>
    projects.some((project) => project.category === category)
  )
  const showFilters = categories.some(
    (category) => projects.filter((project) => project.category === category).length > 1
  )

  return (
    <>
      {showFilters && (
        <FadeInSection className="mb-10">
          <div className="flex flex-wrap gap-3">
            {(['all' as const, ...categories]).map((category) => {
              const isSelected = selectedCategory === category
              const count =
                category === 'all'
                  ? projects.length
                  : projects.filter((project) => project.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={
                    isSelected
                      ? 'rounded-full bg-accent-500 px-4 py-2 text-sm font-semibold text-primary-950 transition-colors'
                      : 'rounded-full border border-secondary-400/20 px-4 py-2 text-sm font-medium text-secondary-200 transition-colors hover:border-accent-400 hover:text-accent-300'
                  }
                >
                  {category === 'all'
                    ? `Tous (${count})`
                    : `${PROJECT_CATEGORY_LABELS[category]} (${count})`}
                </button>
              )
            })}
          </div>
        </FadeInSection>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center">
          <h3 className="font-display mb-2 text-xl font-semibold text-secondary-50">
            Aucun projet trouvé
          </h3>
          <p className="text-secondary-200/70">Essaie un autre filtre.</p>
        </div>
      )}
    </>
  )
}
