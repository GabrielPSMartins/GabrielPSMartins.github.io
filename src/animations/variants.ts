import type { Transition, Variants } from 'motion/react'

const ease: Transition['ease'] = [0.22, 1, 0.36, 1]

/** Entrada das seções ao entrar na viewport. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay } }),
}

export const overlay: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export const dialog: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.2 } },
}
