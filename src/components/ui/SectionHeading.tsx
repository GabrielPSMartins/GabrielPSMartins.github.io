import { cn } from './cn'

type Props = {
  id: string
  title: string
  subtitle?: string
  /** 'row' = título e subtítulo lado a lado (Stack, Projetos); 'column' = empilhados. */
  layout?: 'row' | 'column'
}

export function SectionHeading({ id, title, subtitle, layout = 'row' }: Props) {
  return (
    <div className={cn('flex gap-4', layout === 'row' ? 'flex-wrap items-end justify-between' : 'flex-col')}>
      <h2 id={id} className="m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.03em] text-heading md:text-[44px] md:leading-[1.05]">
        {title}
      </h2>
      {subtitle && <p className="m-0 max-w-[48ch] text-muted">{subtitle}</p>}
    </div>
  )
}
