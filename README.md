# Portfólio de Gabriel Martins

Portfólio pessoal publicado em [gabrielpsmartins.github.io](https://gabrielpsmartins.github.io/).

Página única em React, TypeScript e Vite, com Tailwind CSS v4 e animações com `motion`. Não tem backend: o build gera arquivos estáticos que o GitHub Pages serve.

## Como rodar

Requisitos: Node.js 20.19+ ou 22.12+ (o CI usa a LTS atual) e npm.

```bash
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # checagem de tipos (tsc -b) + build de produção em dist/
npm run preview   # serve o dist/ em http://localhost:4173, como em produção
npm run lint      # oxlint
```

## Estrutura

```
src/
  config/site.ts        nome, cargo, links, e-mail e caminho do currículo
  data/                 conteúdo do site: projects.ts, stack.ts, timeline.ts, terminal.ts
  sections/             Hero, About, Stack, Projects, Timeline, Contact, Footer
  components/           Navbar, MobileMenu, ProjectCard, ProjectModal, Terminal, NeuralNetwork...
  components/ui/        botões, chips, painéis e títulos reutilizáveis
  components/icons/     ícones de marca em SVG (GitHub, LinkedIn, Medium) e o monograma
  hooks/                tema, hash do modal, glow do cursor, foco preso no modal
  animations/variants.ts
  styles/index.css      Tailwind, tokens de cor dos dois temas e estilos base
public/
  engenheiro_de_ia.pdf  currículo baixado pelos botões
  favicon.svg
```

## Como adicionar um projeto

Edite só `src/data/projects.ts` e inclua um objeto no array `projects`:

```ts
{
  slug: 'meu-projeto',              // também é o link direto: /#projeto=meu-projeto
  title: 'Meu projeto',
  status: 'Em andamento',           // opcional: 'Em andamento' | 'TCC'
  summary: 'Texto que aparece no card.',
  tagline: 'resumo de uma linha',   // usado no comando `projects` do terminal
  stack: ['Python', 'FastAPI'],
  repo: 'https://github.com/GabrielPSMartins/meu-projeto',
  visual: 'horas',                  // ilustração do card: 'regente' | 'pronuncia' | 'horas' | 'cnn'
  layout: 'side',                   // 'feature' (grande) | 'side' (coluna direita) | 'wide' (largura total)
  // detail: { ... }                // opcional: com ele, o card ganha "Ver detalhes" e abre o modal
}
```

- A ordem do array é a ordem no bento. O layout atual espera um `feature`, dois `side` e um `wide`.
- Sem `detail`, o card mostra só o link do repositório. Com `detail`, ganha o botão "Ver detalhes", que abre o modal em `#projeto=<slug>` (dá para compartilhar o link, e ele funciona depois de um refresh).
- O comando `projects` do terminal é gerado a partir desses dados, então não precisa mexer em mais nada.
- Uma ilustração nova entra como um caso em `src/components/ProjectVisual.tsx` e um valor novo no tipo `visual`.

## Como trocar o currículo

Substitua `public/engenheiro_de_ia.pdf` mantendo o mesmo nome. Se o nome mudar, atualize `resume` e `resumeFileName` em `src/config/site.ts` (e o link do `<noscript>` em `index.html`).

## Temas

O padrão é o escuro. Na primeira visita, o site segue o `prefers-color-scheme` do sistema; a escolha no botão de tema fica salva no `localStorage`. Um script inline no `<head>` aplica o tema antes do primeiro paint, para não piscar.

As cores dos dois temas são tokens em `src/styles/index.css` (`:root` para o claro e `:root.dark` para o escuro). Os componentes usam só os tokens (`bg-violet`, `text-muted`...), então mudar uma cor é mudar uma variável.

## Deploy

O deploy é automático pelo GitHub Actions (`.github/workflows/deploy.yml`), seguindo o [modelo da doc do Vite](https://vite.dev/guide/static-deploy#github-pages):

1. Um push na branch `master` (ou o botão "Run workflow" na aba Actions) dispara o workflow.
2. O workflow roda `npm ci`, `npm run lint` e `npm run build`, e publica a pasta `dist/` no GitHub Pages.

Configuração necessária, uma vez só: **Settings → Pages → Build and deployment → Source = GitHub Actions**.

Como o repositório é `GabrielPSMartins.github.io` (site de usuário), o `base` do Vite é `'/'`.
