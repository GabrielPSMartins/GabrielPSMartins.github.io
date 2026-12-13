import { Container, GlassPanel, Reveal, SectionHeading, cn } from '../components/ui'
import { stack, type StackDot } from '../data/stack'

const DOT_BG: Record<StackDot, string> = {
  violet: 'bg-violet',
  cyan: 'bg-cyan',
  blue: 'bg-blue',
  'violet-soft': 'bg-violet-soft',
  'cyan-soft': 'bg-cyan-soft',
}

export function Stack() {
  return (
    <section id="stack" aria-labelledby="titulo-stack" className="py-16 md:py-28">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            id="titulo-stack"
            title="Stack"
            subtitle="Cada tecnologia mostra em qual projeto deste portfólio ela aparece."
          />
        </Reveal>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {stack.map((category, i) => (
            <li key={category.name} className={cn(category.span === 2 && 'md:col-span-2')}>
              <Reveal delay={i * 0.05} className="h-full">
                <GlassPanel className="flex h-full flex-col gap-3.5 rounded-[20px] p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="m-0 text-[19px] font-bold tracking-[-0.01em]">{category.name}</h3>
                    <span
                      aria-hidden="true"
                      className={cn('size-2.5 rounded-full', DOT_BG[category.dot])}
                      style={{ boxShadow: `0 0 14px var(--color-${category.dot})` }}
                    />
                  </div>
                  <dl className="m-0 flex flex-col">
                    {category.items.map((item) => (
                      <div key={item.name} className="flex justify-between gap-3 border-t border-hairline py-[9px]">
                        <dt className="font-semibold">{item.name}</dt>
                        <dd className="m-0 text-right text-[13px] text-muted-2">
                          {item.where === '—' ? (
                            <>
                              <span aria-hidden="true">—</span>
                              <span className="sr-only">sem projeto no portfólio</span>
                            </>
                          ) : (
                            item.where
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </GlassPanel>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
