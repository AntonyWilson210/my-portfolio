import { useRef, useState } from 'react'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { cn } from '../lib/utils'

const TABS = [
  { key: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { key: 'education', label: 'Education', Icon: GraduationCap },
]

export function Journey() {
  const { timeline } = useContent()
  const [tab, setTab] = useState('experience')
  const tabRefs = useRef({})

  const handleTabKeyDown = (event, index) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = TABS.length - 1
    const nextTab = TABS[nextIndex]
    setTab(nextTab.key)
    tabRefs.current[nextTab.key]?.focus()
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-pad">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="journey-title"
              eyebrow="Journey"
              title="Learning by shipping."
              description="Internships, training and formal education, in the order they shaped the work."
            />
          </Reveal>

          <Reveal delay={80} className="shrink-0">
            <div
              role="tablist"
              aria-label="Journey sections"
              className="inline-flex rounded-full border border-line bg-surface/70 p-1"
            >
              {TABS.map(({ key, label, Icon }, index) => (
                <button
                  key={key}
                  ref={(node) => {
                    tabRefs.current[key] = node
                  }}
                  id={`journey-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  aria-controls={`journey-panel-${key}`}
                  tabIndex={tab === key ? 0 : -1}
                  onClick={() => setTab(key)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm',
                    tab === key
                      ? 'bg-primary text-primary-contrast'
                      : 'text-muted hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 max-w-4xl">
          {TABS.map(({ key, label, Icon }) => {
            const tabEntries = timeline[key] ?? []
            const isActive = tab === key
            return (
              <div
                key={key}
                id={`journey-panel-${key}`}
                role="tabpanel"
                aria-labelledby={`journey-tab-${key}`}
                aria-label={label}
                tabIndex={isActive ? 0 : -1}
                hidden={!isActive}
              >
                <ol className="relative">
                  <span
                    className="absolute bottom-4 left-[1.1rem] top-3 w-px bg-gradient-to-b from-primary/60 via-line to-line"
                    aria-hidden="true"
                  />
                  {tabEntries.map((entry, index) => (
                    <li key={`${entry.title}-${entry.period}`} className="relative pb-6 pl-12 last:pb-0">
                      <span
                        className="absolute left-0 top-2 flex size-9 items-center justify-center rounded-full border border-line bg-surface text-primary shadow-sm"
                        aria-hidden="true"
                      >
                        <Icon className="size-4" />
                      </span>
                      <Reveal delay={index * 60}>
                        <article className="card p-5 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h3 className="text-base font-bold tracking-[-0.01em]">{entry.title}</h3>
                              <p className="mt-1 text-sm font-medium text-primary">
                                {entry.organization}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {entry.current ? (
                                <span className="chip chip-primary">
                                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                                  Current
                                </span>
                              ) : null}
                              {entry.result ? <span className="chip">{entry.result}</span> : null}
                            </div>
                          </div>

                          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted">
                            <span>{entry.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.location}</span>
                          </p>

                          <ul className="mt-3 space-y-1.5">
                            {entry.bullets.map((bullet) => (
                              <li key={bullet} className="flex gap-2 text-sm leading-6 text-muted">
                                <span
                                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/60"
                                  aria-hidden="true"
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </article>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
