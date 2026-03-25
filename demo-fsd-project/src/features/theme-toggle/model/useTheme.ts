import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark' | 'auto'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('theme') as Theme | null
    return stored || 'auto'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)

    if (theme === 'auto') {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
    } else {
      document.documentElement.style.colorScheme = theme
    }
  }, [theme])

  const toggle = () => {
    setTheme((prev) => {
      if (prev === 'light') return 'dark'
      if (prev === 'dark') return 'auto'
      return 'light'
    })
  }

  return { theme, toggle }
}
