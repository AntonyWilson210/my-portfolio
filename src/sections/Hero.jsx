import { Link } from 'react-router-dom'
import { ArrowDown, Download, FileText, GraduationCap, MapPin, Send } from 'lucide-react'
import { useContent } from '../context/content'
import { useTypewriter } from '../hooks/useTypewriter'
import { Reveal } from '../components/Reveal'
import { SocialLinks } from '../components/SocialLinks'
import { HeroCodeCard } from '../components/HeroCodeCard'

const FALLBACK_ROLES = ['Java Full Stack Developer', 'Spring Boot Developer', 'React Developer']

export function Hero() {
  const { profile } = useContent()
  const roles = profile.roles ?? FALLBACK_ROLES
  const { display, reducedMotion } = useTypewriter(roles)

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-14 pt-10 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 line-grid opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-8 -z-10 size-[26rem] rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-52 -z-10 size-[22rem] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">
        <div className="min-w-0 pt-2">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[4.15rem]"
            >
              <span className="block text-[0.38em] font-bold uppercase tracking-[0.16em] text-muted">
                Hello, I am
              </span>
              <span className="mt-2 block text-gradient">Antony Wilson S</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <div
              className="mt-5 flex min-h-8 flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm sm:text-base"
              aria-label={`Roles: ${roles.join(', ')}`}
            >
              <span className="text-muted" aria-hidden="true">
                role:
              </span>
              <span aria-hidden="true" className="font-semibold text-primary">
                {display}
              </span>
              {!reducedMotion ? (
                <span
                  className="inline-block h-4 w-[2px] animate-caret bg-primary sm:h-5"
                  aria-hidden="true"
                />
              ) : null}
              <span className="sr-only">{roles.join(', ')}</span>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-7 text-muted sm:text-base sm:leading-8">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-5 flex items-start gap-2 text-sm font-medium text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {profile.location} <span className="text-line">—</span> {profile.openTo}
              </span>
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Quick facts">
              <li className="chip">
                <GraduationCap className="size-3.5 text-primary" aria-hidden="true" />
                B.E. Cyber Security · 2026
              </li>
              <li className="chip">
                <FileText className="size-3.5 text-primary" aria-hidden="true" />
                IRJET published · Nov 2025
              </li>
              <li className="chip">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                Open to relocate
              </li>
            </ul>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a href={profile.resumeUrl} download className="btn btn-primary">
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
              <Link to="/#contact" className="btn btn-secondary">
                <Send className="size-4" aria-hidden="true" />
                Get in Touch
              </Link>
              <Link to="/#projects" className="btn btn-ghost">
                View Projects
                <ArrowDown className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <SocialLinks profile={profile} />
              <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
              <p className="text-xs font-medium text-muted">
                Find me on GitHub and LinkedIn
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto min-w-0 w-full max-w-md lg:ml-auto lg:max-w-[28rem]">
          <div className="relative">
            <div
              className="absolute -inset-3 -z-10 rounded-[2.4rem] bg-gradient-to-br from-primary/25 via-accent/15 to-transparent blur-xl"
              aria-hidden="true"
            />
            <figure className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-surface p-2.5 shadow-lift dark:border-white/10">
              <div className="relative overflow-hidden rounded-[1.55rem]">
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  width="800"
                  height="1000"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-slate-950/55 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-teal-200">
                      Based in
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      Kallakurichi, Tamil Nadu
                    </p>
                  </div>
                  <span className="rounded-full bg-teal-300 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-teal-950">
                    Class of 2026
                  </span>
                </div>
              </div>
            </figure>
          </div>

          <HeroCodeCard className="mt-5" />
        </Reveal>
      </div>
    </section>
  )
}
