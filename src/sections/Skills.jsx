import { Link } from 'react-router-dom'
import { Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TechIcon } from '../components/TechIcon'

const GROUP_ICONS = {
  server: Server,
  layout: LayoutTemplate,
  database: Database,
  wrench: Wrench,
}

export function Skills() {
  const { skills, projects } = useContent()
  const projectByTitle = new Map(projects.map((project) => [project.title, project]))

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Skills"
            title="Proven in real builds."
            description="Every tag points to a real project where I put the tool to work."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skills.map((group, groupIndex) => {
            const GroupIcon = GROUP_ICONS[group.icon] ?? Server
            return (
              <Reveal key={group.category} delay={groupIndex * 70}>
                <article className="card flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <GroupIcon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold tracking-[-0.01em]">{group.category}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted">{group.blurb}</p>
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-line">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                          <span className="flex size-8 items-center justify-center rounded-xl border border-line bg-surface-2 text-primary">
                            <TechIcon name={skill.icon} className="size-4" />
                          </span>
                          {skill.name}
                        </span>
                        {skill.usedIn?.length ? (
                          <span className="flex flex-wrap items-center gap-1.5 pl-[2.6rem] sm:justify-end sm:pl-0">
                            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                              Used in
                            </span>
                            {skill.usedIn.map((usedIn) => {
                              const project = projectByTitle.get(usedIn)
                              return project ? (
                                <Link
                                  key={usedIn}
                                  to={`/projects/${project.slug}`}
                                  className="chip transition hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
                                >
                                  {usedIn}
                                </Link>
                              ) : (
                                <span key={usedIn} className="chip">
                                  {usedIn}
                                </span>
                              )
                            })}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100}>
          <p className="mt-6 flex items-center gap-2 text-xs text-muted">
            <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
            No percentage bars. Skill context comes from shipped project work.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
