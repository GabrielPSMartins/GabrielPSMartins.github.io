import { useEffect, type RefObject } from 'react'

/**
 * Glow que segue o cursor. Atualiza as CSS variables --gx/--gy direto no elemento,
 * dentro de requestAnimationFrame, sem setState (nenhum re-render por mousemove).
 * Só ativa com mouse de verdade e sem reduced motion.
 */
export function usePointerGlow(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let frame = 0
    let x = 0
    let y = 0

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      x = event.clientX - rect.left
      y = event.clientY - rect.top
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        el.style.setProperty('--gx', `${Math.round(x)}px`)
        el.style.setProperty('--gy', `${Math.round(y)}px`)
      })
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
      el.style.removeProperty('--gx')
      el.style.removeProperty('--gy')
    }
  }, [ref, enabled])
}
