/**
 * Projetos em destaque. Para adicionar um projeto, basta incluir um objeto neste array.
 *
 * - `layout` define a posição no bento: 'feature' (grande, 7 colunas e 2 linhas),
 *   'side' (5 colunas, ao lado do feature) ou 'wide' (largura total).
 * - `visual` escolhe a ilustração em código do card (ver ProjectVisual.tsx).
 * - `detail` é opcional: sem ele, o card não mostra "Ver detalhes" e não abre modal.
 */
export type ProjectStatus = 'Em andamento' | 'TCC'

export type ArchitectureBlock = {
  name: string
  text: string
  accent?: 'primary' | 'cyan'
}

export type ProjectDetail = {
  /** Frase curta abaixo do título no modal. */
  lead: string
  overview: string
  problem: string
  architecture: ArchitectureBlock[]
  architectureNote?: string
  working: string[]
  planned: string[]
  decisions: { title: string; text: string; accent?: 'primary' | 'cyan' }[]
  /** Stack exibida no rodapé do modal (padrão: `stack` do projeto). */
  stack?: string[]
}

export type Project = {
  slug: string
  title: string
  status?: ProjectStatus
  /** Texto do card. */
  summary: string
  /** Resumo de uma linha usado no comando `projects` do terminal. */
  tagline: string
  /** Bullets do card (só no layout 'feature'). */
  highlights?: string[]
  stack: string[]
  repo: string
  demo?: string
  detail?: ProjectDetail
  visual: 'regente' | 'pronuncia' | 'horas' | 'cnn'
  layout: 'feature' | 'side' | 'wide'
}

export const projects: Project[] = [
  {
    slug: 'regente',
    title: 'Regente',
    status: 'Em andamento',
    summary:
      'Orquestrador de agentes Claude escrito em Go. Cada usuário executa os agentes na própria máquina, e um hub central coordena o trabalho, controla permissões e audita tudo.',
    tagline: 'orquestrador de agentes em Go',
    highlights: [
      'Login com senha e TOTP, cofre de segredos e registro de agentes pela API',
      'Log de auditoria encadeado com HMAC-SHA256, à prova de adulteração',
      'Política allow / ask / deny, negando por padrão',
    ],
    stack: ['Go', 'SQLite', 'WebSocket', 'MCP', 'Claude Code'],
    repo: 'https://github.com/GabrielPSMartins/regente',
    visual: 'regente',
    layout: 'feature',
    detail: {
      lead: 'Orquestrador de agentes Claude escrito em Go.',
      overview:
        'Permite criar agentes com instruções, modelo, permissões, skills e servidores MCP, conversar com eles e colocá-los para trabalhar juntos em canais e workflows. Tudo passa por aprovação e fica auditado.',
      problem:
        'Executar agentes de forma distribuída: cada usuário roda os agentes na própria máquina, com a própria assinatura, enquanto um ponto central controla permissões e registra tudo o que acontece.',
      architecture: [
        { name: 'Navegador', text: 'Interface web planejada em React, Vite, TypeScript e Tailwind' },
        {
          name: 'Hub',
          text: 'Binário único em Go. Login com senha e TOTP, cofre de segredos, SQLite, política allow / ask / deny e log de auditoria',
          accent: 'primary',
        },
        { name: 'Runner', text: 'Na máquina de quem é dono do agente' },
        { name: 'claude -p', text: 'CLI oficial, saída em stream-json', accent: 'cyan' },
      ],
      architectureNote: 'Acesso local ou via Tailscale. Comunicação em tempo real por WebSocket.',
      working: [
        'Servidor com login por senha e TOTP',
        'Log de auditoria à prova de adulteração',
        'Cofre de segredos',
        'Cadastro de agentes pela API',
      ],
      planned: [
        'Chat com os agentes e interface web',
        'Canais e workflows em grafo de tarefas',
        'Aprovar ou negar ações dos agentes',
        'Maestro, um coordenador que propõe um plano antes de executar',
      ],
      decisions: [
        {
          title: 'Negar por padrão',
          text: 'Toda ação de agente cai em allow, ask ou deny; sem regra, é negada.',
        },
        {
          title: 'Auditoria encadeada',
          text: 'Cada registro é ligado ao anterior com HMAC-SHA256, então alterar o histórico quebra a cadeia.',
        },
        {
          title: 'Execução distribuída',
          text: 'O Hub não executa agentes: cada Runner usa a assinatura de quem é dono deles.',
          accent: 'cyan',
        },
      ],
      stack: ['Go', 'SQLite', 'WebSocket', 'MCP', 'claude -p', 'Claude Code'],
    },
  },
  {
    slug: 'assistente-pronuncia',
    title: 'Assistente de pronúncia',
    summary:
      'Grava uma frase em inglês, transcreve com Whisper e devolve um áudio com a pronúncia nativa (gTTS). Roda no terminal ou no navegador.',
    tagline: 'Whisper + FastAPI',
    stack: ['Python', 'Whisper', 'FastAPI', 'MediaRecorder'],
    repo: 'https://github.com/GabrielPSMartins/assistente_pronuncia',
    visual: 'pronuncia',
    layout: 'side',
  },
  {
    slug: 'horas-complementares',
    title: 'Horas Complementares API',
    status: 'TCC',
    summary: 'Sistema web para gestão de horas complementares acadêmicas.',
    tagline: 'TCC, FastAPI + PostgreSQL',
    stack: ['FastAPI', 'PostgreSQL', 'Docker Compose'],
    repo: 'https://github.com/GabrielPSMartins/horas-complementares-api',
    visual: 'horas',
    layout: 'side',
  },
  {
    slug: 'lab-cnn',
    title: 'Lab de redes neurais convolucionais',
    // Proposta baseada no notebook do repositório (que não tem README). Aguardando aprovação.
    summary:
      'Notebook que treina uma rede neural convolucional em Keras para classificar as 10 classes de imagens do CIFAR-10 e avalia o modelo com acurácia e matriz de confusão.',
    tagline: 'CNN em Keras no CIFAR-10',
    stack: ['Python', 'Keras', 'scikit-learn', 'Jupyter'],
    repo: 'https://github.com/GabrielPSMartins/lab_convolution_neural_network',
    visual: 'cnn',
    layout: 'wide',
  },
]

export const findProject = (slug: string | null) =>
  slug ? projects.find((p) => p.slug === slug && p.detail) : undefined
