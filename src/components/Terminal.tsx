import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { runCommand, terminalWelcome } from '../data/terminal'
import { cn } from './ui'

type Line = { id: number; kind: 'info' | 'command' | 'output'; text: string }

const LINE_COLOR: Record<Line['kind'], string> = {
  info: 'text-muted-2',
  command: 'text-cyan',
  output: 'text-text-2',
}

export function Terminal() {
  const inputId = useId()
  const nextId = useRef(1)
  const logRef = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState('')
  const [lines, setLines] = useState<Line[]>([{ id: 0, kind: 'info', text: terminalWelcome }])

  // Rola a saída até o fim a cada comando.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [lines])

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const input = value.trim()
    if (!input) return
    setValue('')
    const result = runCommand(input)
    if (result.kind === 'clear') {
      setLines([])
      return
    }
    const id = nextId.current
    nextId.current += 2
    setLines((prev) => [
      ...prev,
      { id, kind: 'command', text: `~$ ${input.toLowerCase()}` },
      { id: id + 1, kind: 'output', text: result.text },
    ])
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-border bg-terminal shadow-[0_24px_80px_color-mix(in_oklab,var(--color-glow)_18%,transparent)]">
      <div className="flex items-center justify-between border-b border-hairline px-[18px] py-3 font-mono text-xs text-muted-2">
        <span>gabriel@portfolio: ~</span>
        <span>digite help</span>
      </div>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Saída do terminal"
        tabIndex={0}
        className="flex h-60 flex-col overflow-y-auto p-[18px] font-mono text-[13px] leading-[1.7]"
      >
        {lines.map((line) => (
          <div key={line.id} className={cn('break-words whitespace-pre-wrap', LINE_COLOR[line.kind])}>
            {line.text}
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="flex items-center gap-2.5 border-t border-hairline px-[18px] py-3 font-mono text-[13px]">
        <label htmlFor={inputId} className="text-cyan">
          ~$
        </label>
        <input
          id={inputId}
          aria-label="Comando do terminal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="send"
          placeholder="help, about, projects, skills, contact"
          className="min-h-11 min-w-0 flex-1 border-0 border-b border-line-strong bg-transparent font-[inherit] text-text outline-offset-4 placeholder:text-muted-2"
        />
      </form>
    </div>
  )
}
