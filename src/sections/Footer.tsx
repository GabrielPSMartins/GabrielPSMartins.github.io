import { Container } from '../components/ui'
import { site } from '../config/site'

// Calculado ao carregar a página: o ano muda sozinho a cada visita.
const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-wrap justify-between gap-3 border-t border-hairline pt-7 pb-12 text-sm text-muted-2">
        <span>
          © {YEAR} {site.name}
        </span>
        <span>React, TypeScript e Vite, publicado no GitHub Pages</span>
      </Container>
    </footer>
  )
}
