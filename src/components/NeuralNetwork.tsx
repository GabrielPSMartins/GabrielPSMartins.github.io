import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from './ui'

/** Camadas da rede (3, 5, 5 e 2 nós) no viewBox 580×460. */
const LAYERS: { x: number; ys: number[]; r: number }[] = [
  { x: 70, ys: [150, 230, 310], r: 9 },
  { x: 220, ys: [70, 150, 230, 310, 390], r: 7 },
  { x: 370, ys: [70, 150, 230, 310, 390], r: 7 },
  { x: 510, ys: [190, 270], r: 9 },
]

/** Arestas entre camadas vizinhas, num path por camada. */
const EDGES = LAYERS.slice(0, -1).map((layer, i) => {
  const next = LAYERS[i + 1]
  return layer.ys.flatMap((y1) => next.ys.map((y2) => `M${layer.x} ${y1}L${next.x} ${y2}`)).join(' ')
})

/** Caminhos com pulso de sinal (stroke-dashoffset animado). */
const PULSES: { d: string; color: 'violet' | 'cyan'; slow?: boolean }[] = [
  { d: 'M70 150L220 150', color: 'violet' },
  { d: 'M220 150L370 310', color: 'cyan', slow: true },
  { d: 'M370 310L510 270', color: 'cyan' },
  { d: 'M70 310L220 310', color: 'violet', slow: true },
  { d: 'M220 310L370 150', color: 'cyan' },
  { d: 'M370 150L510 190', color: 'cyan', slow: true },
  { d: 'M70 230L220 230', color: 'violet' },
  { d: 'M220 230L370 230', color: 'cyan', slow: true },
]

/**
 * Rede neural do hero em SVG puro. As animações são CSS (opacity e stroke-dashoffset),
 * então o SVG funciona estático com reduced motion. Pausa pelo botão (WCAG 2.2.2),
 * quando sai da tela e quando a aba fica oculta.
 */
export function NeuralNetwork({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [userPaused, setUserPaused] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting))
    observer.observe(el)
    const onVisibility = () => setHidden(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce])

  const paused = userPaused || offscreen || hidden

  return (
    <div ref={ref} className={cn('relative', paused && 'net-paused', className)}>
      {!reduce && (
        <button
          type="button"
          onClick={() => setUserPaused((v) => !v)}
          aria-pressed={userPaused}
          className="absolute right-0 -bottom-2 z-[1] min-h-11 cursor-pointer rounded-[10px] border border-border-strong bg-panel px-3 font-[inherit] text-[13px] text-muted transition-colors hover:text-text"
        >
          {userPaused ? 'Retomar animação' : 'Pausar animação'}
        </button>
      )}
      <svg viewBox="0 0 580 460" className="block h-auto w-full" aria-hidden="true" focusable="false">
        {EDGES.map((d, i) => (
          <path key={i} d={d} className="stroke-line" strokeWidth="1" fill="none" />
        ))}
        {PULSES.map((p) => (
          <path
            key={p.d}
            d={p.d}
            className={cn(p.slow ? 'net-pulse-slow' : 'net-pulse', p.color === 'violet' ? 'stroke-pulse' : 'stroke-cyan')}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        ))}
        {LAYERS.flatMap((layer, li) =>
          layer.ys.map((y, ni) => {
            const output = li === LAYERS.length - 1
            return (
              <circle
                key={`${li}-${ni}`}
                className={cn('net-node', output ? 'fill-violet stroke-node-out-stroke' : 'fill-node stroke-node-stroke')}
                style={{ animationDelay: `${((li * 5 + ni) * 0.35).toFixed(2)}s` }}
                cx={layer.x}
                cy={y}
                r={layer.r}
                strokeWidth="1.5"
              />
            )
          }),
        )}
      </svg>
    </div>
  )
}
