import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  Mail,
  MapPin,
  Phone,
  Presentation,
  Video,
} from 'lucide-react'
import { useContent } from '../context/content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const PUBLICATION_ICONS = {
  'Journal publication': FileText,
  'Conference paper': Presentation,
  Webinar: Video,
}

const INFO_CARDS = [
  {
    key: 'phone',
    label: 'Phone',
    Icon: Phone,
    hrefKey: 'phoneHref',
    valueKey: 'phone',
    hrefPrefix: 'tel:',
    actionLabel: 'Call Antony Wilson',
  },
  {
    key: 'email',
    label: 'Email',
    Icon: Mail,
    hrefKey: 'email',
    valueKey: 'email',
    hrefPrefix: 'mailto:',
    actionLabel: 'Email Antony Wilson',
  },
  {
    key: 'location',
    label: 'Location',
    Icon: MapPin,
    valueKey: 'location',
  },
  {
    key: 'role',
    label: 'Role',
    Icon: BriefcaseBusiness,
    valueKey: 'role',
  },
]

export function About() {
  const { profile } = useContent()

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow="About"
            title="Security-minded engineering, built end to end."
            description="A Cyber Security graduate who found a home in full-stack development"
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <Reveal delay={60}>
            <div className="relative h-full rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
              <div
                className="absolute inset-y-8 left-0 w-1 rounded-r-full bg-gradient-to-b from-primary via-accent to-transparent"
                aria-hidden="true"
              />
              <div className="space-y-5 text-[0.97rem] leading-7 text-muted sm:text-base sm:leading-8">
                {profile.about.map((paragraph, index) => (
                  <p key={index}>
                    {index === 0 ? (
                      <span className="float-left mr-2 mt-1 text-4xl font-extrabold leading-[0.85] text-primary">
                        {paragraph.charAt(0)}
                      </span>
                    ) : null}
                    {index === 0 ? paragraph.slice(1) : paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="chip chip-primary">Full-stack</span>
                <span className="chip chip-primary">Spring Boot</span>
                <span className="chip chip-primary">React</span>
                <span className="chip chip-primary">Cyber Security</span>
              </div>

              <Link
                to="/#projects"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2.5"
              >
                See what I have built
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <ul className="grid h-full gap-3 sm:grid-cols-2">
              {INFO_CARDS.map(({ key, label, Icon, hrefKey, valueKey, hrefPrefix, actionLabel }) => {
                const value = profile[valueKey]
                const href = hrefKey ? `${hrefPrefix}${profile[hrefKey]}` : null
                const body = (
                  <>
                    <span className="flex size-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <Icon className="size-[1.15rem]" aria-hidden="true" />
                    </span>
                    <span className="mt-4 block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                      {label}
                    </span>
                    <span
                      className={`mt-1 block text-sm font-semibold leading-6 text-ink ${
                        key === 'email' ? 'break-all' : 'break-words'
                      }`}
                    >
                      {value}
                    </span>
                  </>
                )

                return (
                  <li key={key}>
                    {href ? (
                      <a
                        href={href}
                        className="card card-hover flex h-full flex-col p-5"
                        aria-label={`${actionLabel}: ${value}`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="card flex h-full flex-col p-5">{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-10 rounded-3xl border border-line bg-surface/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-muted">
                Published &amp; presented
              </h3>
              <span className="text-xs text-muted">2025</span>
            </div>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {profile.publications.map((publication, index) => {
                const Icon = PUBLICATION_ICONS[publication.kind] ?? FileText
                return (
                  <li
                    key={`${publication.venue}-${index}`}
                    className="flex gap-3 rounded-2xl border border-line bg-surface p-4"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                        {publication.kind}
                      </p>
                      <p className="mt-1 text-sm font-bold leading-5 text-ink">{publication.title}</p>
                      <p className="mt-1 text-xs text-muted">
                        {publication.venue} · {publication.date}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
