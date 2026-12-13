import { displayUrl, site } from '../config/site'
import { projects } from './projects'
import { stack } from './stack'

export const terminalWelcome = 'Bem-vindo. Digite help para ver os comandos.'

/** Alinha a primeira coluna para a saída parecer uma tabela de terminal. */
const table = (rows: [string, string][]) => {
  const width = Math.max(...rows.map(([left]) => left.length)) + 2
  return rows.map(([left, right]) => left.padEnd(width) + right).join('\n')
}

/** `null` indica um comando que limpa a saída. */
const commands: Record<string, string | null> = {
  help: 'Comandos: about, projects, skills, contact, clear',
  about: `${site.name}. ${site.role}.\nBackend e engenheiro de IA. Sistemas de Informação na FEPI.`,
  projects: table(projects.map((p) => [p.slug, p.tagline])),
  skills: table(stack.map((c) => [c.short, c.items.map((i) => i.name).join(', ')])),
  contact: [displayUrl(site.github), displayUrl(site.linkedin), displayUrl(site.medium), site.email].join('\n'),
  clear: null,
}

export type TerminalResult = { kind: 'clear' } | { kind: 'output'; text: string }

export function runCommand(input: string): TerminalResult {
  const cmd = input.trim().toLowerCase()
  const out = commands[cmd]
  if (out === null) return { kind: 'clear' }
  return { kind: 'output', text: out ?? `comando não encontrado: ${cmd}. Digite help.` }
}
