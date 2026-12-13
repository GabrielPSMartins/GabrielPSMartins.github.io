import { Menu, X } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { navLinks, site } from '../config/site'
import { useTheme } from '../hooks/useTheme'
import { GitHubIcon, LogoMark } from './icons'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const MENU_ID = 'menu-mobile'

export function Navbar() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-header backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-8 md:py-3.5">
        <a href="#inicio" className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.01em] text-heading no-underline hover:text-heading">
          <LogoMark />
          {site.name}
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="m-0 flex list-none items-center gap-7 p-0 text-[15px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-nav no-underline transition-colors hover:text-heading">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle theme={theme} onToggle={toggle} />
            <a
              href={site.github}
              aria-label="GitHub de Gabriel Martins"
              className="grid size-11 place-items-center rounded-xl border border-border-strong text-nav transition-colors hover:text-heading"
            >
              <GitHubIcon />
            </a>
          </div>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid size-11 cursor-pointer place-items-center rounded-xl border border-border-strong bg-transparent text-text md:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <MobileMenu id={MENU_ID} open={open} onClose={close} toggleRef={toggleRef} theme={theme} onToggleTheme={toggle} />
    </header>
  )
}
