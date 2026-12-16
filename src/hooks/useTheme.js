import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'aw-theme'
const THEME_COLORS = { light: '#F8FAFC', dark: '#0B1120' }

function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', THEME_COLORS[theme])
}

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemChange = (event) => {
      let stored = null
      try {
        stored = window.localStorage.getItem(STORAGE_KEY)
      } catch {
        stored = null
      }
      if (stored === 'dark' || stored === 'light') return
      setTheme(event.matches ? 'dark' : 'light')
    }

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'dark' || event.newValue === 'light')) {
        setTheme(event.newValue)
      }
    }

    media.addEventListener?.('change', handleSystemChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      media.removeEventListener?.('change', handleSystemChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Theme still changes for this session when storage is unavailable.
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
