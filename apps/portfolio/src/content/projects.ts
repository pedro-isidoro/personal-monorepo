import { GITHUB_USER, site } from './site.config'

export interface ProjectPart {
  /** Pasta no repositório. */
  path: string
  description: string
  /** Site publicado, quando houver. */
  url?: string
}

export interface Project {
  id: string
  name: string
  /** "dono/repositório" no GitHub. */
  repo: string
  repoUrl: string
  summary: string
  points: string[]
  parts: ProjectPart[]
  /** Ferramentas do projeto, exibidas em mono. */
  tools: string[]
}

const repo = `${GITHUB_USER}/personal-monorepo`

export const projects: Project[] = [
  {
    id: 'personal-monorepo',
    name: 'personal-monorepo',
    repo,
    repoUrl: `https://github.com/${repo}`,
    summary:
      'Meus três sites pessoais reunidos em um único repositório, com os componentes de interface em comum num pacote compartilhado.',
    points: [
      'Yarn 4 workspaces com um único yarn.lock na raiz, sem orquestrador extra; cada app continua rodando, verificando tipos e gerando build sozinho na própria pasta.',
      'Pacote @personal/shared com os componentes shadcn/ui, hooks e utilitários usados em dois ou nos três apps, estilizados por props: o mesmo Button atende o visual reto do portfólio e o arredondado dos outros dois.',
      'Componentes usados por um único app continuam nele, evitando abstração sem uso.',
    ],
    parts: [
      { path: 'apps/portfolio', description: 'Este portfólio' },
      { path: 'apps/hobbies', description: 'Hobbies', url: site.hobbiesUrl },
      { path: 'apps/recipes', description: 'Caderno de receitas', url: site.recipesUrl },
      { path: 'packages/shared', description: '@personal/shared' },
    ],
    tools: ['Yarn 4 workspaces', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
  },
]
