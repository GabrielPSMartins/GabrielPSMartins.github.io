import type { ReactNode } from 'react'
import type { ProjectStatus } from '../../data/projects'
import { cn } from './cn'

export function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-chip px-3 py-1 text-[13px] leading-normal text-text">{children}</span>
}

export function ChipList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  )
}

export function StatusBadge({ status, size = 'md' }: { status: ProjectStatus; size?: 'md' | 'sm' }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full border font-semibold whitespace-nowrap',
        size === 'md' ? 'px-3 py-[5px] text-[13px]' : 'px-2.5 py-1 text-xs',
        status === 'Em andamento' ? 'border-cyan/35 text-cyan' : 'border-violet/40 text-violet-text',
      )}
    >
      {status}
    </span>
  )
}
