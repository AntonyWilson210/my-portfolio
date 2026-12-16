import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, FolderSearch } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { TechIcon } from '../TechIcon'
import { techIconFor } from '../../lib/tech'

export function ProjectCard({ project, profile }) {
  const hasRepo = Boolean(project.githubUrl)
  const hasLive = Boolean(project.liveUrl)
  const caseStudyPath = `/projects/${project.slug}`

  const cover = (
    <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
      <img
        src={project.coverImage}
        alt={project.coverAlt}
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute left-3 top-3 rounded-full bg-slate-950/70 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-teal-100 backdrop-blur">
        {project.categoryLabel}
      </span>
      <span className="absolute bottom-3 right-3 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-md transition group-hover:bg-teal-300">
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </div>
  )

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link
        to={caseStudyPath}
        className="block"
        aria-label={`Read the ${project.title} case study`}
      >
        {cover}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold tracking-[-0.02em]">
          <Link to={caseStudyPath} className="transition hover:text-primary">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.map((tech) => {
            const icon = techIconFor(tech)
            return (
              <li key={tech} className="chip">
                {icon ? <TechIcon name={icon} className="size-3.5" /> : null}
                {tech}
              </li>
            )
          })}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link
            to={caseStudyPath}
            className="btn btn-primary flex-1 px-4 py-2 text-xs sm:text-sm"
          >
            <FolderSearch className="size-4" aria-hidden="true" />
            Case study
          </Link>

          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary px-3.5 py-2 text-xs sm:text-sm"
              aria-label={`Open live demo for ${project.title}`}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live
            </a>
          ) : null}

          {hasRepo ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary px-3.5 py-2 text-xs sm:text-sm"
            >
              <FaGithub className="size-4" aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btqqqq
              n btn-secondary px-3.5 py-2 text-xs sm:text-sm"
              title="Project repository link not supplied — opens Antony's GitHub profile"
              aria-label={`GitHub profile — repository link for ${project.title} is pending`}
            >
              <FaGithub className="size-4" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}