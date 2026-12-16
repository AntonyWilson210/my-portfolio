import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin } from 'lucide-react'
import { useContent } from '../../context/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { TechIcon } from '../TechIcon'
import { SocialLinks } from '../SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Journey', to: '/#journey' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/#contact' },
]

export function Footer() {
  const { profile } = useContent()
  const reducedMotion = usePrefersReducedMotion()
  const year = CURRENT_YEAR

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }

  return (
    <footer className="mt-8 border-t border-line bg-surface/50">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-xl font-extrabold tracking-[-0.04em]">
              AW<span className="text-primary">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              {profile.role} focused on secure Spring Boot services, clean REST APIs and
              accessible React interfaces.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition hover:text-primary"
              >
                <Mail className="size-4 text-primary" aria-hidden="true" />
                {profile.email}
              </a>
            </div>
            <SocialLinks profile={profile} className="mt-5" />
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Stack</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <TechIcon name="react" className="size-4 text-primary" />
                  React + Vite
                </li>
                <li className="flex items-center gap-2">
                  <TechIcon name="springboot" className="size-4 text-primary" />
                  Spring Boot
                </li>
                <li className="flex items-center gap-2">
                  <TechIcon name="mysql" className="size-4 text-primary" />
                  MySQL / H2
                </li>
              </ul>
            </div>
            <button type="button" onClick={backToTop} className="btn btn-secondary">
              <ArrowUp className="size-4" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React + Spring Boot + MySQL</p>
        </div>
      </div>
    </footer>
  )
}
