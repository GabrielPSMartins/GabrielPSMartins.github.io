export type TimelineKind = 'Trabalho' | 'Formação' | 'Leitura'

export type TimelineEntry = {
  when: string
  kind: TimelineKind
  title: string
  place: string
  text?: string
}

/** Ordem de exibição: do mais recente para o mais antigo. */
export const timeline: TimelineEntry[] = [
  { when: 'nov 2026 até hoje', kind: 'Trabalho', title: 'Engenheiro de IA', place: 'GF Innovation' },
  {
    when: 'Em andamento',
    kind: 'Leitura',
    title: 'Engenharia de IA: construindo aplicações com modelos de fundação',
    place: 'Livro, Novatec',
  },
  {
    when: 'jun 2026',
    kind: 'Formação',
    title: 'Carreira Especialista em IA',
    place: 'Alura',
    text: '21 cursos e checkpoints, 157 horas.',
  },
  {
    when: '2026',
    kind: 'Formação',
    title: 'TCC: sistema de horas complementares',
    place: 'FEPI',
    text: 'API em FastAPI com PostgreSQL e Docker Compose.',
  },
  { when: 'mai 2025 a nov 2026', kind: 'Trabalho', title: 'Desenvolvedor full stack', place: 'GF Innovation' },
  {
    when: 'fev 2023 a dez 2026',
    kind: 'Formação',
    title: 'Bacharelado em Sistemas de Informação',
    place: 'FEPI, Centro Universitário de Itajubá',
  },
]
