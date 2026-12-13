import { Moon, Sun } from 'lucide-react'
import type { Theme } from '../hooks/useTheme'
import { cn } from './ui'

type Props = { theme: Theme; onToggle: () => void; variant?: 'icon' | 'text' }

/** Botão de alternância: aria-pressed indica se o tema claro está ativo. */
export function ThemeToggle({ theme, onToggle, variant = 'icon' }: Props) {
  const light = theme === 'light'
  if (variant === 'text') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={light}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-border-strong bg-transparent px-3.5 font-[inherit] text-text"
      >
        {light ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
        Tema claro
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Tema claro"
      aria-pressed={light}
      className={cn(
        'grid size-11 cursor-pointer place-items-center rounded-xl border border-border-strong bg-transparent text-nav transition-colors hover:text-heading',
      )}
    >
      {light ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
    </button>
  )
}
