import { m, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp } from '../../animations/variants'

type Props = { children: ReactNode; className?: string; delay?: number }

/** Entrada suave ao entrar na viewport. Com reduced motion, renderiza direto, sem animação. */
export function Reveal({ children, className, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      custom={delay}
    >
      {children}
    </m.div>
  )
}
