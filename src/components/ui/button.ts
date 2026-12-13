import { cn } from './cn'

type Variant = 'primary' | 'outline'
type Size = 'md' | 'sm'

/**
 * Classes de botão compartilhadas por <a> e <button>.
 * `md` = 48px de altura (CTAs), `sm` = 44px (ações de card). Ambos respeitam o alvo mínimo de toque.
 */
export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2.5 rounded-xl no-underline transition-[background-color,border-color,filter] duration-200 cursor-pointer',
    size === 'md' ? 'min-h-12 px-[22px]' : 'min-h-11 px-[18px]',
    variant === 'primary'
      ? 'bg-violet font-bold text-on-violet hover:text-on-violet hover:brightness-110'
      : 'border border-border-strong font-semibold text-text hover:border-violet/60 hover:text-text',
    extra,
  )
}
