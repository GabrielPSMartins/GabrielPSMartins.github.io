import { ArrowUpRight } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { Container, Reveal, SectionHeading } from '../components/ui'
import { site } from '../config/site'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="py-16 md:py-28">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            id="titulo-projetos"
            title="Projetos em destaque"
            subtitle="Projetos pessoais e acadêmicos, com código aberto no GitHub."
          />
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>

        <Reveal className="flex flex-col gap-2 pt-6">
          <h3 className="m-0 text-[22px] font-bold">Outros repositórios</h3>
          <p className="m-0 max-w-[70ch] border-t border-border px-1 pt-[18px] pb-1 text-muted">
            Além dos projetos em destaque, mantenho outros repositórios: laboratórios, estudos e experimentos. Alguns
            são públicos e outros ficam privados enquanto estão em andamento ou servem só como material de estudo.
          </p>
          <a
            href={`${site.github}?tab=repositories`}
            className="inline-flex min-h-11 items-center gap-1.5 self-start px-1 font-semibold no-underline"
          >
            Ver todos os repositórios no GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </section>
  )
}
