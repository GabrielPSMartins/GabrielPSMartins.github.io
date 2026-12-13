import { m, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { Fragment, useEffect, useRef } from 'react'
import { dialog, overlay } from '../animations/variants'
import type { ArchitectureBlock, Project, ProjectDetail } from '../data/projects'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { detailsTriggerId } from '../hooks/useHashProject'
import { GitHubIcon } from './icons'
import { buttonClass, ChipList, cn, StatusBadge } from './ui'

type Props = { project: Project & { detail: ProjectDetail }; onClose: () => void }

const BLOCK_CLASS: Record<NonNullable<ArchitectureBlock['accent']> | 'default', string> = {
  default: 'border-line',
  primary: 'border-violet bg-violet/14',
  cyan: 'border-cyan/45',
}

/** Trava o scroll do body sem deslocar o layout (compensa a largura da barra de rolagem). */
function useBodyScrollLock() {
  useEffect(() => {
    const { body, documentElement } = document
    const scrollbar = window.innerWidth - documentElement.clientWidth
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = prev.overflow
      body.style.paddingRight = prev.paddingRight
    }
  }, [])
}

export function ProjectModal({ project, onClose }: Props) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const { detail } = project
  const titleId = `titulo-modal-${project.slug}`

  useBodyScrollLock()
  useFocusTrap(panelRef, true)

  // Foco inicial no botão de fechar; ao desmontar, devolve o foco ao card que abriu o modal.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const slug = project.slug
    return () => {
      document.getElementById(detailsTriggerId(slug))?.focus({ preventScroll: true })
    }
  }, [project.slug])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const motionProps = reduce ? {} : { initial: 'hidden', animate: 'show', exit: 'exit' }

  return (
    <m.div
      className="fixed inset-0 z-50 overflow-y-auto bg-overlay px-4 py-6 md:px-6 md:py-14"
      style={{
        backgroundImage:
          'radial-gradient(900px circle at 20% 0%, color-mix(in oklab, var(--color-glow) 20%, transparent), transparent 60%)',
      }}
      variants={overlay}
      {...(reduce ? {} : { initial: 'hidden', animate: 'show', exit: 'hidden' })}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        variants={dialog}
        {...motionProps}
        className="mx-auto max-w-[1040px] overflow-hidden rounded-[28px] border border-border-strong bg-modal shadow-[0_40px_120px_rgba(0,0,0,.45)]"
      >
        <div className="flex items-start justify-between gap-6 border-b border-hairline px-6 pt-8 pb-6 md:px-12 md:pt-10 md:pb-8">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={titleId} className="m-0 text-4xl leading-none font-extrabold tracking-[-0.04em] text-heading md:text-5xl">
                {project.title}
              </h2>
              {project.status && <StatusBadge status={project.status} />}
            </div>
            <p className="m-0 max-w-[60ch] text-lg text-text-2 md:text-[19px]">{detail.lead}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-border-strong bg-transparent text-text"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-12 px-6 pt-8 pb-10 md:px-12 md:pt-10 md:pb-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col gap-2.5">
              <h3 className="m-0 text-xl font-bold">Visão geral</h3>
              <p className="m-0 text-text-2">{detail.overview}</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <h3 className="m-0 text-xl font-bold">Problema</h3>
              <p className="m-0 text-text-2">{detail.problem}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="m-0 text-xl font-bold">Arquitetura</h3>
            <div className="flex flex-col rounded-[20px] border border-hairline bg-panel p-5 md:grid md:grid-cols-[minmax(0,2fr)_40px_minmax(0,3fr)_40px_minmax(0,2fr)_40px_minmax(0,2fr)] md:items-stretch md:p-7">
              {detail.architecture.map((block, i) => (
                <Fragment key={block.name}>
                  {i > 0 && (
                    <div aria-hidden="true" className="grid h-6 place-items-center md:h-auto">
                      <span className="h-full w-px bg-linear-to-b from-violet to-cyan md:h-px md:w-full md:bg-linear-to-r" />
                    </div>
                  )}
                  <div className={cn('flex flex-col gap-1.5 rounded-[14px] border p-4', BLOCK_CLASS[block.accent ?? 'default'])}>
                    <p
                      className={cn(
                        'm-0 font-bold',
                        block.accent === 'primary' && 'text-heading',
                        block.accent === 'cyan' && 'font-mono text-[15px] text-cyan',
                      )}
                    >
                      {block.name}
                    </p>
                    <p className={cn('m-0 text-[13px] leading-normal', block.accent === 'primary' ? 'text-text-2' : 'text-muted')}>
                      {block.text}
                    </p>
                  </div>
                </Fragment>
              ))}
            </div>
            {detail.architectureNote && <p className="m-0 text-sm text-muted-2">{detail.architectureNote}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="glass flex flex-col gap-3 rounded-[20px] p-6">
              <h3 className="m-0 text-lg font-bold">Funcionando hoje</h3>
              <ul className="m-0 flex flex-col gap-2 pl-[18px] text-[15px] text-text-2">
                {detail.working.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-[20px] border border-dashed border-border-strong p-6">
              <h3 className="m-0 text-lg font-bold">Planejado</h3>
              <ul className="m-0 flex flex-col gap-2 pl-[18px] text-[15px] text-muted">
                {detail.planned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="m-0 text-xl font-bold">Decisões técnicas</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {detail.decisions.map((d) => (
                <div
                  key={d.title}
                  className={cn('flex flex-col gap-1.5 border-t-2 pt-3.5', d.accent === 'cyan' ? 'border-cyan' : 'border-violet')}
                >
                  <p className="m-0 font-bold">{d.title}</p>
                  <p className="m-0 text-[15px] text-muted">{d.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-hairline pt-7">
            <ChipList items={detail.stack ?? project.stack} label={`Tecnologias do projeto ${project.title}`} />
            <a href={project.repo} aria-label={`Ver repositório do projeto ${project.title}`} className={buttonClass('primary')}>
              <GitHubIcon />
              Ver repositório
            </a>
          </div>
        </div>
      </m.div>
    </m.div>
  )
}
