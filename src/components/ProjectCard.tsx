import type { Project } from '../data/projects'
import { detailsTriggerId, projectHash } from '../hooks/useHashProject'
import { ProjectVisual } from './ProjectVisual'
import { buttonClass, ChipList, cn, StatusBadge } from './ui'

const LAYOUT_CLASS: Record<Project['layout'], string> = {
  feature: 'md:col-[1/8] md:row-span-2 gap-[22px] p-6 md:p-8 bg-linear-160 from-glow/16 to-surface to-55%',
  side: 'md:col-[8/13] gap-4 p-6 md:p-7',
  wide: 'md:col-[1/13] gap-6 p-6 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-8 md:px-8 md:py-7',
}

function Actions({ project }: { project: Project }) {
  const repoLabel = `Repositório do projeto ${project.title}`
  if (project.detail) {
    return (
      <div className="mt-auto flex flex-wrap gap-3">
        <a
          id={detailsTriggerId(project.slug)}
          href={projectHash(project.slug)}
          aria-haspopup="dialog"
          aria-label={`Ver detalhes do projeto ${project.title}`}
          className={buttonClass('primary', 'sm')}
        >
          Ver detalhes
        </a>
        <a href={project.repo} aria-label={repoLabel} className={buttonClass('outline', 'sm')}>
          Repositório
        </a>
      </div>
    )
  }
  return (
    <a href={project.repo} aria-label={repoLabel} className="mt-auto inline-flex min-h-11 items-center self-start font-semibold no-underline">
      Repositório
    </a>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const titleId = `projeto-${project.slug}`
  const feature = project.layout === 'feature'

  const header = (
    <div className="flex items-center justify-between gap-3">
      <h3
        id={titleId}
        className={cn(
          'm-0 text-heading',
          feature ? 'text-[26px] font-extrabold tracking-[-0.03em] md:text-[34px]' : 'text-2xl font-bold tracking-[-0.02em]',
        )}
      >
        {project.title}
      </h3>
      {project.status && <StatusBadge status={project.status} size={feature ? 'md' : 'sm'} />}
    </div>
  )

  const summary = (
    <p className={cn('m-0 text-text-2', feature ? 'max-w-[52ch]' : 'text-[15px]')}>{project.summary}</p>
  )
  const chips = <ChipList items={project.stack} label={`Tecnologias do projeto ${project.title}`} />

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'glass flex flex-col rounded-3xl transition-[translate,border-color] duration-250 ease-out hover:-translate-y-[3px] hover:border-violet/50',
        'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        LAYOUT_CLASS[project.layout],
      )}
    >
      {feature && (
        <>
          {header}
          {summary}
          <ProjectVisual visual={project.visual} />
          {project.highlights && (
            <ul className="m-0 flex flex-col gap-1.5 pl-[18px] text-[15px] text-text-2">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
          <div className="mt-auto">{chips}</div>
          <Actions project={project} />
        </>
      )}

      {project.layout === 'side' && (
        <>
          <ProjectVisual visual={project.visual} />
          {header}
          {summary}
          {chips}
          <Actions project={project} />
        </>
      )}

      {project.layout === 'wide' && (
        <>
          <ProjectVisual visual={project.visual} />
          <div className="flex flex-col gap-3.5">
            {header}
            {summary}
            {chips}
            <Actions project={project} />
          </div>
        </>
      )}
    </article>
  )
}
