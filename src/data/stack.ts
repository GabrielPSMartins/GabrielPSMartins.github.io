export type StackDot = 'violet' | 'cyan' | 'blue' | 'violet-soft' | 'cyan-soft'

export type StackItem = {
  name: string
  /** Onde a tecnologia aparece (projetos do portfólio, trabalho ou estudos). */
  where: string
}

export type StackCategory = {
  name: string
  /** Nome curto usado no comando `skills` do terminal. */
  short: string
  dot: StackDot
  /** Quantas colunas o painel ocupa no grid (padrão 1). */
  span?: 1 | 2
  items: StackItem[]
}

export const stack: StackCategory[] = [
  {
    name: 'Backend',
    short: 'backend',
    dot: 'violet',
    items: [
      { name: 'Python', where: 'Pronúncia, Horas, trabalho' },
      { name: 'FastAPI e Pydantic', where: 'Pronúncia, Horas, trabalho' },
      { name: 'Django', where: 'trabalho' },
      { name: 'Java e Spring Boot', where: '—' },
      { name: 'Go', where: 'Regente' },
      { name: 'WebSocket', where: 'Regente, trabalho' },
      { name: 'RabbitMQ', where: 'trabalho' },
      { name: 'Microsserviços', where: 'trabalho' },
    ],
  },
  {
    name: 'Inteligência artificial',
    short: 'ia',
    dot: 'cyan',
    items: [
      { name: 'LLMs e agentes', where: 'Regente, trabalho' },
      { name: 'RAG', where: 'estudos, trabalho' },
      { name: 'MCP', where: 'Regente' },
      { name: 'Groq', where: 'estudos' },
      { name: 'PyTorch', where: 'trabalho' },
      { name: 'Visão computacional', where: 'trabalho' },
      { name: 'EfficientNet e MTCNN', where: 'trabalho' },
      { name: 'Whisper', where: 'Pronúncia' },
    ],
  },
  {
    name: 'Banco de dados',
    short: 'dados',
    dot: 'blue',
    items: [
      { name: 'PostgreSQL', where: 'Horas, trabalho' },
      { name: 'pgvector', where: 'estudos, trabalho' },
      { name: 'MongoDB', where: 'trabalho' },
      { name: 'SQLAlchemy 2.0', where: 'Horas' },
      { name: 'SQLite', where: 'Regente' },
    ],
  },
  {
    name: 'Infraestrutura',
    short: 'infra',
    dot: 'violet-soft',
    items: [
      { name: 'Docker', where: 'trabalho, estudos' },
      { name: 'Docker Compose', where: 'Horas, trabalho, estudos' },
      { name: 'Linux', where: 'estudos' },
      { name: 'AWS e SageMaker', where: 'trabalho' },
    ],
  },
  {
    name: 'Ferramentas e testes',
    short: 'tools',
    dot: 'cyan-soft',
    span: 2,
    items: [
      { name: 'Git', where: 'todos' },
      { name: 'Pytest', where: 'estudos, trabalho' },
      { name: 'Testcontainers', where: 'estudos' },
      { name: 'Swagger e OpenAPI', where: 'estudos, trabalho' },
      { name: 'Claude Code', where: 'estudos' },
    ],
  },
]
