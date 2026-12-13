import { useCallback, useEffect, useState } from 'react'

const PREFIX = '#projeto='

const readSlug = () => {
  const { hash } = window.location
  return hash.startsWith(PREFIX) ? decodeURIComponent(hash.slice(PREFIX.length)) : null
}

/** Link para abrir o modal de um projeto. Funciona como link direto e sobrevive ao refresh. */
export const projectHash = (slug: string) => `${PREFIX}${encodeURIComponent(slug)}`

/** Id do botão "Ver detalhes": o modal devolve o foco para ele ao fechar. */
export const detailsTriggerId = (slug: string) => `detalhes-${slug}`

/**
 * Sincroniza o projeto aberto no modal com o hash `#projeto=<slug>`.
 * Abrir = navegar para o hash (um <a href> comum). Fechar = remover o hash sem rolar a página.
 */
export function useHashProject() {
  const [slug, setSlug] = useState<string | null>(readSlug)

  useEffect(() => {
    const sync = () => setSlug(readSlug())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const close = useCallback(() => {
    const { pathname, search } = window.location
    window.history.replaceState(null, '', pathname + search)
    setSlug(null)
  }, [])

  return { slug, close }
}
