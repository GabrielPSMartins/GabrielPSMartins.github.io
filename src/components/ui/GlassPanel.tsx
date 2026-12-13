import type { HTMLAttributes } from 'react'
import { cn } from './cn'

/** Painel de vidro: só fundo translúcido e borda (sem backdrop-filter, que fica só no header). */
export function GlassPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('glass', className)} {...props} />
}
