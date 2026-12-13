import { useCallback, useState } from 'react'

export type Theme = 'dark' | 'light'

const THEME_COLORS: Record<Theme, string> = { dark: '#050509', light: '#f7f6fb' }

const current = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

/** O tema inicial é aplicado por um script inline no <head>; aqui só alternamos e persistimos. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current)

  const toggle = useCallback(() => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Sem localStorage (modo privado restrito): o tema vale só para esta visita.
    }
    setTheme(next)
  }, [])

  return { theme, toggle }
}
