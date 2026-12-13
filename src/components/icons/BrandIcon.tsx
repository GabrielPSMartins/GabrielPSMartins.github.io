import type { SVGProps } from 'react'

export type BrandIconProps = SVGProps<SVGSVGElement> & { size?: number }

/** Base dos ícones de marca (paths do Simple Icons, licença CC0). Decorativos por padrão. */
export function BrandIcon({ size = 18, children, ...props }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  )
}
