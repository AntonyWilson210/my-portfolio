import { useMemo, useState } from 'react'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { FilterTabs } from '../components/ui/FilterTabs'
import { ProjectCard } from '../components/cards/ProjectCard'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'backend', label: 'Backend' },
  { key: 'full-stack', label: 'Full-Stack' },
  { key: 'ai-security', label: 'AI & Security' },
]

export function Projects() {
  const { projects, profile } = useContent()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.categoryKey === filter)),
    [filter, projects],
  )

  const options = FILTERS.map((entry) => ({
    ...entry,
    count:
      entry.key === 'all'
        ? projects.length
        : projects.filter((project) => project.categoryKey === entry.key).length,
  }))

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="projects-title"
              eyebrow="Projects"
              title="Built to solve a real problem."
              description="Three projects across layered backend engineering, full-stack alerting and security-focused AI. Open a cover to read the case study."
            />
          </Reveal>
          <Reveal delay={80} className="shrink-0">
            <FilterTabs
              options={options}
              value={filter}
              onChange={setFilter}
              ariaLabel="Filter projects by category"
            />
          </Reveal>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filtered.length} of {projects.length} projects.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70} className="h-full">
              <ProjectCard project={project} profile={profile} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="card mt-6 p-8 text-center text-sm text-muted">
            No projects in this category yet. Try another filter.
          </p>
        ) : null}

        <Reveal delay={90}>
          <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">
            Project covers are clearly marked placeholders until real screenshots are supplied. A
            live demo or repository button is only shown for a real URL; until then, case studies
            stay available and GitHub opens Antony&apos;s profile.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
