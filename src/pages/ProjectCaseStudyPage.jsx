import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  ChevronRight,
  ExternalLink,
  FileImage,
  Layers,
  MessageSquare,
  Target,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { useContent } from '../context/content'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Reveal } from '../components/Reveal'
import { TechIcon } from '../components/TechIcon'
import { ProjectCard } from '../components/cards/ProjectCard'
import { techIconFor } from '../lib/tech'

function ProjectNotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-16">
      <p className="eyebrow">404 · Project</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">That case study is not here.</h1>
      <p className="mt-3 max-w-xl text-muted">
        The project link may have changed. Every current case study is available from the projects
        section.
      </p>
      <Link to="/#projects" className="btn btn-primary mt-6">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to projects
      </Link>
    </div>
  )
}

export default function ProjectCaseStudyPage() {
  const { slug } = useParams()
  const { projects, profile } = useContent()
  const project = projects.find((entry) => entry.slug === slug)
  useDocumentTitle(project ? `${project.title} — Antony Wilson S` : 'Project not found — Antony Wilson S')

  if (!project) return <ProjectNotFound />

  const otherProjects = projects.filter((entry) => entry.slug !== project.slug)
  const liveLabel =
    project.slug === 'mobile-expiry-alert-system'
      ? 'Click banner to open live app (Login / Sign up)'
      : 'Click banner to open live interface'

  const bannerMedia = (
    <div
      className={`relative mt-8 overflow-hidden rounded-3xl border border-line bg-surface shadow-card ${
        project.liveUrl
          ? 'group cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.01] hover:border-primary/60 hover:shadow-2xl'
          : ''
      }`}
    >
      <img
        src={project.coverImage}
        alt={project.coverAlt}
        width="1200"
        height="750"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={`aspect-[16/8] w-full object-cover sm:aspect-[16/7] ${
          project.liveUrl ? 'transition duration-500 group-hover:scale-[1.02]' : ''
        }`}
      />
      {project.liveUrl ? (
        <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent p-4 sm:p-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/85 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur transition-transform duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-slate-950">
            <ExternalLink className="size-3.5" aria-hidden="true" />
            {liveLabel}
          </span>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-teal-300">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
      ) : null}
    </div>
  )

  return (
    <article className="container-page pb-16 pt-8 sm:pt-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
        <Link to="/#home" className="transition hover:text-primary">
          Home
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <Link to="/#projects" className="transition hover:text-primary">
          Projects
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span aria-current="page" className="text-ink">
          {project.title}
        </span>
      </nav>

      <header className="mt-7">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-primary">{project.categoryLabel}</span>
            {project.tech.includes('IRJET 2025') ? (
              <span className="chip">
                <BookOpenText className="size-3.5" aria-hidden="true" />
                Published · IRJET Nov 2025
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium leading-8 text-muted">{project.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
                Open live site
              </a>
            ) : (
              <Link to="/#contact" className="btn btn-primary">
                <MessageSquare className="size-4" aria-hidden="true" />
                Discuss this project
              </Link>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaGithub className="size-4" aria-hidden="true" />
                View repository
              </a>
            ) : (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                aria-label={`GitHub profile — repository link for ${project.title} is pending`}
              >
                <FaGithub className="size-4" aria-hidden="true" />
                GitHub profile
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={100}>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live website for ${project.title} in a new tab`}
              className="block focus:outline-none"
            >
              {bannerMedia}
            </a>
          ) : (
            bannerMedia
          )}
          <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted">
            {project.liveUrl ? (
              <>
                <ExternalLink className="size-3.5 text-primary" aria-hidden="true" />
                <span>
                  Interactive preview — click the banner above to launch{' '}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {project.liveUrl}
                  </a>
                </span>
              </>
            ) : (
              <>
                <FileImage className="size-3.5" aria-hidden="true" />
                <span>Project cover is a clearly marked placeholder until a real screenshot is supplied.</span>
              </>
            )}
          </p>
        </Reveal>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-12">
        <div className="min-w-0 space-y-10">
          <Reveal>
            <section aria-labelledby="overview-title">
              <h2 id="overview-title" className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
                <BookOpenText className="size-5 text-primary" aria-hidden="true" />
                Overview
              </h2>
              <p className="mt-3 text-[0.97rem] leading-7 text-muted sm:text-base sm:leading-8">
                {project.overview}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="challenge-title">
              <h2 id="challenge-title" className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
                <Target className="size-5 text-primary" aria-hidden="true" />
                The challenge
              </h2>
              <p className="mt-3 text-[0.97rem] leading-7 text-muted sm:text-base sm:leading-8">
                {project.challenge}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="approach-title">
              <h2 id="approach-title" className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
                <Layers className="size-5 text-primary" aria-hidden="true" />
                Approach
              </h2>
              <ol className="mt-4 space-y-3">
                {project.approach.map((step, index) => (
                  <li key={step} className="flex gap-3 rounded-2xl border border-line bg-surface/60 p-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {project.architecture?.length ? (
            <Reveal>
              <section aria-labelledby="architecture-title" className="rounded-3xl border border-line bg-surface/60 p-5 sm:p-7">
                <h2 id="architecture-title" className="text-xl font-bold tracking-[-0.02em]">
                  Layer flow
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The application keeps request handling, business logic and persistence in
                  separate Spring Boot layers.
                </p>
                <div className="mt-5 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  {project.architecture.map((layer, index) => (
                    <div key={layer} className="flex flex-1 items-center gap-2">
                      <div className="flex-1 rounded-2xl border border-primary/25 bg-primary-soft px-3 py-3 text-center text-xs font-bold text-primary sm:text-sm">
                        {layer}
                      </div>
                      {index < project.architecture.length - 1 ? (
                        <ArrowRight
                          className="size-4 shrink-0 rotate-90 text-muted sm:rotate-0"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}

          <Reveal>
            <section aria-labelledby="outcome-title">
              <h2 id="outcome-title" className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
                <ArrowUpRight className="size-5 text-primary" aria-hidden="true" />
                Outcome
              </h2>
              <p className="mt-3 text-[0.97rem] leading-7 text-muted sm:text-base sm:leading-8">
                {project.outcome}
              </p>
            </section>
          </Reveal>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted">At a glance</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-[0.68rem] font-semibold text-muted">Category</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{project.categoryLabel}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold text-muted">Stack &amp; capabilities</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => {
                    const icon = techIconFor(tech)
                    return (
                      <span key={tech} className="chip">
                        {icon ? <TechIcon name={icon} className="size-3.5" /> : null}
                        {tech}
                      </span>
                    )
                  })}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold text-muted">Project links</dt>
                <dd className="mt-2 space-y-2">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      Open live site
                    </a>
                  ) : null}
                  <a
                    href={project.githubUrl || profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary"
                  >
                    <FaGithub className="size-4" aria-hidden="true" />
                    {project.githubUrl ? 'Repository' : 'GitHub profile'}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">
              {project.linksNote}
            </p>
          </div>

          <div className="rounded-3xl border border-primary/20 bg-primary-soft p-5">
            <p className="text-sm font-bold text-ink">Want the walkthrough?</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              I am happy to talk through the architecture, trade-offs and next steps.
            </p>
            <Link to="/#contact" className="btn btn-primary mt-4 w-full py-2 text-xs">
              Get in touch
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <Link to="/#projects" className="btn btn-ghost w-full justify-start px-2">
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
        </aside>
      </div>

      {otherProjects.length ? (
        <section aria-labelledby="more-projects-title" className="mt-16 border-t border-line pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 id="more-projects-title" className="text-2xl font-bold tracking-[-0.03em]">
              More projects
            </h2>
            <Link to="/#projects" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {otherProjects.map((entry, index) => (
              <Reveal key={entry.slug} delay={index * 60}>
                <ProjectCard project={entry} profile={profile} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  )
}
