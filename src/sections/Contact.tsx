import { Download, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon, MediumIcon } from '../components/icons'
import { buttonClass, Container, Reveal } from '../components/ui'
import { site } from '../config/site'

export function Contact() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="pt-8 pb-16 md:pt-16 md:pb-28">
      <Container>
        <Reveal>
          <div
            className="glass relative flex flex-col gap-4 overflow-hidden rounded-3xl px-6 py-8 md:gap-6 md:rounded-[32px] md:px-14 md:py-[72px]"
            style={{
              backgroundImage:
                'radial-gradient(700px circle at 85% 0%, color-mix(in oklab, var(--color-violet) 22%, transparent), transparent 60%)',
            }}
          >
            <h2
              id="titulo-contato"
              className="m-0 text-[clamp(36px,5vw,64px)] leading-none font-extrabold tracking-[-0.04em] text-heading"
            >
              Vamos conversar?
            </h2>
            <p className="m-0 max-w-[52ch] text-text-2 md:text-lg">
              Obrigado por chegar até aqui. Se algum projeto chamou sua atenção ou você quer trocar ideia sobre backend e
              inteligência artificial, me manda uma mensagem.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 md:flex md:flex-wrap md:gap-3">
              <a href={`mailto:${site.email}`} className={buttonClass('primary', 'md', 'col-span-2 px-5')}>
                <Mail size={18} aria-hidden="true" />
                {site.email}
              </a>
              <a href={site.linkedin} className={buttonClass('outline', 'md', 'px-5')}>
                <LinkedInIcon />
                LinkedIn
              </a>
              <a href={site.github} className={buttonClass('outline', 'md', 'px-5')}>
                <GitHubIcon />
                GitHub
              </a>
              <a href={site.medium} className={buttonClass('outline', 'md', 'px-5')}>
                <MediumIcon />
                Medium
              </a>
              <a href={site.resume} download={site.resumeFileName} className={buttonClass('outline', 'md', 'px-5')}>
                <Download size={18} aria-hidden="true" />
                Currículo em PDF
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
