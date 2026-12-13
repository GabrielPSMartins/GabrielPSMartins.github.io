/** Monograma de 3 nós: dois nós violeta ligados a um nó ciano. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <path d="M6 8L22 14M6 20L22 14" className="stroke-line-strong" strokeWidth="1.5" />
      <circle cx="6" cy="8" r="3" className="fill-violet" />
      <circle cx="6" cy="20" r="3" className="fill-violet" />
      <circle cx="22" cy="14" r="3.5" className="fill-cyan" />
    </svg>
  )
}
