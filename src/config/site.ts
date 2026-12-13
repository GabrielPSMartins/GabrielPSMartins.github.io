export const site = {
  name: 'Gabriel Martins',
  role: 'Software Developer | AI Engineering',
  email: 'martins80gabriel@gmail.com',
  github: 'https://github.com/GabrielPSMartins',
  linkedin: 'https://www.linkedin.com/in/gabriel-martins-b5245b266/',
  medium: 'https://medium.com/@martinsdocs90',
  resume: `${import.meta.env.BASE_URL}engenheiro_de_ia.pdf`,
  resumeFileName: 'engenheiro_de_ia.pdf',
  url: 'https://gabrielpsmartins.github.io/',
} as const

/** Remove o protocolo e a barra final para exibir links de forma compacta. */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#stack', label: 'Stack' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#contato', label: 'Contato' },
] as const
