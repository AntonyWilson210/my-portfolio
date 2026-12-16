import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`icon-btn border border-line bg-surface/70 ${className}`}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun className="size-[1.1rem]" aria-hidden="true" />
      ) : (
        <Moon className="size-[1.1rem]" aria-hidden="true" />
      )}
    </button>
  )
}
