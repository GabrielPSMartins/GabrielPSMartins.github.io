import { useEffect, type RefObject } from 'react'
import { navLinks, site } from '../config/site'
import type { Theme } from '../hooks/useTheme'
import { GitHubIcon } from './icons'
import { ThemeToggle } from './ThemeToggle'

type Props = {
  id: string
  open: boolean
  onClose: (returnFocus: boolean) => void
  toggleRef: RefObject<HTMLButtonElement | null>
  theme: Theme
  onToggleTheme: () => void
}

export function MobileMenu({ id, open, onClose, toggleRef, theme, onToggleTheme }: Props) {
  // Esc fecha e devolve o foco ao botão do menu.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose(true)
    }
    // Clique fora do header também fecha.
    const onPointer = (event: PointerEvent) => {
      const header = toggleRef.current?.closest('header')
      if (header && !header.contains(event.target as Node)) onClose(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, onClose, toggleRef])

  return (
    <nav id={id} aria-label="Principal" hidden={!open} className="border-t border-hairline px-5 pt-2 pb-6 md:hidden">
      <ul className="m-0 flex list-none flex-col p-0">
        {navLinks.map((link) => (
          <li key={link.href} className="border-b border-hairline last:border-b-0">
            <a
              href={link.href}
              onClick={() => onClose(false)}
              className="block py-3.5 text-[22px] font-bold text-text no-underline hover:text-heading"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4 pt-3">
        <a href={site.github} className="inline-flex min-h-11 items-center gap-2 font-semibold no-underline">
          <GitHubIcon size={16} />
          GitHub
        </a>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="text" />
      </div>
    </nav>
  )
}
