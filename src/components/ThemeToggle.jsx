import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function getInitialTheme() {
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'light' || attr === 'dark') {
    return attr
  }
  const saved = readSavedTheme()
  if (saved) {
    return saved
  }
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }
  return 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return undefined
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (event) => {
      if (readSavedTheme() === null) {
        const next = event.matches ? 'dark' : 'light'
        document.documentElement.setAttribute('data-theme', next)
        setTheme(next)
      }
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const handleToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage errors (e.g. disabled storage or private browsing)
    }
    setTheme(next)
  }

  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="theme-toggle inline-grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring"
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="21.5" strokeWidth="1" className="theme-toggle-bg" />
        <g className="theme-toggle-icon" data-rotated={theme === 'dark'}>
          <circle
            cx="22"
            cy="22"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M22 14a8 8 0 0 0 0 16z" fill="currentColor" />
        </g>
      </svg>
    </button>
  )
}
