import { Fragment } from 'react'
import type { Project } from '../data/projects'
import { cn } from './ui'

const panel = 'rounded-[14px] border border-hairline bg-panel'

function Connector({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('h-px min-w-4 flex-1 bg-linear-to-r from-violet to-cyan', className)} />
}

/** Regente: Navegador → Hub → Runner → claude -p. */
function RegenteVisual() {
  const blocks = [
    { name: 'Navegador', className: 'border-line' },
    { name: 'Hub', className: 'border-violet bg-violet/18 text-violet-bright' },
    { name: 'Runner', className: 'border-line' },
    { name: 'claude -p', className: 'border-cyan/50 text-cyan' },
  ]
  return (
    <div
      role="img"
      aria-label="Arquitetura: navegador, Hub, Runner e claude -p"
      className={cn(panel, 'grid grid-cols-2 gap-1.5 p-4 font-mono text-xs md:flex md:items-center md:gap-2 md:px-[18px] md:py-[22px]')}
    >
      {blocks.map((block, i) => (
        <Fragment key={block.name}>
          {i > 0 && <Connector className="hidden md:block" />}
          <span className={cn('rounded-[10px] border px-3 py-2.5 text-center whitespace-nowrap', block.className)}>
            {block.name}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

function Bars({ heights, className }: { heights: number[]; className: string }) {
  return (
    <div className="flex items-center gap-[3px]">
      {heights.map((h, i) => (
        <span key={i} className={cn('w-[3px] rounded-[2px]', className)} style={{ height: h }} />
      ))}
    </div>
  )
}

/** Assistente de pronúncia: onda sonora → Whisper → onda sonora. */
function PronunciaVisual() {
  return (
    <div aria-hidden="true" className={cn(panel, 'flex h-16 items-center gap-2.5 px-4')}>
      <Bars heights={[14, 30, 20, 36, 12, 26]} className="bg-cyan" />
      <span className="h-px flex-1 bg-line" />
      <span className="rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs text-violet-text">Whisper</span>
      <span className="h-px flex-1 bg-line" />
      <Bars heights={[22, 34, 16, 28, 18]} className="bg-violet" />
    </div>
  )
}

/** Horas Complementares: camadas FastAPI, SQLAlchemy 2.0 e PostgreSQL. */
function HorasVisual() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-1.5 rounded-[14px] border border-dashed border-border-strong bg-panel p-3 font-mono text-xs"
    >
      <span className="rounded-lg bg-violet/16 px-2.5 py-[7px] text-violet-bright">FastAPI</span>
      <span className="rounded-lg bg-violet/9 px-2.5 py-[7px] text-violet-text">SQLAlchemy 2.0</span>
      <span className="rounded-lg bg-cyan/10 px-2.5 py-[7px] text-cyan">PostgreSQL</span>
    </div>
  )
}

// Grade 7×7 com kernel 3×3 destacado e mapa de ativação 5×5.
const HOT = new Set([9, 10, 16, 17, 23, 24, 30, 31])
const INPUT_CELLS = Array.from({ length: 49 }, (_, i) => {
  const row = Math.floor(i / 7)
  const col = i % 7
  const inKernel = row >= 1 && row <= 3 && col >= 1 && col <= 3
  return inKernel ? 'bg-violet/75' : HOT.has(i) ? 'bg-cyan/35' : 'bg-chip'
})
const OUTPUT_ALPHA = Array.from({ length: 25 }, (_, i) => (i === 6 ? 100 : 8 + ((i * 7) % 5) * 5))

function CnnVisual() {
  const cell = 'size-3.5 rounded-[3px] md:size-[18px]'
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3 md:gap-5">
      <div className="grid grid-cols-7 gap-[3px]">
        {INPUT_CELLS.map((bg, i) => (
          <span key={i} className={cn(cell, bg)} />
        ))}
      </div>
      <svg width="44" height="16" viewBox="0 0 44 16" fill="none" className="w-8 shrink-0 stroke-line-strong md:w-11" strokeWidth="1.5">
        <path d="M0 8h40M34 2l6 6-6 6" />
      </svg>
      <div className="grid grid-cols-5 gap-[3px]">
        {OUTPUT_ALPHA.map((alpha, i) => (
          <span
            key={i}
            className={cell}
            style={{ background: `color-mix(in oklab, var(--color-cyan) ${alpha}%, transparent)` }}
          />
        ))}
      </div>
    </div>
  )
}

export function ProjectVisual({ visual }: { visual: Project['visual'] }) {
  switch (visual) {
    case 'regente':
      return <RegenteVisual />
    case 'pronuncia':
      return <PronunciaVisual />
    case 'horas':
      return <HorasVisual />
    case 'cnn':
      return <CnnVisual />
  }
}
