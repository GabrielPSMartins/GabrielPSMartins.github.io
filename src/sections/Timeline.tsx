import { Container, Reveal, SectionHeading, cn } from '../components/ui'
import { timeline } from '../data/timeline'

export function Timeline() {
  return (
    <section id="trajetoria" aria-labelledby="titulo-trajetoria" className="py-16 md:py-28">
      <Container className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-14">
        <Reveal>
          <SectionHeading
            id="titulo-trajetoria"
            title="Experiência e formação"
            subtitle="Trabalho, graduação e estudos em andamento."
            layout="column"
          />
        </Reveal>
        <ol className="relative m-0 list-none border-l border-rail p-0">
          {timeline.map((entry, i) => {
            const work = entry.kind === 'Trabalho'
            return (
              <li key={`${entry.when}-${entry.title}`} className="relative pb-10 pl-7 last:pb-0 md:pl-9">
                {/* Fora do Reveal: o transform da animação mudaria o containing block do absolute. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-1.5 -left-[7px] size-[13px] rounded-full border-2 bg-bg',
                    work ? 'border-cyan' : 'border-violet-soft',
                  )}
                />
                <Reveal delay={i * 0.04}>
                  <p className={cn('m-0 mb-1 text-sm font-semibold', work ? 'text-cyan' : 'text-violet-soft')}>
                    {entry.when}
                    <span className="ml-2.5 rounded-full bg-chip px-2 py-0.5 text-xs font-medium text-nav">{entry.kind}</span>
                  </p>
                  <h3 className="m-0 text-[21px] font-bold tracking-[-0.01em]">{entry.title}</h3>
                  <p className="mt-0.5 mb-2 text-nav">{entry.place}</p>
                  {entry.text && <p className="m-0 max-w-[60ch] text-[15px] text-muted-2">{entry.text}</p>}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
