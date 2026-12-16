import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useContent } from '../../context/content'
import { cn } from '../../lib/utils'
import { Logo } from './Logo'
import { ThemeToggle } from '../ui/ThemeToggle'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'certificates', 'contact']

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/#home' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'journey', label: 'Journey', to: '/#journey' },
  { id: 'certificates', label: 'Certificates', to: '/#certificates' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const location = useLocation()
  const { profile } = useContent()
  const activeSection = useActiveSection(SECTION_IDS)
  const active = location.pathname === '/certificates' ? 'certificates' : activeSection

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="glass sticky top-0 z-50 border-b border-line/70">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
          <Logo onClick={() => setOpen(false)} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-line/70 bg-surface/50 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'relative rounded-full px-3 py-2 text-[0.825rem] font-semibold transition',
                  active === item.id
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:bg-surface-2 hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.resumeUrl}
              download
              className="btn btn-primary hidden h-10 px-4 sm:inline-flex"
            >
              <Download className="size-4" aria-hidden="true" />
              Resume
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn border border-line bg-surface/70 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          'overflow-hidden border-t border-line/60 transition-[max-height,opacity] duration-300 lg:hidden',
          open ? 'max-h-[calc(100dvh-4rem)] opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? 'location' : undefined}
                  className={cn(
                    'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition',
                    active === item.id
                      ? 'bg-primary-soft text-primary'
                      : 'text-muted hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-xs opacity-40">
                    0{NAV_ITEMS.findIndex((entry) => entry.id === item.id) + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            download
            className="btn btn-primary mt-4 w-full"
            onClick={() => setOpen(false)}
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  )
}
