import { Terminal } from '../components/Terminal'
import { Container, GlassPanel, Reveal, SectionHeading } from '../components/ui'

const FOCUS_CARDS = [
  { title: 'Backend', text: 'APIs em Python, Java e Go, bancos relacionais, Docker e Linux.' },
  { title: 'Inteligência artificial', text: 'Deep learning, visão computacional, LLMs, RAG e agentes.' },
  { title: 'Matemática', text: 'Lógica das demonstrações e a base por trás dos modelos.' },
  { title: 'Aprender construindo', text: 'Cada assunto novo vira um repositório.' },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="py-16 md:py-28">
      <Container className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
        <Reveal className="flex flex-col gap-5">
          <SectionHeading id="titulo-sobre" title="Sobre mim" layout="column" />
          <p className="m-0 max-w-[60ch] text-text-2">
            Sou estudante de Sistemas de Informação na FEPI (Centro Universitário de Itajubá) e atuo como desenvolvedor
            backend e engenheiro de IA, com foco em inteligência artificial.
          </p>
          <p className="m-0 max-w-[60ch] text-text-2">
            Já trabalhei com visão computacional (EfficientNet, MTCNN) e serviços de inferência em FastAPI. Hoje estudo
            LLMs, agentes, RAG e a lógica das demonstrações em matemática, e quase sempre transformo o estudo em um
            projeto próprio.
          </p>
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 pt-3 md:grid-cols-2">
            {FOCUS_CARDS.map((card) => (
              <li key={card.title}>
                <GlassPanel className="h-full rounded-2xl px-5 py-[18px]">
                  <h3 className="m-0 mb-1 text-[17px] font-bold">{card.title}</h3>
                  <p className="m-0 text-[15px] leading-normal text-muted">{card.text}</p>
                </GlassPanel>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <Terminal />
        </Reveal>
      </Container>
    </section>
  )
}
