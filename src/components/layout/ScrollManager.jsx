import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const TITLES = {
  '/': 'Antony Wilson S — Java Full Stack Developer',
  '/certificates': 'Certificates — Antony Wilson S',
}

export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return undefined
    }

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let attempts = 0
      let raf = 0

      const tryScroll = () => {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        } else if (attempts < 20) {
          attempts += 1
          raf = window.requestAnimationFrame(tryScroll)
        }
      }

      const timer = window.setTimeout(tryScroll, 40)
      return () => {
        window.clearTimeout(timer)
        window.cancelAnimationFrame(raf)
      }
    }

    return undefined
  }, [pathname, hash, key, reducedMotion])

  useEffect(() => {
    const title = TITLES[pathname]
    if (title) document.title = title
  }, [pathname])

  return null
}
