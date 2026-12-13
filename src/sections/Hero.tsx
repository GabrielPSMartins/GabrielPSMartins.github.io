import { useReducedMotion } from 'motion/react'
import { Download } from 'lucide-react'
import { useRef } from 'react'
import { NeuralNetwork } from '../components/NeuralNetwork'
import { buttonClass, Container } from '../components/ui'
import { displayUrl, site } from '../config/site'
import { usePointerGlow } from '../hooks/usePointerGlow'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  usePointerGlow(ref, !reduce)

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="titulo-inicio"
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(520px circle at var(--gx, 75%) var(--gy, 260px), color-mix(in oklab, var(--color-violet) 13%, transparent), transparent 60%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-[120px] size-[640px] rounded-full"
        style={{ background: 'radial-gradient(circle, color-mix(in oklab, var(--color-glow) 22%, transparent), transparent 65%)' }}
      />
      <Container className="relative grid grid-cols-1 items-center gap-8 pt-10 pb-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 md:pt-24 md:pb-28">
        <div className="flex flex-col gap-5 md:gap-7">
          <h1
            id="titulo-inicio"
            className="m-0 text-[clamp(56px,7.4vw,104px)] leading-[0.95] font-extrabold tracking-[-0.045em] text-heading"
          >
            Gabriel
            <br />
            Martins
          </h1>
          <p className="m-0 text-lg font-semibold tracking-[-0.01em] text-violet-soft md:text-[22px]">{site.role}</p>
          <p className="m-0 max-w-[46ch] text-muted md:text-lg">
            Construo backends e sistemas de inteligência artificial: de APIs em FastAPI e Java a modelos de visão
            computacional em PyTorch. Gosto de entender como as coisas funcionam por dentro.
          </p>
          <div className="flex flex-col gap-2.5 pt-1 md:flex-row md:flex-wrap md:gap-3">
            <a href="#projetos" className={buttonClass('primary', 'md', 'shadow-[0_8px_32px_color-mix(in_oklab,var(--color-violet)_35%,transparent)]')}>
              Ver projetos
            </a>
            <a href={site.resume} download={site.resumeFileName} className={buttonClass('outline')}>
              <Download size={18} aria-hidden="true" />
              Baixar currículo
            </a>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-x-5 p-0 text-[15px]">
            <li>
              <a href={site.github} className="inline-flex min-h-11 items-center no-underline">
                {displayUrl(site.github)}
              </a>
            </li>
            <li>
              <a href={site.linkedin} className="inline-flex min-h-11 items-center no-underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.medium} className="inline-flex min-h-11 items-center no-underline">
                Medium
              </a>
            </li>
          </ul>
        </div>
        <NeuralNetwork className="order-first md:order-none" />
      </Container>
    </section>
  )
}
